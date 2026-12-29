/**
 * Exercices générés supplémentaires de L2, algèbre et géométrie : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l2.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const vmat = (rows) => r`\begin{vmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{vmatrix}`;
  const col = (v) => mat(v.map((x) => [x]));
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  /** Somme de termes avec des lettres : lin([2, -1, 0], ['x', 'y', 'z']) donne « 2x - y » */
  const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
  const XYZ = ['x', 'y', 'z', 't'], DEG2 = ['X^2', 'X', ''];
  /** « A - 3I_3 », « A + I_3 », « A » */
  const moinsId = (M, l, n) => lin([1, -l], [M, `I_${n}`]);
  /** Facteur « (X - 3) » ou « X » */
  const fac = (a) => (a ? `(X ${pm(-a)})` : 'X');
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  const vec = (l) => `(${l.join(', ')})`;
  const cpl = (l) => `(${l.join(' ; ')})`;
  /** Réponse attendue d'un n-uplet */
  const rep = (l) => `(${l.join(';')})`;
  const pdt = (A, B) => A.map((l) => B[0].map((_, j) => l.reduce((s, x, k) => s + x * B[k][j], 0)));
  const img = (A, x) => A.map((l) => l.reduce((s, c, j) => s + c * x[j], 0));
  const ps = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);
  const colinS = (u, v) => u.every((x, i) => u.every((y, j) => x * v[j] === y * v[i]));
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])() : null);
  const propo = (t, v, p) => ({ t, v, p });
  /** Quatre affirmations tirées de deux banques, de une à trois justes */
  const juger = (o) => {
    const k = rnd(1, 3);
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: melange(o.vrai).slice(0, k).concat(melange(o.faux).slice(0, 4 - k))
    });
  };
  const preuve = (titre, sujet, etapes, retenir, indice) => G._orderQuestion({ titre: 'Ordonner une preuve : ' + titre, sujet, etapes, retenir, indice, competence: 'Organiser une démonstration' });
  /** Hypothèse manquante : { s: ce qu'on sait, c: ce qu'on veut conclure, h: [bonne hypothèse, trois autres], f: [ce qui ne va pas dans chacune des trois autres], p: raison et contre-exemple } */
  const manque = (banque, indice, indice2) => {
    const b = pick(banque);
    return qcm({
      title: 'Hypothèse manquante', skill: 'Repérer l\'hypothèse dont dépend un théorème',
      statement: `**On sait :** ${b.s}\n\n**On voudrait conclure :** ${b.c}\n\nIl manque une hypothèse. **Laquelle permet de conclure ?**`,
      options: b.h, explanations: b.f && ['', ...b.f], hint1: indice, hint2: b.i || indice2, solution: `L'hypothèse à ajouter est : ${b.h[0]}\n\n${b.p}`
    });
  };
  /** Inverse d'une matrice entière 3 × 3 de déterminant 1 */
  const inv3 = (P) => {
    const m = (i, j) => { const l = [0, 1, 2].filter((k) => k !== i), c = [0, 1, 2].filter((k) => k !== j); return (P[l[0]][c[0]] * P[l[1]][c[1]] - P[l[0]][c[1]] * P[l[1]][c[0]]) * ((i + j) % 2 ? -1 : 1); };
    return [0, 1, 2].map((i) => [0, 1, 2].map((j) => m(j, i)));
  };
  /** Matrice de passage entière de taille 3, de déterminant 1, à petits coefficients */
  const pass3 = () => pdt([[1, 0, 0], [rnd(-1, 1), 1, 0], [rnd(-1, 1), rnd(-1, 1), 1]], [[1, rnd(-1, 1), rnd(-1, 1)], [0, 1, rnd(-1, 1)], [0, 0, 1]]);
  const grand = (A) => Math.max(...A.flat().map(Math.abs));
  const colonne = (A, j) => A.map((l) => l[j]);

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)', GREEN = 'var(--fig-vert, #15803d)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="4" fill="${c}"/>`;
  /** Flèche sans marqueur : les identifiants SVG se répéteraient d'une figure à l'autre */
  const fleche = (x1, y1, x2, y2, c, w = 2.6) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 11 * Math.cos(a + t))},${R2(y2 - 11 * Math.sin(a + t))}`;
    return `${L(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), { c, w })}<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
  /** Quadrillage d'unité u, axes gradués par 1 : renvoie { X, Y, w, h, body } */
  const plan = (xmin, xmax, ymin, ymax, u, gx = 14, gy = 12) => {
    const X = (x) => gx + (x - xmin) * u, Y = (y) => gy + (ymax - y) * u;
    let body = '';
    for (let x = xmin; x <= xmax; x++) body += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: x ? 0.4 : 1.5 });
    for (let y = ymin; y <= ymax; y++) body += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: y ? 0.4 : 1.5 });
    body += T(X(1), Y(0) + 13, '1', { s: 11, w: 500 }) + T(X(0) - 7, Y(1) + 4, '1', { s: 11, w: 500 });
    return { X, Y, w: gx * 2 + (xmax - xmin) * u, h: gy * 2 + (ymax - ymin) * u, body };
  };
  /** Étiquette d'un vecteur, au-delà de sa pointe */
  const nom = (P, v, s, c) => { const n = Math.hypot(v[0], v[1]); return T(P.X(v[0]) + 13 * v[0] / n, P.Y(v[1]) - 13 * v[1] / n + 5, s, { c, s: 14 }); };

  // ===================================================================== L2-DET : déterminants
  const detAire = () => {
    let u, v, d;
    do { u = [rnd(-5, 6), rnd(-5, 6)]; v = [rnd(-5, 6), rnd(-5, 6)]; d = u[0] * v[1] - v[0] * u[1]; } while (Math.abs(d) < 3 || [...u, ...v].filter((x) => !x).length > 1);
    return exo({
      title: 'Aire d\'un parallélogramme', skill: 'Interpréter un déterminant comme une aire',
      statement: r`Dans le plan muni d'un repère orthonormé, on donne $u = ${vec(u)}$ et $v = ${vec(v)}$.

**Quelle est l'aire du parallélogramme construit sur $u$ et $v$ ?**`,
      answer: String(Math.abs(d)), placeholder: 'Un entier',
      hint1: 'Calcule d\'abord le déterminant des deux vecteurs, écrits en colonnes.', hint2: r`L'aire est la valeur absolue de $\det(u, v)$ : elle est toujours positive.`,
      solution: r`On écrit les vecteurs en colonnes :
$$\det(u, v) = ${vmat([[u[0], v[0]], [u[1], v[1]]])} = ${par(u[0])} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}.$$

L'aire est la valeur absolue du déterminant : $${Math.abs(d)}$ unités d'aire.

Le signe ${d < 0 ? 'moins' : 'plus'} indique seulement le sens dans lequel on tourne pour aller de $u$ à $v$.`
    });
  };

  const detSignature = () => {
    const n = rnd(4, 5); let s, inv;
    do { s = melange([1, 2, 3, 4, 5].slice(0, n)); inv = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (s[i] > s[j]) inv.push([s[i], s[j]]); } while (inv.length < 2 || inv.length > 7);
    const e = inv.length % 2 ? -1 : 1;
    return exo({
      title: 'Signature d\'une permutation', skill: 'Compter les inversions d\'une permutation',
      statement: r`Soit $\sigma$ la permutation de $\{1, \dots, ${n}\}$ donnée par la liste de ses images : $${vec(s)}$.

**Donner son nombre d'inversions $I$ et sa signature $\varepsilon(\sigma)$.**

*Écrire le couple $(I ; \varepsilon)$, par exemple (3 ; -1).*`,
      answer: rep([inv.length, e]), placeholder: '(I ; ε)',
      hint1: 'Prends chaque nombre de la liste et compte combien de nombres plus petits sont placés après lui.', hint2: r`$\varepsilon(\sigma) = (-1)^I$ : la signature vaut $1$ si $I$ est pair, et $-1$ s'il est impair.`,
      solution: r`On relève les paires mal rangées (le plus grand nombre avant le plus petit) : ${inv.map(([a, b]) => `$${a}$ avant $${b}$`).join(', ')}.

Il y a $I = ${inv.length}$ inversions, donc $\varepsilon(\sigma) = (-1)^{${inv.length}} = ${e}$.`
    });
  };

  const detManquant = () => {
    const d = [rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-3, 4, [0]), rnd(-6, 6, [0, 1])], k = rnd(0, 3), sup = Math.random() < 0.5;
    const M = d.map((x, i) => d.map((_, j) => (i === j ? (i === k ? 'x' : x) : (sup ? j > i : j < i) ? rnd(-5, 5) : 0))), det = d[0] * d[1] * d[2] * d[3], reste = det / d[k];
    return exo({
      title: 'Coefficient manquant d\'une matrice triangulaire', skill: 'Utiliser le déterminant d\'une matrice triangulaire',
      statement: r`Soit $A = ${mat(M)}$, avec $x \in \mathbb{R}$. On sait que $\det(A) = ${det}$.

**Que vaut $x$ ?**`,
      answer: String(d[k]), placeholder: 'Un entier',
      hint1: 'Regarde la position des zéros : quelle est la forme de cette matrice ?', hint2: 'Le déterminant d\'une matrice triangulaire est le produit de ses coefficients diagonaux.',
      solution: r`$A$ est triangulaire ${sup ? 'supérieure' : 'inférieure'} : son déterminant est le produit des coefficients diagonaux. Les autres coefficients ne jouent aucun rôle.

$\det(A) = ${d.map((x, i) => (i === k ? 'x' : par(x))).join(r` \times `)} = ${lin([reste], ['x'])}$.

On résout $${lin([reste], ['x'])} = ${det}$ : $x = ${d[k]}$.`
    });
  };

  const detGrille = () => {
    let u, v, d;
    do { u = [rnd(-3, 4), rnd(-2, 3)]; v = [rnd(-3, 4), rnd(-2, 3)]; d = u[0] * v[1] - v[0] * u[1]; } while (Math.abs(d) < 3 || Math.abs(u[0] + v[0]) > 5 || Math.abs(u[1] + v[1]) > 4);
    const w = [u[0] + v[0], u[1] + v[1]], xs = [0, 1, u[0], v[0], w[0]], ys = [0, 1, u[1], v[1], w[1]];
    const P = plan(Math.min(...xs) - 1, Math.max(...xs) + 1, Math.min(...ys) - 1, Math.max(...ys) + 1, 32), pt = (a) => `${R2(P.X(a[0]))},${R2(P.Y(a[1]))}`;
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Le vecteur u part de l'origine et arrive au point ${vec(u)}. Le vecteur v part de l'origine et arrive au point ${vec(v)}. Le parallélogramme construit sur u et v est colorié.`,
      P.body + `<polygon points="${pt([0, 0])} ${pt(u)} ${pt(w)} ${pt(v)}" fill="${BLUE}" fill-opacity="0.12" stroke="${SOFT}" stroke-dasharray="5 4"/>` + fleche(P.X(0), P.Y(0), P.X(u[0]), P.Y(u[1]), BLUE) + fleche(P.X(0), P.Y(0), P.X(v[0]), P.Y(v[1]), RED) + nom(P, u, 'u', BLUE) + nom(P, v, 'v', RED));
    return exo({
      title: 'Déterminant lu sur un quadrillage', skill: 'Lire deux vecteurs et calculer leur aire signée',
      statement: r`Voici deux vecteurs $u$ et $v$ du plan.${fig}**Que vaut $\det(u, v)$ ?**

*Attention au signe.*`,
      answer: String(d), placeholder: 'Un entier relatif',
      hint1: 'Lis les coordonnées de $u$ et de $v$ sur le quadrillage.', hint2: r`Le signe est positif si on tourne dans le sens direct (contraire des aiguilles d'une montre) pour aller de $u$ à $v$ par le plus court chemin.`,
      solution: r`On lit $u = ${vec(u)}$ et $v = ${vec(v)}$. Donc
$$\det(u, v) = ${vmat([[u[0], v[0]], [u[1], v[1]]])} = ${par(u[0])} \times ${par(v[1])} - ${par(v[0])} \times ${par(u[1])} = ${d}.$$

**Contrôle.** De $u$ vers $v$, on tourne dans le sens ${d > 0 ? 'direct : le déterminant est positif' : 'indirect : le déterminant est négatif'}. L'aire du parallélogramme est $${Math.abs(d)}$ carreaux.`
    });
  };

  const detBlocs = () => {
    let A, C, da, dc;
    do { A = [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]]; C = [[rnd(-3, 4), rnd(-3, 4)], [rnd(-3, 4), rnd(-3, 4)]]; da = A[0][0] * A[1][1] - A[0][1] * A[1][0]; dc = C[0][0] * C[1][1] - C[0][1] * C[1][0]; } while (Math.abs(da) < 2 || Math.abs(dc) < 2 || [...A.flat(), ...C.flat()].filter((x) => !x).length > 2);
    const B = [[rnd(-5, 5), rnd(-5, 5)], [rnd(-5, 5), rnd(-5, 5)]], Z = [0, 0], haut = Math.random() < 0.6;
    const M = haut ? [[...A[0], ...B[0]], [...A[1], ...B[1]], [...Z, ...C[0]], [...Z, ...C[1]]] : [[...A[0], ...Z], [...A[1], ...Z], [...B[0], ...C[0]], [...B[1], ...C[1]]];
    return exo({
      title: 'Déterminant triangulaire par blocs', skill: 'Reconnaître une forme par blocs avant de calculer',
      statement: r`Calculer le déterminant de $M = ${mat(M)}$.`,
      answer: String(da * dc), placeholder: 'Un entier',
      hint1: 'Avant de développer, partage la matrice en quatre blocs de taille $2$.', hint2: r`Quand un des deux blocs hors diagonale est nul, le déterminant est le produit des déterminants des deux blocs diagonaux.`,
      solution: r`Le bloc ${haut ? 'en bas à gauche' : 'en haut à droite'} est nul : $M$ est triangulaire par blocs. L'autre bloc hors diagonale ne compte pas.

$\det(M) = ${vmat(A)} \times ${vmat(C)}$.

Le premier déterminant vaut $${da}$ et le second vaut $${dc}$. Donc $\det(M) = ${par(da)} \times ${par(dc)} = ${da * dc}$.`
    });
  };

  const detLiee = () => {
    let u, v, w, a, b, k, i, j, m;
    do {
      u = [1, rnd(-3, 3), rnd(-3, 3)]; v = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; a = rnd(-2, 3, [0]); b = rnd(-2, 3, [0]); w = u.map((x, n) => a * x + b * v[n]);
      k = rnd(0, 2); [i, j] = [0, 1, 2].filter((n) => n !== k); m = u[i] * v[j] - u[j] * v[i];
    } while (!m || [...u, ...v].filter((x) => !x).length > 1 || Math.abs(w[0]) + Math.abs(w[1]) + Math.abs(w[2]) > 22);
    const ww = w.map((x, n) => (n === k ? 't' : x)), M = [0, 1, 2].map((n) => [u[n], v[n], ww[n]]);
    // det = coefficient de t × (t - w_k)
    const c = m * ((k + 2) % 2 ? -1 : 1);
    return exo({
      title: 'Famille liée : trouver le paramètre', skill: 'Traduire une liaison par un déterminant nul',
      statement: r`Dans $\mathbb{R}^3$, soit $u = ${vec(u)}$, $v = ${vec(v)}$ et $w = ${vec(ww)}$, où $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la famille $(u, v, w)$ est-elle liée ?**`,
      answer: String(w[k]), placeholder: 'Un entier',
      hint1: 'Trois vecteurs de $\\mathbb{R}^3$ sont liés si et seulement si leur déterminant est nul.', hint2: 'Développe le déterminant selon la ligne qui contient $t$ : tu obtiens une équation du premier degré.',
      solution: r`La famille est liée si et seulement si $${vmat(M)} = 0$.

En développant selon la ligne qui contient $t$, on trouve $\det(u, v, w) = ${lin([c, -c * w[k]], ['t', ''])}$.

Ce déterminant est nul si et seulement si $t = ${w[k]}$.

**Contrôle.** Pour cette valeur, $w = ${lin([a, b], ['u', 'v'])}$.`
    });
  };

  const detErreur = () => {
    const a = rnd(-2, 3, [0]), b = rnd(-2, 3), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0, 1]), d = rnd(-3, 3, [0, 1, -1]), e = rnd(-3, 4), f = pick([1, -1]); let g = rnd(-3, 4, [0]);
    if (d * g - e * f === 0) g += f * d > 0 ? 1 : -1;
    const k = d * f, bad = rnd(1, 4), det3 = (M) => M[0][0] * (M[1][1] * M[2][2] - M[1][2] * M[2][1]) - M[0][1] * (M[1][0] * M[2][2] - M[1][2] * M[2][0]) + M[0][2] * (M[1][0] * M[2][1] - M[1][1] * M[2][0]);
    const M = [[1, a, b], [p, d + p * a, e + p * b], [q, f + q * a, g + q * b]];
    const op = (i, c, j) => r`L_${i} \leftarrow ${lin([1, -c], [`L_${i}`, `L_${j}`])}`;
    const g1 = bad === 1 ? g + 2 * q * b || g + 2 : g, U = [[1, a, b], [0, d, e], [0, f, g1]];
    const s = bad === 2 ? '' : '-', V = [[1, a, b], [0, f, g1], [0, d, e]];
    const z = e - k * g1, z1 = bad === 3 ? e + k * g1 : z, W = [[1, a, b], [0, f, g1], [0, 0, z1]];
    const fin = f * z1 * (s ? -1 : 1), aff = bad === 4 ? -fin : fin, vrai = det3(M);
    if (bad === 1 ? g1 === g || det3(U) === vrai : bad === 3 ? !g1 || z1 === z : !z) return detErreur();
    const sf = bad === 4 ? '' : s;
    return G._errorQuestion({
      sujet: 'calcul d\'un déterminant par le pivot', competence: 'Contrôler l\'effet de chaque opération sur le déterminant',
      intro: r`Un étudiant calcule le déterminant de $M = ${mat(M)}$.`,
      lignes: [
        r`$\det(M) = ${vmat(U)}$, avec $${op(2, p, 1)}$ et $${op(3, q, 1)}$.`,
        r`$\det(M) = ${s}${vmat(V)}$, avec $L_2 \leftrightarrow L_3$.`,
        r`$\det(M) = ${s}${vmat(W)}$, avec $${op(3, k, 2)}$.`,
        r`$\det(M) = ${sf}(1 \times ${par(f)} \times ${par(z1)}) = ${aff}$.`
      ],
      fausse: bad,
      pourquoi: [r`Le dernier coefficient de la ligne $3$ est faux : $${g + q * b} - ${par(q)} \times ${par(b)} = ${g}$, et non $${g1}$.`, r`Échanger deux lignes multiplie le déterminant par $-1$ : il manque un signe.`, r`Le dernier coefficient est faux : $${e} - ${par(k)} \times ${par(g1)} = ${z}$, et non $${z1}$.`, r`Le signe placé devant le déterminant à la ligne précédente a été oublié.`][bad - 1],
      correction: r`Avec les mêmes opérations, sans erreur :
$$\det(M) = -${vmat([[1, a, b], [0, f, g], [0, 0, e - k * g]])} = -(1 \times ${par(f)} \times ${par(e - k * g)}) = ${vrai}.$$`,
      indice: 'Refais chaque opération coefficient par coefficient, puis demande-toi si elle change le déterminant.', indice2: 'Ajouter à une ligne un multiple d\'une autre ne change rien ; échanger deux lignes change le signe.'
    }, 'L2-DET', 3);
  };

  const detTri = () => {
    const [x, y] = pick([[1, 2], [1, 3], [2, 3], [-1, 2], [1, 4], [-1, 3], [-2, 1], [2, 2], [3, 3], [-1, -2]]), a = x + y, q = x * y, b = pick([1, -1, 2, -2].filter((k) => q % k === 0)), c = q / b, n = rnd(4, 5);
    const D = [1, a]; for (let i = 2; i <= n; i++) D[i] = a * D[i - 1] - q * D[i - 2];
    const T4 = r`\begin{vmatrix} ${a} & ${b} & 0 & \cdots & 0 \\ ${c} & ${a} & ${b} & \ddots & \vdots \\ 0 & ${c} & ${a} & \ddots & 0 \\ \vdots & \ddots & \ddots & \ddots & ${b} \\ 0 & \cdots & 0 & ${c} & ${a} \end{vmatrix}`;
    return exo({
      title: 'Déterminant tridiagonal par récurrence', skill: 'Établir une récurrence sur la taille',
      statement: r`Soit $D_n$ le déterminant de taille $n$ suivant : $${a}$ sur la diagonale, $${b}$ juste au-dessus, $${c}$ juste au-dessous et $0$ ailleurs.
$$D_n = ${T4}$$

**Calculer $D_{${n}}$.**`,
      answer: String(D[n]), placeholder: 'Un entier',
      hint1: r`Développe selon la première colonne : tu dois trouver une relation entre $D_n$, $D_{n-1}$ et $D_{n-2}$.`, hint2: r`$D_n = ${lin([a], ['D_{n-1}'])} - ${par(c)} \times ${par(b)}\,D_{n-2}$, avec $D_1 = ${a}$ et $D_2 = ${D[2]}$.`,
      solution: r`On développe selon la première colonne. Le coefficient $${a}$ donne $${lin([a], ['D_{n-1}'])}$. Le coefficient $${c}$, en position $(2, 1)$, a un signe $-$ ; son mineur, développé selon sa première ligne, vaut $${lin([b], ['D_{n-2}'])}$. Donc, pour $n \ge 3$ :
$$D_n = ${lin([a, -q], ['D_{n-1}', 'D_{n-2}'])}.$$

$D_1 = ${a}$ et $D_2 = ${par(a)}^2 - ${par(b)} \times ${par(c)} = ${D[2]}$. Puis ${D.slice(3).map((d, i) => `$D_${i + 3} = ${d}$`).join(', ')}.`
    });
  };

  const detPoly = (inverse) => {
    const be = rnd(-3, 3, [0]), ga = rnd(-4, 4, [0]);
    let al; do { al = rnd(-5, 5, [0]); } while (al + be === 0 || al + 2 * be === 0);
    const d = al * (al + be) * (al + 2 * be), A = inverse ? r`\alpha` : null, form = `(${lin([be, ga], ['X', ''])})P'`;
    const M = [[inverse ? A : al, ga, 0], [0, inverse ? r`\alpha ${pm(be)}` : al + be, 2 * ga], [0, 0, inverse ? r`\alpha ${pm(2 * be)}` : al + 2 * be]];
    const U = (P) => (inverse ? r`\alpha P + ${form}` : `${lin([al], ['P'])} + ${form}`);
    const detail = r`On calcule les images de la base $(1, X, X^2)$, avec $P' = 0$, $1$ et $2X$. On les écrit en colonnes :
$$${mat(M)}.$$

Par exemple, l'image de $X^2$ est $${inverse ? r`(\alpha ${pm(2 * be)})X^2 ${pm(2 * ga)}X` : lin([al + 2 * be, 2 * ga], ['X^2', 'X'])}$. La matrice est triangulaire : son déterminant est le produit des coefficients diagonaux.`;
    if (inverse) {
      const sol = [0, -be, -2 * be].sort((x, y) => x - y);
      return exo({
        title: 'Endomorphisme de polynômes non bijectif', skill: 'Trouver les paramètres qui annulent un déterminant',
        statement: r`Pour $\alpha \in \mathbb{R}$, soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = ${U()}$.

**Pour quelles valeurs de $\alpha$ l'endomorphisme $u$ n'est-il pas bijectif ?**

*Il y en a trois : les écrire dans l'ordre croissant, par exemple (-1 ; 0 ; 4).*`,
        answer: rep(sol), placeholder: '(a ; b ; c)',
        hint1: 'Écris la matrice de $u$ dans la base $(1, X, X^2)$.', hint2: 'La matrice est triangulaire : $u$ est bijectif si et seulement si aucun coefficient diagonal n\'est nul.',
        solution: r`${detail}

$\det(u) = \alpha(\alpha ${pm(be)})(\alpha ${pm(2 * be)})$. Il est nul pour $\alpha = 0$, $\alpha = ${-be}$ et $\alpha = ${-2 * be}$.

Dans l'ordre croissant : $${cpl(sol)}$.`
      });
    }
    return exo({
      title: 'Déterminant d\'un endomorphisme de polynômes', skill: 'Calculer le déterminant d\'un endomorphisme dans une base',
      statement: r`Soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = ${U()}$.

**Que vaut $\det(u)$ ?**`,
      answer: String(d), placeholder: 'Un entier',
      hint1: 'Choisis une base simple de $\\mathbb{R}_2[X]$ et calcule l\'image de chacun de ses vecteurs.', hint2: 'Dans la base $(1, X, X^2)$, la matrice de $u$ est triangulaire.',
      solution: r`${detail}

$\det(u) = ${par(al)} \times ${par(al + be)} \times ${par(al + 2 * be)} = ${d}$. Il n'est pas nul : $u$ est bijectif.`
    });
  };
  const detPolyNombre = () => detPoly(false), detPolyInverse = () => detPoly(true);

  const detSysteme = () => {
    const k = rnd(2, 6), a = rnd(1, 4), e = pick([1, -1]), c = e * k * a;
    return exo({
      title: 'Discuter un système selon un paramètre', skill: 'Traiter à part les valeurs qui annulent le déterminant',
      statement: r`Pour $m \in \mathbb{R}$, on considère le système
$$\begin{cases} x + my = ${a} \\ mx + ${k * k}y = ${c} \end{cases}$$

Pour deux valeurs de $m$, il n'a pas une solution unique. Pour l'une, notée $m_1$, il a **une infinité** de solutions. Pour l'autre, notée $m_2$, il n'en a **aucune**.

**Donner $(m_1 ; m_2)$.**`,
      answer: rep([e * k, -e * k]), placeholder: '(m₁ ; m₂)',
      hint1: 'Calcule le déterminant du système et cherche les valeurs de $m$ qui l\'annulent.', hint2: 'Pour chacune de ces deux valeurs, multiplie la première équation par $m$ et compare-la à la seconde.',
      solution: r`Le déterminant est $${k * k} - m^2 = (${k} - m)(${k} + m)$. Il est nul pour $m = ${k}$ et $m = ${-k}$. Pour toute autre valeur, la solution est unique.

On multiplie la première équation par $m$ : $mx + m^2y = ${lin([a], ['m'])}$, avec $m^2 = ${k * k}$. Les deux membres de gauche sont alors les mêmes. Il reste à comparer $${lin([a], ['m'])}$ et $${c}$.

• Si $m = ${e * k}$ : $${lin([a], ['m'])} = ${c}$. Les deux équations sont équivalentes, il y a une infinité de solutions.

• Si $m = ${-e * k}$ : $${lin([a], ['m'])} = ${-c} \neq ${c}$. Les deux équations sont incompatibles, il n'y a aucune solution.

Donc $(m_1 ; m_2) = ${cpl([e * k, -e * k])}$.`
    });
  };

  const DET_VRAI = [
    propo(r`Si $A^2 = I_n$, alors $\det(A) = 1$ ou $\det(A) = -1$.`, true, r`$\det(A)^2 = \det(A^2) = \det(I_n) = 1$.`),
    propo(r`Si les colonnes de $A$ sont liées, alors $\det(A) = 0$.`, true, r`Une forme alternée est nulle sur toute famille liée.`),
    propo(r`Deux matrices semblables ont le même déterminant.`, true, r`$\det(P^{-1}AP) = \det(P)^{-1}\det(A)\det(P) = \det(A)$.`),
    propo(r`Si $A$ est à coefficients entiers et si $\det(A) = 1$, alors $A^{-1}$ est à coefficients entiers.`, true, r`$A^{-1} = \,{}^t\text{Com}(A)$, et les cofacteurs sont des déterminants de matrices d'entiers.`),
    propo(r`$\det(AB) = \det(BA)$.`, true, r`Les deux sont égaux à $\det(A)\det(B)$, même si $AB \neq BA$.`)
  ];
  const DET_FAUX = [
    propo(r`$\det(A + B) = \det(A) + \det(B)$.`, false, r`Avec $A = B = I_2$, on trouve $4$ d'un côté et $2$ de l'autre.`),
    propo(r`$\det(-A) = -\det(A)$, quelle que soit la taille $n$.`, false, r`$\det(-A) = (-1)^n\det(A)$. Pour $n = 2$, $\det(-I_2) = 1$.`),
    propo(r`Si $\det(A) = \det(B)$, alors $A$ et $B$ sont semblables.`, false, r`$I_2$ et $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ ont le même déterminant. Or seule $I_2$ est semblable à $I_2$.`),
    propo(r`Remplacer la ligne $L_1$ par $2L_1 + L_2$ ne change pas le déterminant.`, false, r`Cette opération le multiplie par $2$. Seule $L_1 \leftarrow L_1 + \beta L_2$ le laisse inchangé.`),
    propo(r`Si tous les coefficients de $A$ sont non nuls, alors $\det(A) \neq 0$.`, false, r`La matrice dont tous les coefficients valent $1$ a des colonnes égales : son déterminant est nul.`)
  ];
  const detJuger = () => juger({
    titre: 'Déterminants : juger des affirmations', competence: 'Distinguer les règles vraies des fausses analogies', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{R})$.`,
    vrai: DET_VRAI, faux: DET_FAUX, indice: r`Teste chaque affirmation sur $I_2$ et sur de petites matrices avant de la croire.`, indice2: r`Le déterminant est multiplicatif, mais il n'est pas additif, et $\det(\lambda A) = \lambda^n\det(A)$.`
  });

  const detOrdre = () => pick([
    () => preuve('échanger deux vecteurs change le signe', r`Soit $\varphi$ une forme bilinéaire alternée sur $E$. On veut démontrer que $\varphi(y, x) = -\varphi(x, y)$ pour tous $x, y \in E$.`, [
      r`Les deux vecteurs de $(x + y, x + y)$ sont égaux et $\varphi$ est alternée : $\varphi(x + y, x + y) = 0$.`,
      r`On développe ce premier membre par linéarité : $\varphi(x, x) + \varphi(x, y) + \varphi(y, x) + \varphi(y, y) = 0$.`,
      r`Dans cette somme de quatre termes, $\varphi(x, x)$ et $\varphi(y, y)$ sont nuls : il reste $\varphi(x, y) + \varphi(y, x) = 0$.`,
      r`On isole le second terme : $\varphi(y, x) = -\varphi(x, y)$.`
    ], r`Appliquer l'hypothèse à $x + y$, puis développer : la même idée sert pour les formes quadratiques et la polarisation.`),
    () => preuve('formules de Cramer', r`Soit $A$ inversible, de colonnes $C_1, \dots, C_n$, et $X$ la solution de $AX = B$. On note $A_i$ la matrice $A$ dont la colonne $i$ est remplacée par $B$. On veut démontrer que $x_i = \dfrac{\det(A_i)}{\det(A)}$.`, [
      r`L'égalité $AX = B$ s'écrit avec les colonnes : $B = x_1C_1 + \dots + x_nC_n$.`,
      r`On remplace $B$ par cette somme dans la colonne $i$ de $A_i$ : $\det(A_i) = \det(C_1, \dots, \sum_j x_jC_j, \dots, C_n)$.`,
      r`On sort la somme par linéarité : $\det(A_i)$ est la somme des $x_j \det(C_1, \dots, C_j, \dots, C_n)$, où $C_j$ est en position $i$.`,
      r`Dans cette dernière somme, un terme avec $j \neq i$ contient deux fois la colonne $C_j$ : il est nul. Il reste $\det(A_i) = x_i\det(A)$.`,
      r`$A$ est inversible, donc $\det(A) \neq 0$ : on divise et on obtient la formule.`
    ], r`Une combinaison linéaire placée dans une colonne se développe, et tous les termes qui répètent une colonne disparaissent.`),
    () => preuve('matrice antisymétrique de taille impaire', r`Soit $n$ un entier impair et $A \in \mathcal{M}_n(\mathbb{R})$ telle que $\,{}^tA = -A$. On veut démontrer que $A$ n'est pas inversible.`, [
      r`Par hypothèse $\,{}^tA = -A$, donc ces deux matrices ont le même déterminant : $\det(\,{}^tA) = \det(-A)$.`,
      r`À gauche, la transposée ne change pas le déterminant. À droite, on sort $-1$ de chacune des $n$ colonnes : $\det(A) = (-1)^n\det(A)$.`,
      r`Comme $n$ est impair, $(-1)^n = -1$, et l'égalité devient $\det(A) = -\det(A)$.`,
      r`Donc $2\det(A) = 0$, puis $\det(A) = 0$ : la matrice $A$ n'est pas inversible.`
    ], r`L'hypothèse « impair » est indispensable : $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ est antisymétrique et inversible.`),
    () => preuve('un déterminant non nul pour une matrice inversible', r`Soit $A \in \mathcal{M}_n(\mathbb{K})$ inversible. On veut démontrer que $\det(A) \neq 0$ et que $\det(A^{-1}) = \dfrac{1}{\det(A)}$.`, [
      r`$A$ est inversible, donc il existe une matrice $A^{-1}$ telle que $AA^{-1} = I_n$.`,
      r`On prend le déterminant des deux membres de cette égalité : $\det(AA^{-1}) = \det(I_n) = 1$.`,
      r`Le déterminant d'un produit est le produit des déterminants : $\det(A)\det(A^{-1}) = 1$.`,
      r`Un produit égal à $1$ n'a pas de facteur nul, donc $\det(A) \neq 0$ et on peut diviser : $\det(A^{-1}) = \dfrac{1}{\det(A)}$.`
    ], r`On traduit l'hypothèse par une égalité de matrices, puis on prend le déterminant des deux membres.`)
  ])();

  // ===================================================================== L2-RED1 : valeurs propres, diagonalisation
  /** Matrice 2 × 2 entière de valeurs propres a et b, vecteurs propres (1 ; p) et (q ; pq + 1) : déterminant de P égal à 1 */
  const red1 = (a, b) => {
    const p = rnd(-2, 2), q = rnd(-2, 2, [0]), u = [1, p], v = [q, p * q + 1];
    // A = P diag(a, b) P^{-1}, P = (u v), P^{-1} = ((v2, -v1), (-u2, u1))
    const A = [[a * u[0] * v[1] - b * v[0] * u[1], -a * u[0] * v[0] + b * v[0] * u[0]], [a * u[1] * v[1] - b * v[1] * u[1], -a * u[1] * v[0] + b * v[1] * u[0]]];
    return { A, u, v, a, b };
  };

  const vecteursPropres = () => {
    const a = rnd(-3, 4), b = rnd(-3, 4, [a]), d = red1(a, b), k = rnd(1, 3), fois = (v, c) => v.map((x) => x * c);
    const bons = melange([[d.u, a], [fois(d.u, pick([-1, 2, -2])), a], [d.v, b], [fois(d.v, pick([-1, 2, 3])), b]]).slice(0, k);
    const mauvais = [];
    while (mauvais.length < 4 - k) {
      const w = !mauvais.length && Math.random() < 0.25 ? [0, 0] : [rnd(-3, 3), rnd(-3, 3)], y = img(d.A, w);
      if ((w[0] || w[1]) && colinS(w, y)) continue;
      if (!mauvais.some((m) => m[0] === w[0] && m[1] === w[1])) mauvais.push(w);
    }
    return G._multiQuestion({
      titre: 'Reconnaître les vecteurs propres', competence: 'Appliquer la définition d\'un vecteur propre',
      sujet: r`Soit $A = ${mat(d.A)}$. On cherche les vecteurs propres de $A$ parmi les vecteurs suivants.`,
      propositions: bons.map(([x, l]) => propo(`$${col(x)}$`, true, r`Son image est $${col(img(d.A, x))}$, c'est-à-dire $${par(l)}$ fois ce vecteur : la valeur propre est $${l}$.`))
        .concat(mauvais.map((x) => propo(`$${col(x)}$`, false, x[0] || x[1] ? r`Son image est $${col(img(d.A, x))}$, qui ne lui est pas colinéaire.` : 'Un vecteur propre est non nul par définition.'))),
      indice: r`Calcule $Ax$ pour chaque vecteur $x$ et regarde si le résultat est colinéaire à $x$.`, indice2: r`Il faut $x \neq 0$ et $Ax = \lambda x$ : le même nombre $\lambda$ doit convenir pour les deux coordonnées.`
    });
  };

  const autreValeur = () => {
    let a, b, d;
    do { a = rnd(-5, 6); b = rnd(-5, 6, [a]); d = red1(a, b); } while (!d.A[1][1]);
    const tr = a + b;
    return exo({
      title: 'Seconde valeur propre avec la trace', skill: 'Utiliser le lien entre trace et valeurs propres',
      statement: r`La matrice $A = ${mat(d.A)}$ a pour valeur propre $${a}$.

**Quelle est l'autre valeur propre ?**`,
      answer: String(b), placeholder: 'Un entier',
      hint1: 'Il n\'est pas nécessaire de calculer le polynôme caractéristique.', hint2: r`La somme des deux valeurs propres est égale à la trace de $A$.`,
      solution: r`$\text{tr}(A) = ${d.A[0][0]} ${pm(d.A[1][1])} = ${tr}$. La somme des valeurs propres est donc $${tr}$.

L'autre valeur propre est $${tr} - ${par(a)} = ${b}$.

**Contrôle.** $\det(A) = ${a * b}$ est bien le produit $${par(a)} \times ${par(b)}$.`
    });
  };

  const parametreValeur = () => {
    let a, l, b, c;
    do { a = rnd(-4, 5); l = rnd(-4, 5, [a]); b = rnd(-4, 5, [0]); c = rnd(-4, 5, [0]); } while (b * c % (l - a) || Math.abs(l - b * c / (l - a)) > 12);
    const t = l - b * c / (l - a);
    return exo({
      title: 'Paramètre pour une valeur propre donnée', skill: 'Traduire « être valeur propre » par un déterminant nul',
      statement: r`Soit $A = ${mat([[a, b], [c, 't']])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ le nombre $${l}$ est-il une valeur propre de $A$ ?**`,
      answer: String(t), placeholder: 'Un entier',
      hint1: r`$\lambda$ est une valeur propre si et seulement si $\det(A - \lambda I_2) = 0$.`, hint2: r`Retire $${l}$ aux deux coefficients diagonaux, puis écris que le déterminant est nul : c'est une équation du premier degré en $t$.`,
      solution: r`$${moinsId('A', l, 2)} = ${mat([[a - l, b], [c, lin([1, -l], ['t', ''])]])}$. On écrit que son déterminant est nul :
$$${par(a - l)}(${lin([1, -l], ['t', ''])}) - ${par(b)} \times ${par(c)} = 0.$$

Donc $${lin([1, -l], ['t', ''])} = \dfrac{${b * c}}{${a - l}} = ${b * c / (a - l)}$, et $t = ${t}$.

**Contrôle.** Pour $t = ${t}$, la trace vaut $${a + t}$ : l'autre valeur propre est $${a + t - l}$, et leur produit $${l * (a + t - l)}$ est bien $\det(A)$.`
    });
  };

  const figurePropre = () => {
    const petits = []; for (let x = -2; x <= 2; x++) for (let y = -2; y <= 2; y++) if (x || y) petits.push([x, y]);
    let A, ok, ko, l;
    for (;;) {
      A = [[rnd(-2, 3), rnd(-2, 3)], [rnd(-2, 3), rnd(-2, 3)]];
      const v = petits.map((x) => [x, img(A, x)]).filter(([, y]) => Math.max(...y.map(Math.abs)) <= 3 && (y[0] || y[1])), propres = v.filter(([x, y]) => colinS(x, y));
      if (!propres.length) continue;
      ok = pick(propres); const i = ok[0][0] ? 0 : 1; l = ok[1][i] / ok[0][i];
      ko = melange(v.filter(([x, y]) => !colinS(x, y) && !colinS(x, ok[0]))).slice(0, 2);
      if (l === 1 || !Number.isInteger(l) || ko.length < 2 || colinS(ko[0][0], ko[1][0])) continue;
      break;
    }
    const trio = melange([ok, ...ko]), u = 19; let body = '', w = 0, h = 0;
    trio.forEach(([x, y], i) => {
      const P = plan(-3, 3, -3, 3, u, 14 + i * 146, 26);
      body += P.body + T(P.X(0), 16, 'ABC'[i], { s: 15 }) + fleche(P.X(0), P.Y(0), P.X(y[0]), P.Y(y[1]), RED, 2.2) + fleche(P.X(0), P.Y(0), P.X(x[0]), P.Y(x[1]), BLUE, 3.4);
      w = P.X(3) + 14; h = P.Y(-3) + 12;
    });
    const L3 = 'ABC'[trio.indexOf(ok)], [x, y] = ok;
    return exo({
      title: 'Lire une valeur propre sur une figure', skill: 'Reconnaître un vecteur qui garde sa direction',
      statement: r`Soit $f$ un endomorphisme du plan. Sur chaque quadrillage, le vecteur bleu (trait épais) est un vecteur $x$ et le vecteur rouge (trait fin) est son image $f(x)$.${svg(w, h, 'Trois quadrillages d\'unité 1. ' + trio.map(([a, b], i) => `En ${'ABC'[i]}, le vecteur bleu va de l'origine au point ${vec(a)} et son image rouge va de l'origine au point ${vec(b)}.`).join(' '), body)}Un seul des trois vecteurs bleus est un vecteur propre de $f$. **À quelle valeur propre est-il associé ?**`,
      answer: String(l), placeholder: 'Un entier relatif',
      hint1: 'Cherche le quadrillage où les deux flèches sont portées par la même droite.', hint2: 'La valeur propre est le nombre qui multiplie le vecteur bleu pour donner le rouge : elle est négative si les sens sont opposés.',
      solution: r`Dans le quadrillage ${L3}, les deux vecteurs sont portés par la même droite : $x = ${vec(x)}$ et $f(x) = ${vec(y)}$.

On a $${vec(y)} = ${par(l)}\,${vec(x)}$, donc $x$ est un vecteur propre associé à la valeur propre $${l}$.

Dans les deux autres quadrillages, la direction change : ces vecteurs ne sont pas propres.`
    });
  };

  const rangDiag = () => {
    const [l, m] = [rnd(-4, 5), rnd(-4, 5)], p = rnd(2, 4), q = rnd(1, 3);
    if (l === m) return rangDiag();
    return exo({
      title: 'Rang imposé par la diagonalisabilité', skill: 'Relier multiplicité, dimension et rang',
      statement: r`Soit $A \in \mathcal{M}_{${p + q}}(\mathbb{R})$ une matrice **diagonalisable**, de polynôme caractéristique $\chi_A = ${fac(l)}^${p}${fac(m)}${q > 1 ? `^${q}` : ''}$.

**Quel est le rang de $${moinsId('A', l, p + q)}$ ?**`,
      answer: String(q), placeholder: 'Un entier',
      hint1: r`Quelle est la dimension du sous-espace propre $E_{${l}}$ quand $A$ est diagonalisable ?`, hint2: r`Le théorème du rang donne $\text{rg}(A - \lambda I_n) = n - \dim E_\lambda$.`,
      solution: r`$A$ est diagonalisable : la dimension de chaque sous-espace propre est égale à la multiplicité de la valeur propre. Donc $\dim E_{${l}} = ${p}$.

Or $E_{${l}} = \text{Ker}(${moinsId('A', l, p + q)})$. D'après le théorème du rang, $\text{rg}(${moinsId('A', l, p + q)}) = ${p + q} - ${p} = ${q}$.

Sans l'hypothèse « diagonalisable », on saurait seulement que ce rang est au moins $${q}$.`
    });
  };

  const diagParam = () => {
    let l, m, a, c;
    do { l = rnd(-3, 4); m = rnd(-3, 4, [l]); a = rnd(-4, 4, [0]); c = rnd(-4, 4, [0]); } while (a * c % (m - l));
    const t = a * c / (m - l);
    return exo({
      title: 'Diagonalisable selon un paramètre', skill: 'Choisir un paramètre pour que les multiplicités soient égales',
      statement: r`Soit $A = ${mat([[l, a, 't'], [0, m, c], [0, 0, l]])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la matrice $A$ est-elle diagonalisable ?**`,
      answer: String(t), placeholder: 'Un entier',
      hint1: 'Les valeurs propres se lisent sur la diagonale. Laquelle est double ?', hint2: r`Il faut $\dim E_{${l}} = 2$, c'est-à-dire que $${moinsId('A', l, 3)}$ soit de rang $1$.`,
      solution: r`$A$ est triangulaire : $\chi_A = ${fac(l)}^2${fac(m)}$, qui est scindé. La valeur propre $${m}$ est simple : rien à vérifier. Pour $${l}$, il faut $\dim E_{${l}} = 2$.

$${moinsId('A', l, 3)} = ${mat([[0, a, 't'], [0, m - l, c], [0, 0, 0]])}$ doit être de rang $1$ : ses deux premières lignes doivent être proportionnelles. Cela s'écrit
$$${par(a)} \times ${par(c)} - ${par(m - l)}\,t = 0, \quad \text{donc} \quad t = ${t}.$$

Pour toute autre valeur de $t$, le rang est $2$, $\dim E_{${l}} = 1$ et $A$ n'est pas diagonalisable.`
    });
  };

  const CRITERES = [
    r`Oui : $\chi_A$ a trois racines réelles distinctes.`,
    r`Oui : $\chi_A$ est scindé et la valeur propre double a un sous-espace propre de dimension $2$.`,
    r`Non : $\chi_A$ est scindé, mais la valeur propre double a un sous-espace propre de dimension $1$.`,
    r`Non : $\chi_A$ n'est pas scindé sur $\mathbb{R}$.`
  ];
  const critere = () => {
    const cas = rnd(0, 3), [a, b, c] = melange([-3, -2, -1, 0, 1, 2, 3, 4]).slice(0, 3), s = rnd(1, 2), N = [[[a, 0, 0], [0, b, 0], [0, 0, c]], [[a, 0, 0], [0, a, 0], [0, 0, b]], [[a, 1, 0], [0, a, 0], [0, 0, b]], [[a, -s, 0], [s, a, 0], [0, 0, b]]][cas];
    let A; do { const P = pass3(); A = pdt(pdt(P, N), inv3(P)); } while (grand(A) > 9 || A.flat().filter((x) => !x).length > 4);
    const chi = [`${fac(a)}${fac(b)}${fac(c)}`, `${fac(a)}^2${fac(b)}`, `${fac(a)}^2${fac(b)}`, `${a ? `\\left(${fac(a)}^2 + ${s * s}\\right)` : `(X^2 + ${s * s})`}${fac(b)}`][cas];
    const B = A.map((l, i) => l.map((x, j) => x - (i === j ? a : 0)));
    const suite = [
      r`Les trois racines sont réelles et distinctes : c'est suffisant, il n'y a aucun sous-espace propre à calculer.`,
      r`Il faut étudier la racine double $${a}$ : $${moinsId('A', a, 3)} = ${mat(B)}$ est de rang $1$ (toutes ses lignes sont proportionnelles). Donc $\dim E_{${a}} = 3 - 1 = 2$ : c'est la multiplicité.`,
      r`Il faut étudier la racine double $${a}$ : $${moinsId('A', a, 3)} = ${mat(B)}$ est de rang $2$. Donc $\dim E_{${a}} = 3 - 2 = 1 < 2$.`,
      r`Le facteur du second degré est toujours strictement positif : il n'a pas de racine réelle. La matrice serait diagonalisable sur $\mathbb{C}$, mais pas sur $\mathbb{R}$.`
    ][cas];
    return qcm({
      title: 'Choisir le bon critère de diagonalisabilité', skill: 'Justifier qu\'une matrice est diagonalisable ou non',
      statement: r`Soit $A = ${mat(A)}$. On donne $\chi_A = ${chi}$.

**$A$ est-elle diagonalisable sur $\mathbb{R}$, et pour quelle raison ?**`,
      options: [CRITERES[cas], ...CRITERES.filter((_, i) => i !== cas)],
      explanations: ['', ...[
        cas === 3 ? r`Le facteur du second degré est toujours strictement positif : $\chi_A$ n'a pas trois racines réelles.` : r`Un des facteurs de $\chi_A$ est au carré : $\chi_A$ n'a que deux racines distinctes.`,
        [r`Aucun facteur de $\chi_A$ n'est au carré : il n'y a pas de valeur propre double.`, '', r`Calcule le rang de $${moinsId('A', a, 3)}$ : la dimension du sous-espace propre est $3$ moins ce rang. Trouves-tu $2$ ?`, r`Une valeur propre double viendrait d'un facteur du premier degré au carré. Le premier facteur a-t-il une racine réelle ?`][cas],
        [r`Aucun facteur de $\chi_A$ n'est au carré : il n'y a pas de valeur propre double.`, r`Calcule le rang de $${moinsId('A', a, 3)}$ : la dimension du sous-espace propre est $3$ moins ce rang. Trouves-tu $1$ ?`, '', r`Une valeur propre double viendrait d'un facteur du premier degré au carré. Le premier facteur a-t-il une racine réelle ?`][cas],
        r`$\chi_A$ est écrit comme un produit de facteurs du premier degré : toutes ses racines sont réelles.`
      ].filter((_, i) => i !== cas)],
      hint1: r`Lis d'abord $\chi_A$ : est-il scindé sur $\mathbb{R}$ ? A-t-il une racine multiple ?`, hint2: r`S'il y a une racine double $\lambda$, tout dépend du rang de $A - \lambda I_3$.`,
      solution: r`On part de $\chi_A = ${chi}$.

${suite}

Conclusion : $A$ ${cas < 2 ? 'est' : 'n\'est pas'} diagonalisable sur $\mathbb{R}$.`
    });
  };

  const polyEndo = () => {
    const a = pick([1, 1, 2, -1, -2, 3]), g = rnd(-4, 4, [0]), b = rnd(-4, 4), vp = [b, b + a, b + 2 * a].sort((x, y) => x - y);
    const f = `${a === 1 || a === -1 ? (a < 0 ? '-' : '') : a}`;
    return exo({
      title: 'Valeurs propres d\'un endomorphisme de polynômes', skill: 'Chercher des valeurs propres avec une matrice triangulaire',
      statement: r`Soit $u$ l'endomorphisme de $\mathbb{R}_2[X]$ défini par $u(P) = (${lin([a, g], ['X', ''])})P'${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}P` : ''}$.

**Quelles sont ses trois valeurs propres ?**

*Les écrire dans l'ordre croissant, par exemple (-1 ; 0 ; 4).*`,
      answer: rep(vp), placeholder: '(a ; b ; c)',
      hint1: 'Calcule $u(1)$, $u(X)$ et $u(X^2)$, puis écris la matrice de $u$ dans cette base.', hint2: 'Cette matrice est triangulaire : ses valeurs propres se lisent sur la diagonale.',
      solution: r`$u(1) = ${b}$, $u(X) = ${lin([b + a, g], ['X', ''])}$ et $u(X^2) = ${lin([b + 2 * a, 2 * g], ['X^2', 'X'])}$.

Dans la base $(1, X, X^2)$, la matrice de $u$ est
$$${mat([[b, g, 0], [0, b + a, 2 * g], [0, 0, b + 2 * a]])}.$$

Elle est triangulaire : les valeurs propres sont $${vp[0]}$, $${vp[1]}$ et $${vp[2]}$. Elles sont distinctes, donc $u$ est diagonalisable.`
    });
  };

  const RED1_VRAI = [
    propo(r`Si $\chi_A$ a $n$ racines distinctes dans $\mathbb{K}$, alors $A$ est diagonalisable.`, true, r`Chaque sous-espace propre est de dimension au moins $1$ : la somme des dimensions vaut $n$.`),
    propo(r`$0$ est une valeur propre de $A$ si et seulement si $A$ n'est pas inversible.`, true, r`$0$ est valeur propre si et seulement si $\det(A) = 0$.`),
    propo(r`Si $A$ est diagonalisable, alors $A^2$ est diagonalisable.`, true, r`Si $A = PDP^{-1}$, alors $A^2 = PD^2P^{-1}$ et $D^2$ est diagonale.`),
    propo(r`Deux matrices semblables ont le même polynôme caractéristique.`, true, r`$\det(XI_n - P^{-1}AP) = \det(P^{-1}(XI_n - A)P) = \det(XI_n - A)$.`),
    propo(r`Le spectre d'une matrice triangulaire est l'ensemble de ses coefficients diagonaux.`, true, r`$XI_n - A$ est triangulaire : son déterminant est le produit de ses coefficients diagonaux.`)
  ];
  const RED1_FAUX = [
    propo(r`Si $A$ est diagonalisable, alors $\chi_A$ a $n$ racines distinctes.`, false, r`$I_2$ est diagonale et $\chi_{I_2} = (X - 1)^2$ n'a qu'une racine.`),
    propo(r`Si $\chi_A$ est scindé, alors $A$ est diagonalisable.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour polynôme caractéristique $(X - 1)^2$, mais $\dim E_1 = 1$.`),
    propo(r`La somme de deux matrices diagonalisables est diagonalisable.`, false, r`$\begin{pmatrix} 0 & 1 \\ 0 & 1 \end{pmatrix} + \begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ n'est pas diagonalisable.`),
    propo(r`Le vecteur nul est un vecteur propre associé à toute valeur propre.`, false, r`Un vecteur propre est non nul par définition.`),
    propo(r`Toute matrice réelle a au moins une valeur propre réelle.`, false, r`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ a pour polynôme caractéristique $X^2 + 1$, sans racine réelle.`)
  ];
  const jugerRed1 = () => juger({
    titre: 'Diagonalisation : juger des affirmations', competence: 'Connaître les critères de diagonalisabilité et leurs limites', sujet: r`Soit $n \ge 2$ et $A \in \mathcal{M}_n(\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.`,
    vrai: RED1_VRAI, faux: RED1_FAUX, indice: r`Pour chaque affirmation générale, cherche un contre-exemple de taille $2$ avant de croire qu'elle est vraie.`, indice2: r`Pense à $I_2$, à une matrice triangulaire non diagonale et à la rotation d'angle $\frac{\pi}{2}$.`
  });

  const erreurRed1 = () => {
    let a, b, d;
    do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); } while (a + b === 0 || d.A.flat().some((x) => !x) || grand(d.A) > 12);
    const bad = pick([1, 3, 4, 5]), tr = a + b, dt = a * b;
    const faux = (v) => { const L2 = [[v[1], v[0]], [v[0], -v[1]], [v[0], v[1] + 1], [v[0] + 1, v[1]]]; return L2.find((w) => (w[0] || w[1]) && !colinS(w, img(d.A, w))); };
    const u = bad === 3 ? faux(d.u) : d.u, v = bad === 4 ? faux(d.v) : d.v;
    if (colinS(u, v)) return erreurRed1();
    const D = bad === 5 ? [[b, 0], [0, a]] : [[a, 0], [0, b]];
    return G._errorQuestion({
      sujet: 'diagonaliser une matrice de taille 2', competence: 'Contrôler chaque étape d\'une diagonalisation',
      intro: r`Un étudiant diagonalise $A = ${mat(d.A)}$.`,
      lignes: [
        r`$\chi_A = ${lin([1, bad === 1 ? tr : -tr, dt], DEG2)}$.`,
        r`Les valeurs propres de $A$ sont $${a}$ et $${b}$.`,
        r`$${col(u)}$ est un vecteur propre associé à $${a}$.`,
        r`$${col(v)}$ est un vecteur propre associé à $${b}$.`,
        r`Donc $A = PDP^{-1}$, avec $P = ${mat([[u[0], v[0]], [u[1], v[1]]])}$ et $D = ${mat(D)}$.`
      ],
      fausse: bad,
      pourquoi: { 1: r`Le coefficient de $X$ est l'opposé de la trace : $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$, avec $\text{tr}(A) = ${tr}$.`, 3: r`L'image de ce vecteur est $${col(img(d.A, u))}$, qui ne lui est pas colinéaire.`, 4: r`L'image de ce vecteur est $${col(img(d.A, v))}$, qui ne lui est pas colinéaire.`, 5: r`L'ordre des colonnes de $P$ doit être celui des valeurs propres dans $D$. Ici, la première colonne de $P$ est associée à $${a}$.` }[bad],
      correction: r`$\chi_A = ${lin([1, -tr, dt], DEG2)} = ${fac(a)}${fac(b)}$. Des vecteurs propres sont $${col(d.u)}$ pour $${a}$ et $${col(d.v)}$ pour $${b}$. Donc $A = PDP^{-1}$ avec $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$ et $D = ${mat([[a, 0], [0, b]])}$.`,
      indice: 'Vérifie les vecteurs en les multipliant par $A$ : l\'étudiant aurait dû le faire.', indice2: r`Rappels : $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$, et les colonnes de $P$ sont rangées comme les valeurs propres de $D$.`
    }, 'L2-RED1', 3);
  };

  const ordreRed1 = () => pick([
    () => preuve('deux vecteurs propres sont libres', r`On veut démontrer que deux vecteurs propres $x$ et $y$ de $u$, associés à des valeurs propres distinctes $\lambda$ et $\mu$, forment une famille libre.`, [
      r`Soient $a$ et $b$ des scalaires tels que $ax + by = 0_E$.`,
      r`On applique $u$ à cette égalité : $a\lambda x + b\mu y = 0_E$.`,
      r`On retranche $\mu$ fois l'égalité de départ : $a(\lambda - \mu)x = 0_E$.`,
      r`Comme $\lambda \neq \mu$ et $x \neq 0_E$, on en déduit $a = 0$.`,
      r`Il reste $by = 0_E$ avec $y \neq 0_E$, donc $b = 0$ : la famille est libre.`
    ], r`Appliquer $u$, puis combiner les deux égalités pour éliminer un vecteur : c'est l'idée de la récurrence dans le cas général.`),
    () => preuve('matrice à une seule valeur propre', r`On veut démontrer que si $A \in \mathcal{M}_n(\mathbb{K})$ est diagonalisable et a pour seule valeur propre $\lambda$, alors $A = \lambda I_n$.`, [
      r`$A$ est diagonalisable : il existe $P$ inversible et $D$ diagonale telles que $A = PDP^{-1}$.`,
      r`Les coefficients diagonaux de cette matrice $D$ sont des valeurs propres de $A$, donc ils sont tous égaux à $\lambda$.`,
      r`Ainsi $D = \lambda I_n$, et en remplaçant : $A = P(\lambda I_n)P^{-1}$.`,
      r`On sort le scalaire : $A = \lambda PP^{-1} = \lambda I_n$.`
    ], r`Ce résultat donne une preuve rapide de non-diagonalisabilité : une matrice qui n'a qu'une valeur propre et n'est pas un multiple de $I_n$ n'est pas diagonalisable.`),
    () => preuve('la multiplicité géométrique est au plus l\'algébrique', r`Soit $\lambda$ une valeur propre de $u$, de multiplicité $m$ dans $\chi_u$, et $d = \dim E_\lambda$. On veut démontrer que $d \le m$.`, [
      r`On choisit une base $(e_1, \dots, e_d)$ de $E_\lambda$ et on la complète en une base de $E$.`,
      r`Dans cette base de $E$, la matrice de $u$ s'écrit $\begin{pmatrix} \lambda I_d & B \\ 0 & C \end{pmatrix}$, car $u(e_i) = \lambda e_i$ pour $i \le d$.`,
      r`Cette matrice est triangulaire par blocs, donc $\chi_u = (X - \lambda)^d\,\chi_C$.`,
      r`On lit sur cette factorisation que $(X - \lambda)^d$ divise $\chi_u$. L'exposant de $X - \lambda$ dans $\chi_u$ est donc au moins $d$ : $d \le m$.`
    ], r`Compléter une base d'un sous-espace adapté, puis calculer par blocs : ce plan sert dans presque toutes les preuves de réduction.`)
  ])();

  const puissance = () => {
    const a = pick([2, 3, -2]), b = pick([1, -1]), k = rnd(4, 6), s = rnd(1, 3), t = rnd(1, 3), d = red1(a, b);
    const X0 = [s * d.u[0] + t * d.v[0], s * d.u[1] + t * d.v[1]], res = s * a ** k * d.u[0] + t * b ** k * d.v[0];
    return exo({
      title: 'Suite récurrente : calcul par les vecteurs propres', skill: 'Calculer A^k X₀ sans calculer A^k',
      statement: r`Soit $A = ${mat(d.A)}$. On donne deux vecteurs propres de $A$ : $x = ${col(d.u)}$, associé à $${a}$, et $y = ${col(d.v)}$, associé à $${b}$.

La suite $(X_k)$ vérifie $X_{k+1} = AX_k$ et $X_0 = ${col(X0)}$.

**Quelle est la première coordonnée de $X_{${k}}$ ?**`,
      answer: String(res), placeholder: 'Un entier',
      hint1: r`Écris $X_0$ comme combinaison linéaire de $x$ et $y$.`, hint2: r`Si $X_0 = \alpha x + \beta y$, alors $X_k = \alpha\,${par(a)}^k x + \beta\,${par(b)}^k y$.`,
      solution: r`On cherche $\alpha$ et $\beta$ tels que $X_0 = \alpha x + \beta y$ : on trouve $\alpha = ${s}$ et $\beta = ${t}$.

Donc $X_{${k}} = ${s} \times ${par(a)}^{${k}}\,x + ${t} \times ${par(b)}^{${k}}\,y = ${lin([s * a ** k, t * b ** k], ['x', 'y'])}$.

Première coordonnée : $${s * a ** k} \times ${par(d.u[0])} ${pm(t * b ** k)} \times ${par(d.v[0])} = ${res}$.`
    });
  };

  const suiteOrdre2 = () => {
    const p = rnd(-3, 5, [0]), q = rnd(-3, 5, [0, p]), s = rnd(-3, 4, [0]), t = rnd(-3, 4, [0]), [x, y] = p < q ? [p, q] : [q, p];
    const S = x + y, D = -x * y, u0 = s + t, u1 = s * x + t * y;
    return exo({
      title: 'Suite récurrente d\'ordre 2', skill: 'Résoudre une récurrence linéaire par ses valeurs propres',
      statement: r`Soit $(u_k)$ la suite définie par $u_0 = ${u0}$, $u_1 = ${u1}$ et, pour tout $k \in \mathbb{N}$, $u_{k+2} = ${lin([S, D], ['u_{k+1}', 'u_k'])}$.

Elle s'écrit $u_k = \alpha\,${par(x)}^k + \beta\,${par(y)}^k$ pour tout $k$. **Donner $(\alpha ; \beta)$.**`,
      answer: rep([s, t]), placeholder: '(α ; β)',
      hint1: r`Écris cette formule pour $k = 0$ et pour $k = 1$ : tu obtiens un système de deux équations.`, hint2: r`$\alpha + \beta = u_0$ et $${lin([x, y], [r`\alpha`, r`\beta`])} = u_1$.`,
      solution: r`On pose $X_k = ${col(['u_k', 'u_{k+1}'])}$. Alors $X_{k+1} = ${mat([[0, 1], [D, S]])}X_k$. Le polynôme caractéristique de cette matrice est $${lin([1, -S, -D], DEG2)} = ${fac(x)}${fac(y)}$ : ses valeurs propres sont $${x}$ et $${y}$, d'où la forme annoncée.

On utilise les deux premiers termes :
$$\begin{cases} \alpha + \beta = ${u0} \\ ${lin([x, y], [r`\alpha`, r`\beta`])} = ${u1} \end{cases}$$

On trouve $\alpha = ${s}$ et $\beta = ${t}$.

**Contrôle.** La récurrence donne $u_2 = ${S * u1 + D * u0}$, et la formule donne $${par(s)} \times ${x * x} + ${par(t)} \times ${y * y} = ${s * x * x + t * y * y}$.`
    });
  };

  const retrouverMatrice = () => {
    let a, b, d;
    do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); } while (grand(d.A) > 15 || !a && !b);
    return exo({
      title: 'Retrouver une matrice par ses éléments propres', skill: 'Reconstituer A = PDP⁻¹',
      statement: r`Une matrice $A \in \mathcal{M}_2(\mathbb{R})$ vérifie :

• $x = ${vec(d.u)}$ est un vecteur propre associé à la valeur propre $${a}$ ;

• $y = ${vec(d.v)}$ est un vecteur propre associé à la valeur propre $${b}$.

On note $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. **Donner $(a ; b ; c ; d)$.**`,
      answer: rep(d.A.flat()), placeholder: '(a ; b ; c ; d)',
      hint1: r`Les conditions s'écrivent $Ax = ${lin([a], ['x'])}$ et $Ay = ${lin([b], ['y'])}$. Regroupe-les dans une seule égalité de matrices.`, hint2: r`$A = PDP^{-1}$, où $P$ a pour colonnes $x$ et $y$. Ici $\det(P) = 1$ : l'inverse est immédiat.`,
      solution: r`On pose $P = ${mat([[d.u[0], d.v[0]], [d.u[1], d.v[1]]])}$ et $D = ${mat([[a, 0], [0, b]])}$. Comme $\det(P) = 1$, $P^{-1} = ${mat([[d.v[1], -d.v[0]], [-d.u[1], d.u[0]]])}$.

$PD = ${mat([[a * d.u[0], b * d.v[0]], [a * d.u[1], b * d.v[1]]])}$, puis $A = PDP^{-1} = ${mat(d.A)}$.

**Contrôle.** La trace de $A$ est $${d.A[0][0] + d.A[1][1]}$ : c'est bien la somme des deux valeurs propres.`
    });
  };

  // ===================================================================== L2-RED2 : polynômes d'endomorphismes, trigonalisation, Dunford
  /** « (A - 3I_2) » ou « A » dans un produit */
  const fm = (M, l, n) => (l ? `(${moinsId(M, l, n)})` : M);
  /** Terme ajouté après une lettre : « + 2f », « - f » ou rien */
  const plus = (k, s) => (k ? ` ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}${s}` : '');

  const polyMatrice = () => {
    const a = rnd(-3, 4), d = rnd(-3, 4, [a]), b = rnd(-3, 4, [0]), p = rnd(-4, 4, [0]), q = rnd(-5, 5, [0]), f = (x) => x * x + p * x + q, res = [[f(a), b * (a + d + p)], [0, f(d)]];
    return exo({
      title: 'Remplacer X par une matrice', skill: 'Évaluer un polynôme en une matrice',
      statement: r`Soit $P = ${lin([1, p, q], DEG2)}$ et $A = ${mat([[a, b], [0, d]])}$. On note $P(A) = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$.

**Donner $(a ; b ; c ; d)$.**`,
      answer: rep(res.flat()), placeholder: '(a ; b ; c ; d)',
      hint1: 'Commence par calculer $A^2$.', hint2: r`Le terme constant $${q}$ devient $${lin([q], ['I_2'])}$ : il ne s'ajoute qu'aux coefficients diagonaux.`,
      solution: r`$A^2 = ${mat([[a * a, b * (a + d)], [0, d * d]])}$ et $P(A) = ${lin([1, p, q], ['A^2', 'A', 'I_2'])}$.

Coefficient par coefficient, $P(A) = ${mat(res)}$.

**Contrôle.** Sur la diagonale, on retrouve $P(${a}) = ${f(a)}$ et $P(${d}) = ${f(d)}$.`
    });
  };

  const minimalDiag = () => {
    const a = rnd(-4, 5), b = rnd(-4, 5, [a]), n = rnd(3, 4), d = melange(n === 3 ? [a, a, b] : pick([[a, a, a, b], [a, a, b, b]]));
    return exo({
      title: 'Polynôme minimal d\'une matrice diagonale', skill: 'Ne garder que les facteurs utiles',
      statement: r`Soit $D = \text{diag}(${d.join(', ')})$. Son polynôme minimal est de la forme $\pi_D = X^2 + bX + c$.

**Donner $(b ; c)$.**`,
      answer: rep([-(a + b), a * b]), placeholder: '(b ; c)',
      hint1: 'Quelles sont les valeurs propres distinctes de $D$ ?', hint2: 'Une matrice diagonale est diagonalisable : son polynôme minimal n\'a que des racines simples.',
      solution: r`Les valeurs propres distinctes sont $${a}$ et $${b}$. La matrice $D$ est diagonalisable, donc chaque valeur propre est racine **simple** de $\pi_D$, même si elle apparaît plusieurs fois sur la diagonale :
$$\pi_D = ${fac(a)}${fac(b)} = ${lin([1, -(a + b), a * b], DEG2)}.$$

Donc $(b ; c) = ${cpl([-(a + b), a * b])}$. Le polynôme caractéristique, lui, est de degré $${n}$.`
    });
  };

  const racinesAnnulateur = () => {
    const [a, b] = melange([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 2).sort((x, y) => x - y), S = a + b, P = a * b;
    return exo({
      title: 'Valeurs propres lues sur une relation', skill: 'Passer d\'un polynôme annulateur aux valeurs propres',
      statement: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ une matrice qui n'est pas un multiple de $I_n$ et qui vérifie
$$A^2 = ${lin([S, -P], ['A', 'I_n'])}.$$

**Quelles sont ses deux valeurs propres ?**

*Les écrire dans l'ordre croissant, par exemple (-1 ; 4).*`,
      answer: rep([a, b]), placeholder: '(a ; b)',
      hint1: 'Écris cette relation sous la forme $P(A) = 0$ et factorise $P$.', hint2: 'Toute valeur propre de $A$ est une racine de $P$.',
      solution: r`$A$ annule $P = ${lin([1, -S, P], DEG2)} = ${fac(a)}${fac(b)}$. Ses valeurs propres sont donc parmi $${a}$ et $${b}$.

Les deux le sont vraiment. En effet, $\pi_A$ divise $P$ et il n'est pas de degré $1$, car $A$ n'est pas un multiple de $I_n$. Donc $\pi_A = P$, et les racines de $\pi_A$ sont exactement les valeurs propres.`
    });
  };

  const nilpotentParam = () => {
    const a = rnd(-6, 6, [0]), b = pick([1, 2, 3, 4, 6, 9].filter((k) => a * a % k === 0)) * pick([1, -1]), c = -a * a / b;
    return exo({
      title: 'Paramètre pour une matrice nilpotente', skill: 'Caractériser une matrice nilpotente par son polynôme caractéristique',
      statement: r`Soit $A = ${mat([[a, b], [c, 't']])}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ la matrice $A$ est-elle nilpotente ?**`,
      answer: String(-a), placeholder: 'Un entier',
      hint1: 'Quel est le polynôme caractéristique d\'une matrice nilpotente de taille $2$ ?', hint2: r`Il faut $\chi_A = X^2$ : la trace **et** le déterminant doivent être nuls.`,
      solution: r`$A$ est nilpotente si et seulement si $\chi_A = X^2 - \text{tr}(A)\,X + \det(A)$ est égal à $X^2$.

La trace est nulle si et seulement si $t = ${-a}$. Il faut encore vérifier le déterminant : $${par(a)} \times ${par(-a)} - ${par(b)} \times ${par(c)} = 0$.

Donc $A$ est nilpotente pour $t = ${-a}$ et pour cette seule valeur.

**Contrôle.** Pour $t = ${-a}$, le calcul de $A^2$ donne bien la matrice nulle.`
    });
  };

  const minimalTri = () => {
    // a est la racine double de chi ; (1 ; 1) dans 40 % des tirages, (2 ; 1) et (1 ; 2) dans 30 % chacun
    const vise = pick([1, 1, 1, 1, 2, 2, 2, 3, 3, 3]), k = vise === 1 ? 1 : 2, premier = vise === 1 ? pick([true, false]) : vise === 2; // premier : la racine double est écrite en premier
    const moinsR = (M, s) => M.map((l, i) => l.map((c, j) => c - (i === j ? s : 0)));
    let a, b, M, pr;
    do {
      a = rnd(-3, 4); b = rnd(-3, 4, [a]);
      let x = pick([0, 0, 1, 2, -1]), y = rnd(-2, 3), z = rnd(-2, 3);
      const forme = rnd(1, 3);
      if (forme === 2) { x = rnd(-2, 2, [0]); z = rnd(-2, 2, [0]); if (k === 1 && x * z % (b - a) === 0) y = x * z / (b - a); }
      M = forme === 1 ? [[a, x, y], [0, a, z], [0, 0, b]] : forme === 2 ? [[a, x, y], [0, b, z], [0, 0, a]] : [[b, z, y], [0, a, x], [0, 0, a]];
      pr = pdt(moinsR(M, a), moinsR(M, b));
    } while ((M[0][1] === 0 && M[0][2] === 0 && M[1][2] === 0) || pr.flat().some(Boolean) !== (k === 2));
    const [r1, r2] = premier ? [a, b] : [b, a], N = moinsR(M, r1), Q = moinsR(M, r2);
    pr = pdt(N, Q);
    return exo({
      title: 'Polynôme minimal d\'une matrice de taille 3', skill: 'Tester les diviseurs du polynôme caractéristique',
      statement: r`Soit $T = ${mat(M)}$. Son polynôme minimal s'écrit $\pi_T = ${fac(r1)}^p${fac(r2)}^q$.

**Donner $(p ; q)$.**`,
      answer: rep(premier ? [k, 1] : [1, k]), placeholder: '(p ; q)', fautes: [
        { a: rep([1, 1]), m: 'Cela suppose que le produit des deux matrices, une par valeur propre, est nul. As-tu calculé ce produit ?' },
        { a: rep(premier ? [2, 1] : [1, 2]), m: 'Ce sont les exposants du polynôme caractéristique. Le polynôme minimal le divise, mais il peut être de degré plus petit.' },
        { a: rep(premier ? [1, 2] : [2, 1]), m: 'Lis la diagonale de $T$ : quelle valeur propre y figure deux fois ? Un exposant ne dépasse jamais la multiplicité dans $\\chi_T$.' },
        { a: rep([2, 2]), m: 'Le polynôme minimal divise le polynôme caractéristique, qui est de degré $3$ : le degré obtenu ici est trop grand.' }
      ].filter((f) => f.a !== rep(premier ? [k, 1] : [1, k])),
      hint1: r`Commence par $\chi_T$ : $\pi_T$ le divise et a les mêmes racines.`, hint2: r`Il ne reste que deux candidats. Calcule le produit de $${moinsId('T', r1, 3)}$ et de $${moinsId('T', r2, 3)}$ : est-il nul ?`,
      solution: r`$T$ est triangulaire : $\chi_T = ${fac(a)}^2${fac(b)}$. Comme $\pi_T$ divise $\chi_T$ et a les mêmes racines, $${premier ? 'q' : 'p'} = 1$ et $${premier ? 'p' : 'q'}$ vaut $1$ ou $2$.

On teste $${premier ? 'p' : 'q'} = 1$ en calculant le produit de $${moinsId('T', r1, 3)}$ et de $${moinsId('T', r2, 3)}$ :
$$${mat(N)}${mat(Q)} = ${mat(pr)}.$$

${k === 1 ? 'Le produit est nul : $p = q = 1$. Le polynôme minimal est scindé à racines simples, donc $T$ est diagonalisable.' : `Le produit n'est pas nul : $${premier ? 'p' : 'q'} = 2$. La racine double montre que $T$ n'est pas diagonalisable.`}`
    });
  };

  const dimCaract = () => {
    const a = rnd(-3, 4), b = rnd(-3, 4, [a]), m = rnd(2, 3), t = [0, 0, 0, 0].map(() => [0, 0, 0, 0]);
    for (let i = 0; i < 4; i++) { t[i][i] = i < m ? a : b; for (let j = i + 1; j < 4; j++) t[i][j] = j < m ? pick([0, 0, 1, 2]) : rnd(-2, 2); }
    // Le rang de T - aI est celui du bloc nilpotent plus 4 - m
    const rn = m === 2 ? (t[0][1] ? 1 : 0) : (t[0][1] && t[1][2] ? 2 : t[0][1] || t[0][2] || t[1][2] ? 1 : 0), e = m - rn;
    return exo({
      title: 'Sous-espace caractéristique et sous-espace propre', skill: 'Distinguer deux dimensions',
      statement: r`Soit $T = ${mat(t)}$. On note $N_{${a}}$ le sous-espace caractéristique et $E_{${a}}$ le sous-espace propre associés à la valeur propre $${a}$.

**Donner $(\dim N_{${a}} ; \dim E_{${a}})$.**`,
      answer: rep([m, e]), placeholder: '(dim N ; dim E)',
      hint1: 'La première dimension se lit sur le polynôme caractéristique, sans calcul.', hint2: r`Pour la seconde, cherche le rang de $${moinsId('T', a, 4)}$ et applique le théorème du rang.`,
      solution: r`$\chi_T = ${fac(a)}^${m}${fac(b)}${4 - m > 1 ? `^${4 - m}` : ''}$. La dimension du sous-espace caractéristique est la multiplicité : $\dim N_{${a}} = ${m}$.

Pour le sous-espace propre, $${moinsId('T', a, 4)}${a ? ` = ${mat(t.map((l, i) => l.map((x, j) => x - (i === j ? a : 0))))}` : ''}$ est de rang $${4 - e}$. Donc $\dim E_{${a}} = 4 - ${4 - e} = ${e}$.

${e === m ? 'Les deux dimensions sont égales : pour cette valeur propre, le sous-espace propre suffit.' : r`On a $E_{${a}} \subset N_{${a}}$ et l'inclusion est stricte : $T$ n'est pas diagonalisable.`}`
    });
  };

  const decompNoyaux = () => {
    let a, b, d, s, t, x;
    do { a = rnd(-3, 4); b = rnd(-3, 4, [a]); d = red1(a, b); s = rnd(-2, 3, [0]); t = rnd(-2, 3, [0]); x = d.u.map((c, i) => s * c + t * d.v[i]); } while (grand(d.A) > 12);
    const y = d.u.map((c) => s * c), z = d.v.map((c) => t * c), bx = img(d.A, x).map((c, i) => c - b * x[i]);
    return exo({
      title: 'Décomposer un vecteur avec le lemme des noyaux', skill: 'Utiliser les projections données par la relation de Bézout',
      statement: r`Soit $A = ${mat(d.A)}$. On a $${fm('A', a, 2)}${fm('A', b, 2)} = 0$, donc $\mathbb{R}^2 = \text{Ker}(${moinsId('A', a, 2)}) \oplus \text{Ker}(${moinsId('A', b, 2)})$.

On décompose $x = ${vec(x)}$ sous la forme $x = y + z$, avec $y \in \text{Ker}(${moinsId('A', a, 2)})$ et $z \in \text{Ker}(${moinsId('A', b, 2)})$.

**Donner les coordonnées de $y$.**`,
      answer: rep(y), placeholder: '(y₁ ; y₂)',
      hint1: r`Applique $${moinsId('A', b, 2)}$ à l'égalité $x = y + z$ : l'un des deux vecteurs disparaît.`, hint2: b ? r`On a $${fm('A', b, 2)}y = ${lin([a - b], ['y'])}$, car $Ay = ${lin([a], ['y'])}$.` : r`On a $Az = 0$ et $Ay = ${lin([a], ['y'])}$, par définition des deux noyaux.`,
      solution: r`On applique $${moinsId('A', b, 2)}$ à $x = y + z$. Le vecteur $z$ donne $0$. ${b ? r`Comme $Ay = ${lin([a], ['y'])}$, le` : 'Le'} vecteur $y$ donne $${lin([a - b], ['y'])}$.

Or $${fm('A', b, 2)}x = ${col(bx)}$. Donc $${lin([a - b], ['y'])} = ${vec(bx)}$, et $y = ${vec(y)}$.

**Contrôle.** $z = x - y = ${vec(z)}$ vérifie bien $Az = ${lin([b], ['z'])}$.`
    });
  };

  /** Matrice λI + N, avec N² = 0 et N ≠ 0, non triangulaire */
  const dunford2 = (l) => {
    const p = pick([1, 1, 2, -1]), q = pick([1, 2, -1, 1]), k = pick([1, -1, 2]), N = [[k * p * q, -k * p * p], [k * q * q, -k * p * q]];
    return { N, A: N.map((x, i) => x.map((c, j) => c + (i === j ? l : 0))) };
  };
  const dunfordN = () => {
    const l = rnd(-4, 5, [0]), { A, N } = dunford2(l);
    return exo({
      title: 'Partie nilpotente de Dunford', skill: 'Décomposer une matrice qui n\'a qu\'une valeur propre',
      statement: r`Soit $A = ${mat(A)}$ et $A = D + N$ sa décomposition de Dunford, avec $D$ diagonalisable, $N$ nilpotente et $DN = ND$.

On note $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$. **Donner $(a ; b ; c ; d)$.**`,
      answer: rep(N.flat()), placeholder: '(a ; b ; c ; d)',
      hint1: r`Calcule $\chi_A$. Combien de valeurs propres distinctes trouves-tu ?`, hint2: r`$D$ a les mêmes valeurs propres que $A$. Une matrice diagonalisable qui n'a qu'une valeur propre $\lambda$ est égale à $\lambda I_2$.`,
      solution: r`La trace est $${2 * l}$ et le déterminant est $${l * l}$ : $\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$.

$D$ est diagonalisable avec $${l}$ pour seule valeur propre, donc $D = ${lin([l], ['I_2'])}$ et $N = ${moinsId('A', l, 2)} = ${mat(N)}$.

**Contrôle.** $N^2 = 0$, et $D$ commute avec toute matrice : par unicité, c'est bien la décomposition de Dunford. Prendre pour $D$ la diagonale de $A$ aurait été faux.`
    });
  };

  const expDunford = () => {
    const l = rnd(-3, 4, [0]), { A, N } = dunford2(l), i = rnd(0, 1);
    return exo({
      title: 'Exponentielle par la décomposition de Dunford', skill: 'Calculer exp(tA) quand A n\'est pas diagonalisable',
      statement: r`Soit $A = ${mat(A)}$. Pour $t \in \mathbb{R}$, le coefficient de $\exp(tA)$ situé ligne $${i + 1}$, colonne $${i + 1}$, s'écrit $(\alpha t + \beta)e^{\lambda t}$.

**Donner $(\alpha ; \beta ; \lambda)$.**`,
      answer: rep([N[i][i], 1, l]), placeholder: '(α ; β ; λ)',
      hint1: r`Montre que $A$ n'a qu'une valeur propre $\lambda$ et écris $A = \lambda I_2 + N$.`, hint2: r`Comme $N^2 = 0$, la série de $\exp(tN)$ s'arrête : $\exp(tN) = I_2 + tN$.`,
      solution: r`$\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$. On pose $N = ${moinsId('A', l, 2)} = ${mat(N)}$ : on vérifie que $N^2 = 0$.

$${lin([l], ['I_2'])}$ et $N$ commutent, donc $\exp(tA) = \exp(${lin([l], ['tI_2'])})\exp(tN) = e^{${lin([l], ['t'])}}(I_2 + tN)$.

Le coefficient demandé est $(${lin([N[i][i], 1], ['t', ''])})e^{${lin([l], ['t'])}}$.

**Contrôle.** Pour $t = 0$, on trouve $1$ : c'est normal, car $\exp(0) = I_2$.`
    });
  };

  const puissDouble = () => {
    const l = pick([1, -1, 2, -2, 3]), k = Math.abs(l) === 1 ? rnd(10, 40) : rnd(3, 5), { A } = dunford2(l), al = k * l ** (k - 1), be = (1 - k) * l ** k;
    return exo({
      title: 'Puissance par division euclidienne', skill: 'Calculer une puissance avec une racine double',
      statement: r`Soit $A = ${mat(A)}$. Il existe un unique couple de réels tel que $A^{${k}} = \alpha A + \beta I_2$.

**Donner $(\alpha ; \beta)$.**`,
      answer: rep([al, be]), placeholder: '(α ; β)',
      hint1: r`Divise $X^{${k}}$ par $\chi_A$ : le reste est de la forme $\alpha X + \beta$.`, hint2: r`$\chi_A$ a une racine double $\lambda$. Remplace $X$ par $\lambda$ dans la division, puis dans l'égalité **dérivée**.`,
      solution: r`$\chi_A = ${lin([1, -2 * l, l * l], DEG2)} = ${fac(l)}^2$. On écrit $X^{${k}} = ${fac(l)}^2\,Q + \alpha X + \beta$.

En $X = ${l}$ : $${par(l)}^{${k}} = ${lin([l, 1], [r`\alpha`, r`\beta`])}$.

On dérive, puis on remplace $X$ par $${l}$ ; le terme en $Q$ s'annule encore, car la racine est double : $\alpha = ${k} \times ${par(l)}^{${k - 1}} = ${al}$.

Donc $\beta = ${l ** k} - ${par(l)} \times ${par(al)} = ${be}$. D'après Cayley-Hamilton, $\chi_A(A) = 0$, donc $A^{${k}} = \alpha A + \beta I_2$.`
    });
  };

  const trigo3 = () => {
    let l, m, a, b, c, P, A;
    do {
      l = rnd(-2, 3); m = rnd(-2, 3, [l]); a = rnd(-2, 3, [0]); b = rnd(-2, 3); c = rnd(-2, 3); P = pass3();
      A = pdt(pdt(P, [[l, a, b], [0, l, c], [0, 0, m]]), inv3(P));
    } while (grand(A) > 9);
    const f = [0, 1, 2].map((j) => colonne(P, j)), af = f.map((x) => img(A, x)), r1 = af[1].map((x, i) => x - l * f[1][i]), r2 = af[2].map((x, i) => x - m * f[2][i]);
    return exo({
      title: 'Trigonaliser dans une base donnée', skill: 'Écrire la matrice d\'un endomorphisme dans une base adaptée',
      statement: r`Soit $A = ${mat(A)}$. On se place dans la base $(f_1, f_2, f_3)$ de $\mathbb{R}^3$, avec $f_1 = ${vec(f[0])}$, $f_2 = ${vec(f[1])}$ et $f_3 = ${vec(f[2])}$.

Dans cette base, la matrice de $x \mapsto Ax$ est $T = ${mat([[l, r`\alpha`, r`\beta`], [0, l, r`\gamma`], [0, 0, m]])}$. **Donner $(\alpha ; \beta ; \gamma)$.**`,
      answer: rep([a, b, c]), placeholder: '(α ; β ; γ)',
      hint1: r`La deuxième colonne de $T$ signifie $Af_2 = \alpha f_1${plus(l, 'f_2')}$. Calcule $Af_2$.`, hint2: r`De même, la troisième colonne donne $Af_3 = \beta f_1 + \gamma f_2${plus(m, 'f_3')}$.`,
      solution: r`On calcule les images : $Af_2 = ${vec(af[1])}$ et $Af_3 = ${vec(af[2])}$.

**Deuxième colonne.** $${lin([1, -l], ['Af_2', 'f_2'])} = ${vec(r1)}$, c'est-à-dire $${lin([a], ['f_1'])}$. Donc $\alpha = ${a}$.

**Troisième colonne.** $${lin([1, -m], ['Af_3', 'f_3'])} = ${vec(r2)}$. On écrit ce vecteur comme combinaison de $f_1$ et $f_2$ : on trouve $\beta = ${b}$ et $\gamma = ${c}$.

$A$ est semblable à une matrice triangulaire. Elle n'est pas diagonalisable, car $\alpha \neq 0$ : $\dim E_{${l}} = 1$ alors que $${l}$ est racine double.`
    });
  };

  const DIAG_REP = [
    r`Oui, à coup sûr : $A$ annule un polynôme scindé à racines simples.`,
    r`Non, jamais : aucune matrice vérifiant ces conditions n'est diagonalisable sur $\mathbb{R}$.`,
    r`On ne peut pas conclure : certaines matrices vérifiant ces conditions sont diagonalisables sur $\mathbb{R}$, d'autres non.`
  ];
  const argumentDiag = () => {
    const [a, b, c] = melange([-3, -2, -1, 0, 1, 2, 3]).slice(0, 3), k = rnd(1, 3), cas = rnd(0, 2), v = Math.random() < 0.5, kI = (x) => lin([x], ['I_4']);
    // Coefficients par degré décroissant, forme factorisée, condition ajoutée, explication
    const [P, F, cond, expl] = [
      v ? [[1, -(a + b), a * b], fac(a) + fac(b), '', r`Ses racines $${a}$ et $${b}$ sont réelles et simples.`]
        : [[1, -(a + b + c), a * b + b * c + a * c, -a * b * c], fac(a) + fac(b) + fac(c), '', r`Ses trois racines $${a}$, $${b}$ et $${c}$ sont réelles et simples.`],
      v ? [[1, -2 * a, a * a], `${fac(a)}^2`, r` et $A \neq ${kI(a)}$`, r`La seule valeur propre possible est $${a}$. Si $A$ était diagonalisable, elle serait égale à $${kI(a)}$, ce qui est exclu.`]
        : [[1, -2 * a, a * a + k * k], `${fac(a)}^2 + ${k * k}`, '', r`Ce polynôme n'a pas de racine réelle, donc $A$ n'a aucune valeur propre réelle.`],
      v ? [[1, -(2 * a + b), a * a + 2 * a * b, -a * a * b], `${fac(a)}^2${fac(b)}`, '', r`La racine $${a}$ est double. La matrice $${kI(b)}$ vérifie la relation et elle est diagonale. Mais une matrice triangulaire avec $${a}$ sur toute la diagonale et un seul coefficient $1$ juste au-dessus la vérifie aussi, et elle n'est pas diagonalisable.`]
        : [[1, -a, k * k, -a * k * k], `${fac(a)}(X^2 + ${k * k})`, '', r`Ce polynôme n'est pas scindé sur $\mathbb{R}$. La matrice $${kI(a)}$ vérifie la relation et elle est diagonale. Mais une matrice formée de deux blocs diagonaux $\begin{pmatrix} 0 & -${k} \\ ${k} & 0 \end{pmatrix}$ la vérifie aussi, et elle n'a pas de valeur propre réelle.`]
    ][cas];
    return qcm({
      title: 'Conclure à partir d\'un polynôme annulateur', skill: 'Savoir ce que prouve un polynôme annulateur, et ce qu\'il ne prouve pas',
      statement: r`Soit $A \in \mathcal{M}_4(\mathbb{R})$ telle que $${lin(P, ['A^3', 'A^2', 'A', 'I_4'].slice(4 - P.length))} = 0$${cond}. On ne sait rien d'autre sur $A$.

**$A$ est-elle diagonalisable sur $\mathbb{R}$ ?**`,
      options: [DIAG_REP[cas], ...DIAG_REP.filter((_, i) => i !== cas)],
      explanations: ['', ...[
        r`Ce critère demande un polynôme annulateur scindé à racines simples. Factorise celui de l'énoncé : ses racines sont-elles toutes réelles et simples ?`,
        cas === 0 ? r`Avant d'exclure cette possibilité, factorise le polynôme annulateur : ses racines sont-elles réelles et simples ?` : r`La matrice $${kI(v ? b : a)}$ est diagonale. Vérifie-t-elle la relation de l'énoncé ?`,
        cas === 0 ? r`Pour rester dans le doute, il faudrait une matrice non diagonalisable qui vérifie la relation. Que donne la factorisation du polynôme annulateur ?` : r`Pour rester dans le doute, il faudrait une matrice diagonale qui vérifie ces conditions. Quels nombres pourrais-tu mettre sur sa diagonale ?`
      ].filter((_, i) => i !== cas)],
      hint1: 'Écris le polynôme annulateur et factorise-le sur $\\mathbb{R}$.', hint2: 'Racines réelles toutes simples : on conclut. Sinon, cherche une matrice diagonale qui vérifie les conditions, puis une matrice qui les vérifie sans être diagonalisable.',
      solution: r`$A$ annule $${lin(P, ['X^3', 'X^2', 'X', ''].slice(4 - P.length))}${F === 'X^2' || F === lin(P, ['X^3', 'X^2', 'X', ''].slice(4 - P.length)) ? '' : ` = ${F}`}$.

${expl}

${['Donc $A$ est diagonalisable à coup sûr.', 'Donc $A$ n\'est jamais diagonalisable sur $\\mathbb{R}$.', 'On ne peut donc pas conclure sans autre information.'][cas]}`
    });
  };

  const RED2_VRAI = [
    propo(r`Si $A \in \mathcal{M}_n(\mathbb{R})$ et $A^3 = A$, alors $A$ est diagonalisable.`, true, r`$A$ annule $X(X - 1)(X + 1)$, scindé à racines simples.`),
    propo(r`$\pi_A$ et $\chi_A$ ont les mêmes racines.`, true, r`Ce sont, dans les deux cas, exactement les valeurs propres de $A$.`),
    propo(r`Toute matrice de $\mathcal{M}_n(\mathbb{C})$ est trigonalisable.`, true, r`Sur $\mathbb{C}$, tout polynôme caractéristique est scindé.`),
    propo(r`Si $A$ est nilpotente, alors $A^n = 0$.`, true, r`$\chi_A = X^n$, et $\chi_A(A) = 0$ d'après Cayley-Hamilton.`),
    propo(r`Si $A$ est inversible, alors $A^{-1}$ est un polynôme en $A$.`, true, r`Dans $\chi_A(A) = 0$, le terme constant est non nul : on isole $I_n$ et on multiplie par $A^{-1}$.`)
  ];
  const RED2_FAUX = [
    propo(r`Si $P(A) = 0$, toute racine de $P$ est une valeur propre de $A$.`, false, r`$X(X - 1)$ annule $I_n$, mais $0$ n'est pas une valeur propre de $I_n$.`),
    propo(r`On a toujours $\pi_A = \chi_A$.`, false, r`Pour $I_2$ : $\pi = X - 1$ et $\chi = (X - 1)^2$.`),
    propo(r`Toute matrice trigonalisable est diagonalisable.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ est triangulaire et n'est pas diagonalisable.`),
    propo(r`$\exp(A + B) = \exp(A)\exp(B)$ pour toutes matrices $A$ et $B$.`, false, r`Il faut $AB = BA$. C'est faux pour $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ et $\begin{pmatrix} 0 & 0 \\ 1 & 0 \end{pmatrix}$.`),
    propo(r`Si $A^2 = 0$, alors $A = 0$.`, false, r`$\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$ est non nulle et son carré est nul.`),
    propo(r`Dans la décomposition de Dunford d'une matrice triangulaire, la partie $D$ est la matrice de sa diagonale.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ est diagonalisable : $D$ est la matrice entière et $N = 0$.`)
  ];
  const jugerRed2 = () => juger({
    titre: 'Polynômes et réduction : juger des affirmations', competence: 'Connaître la portée exacte des théorèmes de réduction', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{K})$, avec $\mathbb{K} = \mathbb{R}$ ou $\mathbb{C}$.`,
    vrai: RED2_VRAI, faux: RED2_FAUX, indice: r`Teste chaque affirmation sur $I_2$ et sur $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$.`, indice2: 'Vérifie les hypothèses oubliées : racines simples, matrices qui commutent, polynôme minimal plutôt que n\'importe quel annulateur.'
  });

  const manqueRed2 = () => manque([
    { s: r`$A$ et $B$ sont deux matrices diagonalisables de $\mathcal{M}_n(\mathbb{K})$.`, c: r`il existe une base de vecteurs propres communs à $A$ et $B$.`, h: [r`$AB = BA$.`, r`$A$ et $B$ sont inversibles.`, r`$\chi_A = \chi_B$.`, r`$A$ et $B$ sont triangulaires.`],
      f: [
        r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont inversibles. Compare leurs vecteurs propres pour la valeur propre $2$.`,
        r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ ont le même polynôme caractéristique, mais pas les mêmes vecteurs propres pour la valeur propre $2$.`,
        r`$\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont triangulaires, mais n'ont pas les mêmes vecteurs propres pour la valeur propre $2$.`
      ], p: r`Si $A$ et $B$ commutent, chaque sous-espace propre de $A$ est stable par $B$, et on diagonalise $B$ dans chacun d'eux.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$ et $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ sont triangulaires, inversibles et de même polynôme caractéristique, mais elles n'ont pas de base propre commune.` },
    { s: r`$A \in \mathcal{M}_n(\mathbb{K})$ annule un polynôme $P$ scindé sur $\mathbb{K}$.`, c: r`$A$ est diagonalisable.`, h: [r`Les racines de $P$ sont simples.`, r`$P$ est unitaire.`, r`$P$ est de degré $n$.`, r`$P(0) \neq 0$.`],
      f: [
        r`On peut toujours diviser $P$ par son coefficient dominant : cela n'apporte rien. $(X - 1)^2$ est unitaire et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`,
        r`$(X - 1)^2$ est de degré $2$ et annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable : le degré ne suffit pas.`,
        r`Cela dit seulement que $0$ n'est pas racine de $P$. $(X - 1)^2$ annule $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, qui n'est pas diagonalisable.`
      ], p: r`Un polynôme annulateur scindé **à racines simples** suffit.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ annule $(X - 1)^2$, qui est unitaire, de degré $2$ et non nul en $0$. Pourtant, elle n'est pas diagonalisable.` },
    { s: r`$u$ est un endomorphisme d'un espace vectoriel **réel** de dimension $n \ge 1$.`, c: r`$u$ est trigonalisable sur $\mathbb{R}$.`, h: [r`$\chi_u$ est scindé sur $\mathbb{R}$.`, r`$u$ est inversible.`, r`$\chi_u$ est de degré $n$.`, r`$u$ a au moins une valeur propre réelle.`],
      f: [
        r`Une rotation du plan d'angle $\frac{\pi}{2}$ est inversible, mais elle n'a aucune valeur propre réelle.`,
        r`Le degré de $\chi_u$ est toujours $n$ : cela n'apporte rien. Quelle condition porte sur ses racines ?`,
        r`Une seule valeur propre réelle ne suffit pas : une rotation de l'espace d'angle $\frac{\pi}{2}$ a la valeur propre $1$, et les deux autres ne sont pas réelles.`
      ], p: r`C'est le critère de trigonalisation. Le degré de $\chi_u$ est toujours $n$ : cela n'apporte rien.

Une seule valeur propre réelle ne suffit pas : une rotation de l'espace d'angle $\frac{\pi}{2}$ est inversible et a la valeur propre $1$, mais son polynôme caractéristique $(X - 1)(X^2 + 1)$ n'est pas scindé.` },
    { s: r`$P$ et $Q$ sont deux polynômes tels que $(PQ)(u) = 0$, où $u \in \mathcal{L}(E)$.`, c: r`$E = \text{Ker}\,P(u) \oplus \text{Ker}\,Q(u)$.`, h: [r`$P$ et $Q$ sont premiers entre eux.`, r`$P$ et $Q$ sont scindés.`, r`$P(u)$ et $Q(u)$ commutent.`, r`$P$ et $Q$ sont unitaires.`],
      f: [
        r`Avec $P = Q = X$, scindés, et $u$ non nul tel que $u^2 = 0$, les deux noyaux sont le même sous-espace.`,
        r`Deux polynômes en $u$ commutent toujours : cela n'apporte rien. De quoi a-t-on besoin pour écrire une relation de Bézout ?`,
        r`Avec $P = Q = X$, unitaires, et $u$ non nul tel que $u^2 = 0$, les deux noyaux sont le même sous-espace.`
      ], p: r`C'est l'hypothèse du lemme des noyaux : elle donne la relation de Bézout. Deux polynômes en $u$ commutent toujours : cela n'apporte rien.

Pour $P = Q = X$ et $u$ de matrice $\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$, les autres hypothèses sont vraies, mais les deux noyaux sont la même droite.` },
    { s: r`$A \in \mathcal{M}_n(\mathbb{R})$ et $\chi_A = (X - 3)^n$.`, c: r`$A = 3I_n$.`, h: [r`$A$ est diagonalisable.`, r`$A$ est inversible.`, r`$A$ est triangulaire.`, r`$\det(A) = 3^n$.`],
      f: [
        r`La valeur propre $3$ n'est pas nulle, donc $A$ est déjà inversible : cela n'apporte rien.`,
        r`$\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ est triangulaire, de polynôme caractéristique $(X - 3)^2$, et différente de $3I_2$.`,
        r`Le déterminant se déduit déjà de $\chi_A$, comme produit des valeurs propres : cela n'apporte rien.`
      ], p: r`Si $A = PDP^{-1}$, alors $D = 3I_n$ et $A = 3PP^{-1} = 3I_n$.

Les autres hypothèses ne suffisent pas : $\begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$ est triangulaire, inversible et de déterminant $3^2$, mais elle est différente de $3I_2$.` }
  ], 'Quel théorème donne cette conclusion ? Récite ses hypothèses et compare avec ce qu\'on sait.', 'Élimine les hypothèses déjà vraies et celles qu\'un contre-exemple de taille $2$ met en défaut.');

  const ordreRed2 = () => pick([
    () => preuve('valeur propre et polynôme annulateur', r`Soit $P$ un polynôme tel que $P(u) = 0$. On veut démontrer que toute valeur propre de $u$ est racine de $P$.`, [
      r`Soit $\lambda$ une valeur propre de $u$ et $x \neq 0_E$ un vecteur propre associé : $u(x) = \lambda x$.`,
      r`En appliquant $u$ plusieurs fois à cette égalité, on obtient $u^k(x) = \lambda^k x$ pour tout $k \in \mathbb{N}$.`,
      r`On combine ces égalités avec les coefficients de $P$ : $P(u)(x) = P(\lambda)\,x$.`,
      r`Or $P(u) = 0$, donc le membre de gauche est nul : $P(\lambda)\,x = 0_E$.`,
      r`Comme $x \neq 0_E$, on en déduit $P(\lambda) = 0$.`
    ], r`La réciproque est fausse : une racine de $P$ n'est pas toujours une valeur propre.`),
    () => preuve('le polynôme minimal divise tout annulateur', r`On veut démontrer que si $P(u) = 0$, alors le polynôme minimal $\pi_u$ divise $P$.`, [
      r`On écrit la division euclidienne de $P$ par $\pi_u$ : $P = Q\pi_u + R$, avec $\deg R < \deg \pi_u$.`,
      r`On remplace $X$ par $u$ dans cette égalité : $P(u) = Q(u) \circ \pi_u(u) + R(u)$.`,
      r`Comme $P(u) = 0$ et $\pi_u(u) = 0$, il reste $R(u) = 0$.`,
      r`Ainsi $R$ annule $u$ avec un degré plus petit que celui de $\pi_u$ : par minimalité, $R = 0$.`,
      r`Il reste $P = Q\pi_u$ : le polynôme $\pi_u$ divise $P$.`
    ], r`Division euclidienne, puis reste nul par minimalité : le même raisonnement donne la forme des idéaux de $\mathbb{K}[X]$ et des sous-groupes de $\mathbb{Z}$.`),
    () => preuve('diagonalisable et nilpotente', r`On veut démontrer qu'une matrice $N$ à la fois nilpotente et diagonalisable est nulle.`, [
      r`$N$ est nilpotente : il existe $p \ge 1$ tel que $N^p = 0$. Le polynôme $X^p$ annule donc $N$.`,
      r`Toute valeur propre de $N$ est racine de cet annulateur : la seule valeur propre possible est $0$.`,
      r`$N$ est diagonalisable : $N = PDP^{-1}$, où $D$ est diagonale et porte les valeurs propres de $N$, toutes nulles d'après ce qui précède.`,
      r`Donc $D = 0$, et $N = P\,0\,P^{-1} = 0$.`
    ], r`C'est le résultat qui donne l'unicité dans le théorème de Dunford.`),
    () => preuve('deux endomorphismes qui commutent', r`On suppose que $u \circ v = v \circ u$. On veut démontrer que chaque sous-espace propre de $u$ est stable par $v$.`, [
      r`Soit $\lambda$ une valeur propre de $u$ et $x \in E_\lambda$, c'est-à-dire $u(x) = \lambda x$.`,
      r`On calcule l'image de $v(x)$ par $u$, en utilisant que $u$ et $v$ commutent : $u(v(x)) = v(u(x))$.`,
      r`On remplace $u(x)$ par $\lambda x$ dans le membre de droite : $u(v(x)) = v(\lambda x) = \lambda v(x)$.`,
      r`Cette égalité signifie que $v(x) \in E_\lambda$ : le sous-espace $E_\lambda$ est stable par $v$.`
    ], r`C'est la première étape de la diagonalisation simultanée.`)
  ])();

  // ===================================================================== L2-DUA : dualité
  const FORMES_OUI = [
    propo(r`$(x, y, z) \mapsto 2x - y$, sur $\mathbb{R}^3$.`, true, 'Elle est de la forme $ax + by + cz$, avec $c = 0$.'),
    propo(r`$P \mapsto P(2)$, sur $\mathbb{R}[X]$.`, true, r`$(P + \lambda Q)(2) = P(2) + \lambda Q(2)$, et le résultat est un nombre.`),
    propo(r`$P \mapsto P'(1)$, sur $\mathbb{R}[X]$.`, true, 'La dérivation et l\'évaluation sont linéaires, et le résultat est un nombre.'),
    propo(r`$A \mapsto \text{tr}(A)$, sur $\mathcal{M}_2(\mathbb{R})$.`, true, r`$\text{tr}(A + \lambda B) = \text{tr}(A) + \lambda\,\text{tr}(B)$.`),
    propo(r`$f \mapsto \displaystyle\int_0^{\,1} tf(t)\,dt$, sur les fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$.`, true, 'L\'intégrale est linéaire, et le résultat est un nombre.'),
    propo(r`$f \mapsto f(0) - 3f(1)$, sur les fonctions de $[0 ; 1]$ dans $\mathbb{R}$.`, true, 'C\'est une combinaison linéaire de deux évaluations.')
  ];
  const FORMES_NON = [
    propo(r`$(x, y) \mapsto x + y + 1$, sur $\mathbb{R}^2$.`, false, 'Elle vaut $1$ en $(0, 0)$, au lieu de $0$.'),
    propo(r`$(x, y) \mapsto xy$, sur $\mathbb{R}^2$.`, false, 'Si on double le vecteur, le résultat est multiplié par $4$.'),
    propo(r`$A \mapsto \det(A)$, sur $\mathcal{M}_2(\mathbb{R})$.`, false, r`$\det(2A) = 4\det(A)$, et non $2\det(A)$.`),
    propo(r`$f \mapsto \displaystyle\int_0^{\,1} f(t)^2\,dt$, sur les fonctions continues de $[0 ; 1]$ dans $\mathbb{R}$.`, false, 'Si on double $f$, le résultat est multiplié par $4$.'),
    propo(r`$P \mapsto P'$, sur $\mathbb{R}[X]$.`, false, 'Elle est linéaire, mais le résultat est un polynôme, pas un nombre.'),
    propo(r`$(x, y) \mapsto |x|$, sur $\mathbb{R}^2$.`, false, r`L'image de $(-1, 0)$ est $1$ : ce n'est pas l'opposé de l'image de $(1, 0)$.`)
  ];
  const formeOuPas = () => juger({
    titre: 'Reconnaître une forme linéaire', competence: 'Vérifier la linéarité et l\'espace d\'arrivée', sujet: 'On cherche, parmi les applications suivantes, celles qui sont des **formes linéaires**.',
    vrai: FORMES_OUI, faux: FORMES_NON, indice: 'Deux questions à chaque fois : le résultat est-il un nombre ? L\'application est-elle linéaire ?', indice2: 'Test rapide : l\'image du vecteur nul doit être $0$, et doubler le vecteur doit doubler le résultat.'
  });

  const valeurBase = () => {
    const v = [rnd(-5, 6, [0]), rnd(-5, 6, [0]), rnd(-5, 6, [0])], c = [rnd(-3, 4, [0]), rnd(-3, 4, [0]), rnd(-3, 4, [0])], s = ps(v, c);
    return exo({
      title: 'Forme linéaire connue sur une base', skill: 'Calculer avec la linéarité',
      statement: r`Soit $(e_1, e_2, e_3)$ une base de $E$ et $\varphi$ la forme linéaire telle que $\varphi(e_1) = ${v[0]}$, $\varphi(e_2) = ${v[1]}$ et $\varphi(e_3) = ${v[2]}$.

**Que vaut $\varphi(${lin(c, ['e_1', 'e_2', 'e_3'])})$ ?**`,
      answer: String(s), placeholder: 'Un entier',
      hint1: 'Une forme linéaire est entièrement déterminée par les images des vecteurs d\'une base.', hint2: r`Développe : $\varphi(ae_1 + be_2 + ce_3) = a\varphi(e_1) + b\varphi(e_2) + c\varphi(e_3)$.`,
      solution: r`Par linéarité, on remplace chaque $e_i$ par son image :
$$${par(c[0])} \times ${par(v[0])} + ${par(c[1])} \times ${par(v[1])} + ${par(c[2])} \times ${par(v[2])} = ${s}.$$

Dans la base duale, cette forme s'écrit $\varphi = ${lin(v, ['e_1^{\\ast}', 'e_2^{\\ast}', 'e_3^{\\ast}'])}$.`
    });
  };

  const memeNoyau = () => {
    const f = [rnd(-4, 5, [0]), rnd(-4, 5, [0]), rnd(-4, 5, [0])], k = rnd(-4, 4, [0, 1]), g = f.map((x) => k * x);
    return exo({
      title: 'Deux équations d\'un même plan', skill: 'Utiliser des formes linéaires proportionnelles',
      statement: r`Dans $\mathbb{R}^3$, les équations $${lin(f, XYZ)} = 0$ et $ax + by${plus(g[2], 'z')} = 0$ décrivent le **même** plan.

**Donner $(a ; b)$.**`,
      answer: rep(g.slice(0, 2)), placeholder: '(a ; b)',
      hint1: 'Deux formes linéaires non nulles qui ont le même noyau sont liées par une relation simple. Laquelle ?', hint2: 'Compare les coefficients de $z$ pour trouver le facteur de proportionnalité.',
      solution: r`Deux formes linéaires non nulles ont le même noyau si et seulement si elles sont proportionnelles.

Le facteur se lit sur $z$ : $${g[2]} = ${par(k)} \times ${par(f[2])}$. On multiplie donc toute la première équation par $${k}$ : $a = ${g[0]}$ et $b = ${g[1]}$.`
    });
  };

  const niveaux = () => {
    const [a, b, k] = pick([[1, 2, 4], [2, 1, 4], [1, 1, 3], [2, 3, 6], [3, 2, 6], [1, 3, 3], [3, 1, 3], [2, 2, 4], [1, 4, 4], [4, 1, 4], [3, 3, 6], [1, 2, 2], [2, 1, 2]]), s = pick([1, -1]), t = pick([1, -1]), f = [a * s, b * t];
    const P = plan(-5, 5, -4, 4, 26, 26, 12), px = k / f[0], py = k / f[1];
    // Extrémités de la droite f = v dans le cadre
    const bouts = (v) => {
      const pts = [];
      for (const x of [-5, 5]) { const y = (v - f[0] * x) / f[1]; if (Math.abs(y) <= 4) pts.push([x, y]); }
      for (const y of [-4, 4]) { const x = (v - f[1] * y) / f[0]; if (Math.abs(x) < 5) pts.push([x, y]); }
      return pts.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
    };
    let body = P.body;
    [[0, INK], [k, RED], [-k, BLUE]].forEach(([v, c]) => {
      const p = bouts(v), [g, e] = [p[0], p[p.length - 1]], h = [g[0] + 0.14 * (e[0] - g[0]), g[1] + 0.14 * (e[1] - g[1])];
      body += L(P.X(g[0]), P.Y(g[1]), P.X(e[0]), P.Y(e[1]), { c, w: v ? 2.2 : 2.8 });
      body += `<circle cx="${R2(P.X(h[0]))}" cy="${R2(P.Y(h[1]))}" r="11" fill="var(--bg-card, #ffffff)" stroke="${c}" stroke-width="1.4"/>` + T(P.X(h[0]), P.Y(h[1]) + 4.5, String(v), { c, s: 12.5 });
    });
    body += dot(P.X(px), P.Y(0), RED) + dot(P.X(0), P.Y(py), RED);
    return exo({
      title: 'Lire une forme linéaire sur ses lignes de niveau', skill: 'Relier une forme linéaire à ses lignes de niveau',
      statement: r`Soit $\varphi$ une forme linéaire sur $\mathbb{R}^2$. La figure montre trois de ses lignes de niveau : sur chaque droite, $\varphi$ garde la valeur écrite dans le rond.${svg(P.w, P.h, `Quadrillage d'unité 1 avec trois droites parallèles. La droite de niveau 0 passe par l'origine. La droite de niveau ${k} passe par les points ${vec([px, 0])} et ${vec([0, py])}. La droite de niveau ${-k} passe par les points ${vec([-px, 0])} et ${vec([0, -py])}.`, body)}On écrit $\varphi(x, y) = ax + by$. **Donner $(a ; b)$.**`,
      answer: rep(f), placeholder: '(a ; b)',
      hint1: 'Choisis une droite de niveau non nul et lis ses points d\'intersection avec les axes.', hint2: r`Sur l'axe des abscisses, $y = 0$ : si la droite de niveau $k$ passe par $(p, 0)$, alors $ap = k$.`,
      solution: r`La droite de niveau $${k}$ coupe l'axe des abscisses en $${vec([px, 0])}$. Donc $${lin([px], ['a'])} = ${k}$${px === 1 ? '' : `, et $a = ${f[0]}$`}.

Elle coupe l'axe des ordonnées en $${vec([0, py])}$. Donc $${lin([py], ['b'])} = ${k}$${py === 1 ? '' : `, et $b = ${f[1]}$`}.

Ainsi $\varphi(x, y) = ${lin(f, XYZ)}$. Son noyau est la droite de niveau $0$, et toutes les lignes de niveau lui sont parallèles.`
    });
  };

  const transRang = () => {
    const p = rnd(3, 7), n = rnd(3, 7), k = rnd(Math.max(1, p - n), p - 1), rg = p - k;
    return exo({
      title: 'Noyau et rang de la transposée', skill: 'Appliquer Ker ᵗu = (Im u)°',
      statement: r`Soit $u \in \mathcal{L}(E, F)$, avec $\dim E = ${p}$, $\dim F = ${n}$ et $\dim \text{Ker}\,u = ${k}$.

**Donner $(\dim \text{Ker}(\,{}^tu) ; \text{rg}(\,{}^tu))$.**`,
      answer: rep([n - rg, rg]), placeholder: '(dim Ker ; rang)',
      hint1: 'Commence par le rang de $u$, avec le théorème du rang.', hint2: r`$\,{}^tu$ a le même rang que $u$, mais elle est définie sur $F^{\ast}$, qui est de dimension $${n}$.`,
      solution: r`Le théorème du rang donne $\text{rg}(u) = ${p} - ${k} = ${rg}$, donc $\text{rg}(\,{}^tu) = ${rg}$.

$\,{}^tu$ va de $F^{\ast}$ dans $E^{\ast}$, et $\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$. Sa dimension est donc $\dim F - \text{rg}(u) = ${n} - ${rg} = ${n - rg}$.${n === rg ? r` La transposée est injective : c'est normal, car $u$ est surjective.` : ''}`
    });
  };

  const nbEquations = () => {
    const n = rnd(4, 5), v = () => [...Array(n)].map(() => rnd(-2, 3)), lie = Math.random() < 0.6, a = pick([1, 2, -1]), b = pick([1, -1, -2]);
    let u, w, z, libre;
    // Trois vecteurs sont libres si l'un des mineurs de taille 3 n'est pas nul
    const mineur = (i, j, k) => u[i] * (w[j] * z[k] - w[k] * z[j]) - u[j] * (w[i] * z[k] - w[k] * z[i]) + u[k] * (w[i] * z[j] - w[j] * z[i]);
    do { u = v(); w = v(); z = lie ? u.map((x, i) => a * x + b * w[i]) : v(); libre = [[0, 1, 2], [0, 1, 3], [0, 2, 3], [1, 2, 3]].some((t) => mineur(...t)); } while (libre === lie || colinS(u, w));
    const rk = lie ? 2 : 3;
    return exo({
      title: 'Nombre d\'équations d\'un sous-espace', skill: 'Calculer la dimension de l\'orthogonal d\'une famille',
      statement: r`Dans $\mathbb{R}^${n}$, soit $F = \text{Vect}(u, v, w)$ avec $u = ${vec(u)}$, $v = ${vec(w)}$ et $w = ${vec(z)}$.

**Combien faut-il d'équations linéaires indépendantes pour décrire $F$ ?**`,
      answer: String(n - rk), placeholder: 'Un entier',
      hint1: r`Le nombre cherché est $\dim F^{\circ} = ${n} - \dim F$.`, hint2: r`Trois vecteurs n'engendrent pas toujours un espace de dimension $3$ : cherche d'abord le rang de la famille.`,
      solution: r`${lie ? r`On remarque que $w = ${lin([a, b], ['u', 'v'])}$, et que $u$ et $v$ ne sont pas colinéaires. Donc $\dim F = 2$.` : r`Le pivot de Gauss montre que les trois vecteurs sont libres. Donc $\dim F = 3$.`}

Les équations de $F$ sont les éléments de $F^{\circ}$, de dimension $${n} - ${rk} = ${n - rk}$. Une base de $F^{\circ}$ donne $${n - rk}$ équation${n - rk > 1 ? 's indépendantes' : ''}, et on ne peut pas faire avec moins.`
    });
  };

  const baseDuale3 = () => {
    let P, z; do { P = pass3(); z = P.flat().filter((x) => !x).length; } while (z > 4 || z < 1);
    const Q = inv3(P), k = rnd(0, 2), e = [0, 1, 2].map((j) => colonne(P, j));
    return exo({
      title: 'Base duale en dimension 3', skill: 'Déterminer une forme coordonnée',
      statement: r`Dans $\mathbb{R}^3$, on considère la base formée de $e_1 = ${vec(e[0])}$, $e_2 = ${vec(e[1])}$ et $e_3 = ${vec(e[2])}$.

On écrit $e_${k + 1}^{\ast}(x, y, z) = ax + by + cz$. **Donner $(a ; b ; c)$.**`,
      answer: rep(Q[k]), placeholder: '(a ; b ; c)',
      hint1: r`Traduis la définition : $e_${k + 1}^{\ast}$ vaut $1$ sur $e_${k + 1}$ et $0$ sur les deux autres vecteurs.`, hint2: r`Tu obtiens trois équations en $a$, $b$, $c$. On peut aussi lire la ligne $${k + 1}$ de $P^{-1}$, où $P$ a pour colonnes $e_1$, $e_2$, $e_3$.`,
      solution: r`On traduit les trois conditions :
$$\begin{cases} ${e.map((x, j) => `${lin(x, ['a', 'b', 'c'])} = ${j === k ? 1 : 0}`).join(r` \\ `)} \end{cases}$$

On résout : $(a ; b ; c) = ${cpl(Q[k])}$, donc $e_${k + 1}^{\ast}(x, y, z) = ${lin(Q[k], XYZ)}$.

**Contrôle.** Les valeurs sur $e_1$, $e_2$ et $e_3$ sont $${e.map((x) => ps(x, Q[k])).join('$, $')}$. Cette forme dépend des trois vecteurs de la base, pas seulement de $e_${k + 1}$.`
    });
  };

  const anteduale3 = () => {
    let M, z; do { M = pass3(); z = M.flat().filter((x) => !x).length; } while (z > 4 || z < 1);
    const Q = inv3(M), k = rnd(0, 2), f = colonne(Q, k);
    return exo({
      title: 'Base antéduale en dimension 3', skill: 'Retrouver une base à partir de ses formes coordonnées',
      statement: r`Sur $\mathbb{R}^3$, on considère les formes linéaires
$$\begin{aligned} ${M.map((l, i) => r`\varphi_${i + 1}(x, y, z) & = ${lin(l, XYZ)}`).join(r`, \\ `)}. \end{aligned}$$

Elles forment une base du dual, de base antéduale $(f_1, f_2, f_3)$. **Donner les coordonnées de $f_${k + 1}$.**`,
      answer: rep(f), placeholder: '(x ; y ; z)',
      hint1: r`Quelles valeurs doivent prendre $\varphi_1$, $\varphi_2$ et $\varphi_3$ sur le vecteur $f_${k + 1}$ ?`, hint2: r`Il faut $\varphi_${k + 1}(f_${k + 1}) = 1$ et $0$ pour les deux autres formes. C'est un système dont les inconnues sont les coordonnées de $f_${k + 1}$.`,
      solution: r`On cherche $f_${k + 1} = (x, y, z)$ tel que
$$\begin{cases} ${M.map((l, i) => `${lin(l, XYZ)} = ${i === k ? 1 : 0}`).join(r` \\ `)} \end{cases}$$

On résout : $f_${k + 1} = ${vec(f)}$. C'est la **colonne** $${k + 1}$ de l'inverse de la matrice des coefficients.

**Contrôle.** $\varphi_1$, $\varphi_2$ et $\varphi_3$ prennent sur ce vecteur les valeurs $${M.map((l) => ps(l, f)).join('$, $')}$.`
    });
  };

  /** Coefficients c_i tels que la forme indiquée soit Σ c_i P(a_i) sur R_2[X] : fractions [numérateur, dénominateur] */
  const poids = (a, forme) => a.map((x, i) => {
    const [p, q] = a.filter((_, j) => j !== i), D = (x - p) * (x - q);
    if (forme.t === 'val') return [(forme.c - p) * (forme.c - q), D];
    if (forme.t === 'der') return [2 * forme.c - p - q, D];
    const [A, B] = forme.b; return [2 * (B ** 3 - A ** 3) - 3 * (p + q) * (B * B - A * A) + 6 * p * q * (B - A), 6 * D];
  });
  const trois = (titre, competence, a, forme, but, hint) => {
    const w = poids(a, forme), t3 = w.map(([n, d]) => ff(n, d)), D0 = (a[0] - a[1]) * (a[0] - a[2]);
    return exo({
      title: titre, skill: competence,
      statement: r`Il existe un unique triplet de réels $(\alpha ; \beta ; \gamma)$ tel que, pour tout $P \in \mathbb{R}_2[X]$,
$$${but} = ${[r`\alpha`, r`\beta`, r`\gamma`].map((l, i) => `${l}\\,P(${a[i]})`).join(' + ')}.$$

**Donner $(\alpha ; \beta ; \gamma)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; 3 ; -1).*`,
      answer: rep(w.map(([n, d]) => qa(n, d))), placeholder: '(α ; β ; γ)',
      hint1: 'On peut remplacer $P$ par $1$, $X$ et $X^2$, ou utiliser les polynômes de Lagrange.', hint2: hint,
      solution: r`Les évaluations en $${a[0]}$, $${a[1]}$ et $${a[2]}$ forment une base du dual de $\mathbb{R}_2[X]$. C'est la base duale des polynômes de Lagrange $(L_0, L_1, L_2)$. Le premier est
$$L_0 = \frac{1}{${D0}}${fac(a[1])}${fac(a[2])}.$$

On remplace $P$ par $L_0$ : il vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$. Le membre de droite devient $\alpha$, et le membre de gauche se calcule : $\alpha = ${t3[0]}$.

On fait de même avec $L_1$ et $L_2$ : $\beta = ${t3[1]}$ et $\gamma = ${t3[2]}$.

**Contrôle.** Pour $P = 1$, la somme $\alpha + \beta + \gamma$ doit être égale à $${forme.t === 'val' ? 1 : forme.t === 'der' ? 0 : forme.b[1] - forme.b[0]}$ : c'est bien le cas.`.replace(r`\frac{1}{1}`, '').replace(r`\frac{1}{-1}`, '-')
    });
  };
  const lagrangeVal = () => {
    const s = rnd(-2, 2), a = pick([[s, s + 1, s + 2], [s, s + 1, s + 3], [s, s + 2, s + 3]]), c = rnd(-4, 6, a);
    return trois('Prévoir une valeur avec trois autres', 'Décomposer une évaluation dans une base duale', a, { t: 'val', c }, `P(${c})`, r`Avec les polynômes de Lagrange, $\alpha = L_0(${c})$, où $L_0$ vaut $1$ en $${a[0]}$ et $0$ en $${a[1]}$ et $${a[2]}$.`);
  };
  const lagrangeDer = () => {
    const s = rnd(-2, 2), a = pick([[s, s + 1, s + 2], [s, s + 1, s + 3], [s, s + 2, s + 4]]), c = rnd(-3, 4);
    return trois('Une dérivée calculée avec trois valeurs', 'Décomposer P ↦ P\'(c) dans une base duale', a, { t: 'der', c }, `P'(${c})`, r`Avec $P = 1$, $X$ et $X^2$, tu obtiens trois équations. La première est $\alpha + \beta + \gamma = 0$.`);
  };
  const quadrature = () => {
    const h = rnd(1, 3), [a, b] = pick([[[-h, 0, h], [-h, h]], [[0, h, 2 * h], [0, 2 * h]], [[-1, 0, 1], [0, 1]], [[0, 1, 2], [0, 1]], [[-1, 0, 1], [0, 2]], [[0, 1, 2], [0, 3]], [[0, 1, 3], [0, 3]], [[-1, 0, 2], [0, 2]], [[-1, 1, 2], [0, 3]], [[-2, 0, 2], [0, 1]], [[-2, 0, 1], [-1, 1]]]);
    return trois('Une intégrale calculée avec trois valeurs', 'Construire une formule de quadrature par dualité', a, { t: 'int', b }, r`\int_{${b[0]}}^{\,${b[1]}} P(t)\,dt`, r`Avec $P = 1$, $X$ et $X^2$, tu obtiens trois équations. La première est $\alpha + \beta + \gamma = ${b[1] - b[0]}$.`);
  };

  const equationsR4 = () => {
    const [a, b, c, d] = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)], [m, n] = pick([[1, 2], [2, 1], [-1, 1], [1, -1], [1, 0], [0, 1]]), e = [1, 0, a, c], f = [0, 1, b, d], u = e.map((x, i) => x + m * f[i]), v = f.map((x, i) => x + n * e[i]);
    if ([a, b, c, d].filter((x) => !x).length > 1) return equationsR4();
    return exo({
      title: 'Équations d\'un plan de ℝ⁴', skill: 'Passer d\'une famille génératrice à un système d\'équations',
      statement: r`Dans $\mathbb{R}^4$, soit $F = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$.

$F$ est l'ensemble des vecteurs $(x, y, z, t)$ tels que $z = ax + by$ et $t = cx + dy$. **Donner $(a ; b ; c ; d)$.**`,
      answer: rep([a, b, c, d]), placeholder: '(a ; b ; c ; d)',
      hint1: 'Écris que $u$ et $v$ vérifient les deux équations.', hint2: r`Tu obtiens un système de deux équations pour $(a, b)$, et un autre pour $(c, d)$, avec les mêmes coefficients.`,
      solution: r`$u$ et $v$ doivent vérifier $z = ax + by$, puis $t = cx + dy$ :
$$\begin{cases} ${lin(u.slice(0, 2), ['a', 'b'])} = ${u[2]} \\ ${lin(v.slice(0, 2), ['a', 'b'])} = ${v[2]} \end{cases} \quad \text{et} \quad \begin{cases} ${lin(u.slice(0, 2), ['c', 'd'])} = ${u[3]} \\ ${lin(v.slice(0, 2), ['c', 'd'])} = ${v[3]} \end{cases}$$

On résout : $a = ${a}$, $b = ${b}$, $c = ${c}$ et $d = ${d}$.

Les deux équations sont indépendantes : l'espace des solutions est de dimension $4 - 2 = 2$. Il contient $F$, qui est aussi de dimension $2$ : les deux sont égaux.`
    });
  };

  const combNoyaux = () => {
    let f, g, a, b, h;
    do { f = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; g = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); h = f.map((x, i) => a * x + b * g[i]); } while (f[0] * g[1] === f[1] * g[0] || !h[0] || !h[1] || [...f, ...g].filter((x) => !x).length > 2);
    return exo({
      title: 'Une troisième équation inutile', skill: 'Reconnaître une forme combinaison linéaire de deux autres',
      statement: r`Dans $\mathbb{R}^3$, soit $D$ la droite d'équations
$$\begin{cases} ${lin(f, XYZ)} = 0 \\ ${lin(g, XYZ)} = 0 \end{cases}$$

**Pour quelle valeur de $m$ la droite $D$ est-elle contenue dans le plan d'équation $${lin([h[0], h[1]], XYZ)} + mz = 0$ ?**`,
      answer: String(h[2]), placeholder: 'Un entier',
      hint1: 'La troisième forme linéaire doit être nulle dès que les deux premières le sont.', hint2: r`Elle doit donc être une combinaison $\alpha\varphi_1 + \beta\varphi_2$. Trouve $\alpha$ et $\beta$ avec les coefficients de $x$ et de $y$.`,
      solution: r`On note $\varphi_1$, $\varphi_2$ et $\varphi$ les trois formes. $D \subset \text{Ker}\,\varphi$ signifie que $\varphi$ est dans $D^{\circ}$, qui est de dimension $3 - 1 = 2$ et engendré par $\varphi_1$ et $\varphi_2$. Donc $\varphi = \alpha\varphi_1 + \beta\varphi_2$.

Les coefficients de $x$ et de $y$ donnent
$$\begin{cases} ${lin([f[0], g[0]], [r`\alpha`, r`\beta`])} = ${h[0]} \\ ${lin([f[1], g[1]], [r`\alpha`, r`\beta`])} = ${h[1]} \end{cases} \quad \text{d'où} \quad \alpha = ${a}, \ \beta = ${b}.$$

Le coefficient de $z$ est donc $m = ${par(a)} \times ${par(f[2])} + ${par(b)} \times ${par(g[2])} = ${h[2]}$.`
    });
  };

  const DUA_VRAI = [
    propo(r`Toute forme linéaire non nulle sur $E$ est surjective sur $\mathbb{K}$.`, true, r`Son image est un sous-espace non nul de $\mathbb{K}$, qui est de dimension $1$.`),
    propo(r`Si toutes les formes linéaires s'annulent en $x$, alors $x = 0_E$.`, true, r`En particulier, toutes les coordonnées de $x$ dans une base sont nulles.`),
    propo(r`Si $u$ est surjective, alors $\,{}^tu$ est injective.`, true, r`$\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ} = E^{\circ} = \{0\}$.`),
    propo(r`Si $F \subset G$, alors $G^{\circ} \subset F^{\circ}$.`, true, r`Une forme nulle sur $G$ est nulle sur toute partie de $G$.`),
    propo(r`Deux formes linéaires non nulles de même noyau sont proportionnelles.`, true, r`Si $\varphi(a) = 1$, alors $\psi = \psi(a)\,\varphi$.`)
  ];
  const DUA_FAUX = [
    propo(r`Dans une base duale, $e_1^{\ast}$ ne dépend que du vecteur $e_1$.`, false, r`Dans $\mathbb{R}^2$ avec $e_1 = (1, 0)$ : si $e_2 = (0, 1)$, $e_1^{\ast}(x, y) = x$ ; si $e_2 = (1, 1)$, $e_1^{\ast}(x, y) = x - y$.`),
    propo(r`Un sous-espace décrit par $2$ équations linéaires est toujours de dimension $n - 2$.`, false, r`Ses équations peuvent être proportionnelles. C'est le rang du système qui compte.`),
    propo(r`$(F \cap G)^{\circ} = F^{\circ} \cap G^{\circ}$.`, false, r`Pour deux droites distinctes de $\mathbb{K}^2$, l'orthogonal de $F \cap G = \{0\}$ est $E^{\ast}$ entier, alors que $F^{\circ} \cap G^{\circ} = \{0\}$.`),
    propo(r`$\,{}^t(v \circ u) = {}^tv \circ {}^tu$.`, false, r`L'ordre est inversé : $\,{}^t(v \circ u) = {}^tu \circ {}^tv$.`),
    propo(r`Une forme linéaire non nulle ne s'annule qu'en $0_E$.`, false, r`Son noyau est de dimension $n - 1 \ge 1$ : il contient des vecteurs non nuls.`)
  ];
  const jugerDua = () => juger({
    titre: 'Dualité : juger des affirmations', competence: 'Manier le dual, l\'orthogonal et la transposée', sujet: r`Soit $E$ un espace vectoriel de dimension finie $n \ge 2$, $F$ et $G$ deux sous-espaces de $E$, $u$ et $v$ deux endomorphismes de $E$.`,
    vrai: DUA_VRAI, faux: DUA_FAUX, indice: r`Teste les affirmations dans $\mathbb{R}^2$, avec deux droites distinctes ou deux bases qui ont un vecteur commun.`, indice2: r`L'orthogonal et la transposée renversent l'ordre : inclusions, composées, injectif et surjectif.`
  });

  const ordreDua = () => pick([
    () => preuve('la famille duale est une base', r`Soit $(e_1, \dots, e_n)$ une base de $E$ et $e_i^{\ast}$ les formes définies par $e_i^{\ast}(e_j) = \delta_{ij}$. On veut démontrer que $(e_1^{\ast}, \dots, e_n^{\ast})$ est une base de $E^{\ast}$.`, [
      r`Soient $a_1, \dots, a_n$ des scalaires tels que $a_1e_1^{\ast} + \dots + a_ne_n^{\ast} = 0$.`,
      r`On applique cette forme nulle au vecteur $e_j$ : il ne reste que le terme $a_j$, donc $a_j = 0$.`,
      r`C'est vrai pour tout $j$ : tous les coefficients sont nuls et la famille est libre.`,
      r`Cette famille libre a $n$ éléments, et $\dim E^{\ast} = \dim E = n$ : c'est une base de $E^{\ast}$.`
    ], r`Pour étudier une relation entre formes, on l'applique à des vecteurs bien choisis.`),
    () => preuve('deux formes de même noyau', r`Soit $\varphi$ et $\psi$ deux formes linéaires non nulles de même noyau $H$. On veut démontrer que $\psi$ est proportionnelle à $\varphi$.`, [
      r`$\varphi$ n'est pas nulle : il existe un vecteur $a$ tel que $\varphi(a) = 1$.`,
      r`Soit $x \in E$. Avec ce vecteur $a$, on pose $y = x - \varphi(x)\,a$.`,
      r`On calcule $\varphi(y) = \varphi(x) - \varphi(x)\varphi(a) = 0$, donc $y \in H$.`,
      r`$H$ est aussi le noyau de $\psi$, donc $\psi(y) = 0$, c'est-à-dire $\psi(x) = \varphi(x)\,\psi(a)$.`,
      r`Cette égalité est vraie pour tout $x$ : $\psi = \psi(a)\,\varphi$.`
    ], r`Le vecteur $a$ sert de repère : tout $x$ s'écrit comme un vecteur de $H$ plus un multiple de $a$.`),
    () => preuve('noyau de la transposée', r`Soit $u \in \mathcal{L}(E, F)$. On veut démontrer que $\text{Ker}(\,{}^tu) = (\text{Im}\,u)^{\circ}$, en raisonnant par équivalences.`, [
      r`Soit $\psi \in F^{\ast}$. Par définition du noyau, $\psi \in \text{Ker}(\,{}^tu)$ équivaut à $\,{}^tu(\psi) = 0$, soit $\psi \circ u = 0$.`,
      r`Cette composée est nulle si et seulement si $\psi(u(x)) = 0$ pour tout $x \in E$.`,
      r`Quand $x$ décrit $E$, le vecteur $u(x)$ décrit $\text{Im}\,u$ : la condition précédente équivaut à « $\psi$ est nulle sur $\text{Im}\,u$ ».`,
      r`Être nulle sur $\text{Im}\,u$, c'est appartenir à $(\text{Im}\,u)^{\circ}$ : les deux ensembles sont égaux.`
    ], r`On en déduit la dimension du noyau, puis l'égalité des rangs de $u$ et de $\,{}^tu$.`),
    () => preuve('dimension de l\'orthogonal', r`Soit $F$ un sous-espace de dimension $p$ de $E$, avec $\dim E = n$. On veut démontrer que $\dim F^{\circ} = n - p$.`, [
      r`On choisit une base $(e_1, \dots, e_p)$ de $F$ et on la complète en une base $(e_1, \dots, e_n)$ de $E$.`,
      r`Dans la base duale de cette base, une forme s'écrit $\varphi = \varphi(e_1)\,e_1^{\ast} + \dots + \varphi(e_n)\,e_n^{\ast}$.`,
      r`Une telle forme est nulle sur $F$ si et seulement si ses $p$ premiers coefficients $\varphi(e_1), \dots, \varphi(e_p)$ sont nuls.`,
      r`Donc $F^{\circ} = \text{Vect}(e_{p+1}^{\ast}, \dots, e_n^{\ast})$ : cette famille est libre et a $n - p$ éléments.`
    ], r`On choisit la base qui rend la condition la plus simple à écrire.`)
  ])();

  // ===================================================================== L2-PRE : espaces préhilbertiens et euclidiens
  /** Trois vecteurs entiers deux à deux orthogonaux */
  const TRIPLES = [[[1, 1, 0], [1, -1, 0], [0, 0, 1]], [[1, 1, 1], [1, -1, 0], [1, 1, -2]], [[1, 2, 2], [2, 1, -2], [2, -2, 1]], [[1, 0, 1], [1, 0, -1], [0, 1, 0]], [[1, 1, 1], [1, 0, -1], [1, -2, 1]], [[1, 1, -1], [1, 0, 1], [1, -2, -1]], [[2, 1, 0], [1, -2, 0], [0, 0, 1]], [[1, 2, 0], [2, -1, 1], [2, -1, -5]]];
  const triple = () => { const p = melange([0, 1, 2]), s = [pick([1, -1]), pick([1, -1]), 1]; return melange(pick(TRIPLES)).map((v) => p.map((k, i) => v[k] * s[i])); };
  /** Combinaison entière de vecteurs */
  const comb = (c, V) => V[0].map((_, i) => V.reduce((s, v, j) => s + c[j] * v[i], 0));
  const vecF = (l) => `\\left(${l.map(([n, d]) => ff(n, d)).join(', ')}\\right)`;
  /** Somme des produits non nuls : « 2 \times 3 + (-1) \times 4 » */
  const prod = (u, v) => u.map((x, i) => (x && v[i] ? `${par(x)} \\times ${par(v[i])}` : '')).filter(Boolean).join(' + ') || '0';

  const psMatrices = () => {
    const A = [[rnd(-4, 5), rnd(-4, 5)], [rnd(-4, 5), rnd(-4, 5)]], B = [[rnd(-4, 5), rnd(-4, 5)], [rnd(-4, 5), rnd(-4, 5)]], s = ps(A.flat(), B.flat());
    if ([...A.flat(), ...B.flat()].filter((x) => !x).length > 2 || [0, 1].some((j) => A.every((l, i) => !l[j] || !B[i][j]))) return psMatrices();
    return exo({
      title: 'Produit scalaire de deux matrices', skill: 'Calculer avec le produit scalaire canonique des matrices',
      statement: r`On munit $\mathcal{M}_2(\mathbb{R})$ du produit scalaire $\langle A, B \rangle = \text{tr}(\,{}^tAB)$.

**Calculer $\langle A, B \rangle$** pour $A = ${mat(A)}$ et $B = ${mat(B)}$.`,
      answer: String(s), placeholder: 'Un entier',
      hint1: r`Seuls les deux coefficients diagonaux de $\,{}^tAB$ sont utiles.`, hint2: r`On obtient la somme des produits des coefficients placés au même endroit : $\langle A, B \rangle = \sum a_{ij}b_{ij}$.`,
      solution: r`Le coefficient $(1, 1)$ de $\,{}^tAB$ est $${prod([A[0][0], A[1][0]], [B[0][0], B[1][0]])} = ${A[0][0] * B[0][0] + A[1][0] * B[1][0]}$.

Le coefficient $(2, 2)$ est $${prod([A[0][1], A[1][1]], [B[0][1], B[1][1]])} = ${A[0][1] * B[0][1] + A[1][1] * B[1][1]}$.

La trace est leur somme : $\langle A, B \rangle = ${s}$. C'est le produit scalaire usuel des listes de coefficients.`
    });
  };

  const normeComb = () => {
    const a = rnd(1, 5), b = rnd(2, 5), c = rnd(-a * b + 1, a * b - 1, [0]), p = rnd(-3, 3, [0]), q = rnd(-3, 3, [0]), s = p * p * a * a + q * q * b * b + 2 * p * q * c;
    if (p === 1 && q === 1) return normeComb();
    return exo({
      title: 'Norme d\'une combinaison de deux vecteurs', skill: 'Développer une norme au carré',
      statement: r`Dans un espace préhilbertien réel, $\|u\| = ${a}$, $\|v\| = ${b}$ et $\langle u, v \rangle = ${c}$.

**Calculer $\|${lin([p, q], ['u', 'v'])}\|^2$.**`,
      answer: String(s), placeholder: 'Un entier',
      hint1: r`Écris le carré de la norme comme un produit scalaire et développe-le.`, hint2: r`$\|\alpha u + \beta v\|^2 = \alpha^2\|u\|^2 + 2\alpha\beta\langle u, v \rangle + \beta^2\|v\|^2$.`,
      solution: r`Par bilinéarité et symétrie, avec $\alpha = ${p}$ et $\beta = ${q}$ :

• $\alpha^2\|u\|^2 = ${p * p} \times ${a * a} = ${p * p * a * a}$ ;

• $2\alpha\beta\langle u, v \rangle = ${2 * p * q} \times ${par(c)} = ${2 * p * q * c}$ ;

• $\beta^2\|v\|^2 = ${q * q} \times ${b * b} = ${q * q * b * b}$.

La somme est $${s}$. Elle est positive, comme il se doit pour le carré d'une norme.`
    });
  };

  const coordOrtho = () => {
    const [b, n] = pick([[[[1, 2, 2], [2, 1, -2], [2, -2, 1]], 3], [[[2, 3, 6], [3, -6, 2], [6, 2, -3]], 7]]), p = melange([0, 1, 2]), e = melange(b).map((v) => p.map((k) => v[k])), x = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)], c = e.map((v) => ps(x, v));
    if (x.filter((t) => !t).length > 1) return coordOrtho();
    return exo({
      title: 'Coordonnées dans une base orthonormée', skill: 'Lire une coordonnée avec un produit scalaire',
      statement: r`Dans $\mathbb{R}^3$ euclidien canonique, on admet que $e_1 = \frac{1}{${n}}${vec(e[0])}$, $e_2 = \frac{1}{${n}}${vec(e[1])}$ et $e_3 = \frac{1}{${n}}${vec(e[2])}$ forment une base orthonormée.

**Donner les coordonnées $(a ; b ; c)$ de $x = ${vec(x)}$ dans cette base.**

*Fractions irréductibles si nécessaire, par exemple (1/3 ; -2 ; 5/3).*`,
      answer: rep(c.map((t) => qa(t, n))), placeholder: '(a ; b ; c)',
      hint1: 'Il n\'y a pas de système à résoudre : la base est orthonormée.', hint2: r`Dans une base orthonormée, la coordonnée de $x$ sur $e_i$ est $\langle x, e_i \rangle$.`,
      solution: r`La base est orthonormée, donc $x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2 + \langle x, e_3 \rangle e_3$.

${e.map((v, i) => r`• $\langle x, e_${i + 1} \rangle = \frac{1}{${n}}(${prod(x, v)}) = ${ff(c[i], n)}$${i < 2 ? ' ;' : '.'}`).join('\n\n')}

**Contrôle.** La somme des carrés de ces coordonnées est $${ps(x, x)}$, comme $\|x\|^2$.`
    });
  };

  const projFigure = () => {
    const d = pick([[1, 1], [2, 1], [1, 2], [-1, 1], [-2, 1], [-1, 2], [3, 1], [1, 3], [-3, 1]]), n = [-d[1], d[0]], N = ps(d, d);
    let p, m, k = 0; do { const s = rnd(-3, 3, [0]), t = rnd(-3, 3, [0]); p = d.map((x) => s * x); m = p.map((x, i) => x + t * n[i]); k++; } while (Math.abs(m[0]) > 5 || Math.abs(m[1]) > 4 || Math.abs(p[0]) > 5 || Math.abs(p[1]) > 4 || m[0] * m[1] === 0 && k < 40);
    const P = plan(-6, 6, -5, 5, 26, 14, 12), lim = Math.min(6 / Math.abs(d[0]), 5 / Math.abs(d[1])), D = d.map((x) => x * lim), c = ps(m, d);
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. La droite D passe par l'origine et par le point ${vec(d)}. Le vecteur x part de l'origine et arrive au point ${vec(m)}.`,
      P.body + L(P.X(-D[0]), P.Y(-D[1]), P.X(D[0]), P.Y(D[1]), { c: GREEN, w: 2.4 }) + dot(P.X(d[0]), P.Y(d[1]), GREEN) + T(P.X(D[0] * 0.9) + (d[0] > 0 ? -14 : 14), P.Y(D[1] * 0.9) - 6, 'D', { c: GREEN }) + fleche(P.X(0), P.Y(0), P.X(m[0]), P.Y(m[1]), BLUE) + nom(P, m, 'x', BLUE));
    return exo({
      title: 'Projeté orthogonal lu sur un quadrillage', skill: 'Construire ou calculer un projeté orthogonal',
      statement: r`Le quadrillage est orthonormé. La droite $D$ passe par l'origine et par le point vert.${fig}**Donner les coordonnées du projeté orthogonal $p(x)$ de $x$ sur $D$.**`,
      answer: rep(p), placeholder: '(a ; b)',
      hint1: 'Lis les coordonnées de $x$ et celles d\'un vecteur directeur $d$ de $D$.', hint2: r`$p(x) = \dfrac{\langle x, d \rangle}{\|d\|^2}\,d$. Sur la figure, la perpendiculaire à $D$ passant par la pointe de $x$ coupe $D$ en $p(x)$.`,
      solution: r`On lit $x = ${vec(m)}$ et $D = \text{Vect}(d)$ avec $d = ${vec(d)}$.

$\langle x, d \rangle = ${prod(m, d)} = ${c}$ et $\|d\|^2 = ${N}$. Donc $p(x) = \dfrac{${c}}{${N}}\,d = ${lin([c / N], ['d'])} = ${vec(p)}$.

**Contrôle.** $x - p(x) = ${vec(m.map((t, i) => t - p[i]))}$ est bien orthogonal à $d$ : $${prod(m.map((t, i) => t - p[i]), d)} = 0$.`
    });
  };

  const normalePlan = () => {
    let b, c, u, v;
    do {
      b = rnd(-3, 3); c = rnd(-3, 3); const f = () => { const y = rnd(-3, 3), z = rnd(-3, 3); return [-(b * y + c * z), y, z]; }; u = f(); v = f();
    } while (colinS(u, v) || Math.max(...u.map(Math.abs), ...v.map(Math.abs)) > 7 || !b && !c || u[1] * v[2] === u[2] * v[1]);
    return exo({
      title: 'Vecteur normal à un plan', skill: 'Trouver un vecteur orthogonal à deux autres',
      statement: r`Dans $\mathbb{R}^3$ euclidien canonique, soit $P = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$.

Le vecteur $n = (1, b, c)$ dirige $P^{\perp}$. **Donner $(b ; c)$.**`,
      answer: rep([b, c]), placeholder: '(b ; c)',
      hint1: r`Un vecteur est dans $P^{\perp}$ s'il est orthogonal à $u$ et à $v$.`, hint2: r`$\langle n, u \rangle = 0$ et $\langle n, v \rangle = 0$ : deux équations pour deux inconnues.`,
      solution: r`$n$ est orthogonal à $P$ si et seulement s'il est orthogonal à la famille génératrice $(u, v)$ :
$$\begin{cases} ${lin([u[0], u[1], u[2]], ['', 'b', 'c'])} = 0 \\ ${lin([v[0], v[1], v[2]], ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${b}$ et $c = ${c}$, donc $n = ${vec([1, b, c])}$.

Une équation de $P$ est $${lin([1, b, c], XYZ)} = 0$.`
    });
  };

  const paramOrtho = () => {
    let a, b, c, u, k, A, B;
    do { a = rnd(1, 5); c = rnd(1, 5); b = rnd(-3, 3, [0]); u = [rnd(-3, 3), rnd(-3, 3)]; A = a * u[0] + b * u[1]; B = b * u[0] + c * u[1]; k = rnd(-4, 4, [0]); } while (a * c <= b * b || !A || !B || k * A % B || Math.abs(k * A / B) > 12);
    const m = -k * A / B;
    return exo({
      title: 'Orthogonalité pour un autre produit scalaire', skill: 'Adapter l\'orthogonalité au produit scalaire choisi',
      statement: r`On munit $\mathbb{R}^2$ du produit scalaire
$$\langle x, y \rangle = ${lin([a, b, b, c], ['x_{1}y_{1}', 'x_{1}y_{2}', 'x_{2}y_{1}', 'x_{2}y_{2}'])}.$$

**Pour quelle valeur de $m$ les vecteurs $u = ${vec(u)}$ et $v = (${k}, m)$ sont-ils orthogonaux pour ce produit scalaire ?**`,
      answer: String(m), placeholder: 'Un entier',
      hint1: r`N'utilise pas la formule du produit scalaire canonique : remplace dans celle de l'énoncé.`, hint2: r`Calcule d'abord $\langle u, y \rangle$ pour $y = (y_1, y_2)$ quelconque : c'est une expression $\alpha y_1 + \beta y_2$.`,
      solution: r`On remplace $x$ par $u = ${vec(u)}$ : $\langle u, y \rangle = ${lin([A, B], ['y_1', 'y_2'])}$.

Avec $y = v = (${k}, m)$, la condition $\langle u, v \rangle = 0$ s'écrit $${lin([A * k, B], ['', 'm'])} = 0$, donc $m = ${m}$.

Pour le produit scalaire canonique, la condition serait différente : l'orthogonalité dépend du produit scalaire choisi.`
    });
  };

  const regression = () => {
    let xs, ys, n, sx, sy, sxx, sxy, D;
    do {
      xs = pick([[-1, 0, 1], [0, 1, 2], [-2, 0, 2], [-1, 0, 1, 2], [-2, -1, 1, 2], [-3, -1, 1, 3], [0, 1, 2, 3], [-1, 1, 3]]); n = xs.length; ys = xs.map(() => rnd(-2, 4));
      sx = ps(xs, xs.map(() => 1)); sy = ys.reduce((s, y) => s + y, 0); sxx = ps(xs, xs); sxy = ps(xs, ys); D = n * sxx - sx * sx;
    } while (D / G.gcd(D, Math.abs(n * sxy - sx * sy)) > 6 || D / G.gcd(D, Math.abs(sxx * sy - sx * sxy)) > 6 || n * sxy === sx * sy || alignes(xs, ys));
    const a = [n * sxy - sx * sy, D], b = [sxx * sy - sx * sxy, D];
    const P = plan(-4, 4, -3, 5, 30, 14, 12);
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1 avec ${n} points : ${xs.map((x, i) => vec([x, ys[i]])).join(', ')}.`, P.body + xs.map((x, i) => dot(P.X(x), P.Y(ys[i]), RED)).join(''));
    return exo({
      title: 'Droite des moindres carrés comme projection', skill: 'Traduire une approximation par une projection orthogonale',
      statement: r`On cherche la droite $y = ax + b$ qui passe au plus près des points de la figure : elle doit rendre minimale la somme $\sum (y_i - ax_i - b)^2$.${fig}**Donner $(a ; b)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
      answer: rep([qa(...a), qa(...b)]), placeholder: '(a ; b)',
      hint1: r`Pose $X = (x_1, \dots, x_${n})$, $Y = (y_1, \dots, y_${n})$ et $U = (1, \dots, 1)$. La somme est alors $\|Y - aX - bU\|^2$ dans $\mathbb{R}^${n}$.`, hint2: r`$aX + bU$ est le projeté orthogonal de $Y$ sur $\text{Vect}(X, U)$ : écris que $Y - aX - bU$ est orthogonal à $X$ et à $U$.`,
      solution: r`On lit $X = ${vec(xs)}$ et $Y = ${vec(ys)}$. On pose $U = ${vec(xs.map(() => 1))}$. Il faut rendre minimale $\|Y - aX - bU\|$ : $aX + bU$ est donc le projeté orthogonal de $Y$ sur $\text{Vect}(X, U)$.

$Y - aX - bU$ est orthogonal à $X$ et à $U$, ce qui donne
$$\begin{cases} ${lin([sxx, sx], ['a', 'b'])} = ${sxy} \\ ${lin([sx, n], ['a', 'b'])} = ${sy} \end{cases}$$

On trouve $a = ${ff(...a)}$ et $b = ${ff(...b)}$.`
    });
  };
  /** Vrai si les points sont alignés : la droite se lirait sans calcul */
  const alignes = (xs, ys) => xs.every((x, i) => (x - xs[0]) * (ys[1] - ys[0]) === (xs[1] - xs[0]) * (ys[i] - ys[0]));

  const schmidt3 = () => {
    const w = triple(), a = rnd(-2, 2, [0]), b = rnd(-2, 2, [0]), c = rnd(-2, 2, [0]), u2 = comb([c, 1], [w[0], w[1]]), u3 = comb([a, b, 1], w);
    if (grand([u2, u3]) > 9) return schmidt3();
    return exo({
      title: 'Gram-Schmidt sur trois vecteurs', skill: 'Retirer deux projections successives',
      statement: r`Dans $\mathbb{R}^3$ euclidien canonique, on applique le procédé de Gram-Schmidt, sans normaliser, à $u_1 = ${vec(w[0])}$, $u_2 = ${vec(u2)}$ et $u_3 = ${vec(u3)}$.

On pose $w_1 = u_1$, puis on calcule $w_2$ et $w_3$. **Donner les coordonnées de $w_3$.**`,
      answer: rep(w[2]), placeholder: '(a ; b ; c)',
      hint1: r`Commence par $w_2 = u_2 - \dfrac{\langle u_2, w_1 \rangle}{\|w_1\|^2}\,w_1$.`, hint2: r`Pour $w_3$, on retire à $u_3$ ses projections sur $w_1$ **et** sur $w_2$ (et non sur $u_2$).`,
      solution: r`**Calcul de $w_2$.** $\langle u_2, w_1 \rangle = ${ps(u2, w[0])}$ et $\|w_1\|^2 = ${ps(w[0], w[0])}$, donc $w_2 = ${lin([1, -c], ['u_2', 'w_1'])} = ${vec(w[1])}$.

**Calcul de $w_3$.** $\langle u_3, w_1 \rangle = ${ps(u3, w[0])}$, $\langle u_3, w_2 \rangle = ${ps(u3, w[1])}$ et $\|w_2\|^2 = ${ps(w[1], w[1])}$, donc $w_3 = ${lin([1, -a, -b], ['u_3', 'w_1', 'w_2'])} = ${vec(w[2])}$.

**Contrôle.** $w_3$ est orthogonal à $w_1$ et à $w_2$ : les deux produits scalaires sont nuls.`
    });
  };

  const matProj = () => {
    const p = rnd(-4, 4, [0]), q = rnd(1, 4), N = p * p + q * q, eq = Math.random() < 0.5, M = [[p * p, N], [p * q, N], [q * q, N]];
    if (G.gcd(Math.abs(p), q) > 1) return matProj();
    return exo({
      title: 'Matrice d\'une projection orthogonale', skill: 'Écrire la matrice d\'une projection sur une droite',
      statement: r`Dans $\mathbb{R}^2$ euclidien canonique, soit $D$ la droite ${eq ? r`d'équation $${lin([q, -p], XYZ)} = 0$` : r`engendrée par $${vec([p, q])}$`}. La matrice de la projection orthogonale sur $D$, dans la base canonique, est $M = \begin{pmatrix} a & b \\ b & d \end{pmatrix}$.

**Donner $(a ; b ; d)$.**

*Fractions irréductibles, par exemple (1/2 ; -1/2 ; 1/2).*`,
      answer: rep(M.map(([n, d]) => qa(n, d))), placeholder: '(a ; b ; d)',
      hint1: 'Les colonnes de $M$ sont les projetés des deux vecteurs de la base canonique.', hint2: r`Avec $u$ qui dirige $D$ : $p(x) = \dfrac{\langle x, u \rangle}{\|u\|^2}\,u$.`,
      solution: r`$D$ est dirigée par $u = ${vec([p, q])}$, avec $\|u\|^2 = ${N}$.

$p(1, 0) = \dfrac{${p}}{${N}}\,u = ${vecF([M[0], M[1]])}$ et $p(0, 1) = \dfrac{${q}}{${N}}\,u = ${vecF([M[1], M[2]])}$. On les écrit en colonnes :
$$M = \frac{1}{${N}}${mat([[p * p, p * q], [p * q, q * q]])}.$$

**Contrôle.** $M$ est symétrique et sa trace vaut $1$, la dimension de $D$.`
    });
  };

  const erreurPre = () => {
    const bad = rnd(1, 4); let u, v, x, a, b, t = triple(), N1, N2, k = 0;
    const cr = (s, w) => [s[1] * w[2] - s[2] * w[1], s[2] * w[0] - s[0] * w[2], s[0] * w[1] - s[1] * w[0]];
    for (;;) {
      if (++k > 400) { t = triple(); k = 0; }
      if (bad === 3) { u = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; v = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; } else { t = triple(); [u, v] = t; }
      x = [rnd(-5, 5), rnd(-5, 5), rnd(-5, 5)]; N1 = ps(u, u); N2 = ps(v, v);
      if (!N1 || !N2 || colinS(u, v)) continue;
      a = ps(x, u); b = ps(x, v);
      if (a % N1 || b % N2 || !a || !b) continue;
      if (bad === 3) { const n = cr(u, v); if (!ps(u, v) || ps(x, n) % ps(n, n) || !ps(x, n)) continue; }
      if (bad === 2 && !u.some((c) => Math.abs(c) > 1)) continue;
      break;
    }
    const A = bad === 1 ? a + N1 * pick([1, -1]) : a, n1 = bad === 2 ? u.reduce((s, c) => s + Math.abs(c), 0) : N1, c1 = [A, n1], c2 = b / N2;
    if (!A || bad === 2 && A % n1) return erreurPre();
    const q = c1[0] / c1[1], y = comb([q, c2], [u, v]), y2 = bad === 4 ? (() => { const i = y.findIndex((c, j) => c && c2 * v[j]); return i < 0 ? null : y.map((c, j) => (j === i ? q * u[j] - c2 * v[j] : c)); })() : y;
    if (!y2 || bad === 4 && String(y2) === String(y)) return erreurPre();
    const n = cr(u, v), kn = ps(x, n) / ps(n, n), vrai = bad === 3 ? x.map((c, i) => c - kn * n[i]) : comb([a / N1, c2], [u, v]);
    return G._errorQuestion({
      sujet: 'projeté orthogonal sur un plan', competence: 'Contrôler les hypothèses d\'une formule de projection',
      intro: r`Dans $\mathbb{R}^3$ euclidien canonique, un étudiant cherche le projeté orthogonal de $x = ${vec(x)}$ sur $F = \text{Vect}(u, v)$, avec $u = ${vec(u)}$ et $v = ${vec(v)}$.`,
      lignes: [
        r`$\langle x, u \rangle = ${A}$ et $\langle x, v \rangle = ${b}$.`,
        r`$\|u\|^2 = ${n1}$ et $\|v\|^2 = ${N2}$.`,
        r`On applique la formule de projection à la base $(u, v)$ de $F$ : $p(x) = ${lin([q, c2], ['u', 'v'])}$.`,
        r`Donc $p(x) = ${vec(y2)}$.`
      ],
      fausse: bad,
      pourquoi: [r`$\langle x, u \rangle = ${prod(x, u)} = ${a}$, et non $${A}$.`, r`$\|u\|^2$ est la somme des **carrés** des coordonnées : $${u.map((c) => c * c).join(' + ')} = ${N1}$, et non $${n1}$.`, r`Cette formule demande une base **orthogonale** de $F$. Or $\langle u, v \rangle = ${ps(u, v)} \neq 0$.`, r`Une coordonnée est fausse : le calcul de $${lin([q, c2], ['u', 'v'])}$ donne $${vec(y)}$.`][bad - 1],
      correction: bad === 3 ? r`On peut orthogonaliser $(u, v)$, ou retirer à $x$ sa composante sur un vecteur normal. $n = ${vec(n)}$ est orthogonal à $u$ et à $v$, et $\dfrac{\langle x, n \rangle}{\|n\|^2} = \dfrac{${ps(x, n)}}{${ps(n, n)}} = ${kn}$. Donc $p(x) = ${lin([1, -kn], ['x', 'n'])} = ${vec(vrai)}$.`
        : r`$\langle x, u \rangle = ${a}$, $\langle x, v \rangle = ${b}$, $\|u\|^2 = ${N1}$ et $\|v\|^2 = ${N2}$. Comme $\langle u, v \rangle = 0$, $p(x) = ${lin([a / N1, c2], ['u', 'v'])} = ${vec(vrai)}$.`,
      indice: 'Refais les produits scalaires, puis relis les hypothèses de la formule utilisée à la ligne $3$.', indice2: r`Vérifie aussi que $x - p(x)$ est orthogonal à $u$ et à $v$ : c'est ce qui caractérise le projeté.`
    }, 'L2-PRE', 3);
  };

  const manquePre = () => manque([
    { s: r`$F$ est un sous-espace d'un espace préhilbertien $E$.`, c: r`$E = F \oplus F^{\perp}$.`, h: [r`$F$ est de dimension finie.`, r`$F \neq E$.`, r`$F \cap F^{\perp} = \{0_E\}$.`, r`$F$ contient un vecteur non nul.`],
      f: [
        r`Dans l'espace des fonctions continues sur $[0 ; 1]$, le sous-espace des fonctions nulles en $0$ est différent de $E$, et son orthogonal est réduit à $0$.`,
        r`C'est toujours vrai, car un vecteur orthogonal à lui-même est nul. Ce qui peut manquer, c'est que la somme remplisse tout $E$.`,
        r`Un sous-espace non nul peut avoir un orthogonal trop petit : pense aux fonctions continues sur $[0 ; 1]$ nulles en $0$. Que faut-il pour projeter tout vecteur ?`
      ], p: r`En dimension finie, $F$ a une base orthonormée : on peut projeter tout vecteur sur $F$.

$F \cap F^{\perp} = \{0_E\}$ est toujours vrai, car un vecteur orthogonal à lui-même est nul. En dimension infinie, la somme $F \oplus F^{\perp}$ peut être plus petite que $E$ : dans l'espace des fonctions continues sur $[0 ; 1]$, avec le produit scalaire $\int_0^{\,1} fg$, le sous-espace des fonctions nulles en $0$ a un orthogonal réduit à $0$.` },
    { s: r`$(u, v)$ est une base d'un plan $F$ d'un espace euclidien $E$, et $x \in E$.`, c: r`le projeté orthogonal de $x$ sur $F$ est $\dfrac{\langle x, u \rangle}{\|u\|^2}u + \dfrac{\langle x, v \rangle}{\|v\|^2}v$.`, h: [r`$\langle u, v \rangle = 0$.`, r`$\|u\| = \|v\| = 1$.`, r`$x \notin F$.`, r`$E$ est de dimension $3$.`],
      f: [
        r`Des vecteurs de norme $1$ évitent les divisions, mais ils peuvent former un angle quelconque : la partie commune aux deux projections serait comptée deux fois.`,
        r`La position de $x$ ne change rien à la formule. C'est la base $(u, v)$ qu'il faut contrôler.`,
        r`La dimension de $E$ n'intervient pas : même dans $\mathbb{R}^3$, la formule est fausse si $u$ et $v$ forment un angle quelconque.`
      ], p: r`Si $u \perp v$, on vérifie que la différence entre $x$ et cette somme est orthogonale à $u$ et à $v$.

Des vecteurs de norme $1$ ne suffisent pas. Dans $\mathbb{R}^3$, avec $u = (1, 0, 0)$, $v = \left(\frac{3}{5}, \frac{4}{5}, 0\right)$ et $x = (1, 0, 1)$, la formule donne $u + \frac{3}{5}v$, au lieu de $u$.` },
    { s: r`$\varphi$ est une forme bilinéaire symétrique sur $E$ et $\varphi(x, x) \ge 0$ pour tout $x \in E$.`, c: r`$\varphi$ est un produit scalaire.`, h: [r`$\varphi(x, x) = 0$ seulement si $x = 0_E$.`, r`$\varphi(0_E, 0_E) = 0$.`, r`$\varphi(\lambda x, \lambda x) = \lambda^2\varphi(x, x)$ pour tout réel $\lambda$.`, r`$E$ est de dimension finie.`],
      f: [
        r`C'est vrai pour toute forme bilinéaire : cela n'apporte rien. Que se passe-t-il si $\varphi(x, x) = 0$ avec $x \neq 0$ ?`,
        r`C'est une conséquence de la bilinéarité : cela n'apporte rien. Quelle propriété d'un produit scalaire manque encore ?`,
        r`En dimension finie, $\varphi(x, y) = x_{1}y_{1}$ sur $\mathbb{R}^2$ est positive, mais $\varphi(x, x) = 0$ pour $x = (0, 1)$.`
      ], p: r`C'est le caractère **défini**. Les deux égalités proposées dans les autres réponses sont vraies pour toute forme bilinéaire : elles n'apportent rien.

Contre-exemple en dimension finie : $\varphi(x, y) = x_{1}y_{1}$ sur $\mathbb{R}^2$ est positive, mais $\varphi(x, x) = 0$ pour $x = (0, 1)$.` },
    { s: r`$p$ est un projecteur d'un espace euclidien $E$ : $p \circ p = p$.`, c: r`$p$ est une projection **orthogonale**.`, h: [r`$\text{Ker}\,p = (\text{Im}\,p)^{\perp}$.`, r`$\text{Ker}\,p \oplus \text{Im}\,p = E$.`, r`$\text{Ker}\,p \cap \text{Im}\,p = \{0_E\}$.`, r`$\text{rg}(p) = 1$.`],
      f: [
        r`C'est vrai pour tout projecteur, orthogonal ou non : cela n'apporte rien. Quelle relation d'orthogonalité faut-il ajouter ?`,
        r`C'est vrai pour tout projecteur, car $p(x) = x$ sur l'image : cela n'apporte rien.`,
        r`Le projecteur de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ est de rang $1$, mais son noyau, dirigé par $(1, -1)$, n'est pas orthogonal à son image.`
      ], p: r`C'est la définition : on projette parallèlement à l'orthogonal de l'image.

Pour tout projecteur, le noyau et l'image sont supplémentaires : ces deux réponses n'apportent rien. Le projecteur de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ est de rang $1$, mais son noyau est dirigé par $(1, -1)$, qui n'est pas orthogonal à $(1, 0)$.` },
    { s: r`$(u_1, \dots, u_p)$ est une famille orthogonale d'un espace préhilbertien.`, c: r`cette famille est libre.`, h: [r`Aucun des vecteurs $u_i$ n'est nul.`, r`$p$ est inférieur ou égal à la dimension de l'espace.`, r`Les vecteurs $u_i$ sont deux à deux distincts.`, r`Les vecteurs $u_i$ ont tous la même norme.`],
      f: [
        r`La famille $\big((0, 0), (1, 0)\big)$ de $\mathbb{R}^2$ est orthogonale et n'a que deux vecteurs : est-elle libre ?`,
        r`La famille $\big((0, 0), (1, 0)\big)$ est orthogonale et formée de vecteurs distincts : est-elle libre ?`,
        r`Cette norme commune pourrait être $0$ : une famille de vecteurs tous nuls est orthogonale et liée.`
      ], p: r`On prend le produit scalaire d'une relation $\sum a_iu_i = 0$ avec $u_j$ : il reste $a_j\|u_j\|^2 = 0$, donc $a_j = 0$ si $u_j \neq 0$.

La famille $\big((0, 0), (1, 0)\big)$ de $\mathbb{R}^2$ est orthogonale, ses deux vecteurs sont distincts, et pourtant elle est liée. Une famille de vecteurs tous nuls a aussi des normes égales.` }
  ], 'Quel théorème ou quelle définition donne cette conclusion ? Compare avec ce qu\'on sait déjà.', r`Élimine les hypothèses toujours vraies, puis cherche un contre-exemple dans $\mathbb{R}^2$ ou $\mathbb{R}^3$ pour les autres.`);

  const PRE_VRAI = [
    propo(r`Si $\|x + y\| = \|x - y\|$, alors $x$ et $y$ sont orthogonaux.`, true, r`$\|x + y\|^2 - \|x - y\|^2 = 4\langle x, y \rangle$.`),
    propo(r`Si $\langle x, z \rangle = \langle y, z \rangle$ pour tout $z \in E$, alors $x = y$.`, true, r`$x - y$ est orthogonal à tout vecteur, donc à lui-même : il est nul.`),
    propo(r`Si $F \subset G$, alors $G^{\perp} \subset F^{\perp}$.`, true, r`Un vecteur orthogonal à tout $G$ est orthogonal à la partie $F$ de $G$.`),
    propo(r`Si $p$ est la projection orthogonale sur $F$, alors $\|p(x)\| \le \|x\|$ pour tout $x$.`, true, r`Le théorème de Pythagore donne $\|x\|^2 = \|p(x)\|^2 + \|x - p(x)\|^2$.`),
    propo(r`Si $|\langle x, y \rangle| = \|x\|\,\|y\|$, alors $x$ et $y$ sont colinéaires.`, true, r`C'est le cas d'égalité de l'inégalité de Cauchy-Schwarz.`)
  ];
  const PRE_FAUX = [
    propo(r`Si $\|x\| = \|y\|$, alors $x = y$ ou $x = -y$.`, false, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ ont la même norme.`),
    propo(r`On a toujours $\|x + y\| = \|x\| + \|y\|$.`, false, r`Avec $y = -x \neq 0$, on trouve $0$ d'un côté et $2\|x\|$ de l'autre.`),
    propo(r`Si $x \perp y$ et $y \perp z$, alors $x \perp z$.`, false, r`Dans $\mathbb{R}^2$, on prend $x = z = (1, 0)$ et $y = (0, 1)$.`),
    propo(r`Si $\langle x, y \rangle = 0$, alors $x = 0_E$ ou $y = 0_E$.`, false, r`Dans $\mathbb{R}^2$, $(1, 0)$ et $(0, 1)$ sont orthogonaux et non nuls.`),
    propo(r`Deux plans perpendiculaires de l'espace $\mathbb{R}^3$, vus comme sous-espaces vectoriels, sont orthogonaux l'un à l'autre.`, false, r`Ils ont une droite commune. Or un vecteur non nul n'est pas orthogonal à lui-même. L'orthogonal d'un plan est une droite.`)
  ];
  const jugerPre = () => juger({
    titre: 'Produit scalaire : juger des affirmations', competence: 'Distinguer les propriétés du produit scalaire de celles du produit de deux nombres', sujet: r`Soit $E$ un espace euclidien de dimension au moins $2$, $F$ et $G$ deux sous-espaces de $E$, et $x, y, z \in E$.`,
    vrai: PRE_VRAI, faux: PRE_FAUX, indice: r`Dessine deux vecteurs du plan, par exemple $(1, 0)$ et $(0, 1)$, et teste chaque affirmation.`, indice2: r`Pour les affirmations sur les normes, élève au carré et développe : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$.`
  });

  const ordrePre = () => pick([
    () => preuve('une famille orthogonale est libre', r`Soit $(u_1, \dots, u_p)$ une famille orthogonale de vecteurs non nuls. On veut démontrer qu'elle est libre.`, [
      r`Soient $a_1, \dots, a_p$ des réels tels que $a_1u_1 + \dots + a_pu_p = 0_E$.`,
      r`On fixe un indice $j$ et on prend le produit scalaire des deux membres de cette relation avec $u_j$ : $\sum_i a_i\langle u_i, u_j \rangle = 0$.`,
      r`La famille est orthogonale : tous les termes de cette somme sont nuls, sauf celui de l'indice $j$. Il reste $a_j\|u_j\|^2 = 0$.`,
      r`Comme $u_j \neq 0_E$, on a $\|u_j\|^2 \neq 0$, donc $a_j = 0$.`,
      r`L'indice $j$ était quelconque : tous les coefficients sont nuls et la famille est libre.`
    ], r`Prendre le produit scalaire avec un vecteur bien choisi isole un coefficient : c'est l'outil de base du chapitre.`),
    () => preuve('orthogonal d\'une somme', r`Soit $F$ et $G$ deux sous-espaces de $E$. On veut démontrer que $(F + G)^{\perp} = F^{\perp} \cap G^{\perp}$, par double inclusion, en commençant par $(F + G)^{\perp} \subset F^{\perp} \cap G^{\perp}$.`, [
      r`Soit $x \in (F + G)^{\perp}$. Comme $F \subset F + G$ et $G \subset F + G$, $x$ est orthogonal à $F$ et à $G$.`,
      r`Donc $x \in F^{\perp} \cap G^{\perp}$ : la première inclusion est démontrée.`,
      r`Pour l'inclusion réciproque, soit $x \in F^{\perp} \cap G^{\perp}$, et soit $z = f + g$ un vecteur de $F + G$, avec $f \in F$ et $g \in G$.`,
      r`On calcule avec cette décomposition : $\langle x, z \rangle = \langle x, f \rangle + \langle x, g \rangle = 0$, car ces deux termes sont nuls.`,
      r`Ainsi $x$ est orthogonal à tout vecteur de $F + G$ : la seconde inclusion est démontrée, et les deux ensembles sont égaux.`
    ], r`Une égalité d'ensembles se démontre par double inclusion, en partant d'un élément quelconque.`),
    () => preuve('égalité du parallélogramme', r`On veut démontrer que $\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$, en commençant par développer $\|x + y\|^2$.`, [
      r`On développe par bilinéarité : $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$.`,
      r`On remplace $y$ par $-y$ dans cette égalité : $\|x - y\|^2 = \|x\|^2 - 2\langle x, y \rangle + \|y\|^2$.`,
      r`On ajoute les deux développements : les termes $2\langle x, y \rangle$ et $-2\langle x, y \rangle$ se compensent.`,
      r`Il reste $2\|x\|^2 + 2\|y\|^2$ dans le membre de droite : c'est l'égalité voulue.`
    ], r`En soustrayant au lieu d'ajouter, on obtient la formule de polarisation.`),
    () => preuve('la projection diminue la norme', r`Soit $p$ la projection orthogonale sur un sous-espace $F$ de dimension finie. On veut démontrer que $\|p(x)\| \le \|x\|$ pour tout $x \in E$.`, [
      r`On décompose $x = p(x) + z$, avec $p(x) \in F$ et $z = x - p(x) \in F^{\perp}$.`,
      r`Les deux vecteurs $p(x)$ et $z$ de cette décomposition sont donc orthogonaux.`,
      r`D'après le théorème de Pythagore, applicable grâce à cette orthogonalité, $\|x\|^2 = \|p(x)\|^2 + \|z\|^2$.`,
      r`Comme $\|z\|^2 \ge 0$, on en déduit $\|x\|^2 \ge \|p(x)\|^2$.`,
      r`Les normes sont positives : on passe à la racine carrée et on obtient $\|p(x)\| \le \|x\|$.`
    ], r`Il y a égalité si et seulement si $z = 0_E$, c'est-à-dire $x \in F$.`)
  ])();

  const schmidtPoly = () => {
    const a = pick([[-1, 0, 1], [0, 1, 2], [-2, 0, 2], [0, 1, 3], [-1, 1, 2], [1, 2, 3], [0, 2, 3], [-1, 0, 2], [-2, 0, 1], [-2, -1, 0], [-3, 0, 3], [-1, 1, 3], [-1, 0, 3], [0, 2, 4]]);
    const S = (k) => a.reduce((s, x) => s + x ** k, 0), D = 3 * S(2) - S(1) ** 2, b = [-(3 * S(3) - S(1) * S(2)), D], c = [S(1) * S(3) - S(2) ** 2, D];
    return exo({
      title: 'Polynôme orthogonal pour un produit scalaire discret', skill: 'Construire un polynôme orthogonal à 1 et à X',
      statement: r`On munit $\mathbb{R}_2[X]$ du produit scalaire
$$\langle P, Q \rangle = ${a.map((x) => `P(${x})Q(${x})`).join(' + ')}.$$

Il existe un unique polynôme $R = X^2 + bX + c$ orthogonal à $1$ et à $X$. **Donner $(b ; c)$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
      answer: rep([qa(...b), qa(...c)]), placeholder: '(b ; c)',
      hint1: r`Traduis $\langle R, 1 \rangle = 0$ et $\langle R, X \rangle = 0$ par deux équations.`, hint2: r`$\langle R, 1 \rangle$ est la somme des trois valeurs $R(${a[0]})$, $R(${a[1]})$ et $R(${a[2]})$. Pour $\langle R, X \rangle$, on multiplie chacune par $${a[0]}$, $${a[1]}$ ou $${a[2]}$ avant d'ajouter.`,
      solution: r`On a besoin des valeurs $R(x) = x^2 + bx + c$ pour $x = ${a[0]}$, $${a[1]}$ et $${a[2]}$.

La somme des $x$ vaut $${S(1)}$, celle des $x^2$ vaut $${S(2)}$ et celle des $x^3$ vaut $${S(3)}$. Les conditions $\langle R, 1 \rangle = 0$ et $\langle R, X \rangle = 0$ s'écrivent
$$\begin{cases} ${lin([S(2), S(1), 3], ['', 'b', 'c'])} = 0 \\ ${lin([S(3), S(2), S(1)], ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${ff(...b)}$ et $c = ${ff(...c)}$. C'est aussi le résultat du procédé de Gram-Schmidt appliqué à $(1, X, X^2)$, sans normaliser.`
    });
  };

  const distanceR4 = () => {
    const [u, v] = pick([[[1, 1, 0, 0], [0, 0, 1, 1]], [[1, 1, 1, 1], [1, -1, 1, -1]], [[1, 0, 1, 0], [0, 1, 0, -1]], [[1, 1, 1, 0], [1, -1, 0, 1]], [[1, 2, 0, 0], [0, 0, 1, -1]], [[1, 1, -1, 0], [1, 0, 1, 1]], [[1, 1, 1, 1], [1, 1, -1, -1]], [[2, 1, 0, 0], [0, 0, 1, 2]]]);
    const x = [rnd(-3, 4), rnd(-3, 4), rnd(-3, 4), rnd(-3, 4)], a = ps(x, u), b = ps(x, v), A = ps(u, u), B = ps(v, v), N = ps(x, x), num = N * A * B - a * a * B - b * b * A, den = A * B;
    if (!num || x.filter((t) => !t).length > 1 || !a && !b) return distanceR4();
    return exo({
      title: 'Distance à un plan de ℝ⁴', skill: 'Calculer une distance avec le théorème de Pythagore',
      statement: r`Dans $\mathbb{R}^4$ euclidien canonique, soit $F = \text{Vect}(u, v)$ avec $u = ${vec(u)}$ et $v = ${vec(v)}$, et soit $x = ${vec(x)}$.

**Calculer $d(x, F)^2$.**

*Écrire un entier ou une fraction irréductible.*`,
      answer: qa(num, den), placeholder: 'Entier ou fraction',
      hint1: r`Commence par comparer $u$ et $v$ : la base de $F$ a une propriété utile.`, hint2: r`$d(x, F)^2 = \|x\|^2 - \|p(x)\|^2$, et pour une base orthogonale $\|p(x)\|^2 = \dfrac{\langle x, u \rangle^2}{\|u\|^2} + \dfrac{\langle x, v \rangle^2}{\|v\|^2}$.`,
      solution: r`$\langle u, v \rangle = 0$ : $(u, v)$ est une base orthogonale de $F$.

$\langle x, u \rangle = ${a}$, $\|u\|^2 = ${A}$, $\langle x, v \rangle = ${b}$ et $\|v\|^2 = ${B}$. Donc
$$\|p(x)\|^2 = \frac{${par(a)}^2}{${A}} + \frac{${par(b)}^2}{${B}} = ${ff(a * a * B + b * b * A, den)}.$$

$p(x)$ et $x - p(x)$ sont orthogonaux : d'après Pythagore, $d(x, F)^2 = \|x\|^2 - \|p(x)\|^2 = ${N} - ${ff(a * a * B + b * b * A, den)} = ${ff(num, den)}$.`
    });
  };

  const retrouverPlan = () => {
    let b, c, k, p, x;
    do { b = rnd(-3, 3); c = rnd(-3, 3); k = rnd(-3, 3, [0]); const y = rnd(-3, 3), z = rnd(-3, 3); p = [-(b * y + c * z), y, z]; x = [p[0] + k, p[1] + k * b, p[2] + k * c]; } while (!b || !c || Math.max(...p.map(Math.abs), ...x.map(Math.abs)) > 9 || !p.some(Boolean));
    const d = x.map((t, i) => t - p[i]);
    return exo({
      title: 'Retrouver un plan à partir d\'un projeté', skill: 'Utiliser que x - p(x) est orthogonal au sous-espace',
      statement: r`Dans $\mathbb{R}^3$ euclidien canonique, le projeté orthogonal de $x = ${vec(x)}$ sur un plan vectoriel $P$ est $p(x) = ${vec(p)}$.

Le plan $P$ a pour équation $x + by + cz = 0$. **Donner $(b ; c)$.**`,
      answer: rep([b, c]), placeholder: '(b ; c)',
      hint1: r`Calcule $x - p(x)$. Quelle est sa position par rapport au plan $P$ ?`, hint2: r`Un vecteur normal $(\alpha, \beta, \gamma)$ donne l'équation $\alpha x + \beta y + \gamma z = 0$.`,
      solution: r`$x - p(x) = ${vec(d)}$ est orthogonal à $P$ et n'est pas nul : c'est un vecteur normal. Une équation de $P$ est donc $${lin(d, XYZ)} = 0$.

${d[0] === 1 ? 'On lit directement' : `On divise par $${d[0]}$ pour que le coefficient de $x$ soit $1$ :`} $b = ${b}$ et $c = ${c}$.

**Contrôle.** $p(x) = ${vec(p)}$ doit être dans $P$ : on vérifie que $${lin([1, b, c], XYZ)}$ est nul pour ces coordonnées.`
    });
  };

  // ===================================================================== L2-SYM : théorème spectral, isométries, formes quadratiques
  const quad2 = (a, b, c) => lin([a, b, c], ['x^2', 'xy', 'y^2']);

  const adjoint = () => {
    const A = [[rnd(-4, 5), rnd(-4, 5, [0])], [rnd(-4, 5, [0]), rnd(-4, 5)]], y = [rnd(-3, 4, [0]), rnd(-3, 4, [0])], z = [A[0][0] * y[0] + A[1][0] * y[1], A[0][1] * y[0] + A[1][1] * y[1]];
    if (A[0][1] === A[1][0]) return adjoint();
    return exo({
      title: 'Image par l\'adjoint', skill: 'Écrire la matrice de l\'adjoint dans une base orthonormée',
      statement: r`Dans $\mathbb{R}^2$ euclidien canonique, soit $u$ l'endomorphisme de matrice $A = ${mat(A)}$ dans la base canonique, et $u^{\ast}$ son adjoint.

**Donner les coordonnées de $u^{\ast}(y)$ pour $y = ${vec(y)}$.**`,
      answer: rep(z), placeholder: '(a ; b)',
      hint1: 'La base canonique est orthonormée : quelle est la matrice de l\'adjoint dans cette base ?', hint2: r`La matrice de $u^{\ast}$ est $\,{}^tA$ : on échange les lignes et les colonnes de $A$.`,
      solution: r`La base canonique est orthonormée, donc la matrice de $u^{\ast}$ est $\,{}^tA = ${mat([[A[0][0], A[1][0]], [A[0][1], A[1][1]]])}$.

Donc $u^{\ast}(y) = ${mat([[A[0][0], A[1][0]], [A[0][1], A[1][1]]])}${col(y)} = ${col(z)}$.

**Contrôle.** Avec $x = (1, 0)$ : $\langle u(x), y \rangle = ${prod([A[0][0], A[1][0]], y)} = ${z[0]}$, et c'est bien $\langle x, u^{\ast}(y) \rangle$.`
    });
  };

  const formePolaire = () => {
    const a = rnd(-3, 4, [0]), b = rnd(-3, 3, [0]), c = rnd(-3, 4, [0]), u = [rnd(-2, 3, [0]), rnd(-2, 3)], v = [rnd(-2, 3), rnd(-2, 3, [0])], s = a * u[0] * v[0] + b * (u[0] * v[1] + u[1] * v[0]) + c * u[1] * v[1];
    if (colinS(u, v)) return formePolaire();
    return exo({
      title: 'Valeur de la forme polaire', skill: 'Passer d\'une forme quadratique à sa forme polaire',
      statement: r`Sur $\mathbb{R}^2$, soit $q(x, y) = ${quad2(a, 2 * b, c)}$ et $\varphi$ sa forme polaire.

**Calculer $\varphi(u, v)$** pour $u = ${vec(u)}$ et $v = ${vec(v)}$.`,
      answer: String(s), placeholder: 'Un entier',
      hint1: 'Écris d\'abord la matrice symétrique de $q$ : attention au coefficient de $xy$.', hint2: r`Si $u = (x_1, y_1)$ et $v = (x_2, y_2)$, le terme $${lin([2 * b], ['xy'])}$ de $q$ donne $${lin([b], [`(x_1y_2 + x_2y_1)`])}$ dans $\varphi(u, v)$.`,
      solution: r`La matrice de $q$ est $${mat([[a, b], [b, c]])}$ : le coefficient de $xy$ se partage en deux.

$$\varphi(u, v) = ${mat([u])}${mat([[a, b], [b, c]])}${col(v)} = ${mat([u])}${col([a * v[0] + b * v[1], b * v[0] + c * v[1]])} = ${s}.$$

**Contrôle.** $\frac{1}{2}\big(q(u + v) - q(u) - q(v)\big)$ donne le même résultat.`
    });
  };

  const completerOrtho = () => {
    const [b, n] = pick([[[[1, 2, 2], [2, 1, -2], [2, -2, 1]], 3], [[[2, 3, 6], [3, -6, 2], [6, 2, -3]], 7], [[[1, 8, 4], [4, -4, 7], [8, 1, -4]], 9]]), p = melange([0, 1, 2]), e = melange(b).map((v) => p.map((k) => v[k]));
    const [u, v] = e, w = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]].map((x) => x / n), s = pick([1, -1]), z = w.map((x) => s * x);
    return exo({
      title: 'Compléter une matrice orthogonale', skill: 'Utiliser l\'orthogonalité des colonnes et le déterminant',
      statement: r`La matrice $M = \dfrac{1}{${n}}${mat([0, 1, 2].map((i) => [u[i], v[i], 'abc'[i]]))}$ est orthogonale, de déterminant $${s}$.

**Donner $(a ; b ; c)$.**`,
      answer: rep(z), placeholder: '(a ; b ; c)',
      hint1: 'Les colonnes d\'une matrice orthogonale sont deux à deux orthogonales, de norme $1$.', hint2: r`Il n'y a que deux possibilités, opposées l'une de l'autre. Le signe du déterminant permet de choisir.`,
      solution: r`On cherche $(a, b, c)$ orthogonal aux deux premières colonnes, avec $a^2 + b^2 + c^2 = ${n * n}$. Les deux solutions sont $${vec(w)}$ et $${vec(w.map((x) => -x))}$.

Le produit vectoriel des deux premières colonnes donne la troisième quand $\det(M) = 1$ : c'est $${vec(w)}$. Ici $\det(M) = ${s}$, donc $(a ; b ; c) = ${cpl(z)}$.

**Contrôle.** La première ligne est aussi de norme $1$ : $${[u[0], v[0], z[0]].map((x) => x * x).join(' + ')} = ${n * n}$.`
    });
  };

  const axeSymetrie = () => {
    let p, q; do { p = rnd(1, 4); q = rnd(-4, 4, [0]); } while (G.gcd(p, Math.abs(q)) > 1 || p === Math.abs(q));
    const N = p * p + q * q, g = G.gcd(G.gcd(Math.abs(p * p - q * q), Math.abs(2 * p * q)), N), a = (p * p - q * q) / g, b = 2 * p * q / g, n = N / g;
    return exo({
      title: 'Axe d\'une réflexion du plan', skill: 'Trouver les vecteurs invariants d\'une réflexion',
      statement: r`Dans $\mathbb{R}^2$ euclidien canonique, la matrice $S = \dfrac{1}{${n}}${mat([[a, b], [b, -a]])}$ est celle d'une réflexion.

Son axe a pour équation $y = mx$. **Que vaut $m$ ?**

*Écrire un entier ou une fraction irréductible.*`,
      answer: qa(q, p), placeholder: 'Entier ou fraction',
      hint1: 'Quels vecteurs une réflexion laisse-t-elle invariants ?', hint2: r`Résous $SX = X$ : les deux équations obtenues sont proportionnelles, une seule suffit.`,
      solution: r`L'axe est l'ensemble des vecteurs invariants. La première ligne de $SX = X$ s'écrit $\dfrac{${lin([a, b], XYZ)}}{${n}} = x$, soit $${lin([b], ['y'])} = ${lin([n - a], ['x'])}$.

Donc $y = \dfrac{${n - a}}{${b}}x`.replace(/\\dfrac\{(\d+)\}\{-(\d+)\}x$/, (_, x, y) => r`-\dfrac{${x}}{${y}}x`) + r`$, c'est-à-dire $m = ${ff(q, p)}$.

**Contrôle.** L'image de $${vec([p, q])}$ par $S$ est bien $${vec([p, q])}$.`
    });
  };

  const composeSym = () => {
    let a, b, k; do { a = rnd(0, 11); b = rnd(0, 11, [a]); k = b - a; } while (Math.abs(k) === 6);
    k = ((k + 5) % 12 + 12) % 12 - 5;
    const ang = (n) => { const g = G.gcd(n, 12), x = n / g, y = 12 / g, t = `${x === 1 ? '' : x}\\pi`; return n ? (y === 1 ? t : `\\frac{${t}}{${y}}`) : '0'; };
    return exo({
      title: 'Composée de deux réflexions', skill: 'Reconnaître une rotation et calculer son angle',
      statement: r`Dans le plan euclidien orienté, on note $s_1$ la réflexion d'axe $D_1$ et $s_2$ la réflexion d'axe $D_2$. Les droites $D_1$ et $D_2$ font avec l'axe des abscisses les angles $${ang(a)}$ et $${ang(b)}$.

$s_2 \circ s_1$ est la rotation d'angle $\theta = \dfrac{k\pi}{6}$, avec $\theta \in {]-\pi ; \pi]}$. **Donner l'entier $k$.**`,
      answer: String(k), placeholder: 'Un entier relatif',
      hint1: r`La matrice de la réflexion dont l'axe fait un angle $\alpha$ avec l'axe des abscisses est $S_{2\alpha}$.`, hint2: r`$S_{\beta}S_{\alpha} = R_{\beta - \alpha}$ : l'angle de la rotation est le **double** de l'angle entre les deux axes.`,
      solution: r`Les matrices de $s_1$ et $s_2$ sont $S_\alpha$ et $S_\beta$, où $\alpha$ et $\beta$ sont les doubles des angles des axes : $\alpha = ${ang(2 * a)}$ et $\beta = ${ang(2 * b)}$.

$S_\beta S_\alpha = R_{\beta - \alpha}$, et $\beta - \alpha = \dfrac{${b - a}\pi}{6}$.

${b - a === k ? r`Cet angle est déjà dans $]-\pi ; \pi]$, donc $k = ${k}$.` : r`On ${b - a > 0 ? 'retire' : 'ajoute'} $2\pi$ pour revenir dans $]-\pi ; \pi]$ : $k = ${k}$.`}

Attention à l'ordre : $s_1 \circ s_2$ est la rotation d'angle opposé.`
    });
  };

  const defPos2 = () => {
    let b, c, q, ans, sol;
    if (Math.random() < 0.5) {
      const d = rnd(2, 6), [x, y] = pick([[1, d * d], [d * d, 1], [d, d], ...[2, 3, 4].filter((k) => d * d % k === 0).map((k) => [k, d * d / k])]);
      q = `${lin([x], ['x^2'])} + 2txy + ${lin([y], ['y^2'])}`; ans = `]-${d};${d}[`;
      sol = r`La matrice est $${mat([[x, 't'], ['t', y]])}$. On a $\Delta_1 = ${x} > 0$ et $\Delta_2 = ${x * y} - t^2$.

$\Delta_2 > 0$ équivaut à $t^2 < ${d * d}$, c'est-à-dire $t \in {]-${d} ; ${d}[}$.

Pour $t = ${d}$, la forme est encore positive, mais elle s'annule sur une droite : les bornes sont exclues.`;
    } else {
      c = rnd(1, 4); b = rnd(-6, 6, [0]); if (b * b % c) return defPos2();
      const m = b * b / c;
      q = `tx^2 ${b < 0 ? '-' : '+'} ${2 * Math.abs(b)}xy + ${lin([c], ['y^2'])}`; ans = `]${m};+∞[`;
      sol = r`La matrice est $${mat([['t', b], [b, c]])}$. Il faut $\Delta_1 = t > 0$ et $\Delta_2 = ${lin([c], ['t'])} - ${b * b} > 0$.

La seconde condition donne $t > ${m}$, et elle entraîne la première. L'ensemble cherché est $]${m} ; +\infty[$.

Pour $t = ${m}$, la forme est encore positive, mais elle s'annule sur une droite : la borne est exclue.`;
    }
    return exo({
      title: 'Définie positive selon un paramètre', skill: 'Appliquer le critère de Sylvester en taille 2', answerType: 'intervalle',
      statement: r`Pour $t \in \mathbb{R}$, on considère la forme quadratique $q(x, y) = ${q}$ sur $\mathbb{R}^2$.

**Pour quelles valeurs de $t$ est-elle définie positive ?**

*Écrire un intervalle, par exemple ]-1 ; 4] ou ]2 ; +∞[.*`,
      answer: ans, placeholder: 'Un intervalle',
      hint1: 'Écris la matrice de $q$, puis ses deux mineurs principaux.', hint2: r`$\begin{pmatrix} a & b \\ b & c \end{pmatrix}$ est définie positive si et seulement si $a > 0$ et $ac - b^2 > 0$.`, solution: sol
    });
  };

  const ellipseFigure = () => {
    const [p, q] = pick([[1, 0], [1, 0], [1, 1], [1, 1], [1, -1], [2, 1], [1, 2], [1, -2], [2, -1]]), n = p * p + q * q, m = n > 2 ? 2 : n > 1 ? 4 : 5; let s, t; do { s = rnd(1, m); t = rnd(1, m, [s]); } while (Math.max(s, t) * Math.max(Math.abs(p), Math.abs(q)) > 5 || Math.max(s, t) / Math.min(s, t) > 3);
    const A = [s * p, s * q], B = [-t * q, t * p], g = G.gcd(s * s, t * t), f = pick([1, 1, 2]), k = f * n * s * s * t * t / g, la = f * t * t / g, lb = f * s * s / g, sol = [la, lb].sort((x, y) => x - y);
    const M = Math.max(2, Math.ceil(Math.max(s, t) * Math.sqrt(n))), P = plan(-M, M, -M, M, Math.min(30, 150 / M), 14, 12);
    const pts = [...Array(72)].map((_, i) => { const x = Math.cos(i * Math.PI / 36), y = Math.sin(i * Math.PI / 36); return `${R2(P.X(x * A[0] + y * B[0]))},${R2(P.Y(x * A[1] + y * B[1]))}`; }).join(' ');
    const fig = svg(P.w, P.h, `Quadrillage d'unité 1. Une ellipse de centre l'origine a pour sommets les points ${vec(A)}, ${vec(B)} et leurs symétriques par rapport à l'origine.`,
      P.body + `<polygon points="${pts}" fill="${BLUE}" fill-opacity="0.08" stroke="${BLUE}" stroke-width="2.4"/>` + [A, B].map((v) => L(P.X(-v[0]), P.Y(-v[1]), P.X(v[0]), P.Y(v[1]), { c: SOFT, w: 1.4, d: '5 4' }) + dot(P.X(v[0]), P.Y(v[1]), RED) + dot(P.X(-v[0]), P.Y(-v[1]), RED)).join(''));
    return exo({
      title: 'Lire des valeurs propres sur une ellipse', skill: 'Relier les demi-axes d\'une ellipse aux valeurs propres',
      statement: r`Soit $q$ une forme quadratique sur $\mathbb{R}^2$ euclidien. L'ellipse d'équation $q(x, y) = ${k}$ est tracée ci-dessous, avec ses quatre sommets.${fig}**Donner les valeurs propres de la matrice de $q$, dans l'ordre croissant.**

*Écrire par exemple (2 ; 7).*`,
      answer: rep(sol), placeholder: '(λ₁ ; λ₂)',
      hint1: 'Les axes de l\'ellipse sont dirigés par des vecteurs propres : chaque sommet est un vecteur propre.', hint2: r`Si $X$ est un vecteur propre associé à $\lambda$, alors $q(X) = \lambda\|X\|^2$. Ici, $q(X) = ${k}$ pour chaque sommet.`,
      solution: r`Un sommet $X$ est un vecteur propre, donc $q(X) = \lambda\|X\|^2 = ${k}$.

• Pour $X = ${vec(A)}$ : $\|X\|^2 = ${n * s * s}$, donc $\lambda = \dfrac{${k}}{${n * s * s}} = ${la}$.

• Pour $X = ${vec(B)}$ : $\|X\|^2 = ${n * t * t}$, donc $\lambda = \dfrac{${k}}{${n * t * t}} = ${lb}$.

Dans l'ordre croissant : $${cpl(sol)}$. Le grand axe correspond à la **plus petite** valeur propre.`
    });
  };

  const signature3 = () => {
    let a, b, c, p, u, v, C; const S6 = ['x^2', 'y^2', 'z^2', 'xy', 'xz', 'yz'];
    do {
      a = pick([1, 1, -1, 2, -2]); b = pick([1, -1, 1, -1, 2, -3]); c = pick([0, 1, -1, 2, -2, 3]); p = rnd(-2, 2, [0]); u = rnd(-2, 2); v = rnd(-2, 2, [0]);
      C = [a, a * p * p + b, a * u * u + b * v * v + c, 2 * a * p, 2 * a * u, 2 * a * p * u + 2 * b * v];
    } while (grand([C]) > 12 || !C[5]);
    const sg = [a, b, c], s = sg.filter((x) => x > 0).length, t = sg.filter((x) => x < 0).length, l1 = lin([1, p, u], XYZ), l2 = lin([1, v], ['y', 'z']);
    return exo({
      title: 'Signature d\'une forme à trois variables', skill: 'Conduire une réduction de Gauss complète',
      statement: r`Sur $\mathbb{R}^3$, soit
$$q(x, y, z) = ${lin(C, S6)}.$$

**Donner sa signature $(s ; t)$.**

*$s$ est le nombre de carrés à coefficient strictement positif, $t$ celui des carrés à coefficient strictement négatif.*`,
      answer: rep([s, t]), placeholder: '(s ; t)',
      hint1: 'Applique la méthode de Gauss en commençant par regrouper tous les termes qui contiennent $x$.', hint2: r`Le premier carré est $${lin([a], [`(${l1})^2`])}$. Développe-le et retranche-le de $q$ : il ne reste que $y$ et $z$.`,
      solution: r`**Termes en $x$.** On les regroupe dans $${lin([a], [`(${l1})^2`])}$. Le reste est
$$${lin([b, b * v * v + c, 2 * b * v], ['y^2', 'z^2', 'yz'])}.$$

**Termes en $y$.** Ce reste s'écrit $${lin([b, c], [`(${l2})^2`, 'z^2'])}$. Donc
$$q = ${lin([a, b, c], [`(${l1})^2`, `(${l2})^2`, 'z^2'])}.$$

Les formes linéaires utilisées sont indépendantes, car elles sont échelonnées. Les coefficients sont $${(c ? sg : [a, b]).join('$, $')}$ : la signature est $${cpl([s, t])}$.${c ? '' : r` Le rang est $2$ : la forme est dégénérée.`}`
    });
  };

  const defPos3 = () => {
    let a, c, d, e, R; do { a = rnd(1, 5); c = rnd(1, 6); e = rnd(1, 5); d = rnd(-3, 3, [0]); R = a * (c * e - d * d) / e; } while (R < 1 || !Number.isInteger(Math.sqrt(R)));
    const m = Math.sqrt(R), D = a * (c * e - d * d);
    return exo({
      title: 'Critère de Sylvester avec un paramètre', skill: 'Appliquer le critère de Sylvester en taille 3', answerType: 'intervalle',
      statement: r`Pour $t \in \mathbb{R}$, soit $A = ${mat([[a, 't', 0], ['t', c, d], [0, d, e]])}$.

**Pour quelles valeurs de $t$ la matrice $A$ est-elle définie positive ?**

*Écrire un intervalle, par exemple ]-1 ; 4] ou ]2 ; +∞[.*`,
      answer: `]-${m};${m}[`, placeholder: 'Un intervalle',
      hint1: r`Calcule les trois mineurs principaux $\Delta_1$, $\Delta_2$ et $\Delta_3 = \det(A)$.`, hint2: r`Il faut $\Delta_1 > 0$, $\Delta_2 > 0$ **et** $\Delta_3 > 0$ : compare les deux conditions obtenues sur $t^2$.`,
      solution: r`$\Delta_1 = ${a} > 0$.

$\Delta_2 = ${a * c} - t^2$ : il faut $t^2 < ${a * c}$.

$\Delta_3 = ${a === 1 ? '' : a + ' \\times '}(${c} \times ${e} - ${par(d)}^2) - t \times ${lin([e], ['t'])} = ${D} - ${lin([e], ['t^2'])}$ : il faut $t^2 < ${R}$.

Comme $${R} < ${a * c}$, la troisième condition entraîne la deuxième. Donc $A$ est définie positive si et seulement si $t \in {]-${m} ; ${m}[}$.`
    });
  };

  const troisiemePropre = () => {
    let u, v, w, l; do { [u, v, w] = triple(); } while (!w[0] || w[1] % w[0] || w[2] % w[0] || !w[1] && !w[2]);
    w = w.map((x) => x / w[0]); l = melange([-3, -2, -1, 0, 1, 2, 3, 4, 5]).slice(0, 3);
    return exo({
      title: 'Troisième direction propre d\'une matrice symétrique', skill: 'Utiliser l\'orthogonalité des sous-espaces propres',
      statement: r`Une matrice $S \in \mathcal{M}_3(\mathbb{R})$ **symétrique** a pour valeurs propres $${l[0]}$, $${l[1]}$ et $${l[2]}$.

Le vecteur $u = ${vec(u)}$ est propre pour $${l[0]}$ et $v = ${vec(v)}$ est propre pour $${l[1]}$. Il existe un vecteur propre pour $${l[2]}$ de la forme $w = (1, b, c)$.

**Donner $(b ; c)$.**`,
      answer: rep(w.slice(1)), placeholder: '(b ; c)',
      hint1: 'La matrice elle-même n\'est pas donnée : on n\'en a pas besoin. Quelle propriété du théorème spectral peut servir ?', hint2: r`Les sous-espaces propres d'une matrice symétrique réelle sont deux à deux orthogonaux : $w$ est orthogonal à $u$ et à $v$.`,
      solution: r`$S$ est symétrique réelle et ses trois valeurs propres sont distinctes : les vecteurs propres associés sont deux à deux orthogonaux. Donc
$$\begin{cases} \langle w, u \rangle = ${lin(u, ['', 'b', 'c'])} = 0 \\ \langle w, v \rangle = ${lin(v, ['', 'b', 'c'])} = 0 \end{cases}$$

On trouve $b = ${w[1]}$ et $c = ${w[2]}$.

Sans l'hypothèse « symétrique », on ne pourrait rien dire de cette troisième direction.`
    });
  };

  const CONIQUES = ['Une ellipse.', 'Une hyperbole.', 'Deux droites parallèles.', 'L\'ensemble vide.'];
  /** Racine carrée d'une fraction, simplifiée si c'est un carré */
  const racF = (n, d) => { const g = G.gcd(n, d), a = Math.sqrt(n / g), b = Math.sqrt(d / g); return Number.isInteger(a) && Number.isInteger(b) ? ff(a, b) : r`\sqrt{${ff(n, d)}}`; };
  const natureConique = () => {
    const cas = rnd(0, 3), k = rnd(1, 9); let a, b, c;
    for (;;) {
      a = rnd(-6, 6, [0]); c = rnd(-6, 6, [0]); b = rnd(-5, 5, [0]); const d = a * c - b * b;
      if ([d > 0 && a > 0, d < 0, d === 0 && a > 0, d > 0 && a < 0][cas]) break;
    }
    const d = a * c - b * b, tr = a + c;
    return qcm({
      title: 'Nature d\'une conique', skill: 'Reconnaître une conique avec le signe des valeurs propres',
      statement: r`Dans le plan euclidien, on considère l'ensemble $\mathcal{C}$ d'équation $${quad2(a, 2 * b, c)} = ${k}$.

**Quelle est sa nature ?**`,
      options: [CONIQUES[cas], ...CONIQUES.filter((_, i) => i !== cas)],
      explanations: ['', ...[
        r`Avec un second membre positif, une ellipse demande deux valeurs propres strictement positives. Or ${cas === 3 ? r`la trace de la matrice, qui est leur somme, vaut $${tr}$` : r`le déterminant de la matrice, qui est leur produit, vaut $${d}$`}.`,
        r`Une hyperbole demande deux valeurs propres de signes contraires, donc un déterminant strictement négatif. Celui de la matrice vaut $${d}$.`,
        r`Deux droites parallèles demandent une valeur propre nulle, donc un déterminant nul. Celui de la matrice vaut $${d}$.`,
        cas === 1 ? r`Le déterminant de la matrice vaut $${d}$ : le premier membre prend des valeurs positives et des valeurs négatives. Peut-il être égal à $${k}$ ?` : r`Pour $y = 0$, le premier membre vaut $${lin([a], ['x^2'])}$ : il peut être égal à $${k}$, donc l'ensemble contient des points.`
      ].filter((_, i) => i !== cas)],
      hint1: 'Écris la matrice de la forme quadratique et étudie le signe de ses valeurs propres.', hint2: 'Le déterminant est le produit des valeurs propres et la trace est leur somme : leurs signes suffisent. N\'oublie pas le second membre.',
      solution: r`La matrice est $${mat([[a, b], [b, c]])}$, de déterminant $${par(a)} \times ${par(c)} - ${par(b)}^2 = ${d}$ et de trace $${tr}$.

${[r`Le produit et la somme des valeurs propres sont strictement positifs : $\lambda > 0$ et $\mu > 0$. Dans une base orthonormée de vecteurs propres, l'équation est $\lambda X^2 + \mu Y^2 = ${k}$, avec $${k} > 0$ : c'est une ellipse.`,
    r`Le produit des valeurs propres est strictement négatif : elles sont de signes contraires. Dans une base orthonormée de vecteurs propres, l'équation est $\lambda X^2 + \mu Y^2 = ${k}$, avec $${k} \neq 0$ : c'est une hyperbole.`,
    r`Le déterminant est nul : une valeur propre est nulle et l'autre est la trace, $${tr}$. L'équation devient $${lin([tr], ['X^2'])} = ${k}$, soit $X = ${racF(k, tr)}$ ou $X = -${racF(k, tr)}$ : ce sont deux droites parallèles.`,
    r`Le produit des valeurs propres est strictement positif et leur somme est strictement négative : elles sont toutes les deux strictement négatives. Le premier membre est donc toujours négatif ou nul, et ne vaut jamais $${k}$ : l'ensemble est vide.`][cas]}`
    });
  };

  const manqueSym = () => manque([
    { s: r`$A$ est une matrice symétrique de $\mathcal{M}_n(\mathbb{K})$.`, c: r`$A$ est diagonalisable.`, h: [r`Les coefficients de $A$ sont réels.`, r`$A$ est inversible.`, r`$\chi_A$ est scindé.`, r`$\text{tr}(A) = 0$.`],
      f: [
        r`$\begin{pmatrix} 2 & i \\ i & 0 \end{pmatrix}$ est symétrique, de déterminant $1$, et sa seule valeur propre est $1$ : est-elle égale à $I_2$ ?`,
        r`Sur $\mathbb{C}$, $\chi_A$ est toujours scindé. $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, avec $\chi_A = X^2$, mais elle n'est pas nulle.`,
        r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, de trace nulle et de carré nul, sans être nulle : elle n'est pas diagonalisable.`
      ], p: r`Le théorème spectral demande une matrice symétrique **réelle**.

La matrice complexe $\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est symétrique, de trace nulle, et $\chi_A = X^2$ est scindé. Pourtant elle est nilpotente et non nulle, donc non diagonalisable. En lui ajoutant $I_2$, on obtient une matrice symétrique inversible et non diagonalisable.` },
    { s: r`Dans une base $\mathcal{B}$ d'un espace euclidien, la matrice de l'endomorphisme $u$ est symétrique.`, c: r`$u$ est un endomorphisme symétrique : $u^{\ast} = u$.`, h: [r`La base $\mathcal{B}$ est orthonormée.`, r`Cette matrice est diagonale.`, r`$u$ est diagonalisable.`, r`$u$ est bijectif.`],
      f: [
        r`Une matrice diagonale dit seulement que $\mathcal{B}$ est formée de vecteurs propres : rien n'assure qu'ils soient orthogonaux.`,
        r`$u$ peut être diagonalisable avec des sous-espaces propres qui ne sont pas orthogonaux : regarde plutôt la base $\mathcal{B}$.`,
        r`Être bijectif ne dit rien de l'adjoint. Dans quelles bases la matrice de $u^{\ast}$ est-elle la transposée de celle de $u$ ?`
      ], p: r`La matrice de $u^{\ast}$ est la transposée de celle de $u$ seulement dans une base orthonormée.

Contre-exemple : dans la base $\big((1, 0), (1, 1)\big)$ de $\mathbb{R}^2$, soit $u$ de matrice $\text{diag}(1, 2)$. Cette matrice est diagonale et $u$ est bijectif et diagonalisable. Mais dans la base canonique, la matrice de $u$ est $\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, qui n'est pas symétrique.` },
    { s: r`$q = \ell_1^2 + \ell_2^2 - \ell_3^2$, où $\ell_1, \ell_2, \ell_3$ sont des formes linéaires sur $\mathbb{R}^3$.`, c: r`la signature de $q$ est $(2, 1)$.`, h: [r`$(\ell_1, \ell_2, \ell_3)$ est une famille libre.`, r`Les formes $\ell_1, \ell_2, \ell_3$ sont non nulles.`, r`Les formes $\ell_1, \ell_2, \ell_3$ sont deux à deux distinctes.`, r`$q$ n'est pas nulle.`],
      f: [
        r`Les formes $x$, $y$ et $x + y$ sont non nulles, mais $x^2 + y^2 - (x + y)^2 = -2xy$ est de signature $(1, 1)$.`,
        r`Les formes $x$, $y$ et $x + y$ sont deux à deux distinctes, mais $x^2 + y^2 - (x + y)^2 = -2xy$ est de signature $(1, 1)$.`,
        r`$x^2 + y^2 - (x + y)^2 = -2xy$ n'est pas nulle, et sa signature est $(1, 1)$. Quelle relation y a-t-il entre $x$, $y$ et $x + y$ ?`
      ], p: r`La signature se lit sur une somme de carrés de formes **indépendantes**.

Contre-exemple : $x^2 + y^2 - (x + y)^2 = -2xy$. Les trois formes sont non nulles et distinctes et $q \neq 0$, mais la signature est $(1, 1)$, car $-2xy = \frac{1}{2}(x - y)^2 - \frac{1}{2}(x + y)^2$.` },
    { s: r`$A$ et $B$ sont deux matrices symétriques réelles de taille $n$.`, c: r`il existe $P$ inversible telle que $\,{}^tPAP$ et $\,{}^tPBP$ soient diagonales.`, h: [r`$A$ est définie positive.`, r`$A$ est inversible.`, r`$\det(A) < 0$.`, r`$A$ et $B$ sont diagonalisables.`],
      f: [
        r`$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ est inversible, mais elle ne définit pas de produit scalaire. Avec $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, aucune matrice $P$ ne convient.`,
        r`$A = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ est de déterminant $-1$, et avec $B = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, aucune matrice $P$ ne convient.`,
        r`Deux matrices symétriques réelles sont toujours diagonalisables, mais pas forcément avec la même matrice $P$ : cela n'apporte rien.`
      ], p: r`C'est la réduction simultanée : $A$ définit un produit scalaire, et on applique le théorème spectral à $B$ pour ce produit scalaire.

Deux matrices symétriques réelles sont toujours diagonalisables : cela n'apporte rien. Pour $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, inversible de déterminant $-1$, et $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, une telle matrice $P$ n'existe pas.` },
    { s: r`$A$ est une matrice symétrique réelle de taille $2$ et $\det(A) > 0$.`, c: r`$A$ est définie positive.`, h: [r`$\text{tr}(A) > 0$.`, r`$A$ est inversible.`, r`$A$ est diagonalisable dans une base orthonormée.`, r`Les deux valeurs propres de $A$ sont de même signe.`],
      f: [
        r`C'est déjà vrai, puisque $\det(A) > 0$. Cela n'écarte pas $-I_2$, de déterminant $1$.`,
        r`C'est vrai pour toute matrice symétrique réelle : cela n'écarte pas $-I_2$, de déterminant $1$.`,
        r`C'est déjà donné par $\det(A) > 0$, produit des deux valeurs propres. Il reste à savoir lequel des deux signes.`
      ], p: r`Le produit des valeurs propres est positif, donc elles sont de même signe. Si leur somme est positive, elles sont toutes les deux strictement positives.

Les autres réponses sont déjà vraies : elles ne permettent pas d'écarter $-I_2$, dont le déterminant est $1$ et qui est définie négative.` }
  ], 'Quel théorème donne cette conclusion ? Vérifie chacune de ses hypothèses.', 'Élimine les réponses déjà vraies d\'après l\'énoncé, puis celles qui ont un contre-exemple de taille $2$.');

  const SYM_VRAI = [
    propo(r`Pour toute matrice $M \in \mathcal{M}_n(\mathbb{R})$, la matrice $\,{}^tMM$ est diagonalisable.`, true, r`Elle est symétrique réelle : le théorème spectral s'applique.`),
    propo(r`Si $A$ est symétrique et orthogonale, alors $A^2 = I_n$.`, true, r`$A^2 = \,{}^tAA = I_n$.`),
    propo(r`Une matrice symétrique réelle nilpotente est nulle.`, true, r`Elle est diagonalisable et sa seule valeur propre est $0$.`),
    propo(r`Le produit de deux matrices orthogonales est orthogonal.`, true, r`$\,{}^t(MN)MN = \,{}^tN(\,{}^tMM)N = \,{}^tNN = I_n$.`),
    propo(r`Si $A$ est définie positive, alors ses coefficients diagonaux sont strictement positifs.`, true, r`Le coefficient $a_{ii}$ est la valeur de $\,{}^tXAX$ pour le vecteur $X = e_i$, qui n'est pas nul.`)
  ];
  const SYM_FAUX = [
    propo(r`Si tous les coefficients de $A$ sont positifs, alors $A$ est positive.`, false, r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ a pour valeurs propres $3$ et $-1$.`),
    propo(r`Toute matrice de déterminant $1$ est orthogonale.`, false, r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a pour déterminant $1$, mais ses colonnes ne sont pas orthogonales.`),
    propo(r`Le produit de deux matrices symétriques est symétrique.`, false, r`$\,{}^t(AB) = BA$ : il faut que $A$ et $B$ commutent. Par exemple, $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}$.`),
    propo(r`Toute matrice orthogonale est diagonalisable sur $\mathbb{R}$.`, false, r`La rotation $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ n'a pas de valeur propre réelle.`),
    propo(r`Une matrice dont les colonnes sont deux à deux orthogonales et non nulles est orthogonale.`, false, r`Il faut aussi des colonnes de norme $1$ : $2I_n$ ne convient pas.`)
  ];
  const jugerSym = () => juger({
    titre: 'Matrices symétriques et orthogonales : juger des affirmations', competence: 'Ne pas confondre symétrique, orthogonale et positive', sujet: r`Soit $n \ge 2$ et $A, B \in \mathcal{M}_n(\mathbb{R})$. Les mots « positive » et « définie positive » ne concernent que des matrices symétriques.`,
    vrai: SYM_VRAI, faux: SYM_FAUX, indice: r`Teste chaque affirmation sur des matrices de taille $2$ : une rotation, une matrice diagonale, une matrice triangulaire.`, indice2: r`Symétrique : $\,{}^tA = A$. Orthogonale : $\,{}^tAA = I_n$. Positive : valeurs propres positives.`
  });

  const ordreSym = () => pick([
    () => preuve('sous-espaces propres orthogonaux', r`Soit $u$ un endomorphisme symétrique, $x$ et $y$ deux vecteurs propres associés à des valeurs propres distinctes $\lambda$ et $\mu$. On veut démontrer que $\langle x, y \rangle = 0$.`, [
      r`Par hypothèse, $u(x) = \lambda x$ et $u(y) = \mu y$. On part de $\lambda\langle x, y \rangle = \langle u(x), y \rangle$.`,
      r`Comme $u$ est symétrique, on fait passer $u$ de l'autre côté : $\langle u(x), y \rangle = \langle x, u(y) \rangle$.`,
      r`Ce dernier produit scalaire vaut $\langle x, \mu y \rangle = \mu\langle x, y \rangle$.`,
      r`En rapprochant le début et la fin de ce calcul, $(\lambda - \mu)\langle x, y \rangle = 0$.`,
      r`Comme $\lambda \neq \mu$, on conclut : $\langle x, y \rangle = 0$.`
    ], r`On calcule la même quantité de deux façons, en faisant agir $u$ à gauche puis à droite.`),
    () => preuve('l\'orthogonal d\'un sous-espace stable', r`Soit $u$ un endomorphisme symétrique et $F$ un sous-espace stable par $u$. On veut démontrer que $F^{\perp}$ est stable par $u$.`, [
      r`Soit $y \in F^{\perp}$. Il faut montrer que $u(y)$ est orthogonal à tout vecteur de $F$.`,
      r`On prend donc $x \in F$ quelconque. Comme $u$ est symétrique, $\langle x, u(y) \rangle = \langle u(x), y \rangle$.`,
      r`Or $F$ est stable par $u$, donc le vecteur $u(x)$ qui vient d'apparaître est dans $F$.`,
      r`Comme $y \in F^{\perp}$ et $u(x) \in F$, ce produit scalaire est nul : $\langle x, u(y) \rangle = 0$.`,
      r`C'est vrai pour tout $x \in F$ : $u(y) \in F^{\perp}$, et $F^{\perp}$ est stable.`
    ], r`C'est l'étape qui permet la récurrence dans la preuve du théorème spectral.`),
    () => preuve('définie positive et valeurs propres', r`Soit $A$ symétrique réelle dont toutes les valeurs propres $\lambda_1, \dots, \lambda_n$ sont strictement positives. On veut démontrer que $\,{}^tXAX > 0$ pour tout $X \neq 0$.`, [
      r`D'après le théorème spectral, $A = PD\;{}^tP$, avec $P$ orthogonale et $D = \text{diag}(\lambda_1, \dots, \lambda_n)$.`,
      r`Soit $X \neq 0$. Avec cette matrice $P$, on pose $Y = \,{}^tPX$ : comme $\,{}^tP$ est inversible, $Y \neq 0$.`,
      r`On remplace $A$ et $\,{}^tPX$ dans $\,{}^tXAX$ : $\,{}^tXAX = \,{}^tYDY = \lambda_1y_1^2 + \dots + \lambda_ny_n^2$.`,
      r`Dans cette somme, tous les termes sont positifs, et l'un au moins est strictement positif, car $Y \neq 0$ et les $\lambda_i$ sont strictement positifs.`,
      r`Donc cette somme est strictement positive : $\,{}^tXAX > 0$.`
    ], r`Changer de base orthonormée transforme une forme quadratique en somme de carrés, sans changer le signe de ses valeurs.`),
    () => preuve('valeurs propres d\'une isométrie', r`Soit $u$ une isométrie d'un espace euclidien et $\lambda$ une valeur propre réelle de $u$. On veut démontrer que $\lambda = 1$ ou $\lambda = -1$.`, [
      r`Soit $x \neq 0_E$ un vecteur propre associé : $u(x) = \lambda x$.`,
      r`On prend la norme des deux membres de cette égalité : $\|u(x)\| = |\lambda|\,\|x\|$.`,
      r`Mais $u$ est une isométrie, donc le membre de gauche vaut $\|x\|$ : $\|x\| = |\lambda|\,\|x\|$.`,
      r`Comme $\|x\| \neq 0$, on simplifie : $|\lambda| = 1$, donc $\lambda = 1$ ou $\lambda = -1$.`
    ], r`Une isométrie peut aussi n'avoir aucune valeur propre réelle : c'est le cas d'une rotation du plan d'angle $\frac{\pi}{2}$.`)
  ])();

  const racineCarree = () => {
    const [p, q] = pick([[1, 1], [1, -1], [1, 2], [2, 1], [1, -2], [2, -1]]), n = p * p + q * q; let l, m;
    do { l = rnd(1, 9); m = rnd(1, 9, [l]); } while ((l - m) % n);
    // R = l uᵗu/n + m vᵗv/n, avec u = (p, q) et v = (-q, p)
    const f = (x, y) => [[(x * p * p + y * q * q) / n, (x - y) * p * q / n], [(x - y) * p * q / n, (x * q * q + y * p * p) / n]], R = f(l, m), S = f(l * l, m * m);
    return exo({
      title: 'Racine carrée d\'une matrice définie positive', skill: 'Utiliser le théorème spectral pour résoudre R² = S',
      statement: r`Soit $S = ${mat(S)}$. Il existe une unique matrice $R$ symétrique **définie positive** telle que $R^2 = S$. On note $R = \begin{pmatrix} a & b \\ b & d \end{pmatrix}$.

**Donner $(a ; b ; d)$.**`,
      answer: rep([R[0][0], R[0][1], R[1][1]]), placeholder: '(a ; b ; d)',
      hint1: 'Diagonalise $S$ dans une base orthonormée.', hint2: r`Si $S = PD\;{}^tP$, alors $R = P\Delta\;{}^tP$, où $\Delta$ est diagonale et contient les racines carrées des valeurs propres.`,
      solution: r`$\chi_S = ${lin([1, -(l * l + m * m), l * l * m * m], DEG2)}$ : les valeurs propres de $S$ sont $${l * l}$ et $${m * m}$. Elles sont associées à $u = ${vec([p, q])}$ et $v = ${vec([-q, p])}$, qui sont orthogonaux.

$R$ doit avoir les mêmes vecteurs propres, avec les valeurs propres **positives** $${l}$ et $${m}$. En divisant $u$ et $v$ par leur norme $\sqrt{${n}}$ :
$$R = \frac{1}{${n}}${mat([[p, -q], [q, p]])}${mat([[l, 0], [0, m]])}${mat([[p, q], [-q, p]])} = ${mat(R)}.$$

**Contrôle.** La trace de $R$ est $${l + m}$, son déterminant est $${l * m}$, et le calcul de $R^2$ redonne $S$.`
    });
  };

  const axeRotation = () => {
    let p, b, c, N, M, g;
    do {
      p = rnd(-2, 2); b = rnd(-2, 2); c = rnd(-2, 2); N = p * p + 1 + b * b + c * c;
      M = [[p * p + 1 - b * b - c * c, 2 * (b - p * c), 2 * (c + p * b)], [2 * (b + p * c), p * p - 1 + b * b - c * c, 2 * (b * c - p)], [2 * (c - p * b), 2 * (b * c + p), p * p - 1 - b * b + c * c]];
      g = M.flat().reduce((x, y) => G.gcd(x, Math.abs(y)), N);
    } while (!b && !c || N / g > 9);
    M = M.map((l) => l.map((x) => x / g)); N /= g;
    const tr = M[0][0] + M[1][1] + M[2][2], cs = ff(tr - N, 2 * N), R = M.map((l, i) => l.map((x, j) => x - (i === j ? N : 0)));
    return exo({
      title: 'Axe d\'une rotation de l\'espace', skill: 'Chercher les vecteurs invariants d\'une rotation',
      statement: r`La matrice $M = ${N > 1 ? r`\dfrac{1}{${N}}` : ''}${mat(M)}$ est orthogonale, de déterminant $1$ : c'est celle d'une rotation de l'espace.

Son axe est dirigé par un vecteur de la forme $(1, b, c)$. **Donner $(b ; c)$.**`,
      answer: rep([b, c]), placeholder: '(b ; c)',
      hint1: 'L\'axe d\'une rotation est formé des vecteurs invariants.', hint2: N > 1 ? r`Résous $MX = X$, c'est-à-dire $(${N}M)X = ${N}X$, avec $X = (1, b, c)$ : deux équations suffisent.` : r`Résous $MX = X$ avec $X = (1, b, c)$ : deux équations suffisent.`,
      solution: r`On résout $MX = X$ avec $X = (1, b, c)$${N > 1 ? `, après avoir multiplié par $${N}$` : ''}. En regroupant tout à gauche, les trois lignes donnent
$$\begin{cases} ${R.map((l) => `${lin(l, ['', 'b', 'c'])} = 0`).join(r` \\ `)} \end{cases}$$

La solution est $b = ${b}$ et $c = ${c}$.

On peut aussi obtenir l'angle : $\cos\theta = \dfrac{\text{tr}(M) - 1}{2} = ${cs}$.`
    });
  };

  const reductionSim = () => {
    let P, l, m, A, B;
    do { P = [[rnd(-2, 2), rnd(-2, 2)], [rnd(-2, 2), rnd(-2, 2)]]; l = rnd(-4, 5); m = rnd(-4, 5, [l]); const f = (x, y) => [[x * P[0][0] ** 2 + y * P[1][0] ** 2, x * P[0][0] * P[0][1] + y * P[1][0] * P[1][1]], [0, x * P[0][1] ** 2 + y * P[1][1] ** 2]]; A = f(1, 1); B = f(l, m); } while (Math.abs(P[0][0] * P[1][1] - P[0][1] * P[1][0]) !== 1 || !A[0][1] || !B[0][1] || grand(B) > 15);
    const sol = [l, m].sort((x, y) => x - y), [a, b, c] = [A[0][0], A[0][1], A[1][1]], [d, e, f] = [B[0][0], B[0][1], B[1][1]];
    const poly = lin([1, -(l + m), l * m], [r`\lambda^2`, r`\lambda`, '']);
    return exo({
      title: 'Réduction simultanée de deux formes quadratiques', skill: 'Diagonaliser une forme quadratique pour un autre produit scalaire',
      statement: r`Sur $\mathbb{R}^2$, soit $q_1(x, y) = ${quad2(a, 2 * b, c)}$, qui est définie positive, et $q_2(x, y) = ${quad2(d, 2 * e, f)}$.

Il existe une base dans laquelle $q_1 = X^2 + Y^2$ et $q_2 = \lambda_1X^2 + \lambda_2Y^2$, avec $\lambda_1 \le \lambda_2$. **Donner $(\lambda_1 ; \lambda_2)$.**`,
      answer: rep(sol), placeholder: '(λ₁ ; λ₂)',
      hint1: r`Écris les matrices $A$ et $B$ des deux formes. Les nombres cherchés ne sont pas les valeurs propres de $B$.`, hint2: r`Ce sont les valeurs propres de $A^{-1}B$, c'est-à-dire les solutions de $\det(B - \lambda A) = 0$.`,
      solution: r`Les matrices sont $A = ${mat([[a, b], [b, c]])}$ et $B = ${mat([[d, e], [e, f]])}$. Les nombres cherchés sont les valeurs propres de $A^{-1}B$. Comme $\det(A) \neq 0$, ce sont les solutions de $\det(B - \lambda A) = 0$ :
$$(${lin([d, -a], ['', r`\lambda`])})(${lin([f, -c], ['', r`\lambda`])}) - (${lin([e, -b], ['', r`\lambda`])})^2 = 0.$$

En développant, avec $\det(A) = 1$ : $${poly} = 0$. Les solutions sont $${sol[0]}$ et $${sol[1]}$.

**Contrôle.** Leur produit $${l * m}$ est égal à $\dfrac{\det(B)}{\det(A)}$.`
    });
  };

  // ===================================================================== L2-CRB : courbes paramétrées
  const DEG3 = ['t^3', 't^2', 't', ''];
  /** Valeurs en t d'un polynôme donné par ses coefficients (degré décroissant) et de ses deux premières dérivées */
  const derive = (c) => c.slice(0, -1).map((x, i) => x * (c.length - 1 - i));
  const val = (c, t) => c.reduce((s, x) => s * t + x, 0);
  const arc = (X, Y) => `\\left(${lin(X, DEG3.slice(4 - X.length))},\\ ${lin(Y, DEG3.slice(4 - Y.length))}\\right)`;
  const FR = (v) => String(R2(v)).replace('.', ',').replace(/^-0$/, '0');

  const tangenteParam = () => {
    const h = Math.random() < 0.5, t0 = rnd(-4, 5, [0]), a = pick([1, 2, -1, -2, 3]), nul = [a, -2 * a * t0, rnd(-4, 5)]; let b, c; do { b = pick([1, -1, 2, 3]); c = rnd(-6, 6, [0]); } while (2 * b * t0 + c === 0);
    const autre = [b, c, rnd(-4, 5)], X = h ? autre : nul, Y = h ? nul : autre;
    return exo({
      title: 'Tangente parallèle à un axe', skill: 'Repérer une tangente horizontale ou verticale',
      statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$, avec $t \in \mathbb{R}$.

**Pour quelle valeur de $t$ sa tangente est-elle ${h ? 'horizontale' : 'verticale'} ?**`,
      answer: String(t0), placeholder: 'Un entier',
      hint1: r`Calcule $\gamma'(t) = (x'(t), y'(t))$. Quelle coordonnée doit être nulle pour cette direction ?`, hint2: h ? r`Tangente horizontale : $y'(t) = 0$ et $x'(t) \neq 0$.` : r`Tangente verticale : $x'(t) = 0$ et $y'(t) \neq 0$.`,
      solution: r`$\gamma'(t) = ${arc([0, ...derive(X)].slice(-2), [0, ...derive(Y)].slice(-2))}$.

La tangente est ${h ? 'horizontale' : 'verticale'} quand $${h ? 'y' : 'x'}'(t) = 0$, c'est-à-dire $${lin(derive(nul), ['t', ''])} = 0$ : $t = ${t0}$.

Il faut vérifier que l'autre coordonnée n'est pas nulle : $${h ? 'x' : 'y'}'(${t0}) = ${val(derive(autre), t0)} \neq 0$. Le point est régulier, la conclusion est valable.`
    });
  };

  const pointPolaire = () => {
    const a = rnd(-3, 4), b = rnd(-4, 4, [0]), f = pick([[r`\cos\theta`, Math.cos], [r`\sin\theta`, Math.sin], [r`\cos(2\theta)`, (t) => Math.cos(2 * t)]]), [k, nomT] = pick([[0, '0'], [1, r`\frac{\pi}{2}`], [2, r`\pi`], [3, r`\frac{3\pi}{2}`]]), t = k * Math.PI / 2;
    const c = Math.round(f[1](t)) + 0, ra = a + b * c, u = [[1, 0], [0, 1], [-1, 0], [0, -1]][k], M = u.map((x) => x * ra + 0);
    if (!ra || !c || ra > 0 && Math.random() < 0.6) return pointPolaire();
    return exo({
      title: 'Placer un point d\'une courbe polaire', skill: 'Passer des coordonnées polaires aux coordonnées cartésiennes',
      statement: r`Soit la courbe d'équation polaire $r(\theta) = ${lin([a, b], ['', f[0]])}$.

**Donner les coordonnées cartésiennes $(x ; y)$ du point de paramètre $\theta = ${nomT}$.**`,
      answer: rep(M), placeholder: '(x ; y)',
      hint1: r`Calcule d'abord $r(\theta)$ pour cet angle, avec son signe.`, hint2: r`$M(\theta) = r(\theta)\,\vec{u}(\theta)$, avec $\vec{u}(\theta) = (\cos\theta, \sin\theta)$. Si $r(\theta) < 0$, le point est du côté opposé à $\vec{u}(\theta)$.`,
      solution: r`$r\left(${nomT}\right) = ${lin([a, b], ['', r`\times ${par(c)}`]).replace(/(^|[-+] ?)\\times \((-?\d+)\)|(^|[-+] ?)\\times (\d+)/, (_, s, x, s2, y) => (s ?? s2) + (x ? `(${x})` : y))} = ${ra}$ et $\vec{u}\left(${nomT}\right) = ${vec(u)}$.

Donc $M = ${par(ra)}\,${vec(u)} = ${vec(M)}$.

${ra < 0 ? r`Ici $r < 0$ : le point est du côté opposé à $\vec{u}(\theta)$, à la distance $${-ra}$ du pôle.` : r`Ici $r > 0$ : le point est du même côté que $\vec{u}(\theta)$, à la distance $${ra}$ du pôle.`}`
    });
  };

  const normaleCourbe = () => {
    const [p, q, n] = pick([[3, 4, 5], [4, 3, 5], [5, 12, 13], [8, 15, 17], [12, 5, 13], [1, 0, 1], [0, 1, 1]]), s = [pick([1, -1]), pick([1, -1])], k = n > 5 ? 1 : rnd(1, 2), d = [k * p * s[0], k * q * s[1]], t0 = rnd(-2, 2);
    const mk = (v) => { const a = rnd(-3, 3, [0]); return [a, v - 2 * a * t0, rnd(-3, 4)]; }, X = mk(d[0]), Y = mk(d[1]);
    return exo({
      title: 'Vecteur normal du repère de Frenet', skill: 'Construire le repère de Frenet en un point',
      statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$, orienté dans le sens des $t$ croissants.

**Donner les coordonnées de $\vec{N}$ au point de paramètre $t = ${t0}$.**

*Fractions irréductibles si nécessaire, par exemple (3/5 ; -4/5).*`,
      answer: rep([qa(-d[1], k * n), qa(d[0], k * n)]), placeholder: '(a ; b)',
      hint1: r`Commence par le vecteur tangent unitaire $\vec{T}$, obtenu à partir de $\gamma'(${t0})$.`, hint2: r`$\vec{N}$ est l'image de $\vec{T}$ par la rotation d'angle $+\frac{\pi}{2}$ : si $\vec{T} = (a, b)$, alors $\vec{N} = (-b, a)$.`,
      solution: r`$\gamma'(t) = ${arc(derive(X), derive(Y))}$, donc $\gamma'(${t0}) = ${vec(d)}$, de norme $${k * n}$.

$\vec{T} = ${vecF([[d[0], k * n], [d[1], k * n]])}$. On tourne d'un quart de tour dans le sens direct :
$$\vec{N} = ${vecF([[-d[1], k * n], [d[0], k * n]])}.$$

**Contrôle.** $\langle \vec{T}, \vec{N} \rangle = 0$ et $\det(\vec{T}, \vec{N}) = 1$.`
    });
  };

  const NATURES = ['Un point ordinaire.', 'Un point d\'inflexion.', 'Un rebroussement de première espèce.', 'Un rebroussement de seconde espèce.'];
  const pointStationnaire = () => {
    const cas = rnd(0, 3), sx = pick([1, -1]), sy = pick([1, -1]), a = rnd(-6, 6) * 5 * Math.PI / 180, f = [(h) => [h, 0.8 * h * h], (h) => [h, 0.9 * h ** 3], (h) => [h * h, 0.75 * h ** 3], (h) => [h * h, 0.62 * h ** 4 + 0.33 * h ** 5]][cas];
    const W = 280, H = 210, pos = (x, y) => [W / 2 + 105 * (x * Math.cos(a) - y * Math.sin(a)), H / 2 - 105 * (x * Math.sin(a) + y * Math.cos(a))], M = (h) => { const [x, y] = f(h); return pos(sx * x, sy * y); };
    const pts = [...Array(81)].map((_, i) => M(-1 + i / 40).map(R2).join(',')).join(' '), g = pos(-1.15, 0), e = pos(1.15, 0), O = pos(0, 0), cote = (h) => { const [x, y] = f(h); return `${sx * x < 0 ? 'à gauche' : 'à droite'} de A et ${sy * y > 0 ? 'au-dessus' : 'au-dessous'} de la tangente`; };
    const fig = svg(W, H, `Une courbe passe au point A, où sa tangente est tracée en pointillés et fait un angle de ${Math.round(a * 180 / Math.PI)} degrés avec l'horizontale. Juste avant A, la courbe est ${cote(-0.7)}. Juste après A, elle est ${cote(0.7)}.`,
      L(g[0], g[1], e[0], e[1], { c: SOFT, w: 1.6, d: '6 4' }) + `<polyline points="${pts}" fill="none" stroke="${BLUE}" stroke-width="2.8" stroke-linejoin="round"/>` + dot(O[0], O[1], RED) + T(O[0] - 4, O[1] - 12, 'A', { c: RED }));
    const par2 = [['impair', 'pair'], ['impair', 'impair'], ['pair', 'impair'], ['pair', 'pair']][cas];
    return qcm({
      title: 'Nature d\'un point lue sur une figure', skill: 'Relier l\'allure d\'une courbe aux parités de p et q',
      statement: r`Voici une courbe paramétrée près de l'un de ses points, avec sa tangente en pointillés.${fig}**Quelle est la nature du point $A$ ?**`,
      options: [NATURES[cas], ...NATURES.filter((_, i) => i !== cas)],
      explanations: ['', ...NATURES.map((_, i) => ((i < 2) !== (cas < 2)
        ? i < 2 ? r`En un tel point, la courbe avancerait toujours dans le même sens le long de sa tangente. Suis-la avec le doigt : elle fait demi-tour en $A$.` : r`À un rebroussement, la courbe fait demi-tour. Suis-la avec le doigt : ici, elle continue dans le même sens le long de sa tangente.`
        : [r`En un point ordinaire, la courbe reste du même côté de sa tangente. Compare sa position avant et après $A$.`, r`En un point d'inflexion, la courbe traverse sa tangente. Compare sa position avant et après $A$.`, r`Dans un rebroussement de première espèce, les deux branches sont de part et d'autre de la tangente. Regarde où elles sont ici.`, r`Dans un rebroussement de seconde espèce, les deux branches sont du même côté de la tangente. Regarde où elles sont ici.`][i])).filter((_, i) => i !== cas)],
      hint1: 'Suis la courbe avec le doigt. Au point $A$, est-ce qu\'elle continue dans le même sens ou est-ce qu\'elle fait demi-tour ?', hint2: 'Regarde ensuite si elle traverse sa tangente ou si elle reste du même côté.',
      solution: r`${cas < 2 ? 'La courbe continue dans le même sens en $A$' : 'La courbe fait demi-tour en $A$ : c\'est un rebroussement'}. ${cas === 0 ? 'Elle reste d\'un seul côté de sa tangente : c\'est un point ordinaire.' : cas === 1 ? 'Elle traverse sa tangente : c\'est un point d\'inflexion.' : cas === 2 ? 'Les deux branches sont de part et d\'autre de la tangente : il est de première espèce.' : 'Les deux branches sont du même côté de la tangente : il est de seconde espèce.'}

Avec les entiers caractéristiques : $p$ est ${par2[0]} (${cas < 2 ? 'la courbe avance le long de la tangente' : 'elle revient en arrière le long de la tangente'}) et $q$ est ${par2[1]} (${par2[1] === 'pair' ? 'elle reste du même côté' : 'elle change de côté'}).`
    });
  };

  const LISSAJOUS = [[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [3, 4], [4, 3], [4, 1]];
  const lissa = ([a, b]) => r`$\big(${a === 1 ? r`\cos t` : r`\cos(${a}t)`},\ ${b === 1 ? r`\sin t` : r`\sin(${b}t)`}\big)$`;
  /** Abscisses des contacts avec y = 1 et ordonnées des contacts avec x = 1, arrondies au centième, sans doublon */
  const contacts = ([a, b]) => {
    const tri = (l) => [...new Set(l.map((x) => Math.round(x * 100) / 100 + 0))].sort((x, y) => x - y);
    return [tri([...Array(b)].map((_, k) => Math.cos(a * (Math.PI / 2 + 2 * k * Math.PI) / b))), tri([...Array(a)].map((_, k) => Math.sin(b * 2 * k * Math.PI / a)))];
  };
  const associerCourbe = () => {
    const l = melange(LISSAJOUS).slice(0, 4), [a, b] = l[0], U = 95, C = 118, X = (x) => C + U * x, Y = (y) => C - U * y, [haut, droite] = contacts(l[0]);
    const pts = [...Array(361)].map((_, i) => { const t = i * Math.PI / 180; return `${R2(X(Math.cos(a * t)))},${R2(Y(Math.sin(b * t)))}`; }).join(' '), dit = (x) => x.map(FR).join(' ; ');
    const fig = svg(2 * C, 2 * C, `Courbe tracée dans le carré où x et y sont compris entre -1 et 1. Elle touche le côté supérieur, y = 1, aux points d'abscisses ${dit(haut)}. Elle touche le côté droit, x = 1, aux points d'ordonnées ${dit(droite)}.`,
      `<rect x="${X(-1)}" y="${Y(1)}" width="${2 * U}" height="${2 * U}" fill="none" stroke="${SOFT}" stroke-width="1.2" stroke-dasharray="5 4"/>` + L(X(-1.15), Y(0), X(1.15), Y(0), { c: SOFT, w: 1.2 }) + L(X(0), Y(-1.15), X(0), Y(1.15), { c: SOFT, w: 1.2 }) + `<polyline points="${pts}" fill="none" stroke="${BLUE}" stroke-width="2.4"/>` + haut.map((x) => dot(X(x), Y(1), RED)).join('') + droite.map((y) => dot(X(1), Y(y), GREEN)).join('') + T(X(1) + 9, Y(0) + 15, '1', { s: 12, w: 500 }) + T(X(0) - 9, Y(1) - 5, '1', { s: 12, w: 500 }));
    const liste = (l, mot, lieu) => `Cela donne ${l.length > 1 ? `$${l.length}$ points distincts` : 'un seul point'} ${lieu}, ${mot}${l.length > 1 ? 's' : ''} ${l.every(Number.isInteger) ? '' : 'environ '}${l.map((x) => `$${FR(x).replace(',', '{,}')}$`).join(', ')}.`;
    return qcm({
      title: 'Associer une courbe à son paramétrage', skill: 'Lire des tangentes et des contacts sur une courbe',
      statement: r`La courbe ci-dessous est parcourue quand $t$ décrit $[0 ; 2\pi]$. Ses contacts avec les côtés $y = 1$ et $x = 1$ du carré sont marqués.${fig}**Quel est son paramétrage ?**`,
      options: l.map(lissa),
      explanations: ['', ...l.slice(1).map((x) => {
        const [h, d] = contacts(x), i = dit(h) === dit(haut) ? 1 : 0, v = [h, d][i], c = v.map((t) => `$${FR(t).replace(',', '{,}')}$`).join(', ');
        return r`Avec ce paramétrage, la courbe toucherait le côté $${i ? 'x' : 'y'} = 1$ ${v.length > 1 ? 'aux points' : 'au seul point'} ${i ? 'd\'ordonnée' : 'd\'abscisse'}${v.length > 1 ? 's' : ''} ${c}. Compare avec les points marqués.`;
      })],
      hint1: 'Cherche, pour chaque paramétrage, les points où $y$ est maximal et ceux où $x$ est maximal.', hint2: r`$\sin(bt) = 1$ a $b$ solutions sur un tour, et $\cos(at) = 1$ en a $a$. Attention : deux solutions peuvent donner le même point.`,
      solution: r`Le bon paramétrage est ${lissa(l[0])}. On le vérifie sur les points de contact.

• $y = 1$ pour ${b === 1 ? r`$t = \frac{\pi}{2}$` : r`$${b}$ valeurs de $t$, à partir de $t = \frac{\pi}{${2 * b}}$`}. ${liste(haut, 'd\'abscisse', 'en haut du carré')}

• $x = 1$ pour ${a === 1 ? '$t = 0$' : r`$${a}$ valeurs de $t$ sur $[0 ; 2\pi[$, à partir de $t = 0$`}. ${liste(droite, 'd\'ordonnée', 'à droite')}

Les trois autres paramétrages ne donnent pas les mêmes points de contact.`
    });
  };

  const equationTangente = () => {
    let t0, dx, m, X, Y; do { t0 = rnd(-2, 3); dx = pick([1, 2, -1, -2, 3]); m = rnd(-4, 4, [0]); const a = rnd(-2, 2, [0]), c = pick([1, -1, 1]); X = [a, dx - 2 * a * t0, rnd(-3, 4)]; Y = [c, 0, m * dx - 3 * c * t0 * t0, rnd(-4, 5)]; } while (Math.abs(Y[2]) > 20 || !X[1]);
    const x0 = val(X, t0), y0 = val(Y, t0), p = y0 - m * x0;
    return exo({
      title: 'Équation d\'une tangente à un arc', skill: 'Déterminer une tangente en un point régulier',
      statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$.

La tangente au point de paramètre $t = ${t0}$ a pour équation $y = mx + p$. **Donner $(m ; p)$.**`,
      answer: rep([m, p]), placeholder: '(m ; p)',
      hint1: r`Il te faut un point, $\gamma(${t0})$, et un vecteur directeur, $\gamma'(${t0})$.`, hint2: r`$m = \dfrac{y'(${t0})}{x'(${t0})}$, puis $p$ se trouve en écrivant que la droite passe par $\gamma(${t0})$.`,
      solution: r`$\gamma'(t) = ${arc(derive(X), derive(Y))}$.

En $t = ${t0}$ : le point est $${vec([x0, y0])}$ et le vecteur vitesse est $${vec([dx, m * dx])}$. Il n'est pas nul : le point est régulier.

$m = \dfrac{${m * dx}}{${dx}} = ${m}$ et $p = ${y0} - ${par(m)} \times ${par(x0)} = ${p}$.

La tangente a pour équation $y = ${lin([m, p], ['x', ''])}$.`
    });
  };

  const pointDouble = () => {
    const k = rnd(1, 4), a = rnd(-6, 6), b = rnd(-6, 6, [0]), e = pick([1, -1]), s = rnd(-1, 2), X = [e, -2 * e * s, a], Y = [1, -3 * s, 3 * s * s - k * k, b];
    // On pose t = s + h : x = e h² + (a - e s²), y = h³ - k² h + (b + s³ - k² s)
    const Yc = [Y[0], Y[1], Y[2], b], t1 = s - k, t2 = s + k, P = [val(X, t1), val(Yc, t1)];
    return exo({
      title: 'Point double d\'une courbe', skill: 'Chercher deux paramètres qui donnent le même point',
      statement: r`Soit l'arc $\gamma(t) = ${arc(X, Yc)}$, avec $t \in \mathbb{R}$. Il passe deux fois par un même point.

**Donner les coordonnées de ce point double.**`,
      answer: rep(P), placeholder: '(x ; y)',
      hint1: r`On cherche $t_1 \neq t_2$ tels que $x(t_1) = x(t_2)$ et $y(t_1) = y(t_2)$. Commence par la coordonnée $x$, plus simple.`, hint2: r`$x(t_1) = x(t_2)$ avec $t_1 \neq t_2$ donne la somme $t_1 + t_2 = ${2 * s}$. On divise ensuite $y(t_1) - y(t_2) = 0$ par $t_1 - t_2$.`,
      solution: r`**Coordonnée $x$.** $x(t_1) - x(t_2) = ${e < 0 ? '-' : ''}(t_1 - t_2)(t_1 + t_2${s ? ` ${pm(-2 * s)}` : ''})$. Comme $t_1 \neq t_2$, on a $t_1 + t_2 = ${2 * s}$.

**Coordonnée $y$.** On note $S = t_1 + t_2$ et $P = t_1t_2$. En divisant $y(t_1) - y(t_2) = 0$ par $t_1 - t_2$ :
$$S^2 - P${s ? ` ${pm(-3 * s).replace(/ (\d+)$/, ' $1')}S` : ''}${Y[2] ? ` ${pm(Y[2])}` : ''} = 0.$$

Avec $S = ${2 * s}$, on trouve $P = ${t1 * t2}$. Les deux paramètres sont donc $${t1}$ et $${t2}$.

Le point double est $\gamma(${t1}) = \gamma(${t2}) = ${vec(P)}$.`
    });
  };

  const anglePolaire = () => {
    const a = rnd(1, 6), b = rnd(-6, 6, [0]), g = pick([0, 1, 2]);
    // r(θ0) = a et r'(θ0) = b
    const [eq, th, ra, dr, dtxt] = [
      [lin([a, b], ['', r`\sin\theta`]), '0', a, b, lin([b], [r`\cos\theta`])],
      [lin([a, b], ['', r`\cos\theta`]), r`\frac{\pi}{2}`, a, -b, lin([-b], [r`\sin\theta`])],
      [`${a === 1 ? '' : a}e^{${lin([b], [r`\theta`])}}`, '0', a, a * b, `${a * b === 1 ? '' : a * b === -1 ? '-' : a * b}e^{${lin([b], [r`\theta`])}}`]
    ][g];
    return exo({
      title: 'Angle entre le rayon et la tangente', skill: 'Situer la tangente à une courbe polaire',
      statement: r`Soit la courbe d'équation polaire $r(\theta) = ${eq}$. On note $V$ l'angle entre $\vec{u}(\theta)$ et la tangente au point de paramètre $\theta = ${th}$.

**Que vaut $\tan V$ ?**

*Écrire un entier ou une fraction irréductible.*`,
      answer: qa(ra, dr), placeholder: 'Entier ou fraction',
      hint1: r`Écris $M'(\theta)$ dans le repère $(\vec{u}(\theta), \vec{v}(\theta))$.`, hint2: r`$M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{v}(\theta)$, donc $\tan V = \dfrac{r(\theta)}{r'(\theta)}$.`,
      solution: r`$r'(\theta) = ${dtxt}$. En $\theta = ${th}$ : $r = ${ra}$ et $r' = ${dr}$.

Le vecteur $M' = r'\,\vec{u} + r\,\vec{v}$ dirige la tangente. Il a pour coordonnées $${vec([dr, ra])}$ dans le repère orthonormé direct $(\vec{u}, \vec{v})$, donc
$$\tan V = \frac{r}{r'} = ${ra === dr * Math.round(ra / dr) || G.gcd(ra, Math.abs(dr)) > 1 || dr < 0 ? r`\frac{${ra}}{${dr}} = ` : ''}${ff(ra, dr)}.$$${g === 2 ? '\n\nPour cette courbe, le quotient est le même pour tout $\\theta$ : la tangente fait toujours le même angle avec le rayon.' : ''}`
    });
  };

  const brancheInfinie = () => {
    const cas = rnd(0, 3), m = rnd(-3, 4, [0]), n = rnd(-4, 4, [0]), c = rnd(-4, 5, [0]), k = pick([1, 2, -1, 3]);
    const B = ['Une asymptote verticale.', 'Une asymptote oblique.', 'Une branche parabolique de direction $(Oy)$.', `Une branche parabolique de direction $y = ${lin([m], ['x'])}$.`];
    const inv = (a) => r`${a < 0 ? '-' : '+'} \dfrac{${Math.abs(a)}}{t}`;
    const [x, y, sol] = [
      [`${c} ${inv(k)}`, lin([m, n], ['t^2', 't']), r`$x(t) \to ${c}$ et $|y(t)| \to +\infty$. La coordonnée $x$ a une limite finie : la droite $x = ${c}$ est asymptote verticale.`],
      [lin([1, c], ['t^2', '']), `${lin([m, n], ['t^2', ''])} ${inv(k)}`, r`$x$ et $|y|$ tendent vers $+\infty$, et $\dfrac{y}{x} \to ${m}$. Ensuite $y ${pm(-m).replace(/ 1$/, ' ')}x = ${n - m * c} ${inv(k)}`.replace(/= 0 \+/, '=').replace(/= 0 -/, '= -') + r` \to ${n - m * c}$ : cette limite est finie. La droite $y = ${lin([m, n - m * c], ['x', ''])}$ est asymptote.`],
      [lin([1, c], ['t', '']), lin([m, n], ['t^2', 't']), r`$x$ et $|y|$ tendent vers $+\infty$, et $\left|\dfrac{y}{x}\right| \to +\infty$ : la courbe a une branche parabolique de direction $(Oy)$.`],
      [lin([1, c], ['t^2', '']), lin([m, n], ['t^2', 't']), r`$x$ et $|y|$ tendent vers $+\infty$, et $\dfrac{y}{x} \to ${m}$. Mais $y ${pm(-m).replace(/ 1$/, ' ')}x = ${lin([n, -m * c], ['t', ''])}$ n'a pas de limite finie. Il n'y a pas d'asymptote, seulement une branche parabolique de direction $y = ${lin([m], ['x'])}$.`]
    ][cas];
    return qcm({
      title: 'Reconnaître une branche infinie', skill: 'Suivre l\'arbre de décision des branches infinies',
      statement: r`Soit l'arc défini pour $t > 0$ par $x(t) = ${x}$ et $y(t) = ${y}$.

**Quelle est la nature de la branche infinie quand $t \to +\infty$ ?**`,
      options: [B[cas], ...B.filter((_, i) => i !== cas)],
      explanations: ['', ...[
        r`Une asymptote verticale demande que $x(t)$ ait une limite finie. Ici, $x(t)$ tend vers $+\infty$.`,
        [r`Pour une asymptote oblique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`, '', r`Une asymptote oblique demande que $\frac{y}{x}$ ait une limite finie. Ici, $y$ est de degré $2$ et $x$ de degré $1$.`, r`Une limite finie de $\frac{y}{x}$ ne suffit pas. Calcule aussi $y ${pm(-m).replace(/ 1$/, ' ')}x$ : cette différence a-t-elle une limite finie ?`][cas],
        cas ? r`La direction $(Oy)$ demande que $\left|\frac{y}{x}\right|$ tende vers $+\infty$. Calcule la limite de ce quotient.` : r`Pour une branche parabolique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`,
        [r`Pour une branche parabolique, $x(t)$ et $y(t)$ doivent tendre toutes les deux vers l'infini. Ici, $x(t)$ a une limite finie.`, r`La limite de $\frac{y}{x}$ est la bonne, mais il faut continuer. Calcule $y ${pm(-m).replace(/ 1$/, ' ')}x$ : cette différence a-t-elle une limite finie ?`, r`Cette direction demande que $\frac{y}{x}$ tende vers $${m}$. Ici, $y$ est de degré $2$ et $x$ de degré $1$.`, ''][cas]
      ].filter((_, i) => i !== cas)],
      hint1: 'Commence par les limites de $x$ et de $y$ : sont-elles finies ou infinies ?', hint2: r`Si les deux sont infinies, cherche la limite $\alpha$ de $\dfrac{y}{x}$. Si $\alpha$ est un réel non nul, il faut encore étudier $y - \alpha x$.`,
      solution: sol
    });
  };

  const acceleration = () => {
    const [p, q, n] = pick([[3, 4, 5], [4, 3, 5], [4, -3, 5], [-3, 4, 5], [0, 2, 2], [2, 0, 2], [0, -3, 3], [-4, -3, 5], [6, 8, 10], [5, 12, 13]]); let a, b, k = 0; do { a = rnd(-7, 7); b = rnd(-7, 7); k++; } while ((p * a + q * b) % n && k < 200 || p * b === q * a);
    const s = p * a + q * b, d = p * b - q * a, t0 = rnd(0, 2);
    return exo({
      title: 'Accélération tangentielle et normale', skill: 'Décomposer l\'accélération dans le repère de Frenet',
      statement: r`Au point de paramètre $t = ${t0}$ d'un arc régulier du plan, $\gamma'(${t0}) = ${vec([p, q])}$ et $\gamma''(${t0}) = ${vec([a, b])}$.

On écrit $\gamma''(${t0}) = \alpha\,\vec{T} + \beta\,\vec{N}$. **Donner $(\alpha ; \beta)$.**

*Fractions irréductibles si nécessaire, par exemple (3/5 ; -2).*`,
      answer: rep([qa(s, n), qa(d, n)]), placeholder: '(α ; β)',
      hint1: r`Calcule $\vec{T}$, puis $\vec{N}$, à partir de $\gamma'(${t0})$.`, hint2: r`Le repère $(\vec{T}, \vec{N})$ est orthonormé : $\alpha = \langle \gamma'', \vec{T} \rangle$ et $\beta = \langle \gamma'', \vec{N} \rangle$.`,
      solution: r`$\|\gamma'(${t0})\| = ${n}$, donc $\vec{T} = \frac{1}{${n}}${vec([p, q])}$ et $\vec{N} = \frac{1}{${n}}${vec([-q, p])}$.

$\alpha = \langle \gamma'', \vec{T} \rangle = \frac{1}{${n}}(${prod([a, b], [p, q])}) = ${ff(s, n)}$.

$\beta = \langle \gamma'', \vec{N} \rangle = \frac{1}{${n}}(${prod([a, b], [-q, p])}) = ${ff(d, n)}$.

La partie tangente $\alpha$ est la dérivée de la vitesse $v$. La partie normale est $\beta = v^2\kappa$ : la courbe tourne vers la ${d > 0 ? 'gauche' : 'droite'}, et $\kappa = ${ff(d, n ** 3)}$.`
    });
  };

  const manqueCrb = () => manque([
    { s: r`$|x(t)|$ et $|y(t)|$ tendent vers $+\infty$ quand $t \to +\infty$, et $\dfrac{y(t)}{x(t)} \to 2$.`, c: r`la courbe admet une asymptote de coefficient directeur $2$.`, h: [r`$y(t) - 2x(t)$ a une limite finie.`, r`$y(t) - 2x(t)$ ne change pas de signe.`, r`$x$ et $y$ sont strictement croissantes.`, r`$x$ et $y$ sont des polynômes.`],
      f: [
        r`Avec $x(t) = t^2$ et $y(t) = 2t^2 + t$, $y - 2x = t$ est positif pour $t > 0$, mais tend vers $+\infty$ : il n'y a pas d'asymptote.`,
        r`Avec $x(t) = t^2$ et $y(t) = 2t^2 + t$, croissantes pour $t > 0$, $y - 2x = t$ tend vers $+\infty$ : il n'y a pas d'asymptote.`,
        r`$x(t) = t^2$ et $y(t) = 2t^2 + t$ sont des polynômes, mais $y - 2x = t$ tend vers $+\infty$ : il n'y a pas d'asymptote.`
      ], p: r`Si $y - 2x \to \beta$, la droite $y = 2x + \beta$ est asymptote.

Contre-exemple pour les trois autres : $x(t) = t^2$ et $y(t) = 2t^2 + t$, avec $t > 0$. On a bien $\frac{y}{x} \to 2$, mais $y - 2x = t \to +\infty$ : il n'y a qu'une branche parabolique.` },
    { s: r`$\gamma$ est de classe $\mathcal{C}^{\infty}$, $\gamma'(t_0) = \vec{0}$ et $\gamma''(t_0) \neq \vec{0}$.`, c: r`le point de paramètre $t_0$ est un rebroussement de **première** espèce.`, h: [r`$\gamma'''(t_0)$ n'est pas colinéaire à $\gamma''(t_0)$.`, r`$\gamma'''(t_0) \neq \vec{0}$.`, r`$\gamma^{(4)}(t_0)$ n'est pas colinéaire à $\gamma''(t_0)$.`, r`Les coordonnées de $\gamma$ sont des polynômes.`],
      f: [
        r`Un vecteur non nul peut encore être colinéaire à $\gamma''(t_0)$ : pour $\gamma(t) = (t^2 + t^3, t^4)$ en $0$, le rebroussement est de seconde espèce.`,
        r`Le rang $4$ est pair : si c'est le premier à donner une nouvelle direction, le point est de seconde espèce.`,
        r`$\gamma(t) = (t^2 + t^3, t^4)$ a des coordonnées polynomiales, et son rebroussement en $0$ est de seconde espèce.`
      ], p: r`On a $p = 2$. Avec cette hypothèse, $q = 3$ : $p$ est pair et $q$ est impair, c'est un rebroussement de première espèce.

Contre-exemple pour les trois autres : $\gamma(t) = (t^2 + t^3, t^4)$ en $t_0 = 0$. $\gamma'''(0) = (6, 0)$ n'est pas nul, mais il est colinéaire à $\gamma''(0) = (2, 0)$, et $\gamma^{(4)}(0) = (0, 24)$. Donc $q = 4$ : le rebroussement est de seconde espèce.` },
    { s: r`$\gamma(t) = (x(t), y(t))$ est de classe $\mathcal{C}^2$ et $y'(t_0) = 0$.`, c: r`la courbe a une tangente horizontale au point de paramètre $t_0$.`, h: [r`$x'(t_0) \neq 0$.`, r`$y''(t_0) \neq 0$.`, r`$y(t_0) = 0$.`, r`$y$ a un minimum en $t_0$.`],
      f: [
        r`Pour la cycloïde $(t - \sin t, 1 - \cos t)$ en $0$, $y''(0) = 1$, mais le point est stationnaire et la tangente est verticale.`,
        r`L'ordonnée du point ne dit rien de la direction de la tangente. Que faut-il pour que $\gamma'(t_0)$ ne soit pas nul ?`,
        r`En $0$, l'ordonnée de la cycloïde $(t - \sin t, 1 - \cos t)$ est minimale, mais la tangente y est verticale.`
      ], p: r`Alors $\gamma'(t_0) = (x'(t_0), 0)$ n'est pas nul et dirige la tangente.

Contre-exemple pour les trois autres : la cycloïde $(t - \sin t, 1 - \cos t)$ en $t_0 = 0$. On a $y(0) = y'(0) = 0$, $y''(0) = 1$ et $y$ est minimal. Mais $x'(0) = 0$ : le point est stationnaire et sa tangente est verticale.` },
    { s: r`$\gamma$ est un arc plan de classe $\mathcal{C}^2$ et $\gamma'(t_0) \neq \vec{0}$.`, c: r`le centre de courbure au point de paramètre $t_0$ existe.`, h: [r`$\det(\gamma'(t_0), \gamma''(t_0)) \neq 0$.`, r`$\gamma''(t_0) \neq \vec{0}$.`, r`$\|\gamma'(t_0)\| = 1$.`, r`$\gamma$ est de classe $\mathcal{C}^{\infty}$.`],
      f: [
        r`$\gamma''(t_0)$ peut être non nul et colinéaire à $\gamma'(t_0)$ : c'est le cas sur une droite parcourue à vitesse variable, de courbure nulle.`,
        r`La vitesse ne décide pas de la courbure : une droite parcourue à la vitesse $1$ a une courbure nulle.`,
        r`La régularité ne suffit pas : une droite est de classe $\mathcal{C}^{\infty}$, et sa courbure est nulle.`
      ], p: r`$C = M + \frac{1}{\kappa}\vec{N}$ demande $\kappa \neq 0$, et $\kappa$ a le signe de $\det(\gamma', \gamma'')$.

Contre-exemple pour les trois autres : $\gamma(t) = (t + t^2, 0)$ en $t_0 = 0$. On a $\gamma'(0) = (1, 0)$ et $\gamma''(0) = (2, 0)$, mais la trajectoire est portée par une droite : la courbure est nulle.` },
    { s: r`$\gamma$ est un arc de l'espace de classe $\mathcal{C}^3$, $\gamma'$ et $\gamma''$ ne sont jamais colinéaires, et la torsion est nulle pour $t = 0$.`, c: r`la courbe est contenue dans un plan.`, h: [r`La torsion est nulle pour **tout** $t$.`, r`La courbure est strictement positive.`, r`La courbe passe par l'origine.`, r`$\gamma'(0)$ et $\gamma''(0)$ sont orthogonaux.`],
      f: [
        r`C'est déjà vrai, puisque $\gamma'$ et $\gamma''$ ne sont jamais colinéaires : cela n'apporte rien.`,
        r`Déplacer la courbe ne change pas sa forme : passer par l'origine ne la rend pas plane.`,
        r`Une condition en un seul point ne contrôle pas toute la courbe : pense à $\gamma(t) = (t, t^2, t^4)$.`
      ], p: r`Si $\tau$ est nulle partout, la binormale $\vec{B}$ est constante et la courbe reste dans un plan orthogonal à $\vec{B}$.

La courbure est déjà strictement positive d'après l'énoncé. Contre-exemple : $\gamma(t) = (t, t^2, t^4)$ passe par l'origine, $\gamma'(0) = (1, 0, 0)$ et $\gamma''(0) = (0, 2, 0)$ sont orthogonaux, et $\gamma'''(0) = \vec{0}$ donne $\tau(0) = 0$. Pourtant cette courbe n'est contenue dans aucun plan.` }
  ], 'Quelle propriété du cours donne cette conclusion ? Compare avec ce qu\'on sait déjà.', 'Cherche une courbe simple (parabole, cycloïde, droite parcourue à vitesse variable) qui vérifie tout sauf la conclusion.');

  const CRB_VRAI = [
    propo(r`Si $\|\gamma'(t)\|$ est constante, alors $\gamma''(t)$ est orthogonal à $\gamma'(t)$ pour tout $t$.`, true, r`On dérive $\langle \gamma', \gamma' \rangle$, qui est constant : $2\langle \gamma', \gamma'' \rangle = 0$.`),
    propo(r`Si on parcourt une courbe plane dans l'autre sens, sa courbure algébrique change de signe.`, true, r`$\vec{T}$ et $\vec{N}$ sont remplacés par leurs opposés, mais $\frac{d\vec{T}}{ds}$ ne change pas.`),
    propo(r`Une courbe plane régulière dont la courbure est nulle partout est contenue dans une droite.`, true, r`$\frac{d\vec{T}}{ds} = \vec{0}$ : le vecteur $\vec{T}$ est constant.`),
    propo(r`Près d'un point régulier où $\kappa \neq 0$, la courbe reste d'un seul côté de sa tangente.`, true, r`$\gamma'$ et $\gamma''$ ne sont pas colinéaires : $p = 1$ et $q = 2$, le point est ordinaire.`),
    propo(r`Au point de contact, une courbe et son cercle osculateur ont la même tangente et le même rayon de courbure.`, true, r`C'est ce qui caractérise le cercle osculateur.`)
  ];
  const CRB_FAUX = [
    propo(r`Si $\gamma'(t_0) = \vec{0}$, la courbe n'a pas de tangente au point de paramètre $t_0$.`, false, r`La cycloïde a une tangente verticale en $t = 0$ : elle est dirigée par $\gamma''(0)$.`),
    propo(r`Si $\kappa = 0$ en un point régulier, c'est un point d'inflexion.`, false, r`Pour $y = x^4$ en $0$, $\kappa = 0$, mais la courbe reste au-dessus de sa tangente.`),
    propo(r`Si $r(\theta) < 0$, il n'y a pas de point de la courbe polaire pour cet angle.`, false, r`Le point existe : il est du côté opposé à $\vec{u}(\theta)$.`),
    propo(r`Plus une courbe tourne vite, plus son rayon de courbure est grand.`, false, r`C'est l'inverse : $R = \frac{1}{|\kappa|}$. Un petit cercle tourne vite et a un petit rayon.`),
    propo(r`La longueur du trajet $(\cos 2t, \sin 2t)$ pour $t \in [0 ; 2\pi]$ est $2\pi$.`, false, r`La vitesse a pour norme $2$ : la longueur est $4\pi$. Le cercle est parcouru deux fois.`),
    propo(r`Si $M(-t) = M(t)$ pour tout $t$, la courbe est symétrique par rapport à $O$.`, false, r`Cela signifie seulement qu'elle est parcourue deux fois : $(t^2, t^2)$ décrit une demi-droite.`)
  ];
  const jugerCrb = () => juger({
    titre: 'Courbes : juger des affirmations', competence: 'Interpréter vitesse, tangente et courbure', sujet: 'Les arcs considérés sont de classe $\\mathcal{C}^{\\infty}$.',
    vrai: CRB_VRAI, faux: CRB_FAUX, indice: 'Teste chaque affirmation sur des courbes connues : un cercle, une parabole, la cycloïde.', indice2: r`Rappels : $\kappa = \frac{d\alpha}{ds}$ mesure la vitesse de rotation de la tangente, et une tangente existe aussi en un point stationnaire.`
  });

  const ordreCrb = () => pick([
    () => preuve('formule de la courbure', r`On note $v = \|\gamma'\|$ et on suppose l'arc plan régulier. On admet que $\frac{d\vec{T}}{dt} = v\kappa\,\vec{N}$. On veut démontrer que $\kappa = \dfrac{\det(\gamma', \gamma'')}{\|\gamma'\|^3}$.`, [
      r`Par définition du vecteur tangent unitaire, $\gamma' = v\,\vec{T}$.`,
      r`On dérive ce produit par rapport à $t$ : $\gamma'' = v'\,\vec{T} + v\,\frac{d\vec{T}}{dt}$.`,
      r`On remplace la dérivée de $\vec{T}$ par son expression : $\gamma'' = v'\,\vec{T} + v^2\kappa\,\vec{N}$.`,
      r`On calcule $\det(\gamma', \gamma'')$ avec les deux expressions obtenues : le terme en $\det(\vec{T}, \vec{T})$ est nul, et il reste $v^3\kappa\,\det(\vec{T}, \vec{N}) = v^3\kappa$.`,
      r`On divise cette égalité par $v^3$, qui n'est pas nul car l'arc est régulier.`
    ], r`La même décomposition de $\gamma''$ donne l'accélération tangentielle $v'$ et l'accélération normale $v^2\kappa$.`),
    () => preuve('la dérivée de T est normale', r`Soit $\vec{T}(s)$ le vecteur tangent unitaire d'un arc plan. On veut démontrer que $\frac{d\vec{T}}{ds}$ est colinéaire à $\vec{N}$.`, [
      r`$\vec{T}$ est unitaire : pour tout $s$, $\langle \vec{T}(s), \vec{T}(s) \rangle = 1$.`,
      r`On dérive cette égalité par rapport à $s$ : $2\left\langle \frac{d\vec{T}}{ds}, \vec{T} \right\rangle = 0$.`,
      r`Ce produit scalaire nul montre que $\frac{d\vec{T}}{ds}$ est orthogonal à $\vec{T}$.`,
      r`Dans le plan, les vecteurs orthogonaux à $\vec{T}$ forment la droite dirigée par $\vec{N}$ : il existe un nombre $\kappa$ tel que $\frac{d\vec{T}}{ds} = \kappa\,\vec{N}$.`
    ], r`Un vecteur de norme constante est toujours orthogonal à sa dérivée.`),
    () => preuve('longueur en coordonnées polaires', r`Soit $M(\theta) = r(\theta)\,\vec{u}(\theta)$. On veut démontrer que $\|M'(\theta)\| = \sqrt{r(\theta)^2 + r'(\theta)^2}$.`, [
      r`On dérive le produit $r(\theta)\,\vec{u}(\theta)$ : $M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{u}\,'(\theta)$.`,
      r`On calcule la dérivée de $\vec{u}$ qui apparaît dans cette somme : $\vec{u}\,'(\theta) = (-\sin\theta, \cos\theta) = \vec{v}(\theta)$.`,
      r`En remplaçant, $M'(\theta) = r'(\theta)\,\vec{u}(\theta) + r(\theta)\,\vec{v}(\theta)$.`,
      r`Dans cette dernière expression, $\vec{u}(\theta)$ et $\vec{v}(\theta)$ sont orthogonaux et de norme $1$ : d'après Pythagore, $\|M'(\theta)\|^2 = r'(\theta)^2 + r(\theta)^2$.`,
      r`On prend la racine carrée, car une norme est positive.`
    ], r`Le repère mobile $(\vec{u}, \vec{v})$ évite de dériver $r\cos\theta$ et $r\sin\theta$.`),
    () => preuve('torsion nulle et courbe plane', r`Soit $M(s)$ une courbe de l'espace, paramétrée par l'abscisse curviligne, dont la torsion est nulle partout. On veut démontrer qu'elle est contenue dans un plan.`, [
      r`La troisième formule de Frenet donne $\frac{d\vec{B}}{ds} = -\tau\,\vec{N} = \vec{0}$, car $\tau = 0$.`,
      r`La dérivée de $\vec{B}$ est nulle, donc ce vecteur est constant.`,
      r`On dérive alors $\langle M(s), \vec{B} \rangle$ en tenant compte de cette constance : on obtient $\langle \vec{T}, \vec{B} \rangle$.`,
      r`Or $\vec{T}$ et $\vec{B}$ sont orthogonaux : cette dérivée est nulle.`,
      r`Donc $\langle M(s), \vec{B} \rangle$ est une constante $c$ : tous les points de la courbe sont dans le plan d'équation $\langle M, \vec{B} \rangle = c$.`
    ], r`Pour montrer qu'une quantité est constante, on montre que sa dérivée est nulle.`)
  ])();

  const centreCourbure = () => {
    let a, b, c, d, t0, X, Y, k = 0; do { a = pick([1, 1, -1, 2, 3, -2, 0]); b = pick([0, 1, -1, 2, -2, 1]); c = 2 * rnd(-2, 2); d = 2 * rnd(-2, 2); t0 = rnd(-1, 2); X = [c / 2, a - c * t0, rnd(-3, 3)]; Y = [d / 2, b - d * t0, rnd(-3, 3)]; k++; } while (!a && !b || a * d === b * c || Math.abs(a * d - b * c) > 12);
    const D = a * d - b * c, V = a * a + b * b, M = [val(X, t0), val(Y, t0)], C = [[M[0] * D - V * b, D], [M[1] * D + V * a, D]];
    return exo({
      title: 'Centre de courbure d\'un arc', skill: 'Calculer un centre de courbure',
      statement: r`Soit l'arc $\gamma(t) = ${arc(X, Y)}$.

**Donner les coordonnées du centre de courbure au point de paramètre $t = ${t0}$.**

*Fractions irréductibles si nécessaire, par exemple (1/2 ; -3).*`,
      answer: rep(C.map((x) => qa(...x))), placeholder: '(a ; b)',
      hint1: r`Calcule $\gamma(${t0})$, $\gamma'(${t0})$ et $\gamma''(${t0})$.`, hint2: r`$C = M + \dfrac{1}{\kappa}\vec{N}$. En notant $\gamma' = (a, b)$, cela donne $C = M + \dfrac{a^2 + b^2}{\det(\gamma', \gamma'')}(-b, a)$ : les racines carrées se simplifient.`,
      solution: r`En $t = ${t0}$ : $M = ${vec(M)}$, $\gamma' = ${vec([a, b])}$ et $\gamma'' = ${vec([c, d])}$.

$\|\gamma'\|^2 = ${V}$ et $\det(\gamma', \gamma'') = ${par(a)} \times ${par(d)} - ${par(b)} \times ${par(c)} = ${D}$.

Comme $\vec{N} = \dfrac{1}{\|\gamma'\|}${vec([-b + 0, a])}$ et $\dfrac{1}{\kappa} = \dfrac{\|\gamma'\|^3}{\det(\gamma', \gamma'')}$, on a
$$C = M + \frac{\|\gamma'\|^2}{\det(\gamma', \gamma'')}${vec([-b + 0, a])} = ${vec(M)} ${D < 0 ? '-' : '+'} ${V === Math.abs(D) ? '' : ff(V, Math.abs(D)) + '\\,'}${vec([-b + 0, a])}.$$

Donc $C = ${vecF(C)}$.`
    });
  };

  const courbureInverse = () => {
    const a = rnd(1, 9), q = pick([1, 2, 3, 4, 5, 6].filter((k) => k !== a)), haut = Math.random() < 0.5;
    // Sommet (a, 0) : rayon b²/a ; sommet (0, b) : rayon a²/b
    const R = q * q / a, S = haut ? r`(0, ${a})` : r`(${a}, 0)`, ell = haut ? r`\left(a\cos t, ${lin([a], [r`\sin t`])}\right)` : r`\left(${lin([a], [r`\cos t`])}, b\sin t\right)`, l = haut ? 'a' : 'b';
    return exo({
      title: 'Ellipse de rayon de courbure imposé', skill: 'Trouver un paramètre à partir d\'un rayon de courbure',
      statement: r`Pour $${l} > 0$, soit l'ellipse $\gamma(t) = ${ell}$.

**Pour quelle valeur de $${l}$ son rayon de courbure au sommet $${S}$ est-il égal à $${ff(q * q, a)}$ ?**`,
      answer: String(q), placeholder: 'Un nombre',
      hint1: r`Quel est le paramètre $t$ de ce sommet ? Calcule $\gamma'$ et $\gamma''$ en ce point.`, hint2: r`$\kappa = \dfrac{\det(\gamma', \gamma'')}{\|\gamma'\|^3}$ et $R = \dfrac{1}{|\kappa|}$ : exprime $R$ en fonction de $${l}$.`,
      solution: haut ? r`Le sommet correspond à $t = \frac{\pi}{2}$ : $\gamma' = (-a, 0)$ et $\gamma'' = (0, -${a})$.

$\det(\gamma', \gamma'') = ${lin([a], ['a'])}$ et $\|\gamma'\| = a$, donc $\kappa = \dfrac{${lin([a], ['a'])}}{a^3} = \dfrac{${a}}{a^2}$ et $R = \dfrac{a^2}{${a}}$.

On veut $\dfrac{a^2}{${a}} = ${ff(q * q, a)}$, soit $a^2 = ${q * q}$. Comme $a > 0$, $a = ${q}$.` : r`Le sommet correspond à $t = 0$ : $\gamma' = (0, b)$ et $\gamma'' = (-${a}, 0)$.

$\det(\gamma', \gamma'') = ${lin([a], ['b'])}$ et $\|\gamma'\| = b$, donc $\kappa = \dfrac{${lin([a], ['b'])}}{b^3} = \dfrac{${a}}{b^2}$ et $R = \dfrac{b^2}{${a}}$.

On veut $\dfrac{b^2}{${a}} = ${ff(q * q, a)}$, soit $b^2 = ${q * q}$. Comme $b > 0$, $b = ${q}$.`
    });
  };

  const helice = () => {
    const a = rnd(1, 6), b = rnd(-5, 6, [0]), N = a * a + b * b;
    return exo({
      title: 'Hélice de courbure et de torsion données', skill: 'Retrouver une hélice à partir de sa courbure et de sa torsion',
      statement: r`Une hélice $\gamma(t) = (a\cos t, a\sin t, bt)$, avec $a > 0$, a pour courbure $\kappa = ${ff(a, N)}$ et pour torsion $\tau = ${ff(b, N)}$.

**Donner $(a ; b)$.**`,
      answer: rep([a, b]), placeholder: '(a ; b)',
      hint1: r`Exprime $\kappa$ et $\tau$ en fonction de $a$ et $b$, puis cherche une combinaison simple des deux.`, hint2: r`$\kappa = \dfrac{a}{a^2 + b^2}$ et $\tau = \dfrac{b}{a^2 + b^2}$. Que vaut $\kappa^2 + \tau^2$ ?`,
      solution: r`Pour cette hélice, $\kappa = \dfrac{a}{a^2 + b^2}$ et $\tau = \dfrac{b}{a^2 + b^2}$. Donc
$$\kappa^2 + \tau^2 = \frac{a^2 + b^2}{(a^2 + b^2)^2} = \frac{1}{a^2 + b^2}.$$

Ici, $\kappa^2 + \tau^2 = ${ff(1, N)}$, donc $a^2 + b^2 = ${N}$.

On en déduit $a = ${N}\,\kappa = ${a}$ et $b = ${N}\,\tau = ${b}$.`
    });
  };

  // ===================================================================== L2-PRF : démonstrations du programme
  /** Démonstrations du chapitre, une phrase par étape ; chaque étape s'appuie, dans son texte, sur la précédente */
  const PREUVES = {
    cs: { nom: 'inégalité de Cauchy-Schwarz', th: r`Soit $x$ et $y$ deux vecteurs d'un espace préhilbertien réel, avec $x \neq 0_E$. On veut démontrer que $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`, e: [
      r`Pour $t \in \mathbb{R}$, on pose $P(t) = \|tx + y\|^2$.`,
      r`On développe ce carré par bilinéarité et symétrie : $P(t) = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2$.`,
      r`Comme $\|x\|^2 \neq 0$, cette expression développée est un trinôme du second degré en $t$.`,
      r`Ce trinôme est le carré d'une norme : il est positif ou nul pour tout $t$.`,
      r`Un trinôme qui ne change pas de signe a un discriminant négatif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$.`,
      r`On simplifie par $4$ et on prend la racine carrée : $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`
    ], r: r`L'idée à retenir : une expression en $t$ toujours positive donne une inégalité grâce à son discriminant.` },
    proj: { nom: 'le projeté est le point le plus proche', th: r`Soit $p(x)$ le projeté orthogonal de $x$ sur un sous-espace $F$ de dimension finie, et $y \in F$. On veut démontrer que $\|x - y\| \ge \|x - p(x)\|$.`, e: [
      r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z \in F^{\perp}$.`,
      r`On fait apparaître ce vecteur $z$ : $x - y = z + (p(x) - y)$.`,
      r`Le second vecteur de cette somme est dans $F$, car $p(x)$ et $y$ y sont. Il est donc orthogonal à $z$.`,
      r`On applique le théorème de Pythagore à ces deux vecteurs orthogonaux : $\|x - y\|^2 = \|z\|^2 + \|p(x) - y\|^2$.`,
      r`Dans cette égalité, le dernier terme est positif : $\|x - y\|^2 \ge \|z\|^2 = \|x - p(x)\|^2$, d'où le résultat.`
    ], r: r`Il y a égalité seulement si $y = p(x)$ : le point le plus proche est unique.` },
    reel: { nom: 'une matrice symétrique réelle a des valeurs propres réelles', th: r`Soit $A$ une matrice symétrique réelle, $\lambda \in \mathbb{C}$ et $X \in \mathbb{C}^n$ non nul tels que $AX = \lambda X$. On veut démontrer que $\lambda$ est réel, en calculant de deux façons $s = \,{}^t\overline{X}AX$.`, e: [
      r`On remplace d'abord $AX$ par $\lambda X$ dans $s$ : $s = \lambda\,{}^t\overline{X}X$.`,
      r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $A\overline{X} = \overline{\lambda}\,\overline{X}$.`,
      r`On transpose l'égalité conjuguée. Comme $A$ est symétrique, $\,{}^t\overline{X}A = \overline{\lambda}\,{}^t\overline{X}$.`,
      r`On multiplie cette égalité transposée à droite par $X$ : $s = \overline{\lambda}\,{}^t\overline{X}X$.`,
      r`On compare les deux expressions de $s$ : $(\lambda - \overline{\lambda})\,{}^t\overline{X}X = 0$.`,
      r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum |x_i|^2$ est strictement positif : $\lambda = \overline{\lambda}$, donc $\lambda$ est réel.`
    ], r: r`Les deux hypothèses « réelle » et « symétrique » servent chacune à une étape précise.` },
    rec: { nom: 'hérédité dans le théorème spectral', th: r`Soit $u$ un endomorphisme symétrique d'un espace euclidien $E$ de dimension $n \ge 2$. On suppose le théorème spectral vrai en dimension $n - 1$, et on admet que $u$ a une valeur propre réelle. On veut démontrer que $E$ a une base orthonormée de vecteurs propres de $u$.`, e: [
      r`Soit $\lambda_1$ une valeur propre réelle de $u$ et $e_1$ un vecteur propre associé, de norme $1$.`,
      r`On note $H$ l'orthogonal de ce vecteur $e_1$ : c'est un sous-espace de dimension $n - 1$.`,
      r`$H$ est stable par $u$. En effet, si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.`,
      r`Grâce à cette stabilité, $u$ induit sur $H$ un endomorphisme symétrique. Le résultat en dimension $n - 1$ donne une base orthonormée $(e_2, \dots, e_n)$ de $H$, formée de vecteurs propres.`,
      r`On ajoute $e_1$, de norme $1$ et orthogonal à $H$, à la base de $H$ obtenue : on a une base orthonormée de $E$ formée de vecteurs propres.`
    ], r: r`Un vecteur propre, un orthogonal stable, une dimension de moins : ce plan de récurrence sert dans beaucoup de démonstrations.` },
    noy: { nom: 'lemme des noyaux', th: r`Soit $P$ et $Q$ deux polynômes premiers entre eux et $x \in E$ tel que $(PQ)(u)(x) = 0_E$. On veut démontrer que $x$ est la somme d'un vecteur de $\text{Ker}\,Q(u)$ et d'un vecteur de $\text{Ker}\,P(u)$.`, e: [
      r`$P$ et $Q$ sont premiers entre eux : il existe des polynômes $U$ et $V$ tels que $UP + VQ = 1$.`,
      r`On remplace $X$ par $u$ dans cette relation, puis on applique le résultat à $x$ : $x = (UP)(u)(x) + (VQ)(u)(x)$.`,
      r`On note $z$ et $y$ les deux termes de cette somme, dans cet ordre : $x = z + y$.`,
      r`Les polynômes en $u$ commutent, donc $Q(u)(z) = U(u)\big((PQ)(u)(x)\big) = 0_E$. De même, $P(u)(y) = 0_E$.`,
      r`Ces deux égalités signifient que $z \in \text{Ker}\,Q(u)$ et $y \in \text{Ker}\,P(u)$ : c'est la décomposition cherchée.`
    ], r: r`La relation de Bézout fournit une formule explicite pour les deux morceaux de $x$.` },
    ch: { nom: 'théorème de Cayley-Hamilton', th: r`Soit $A \in \mathcal{M}_n(\mathbb{K})$ et $\chi_A = a_0 + a_1X + \dots + a_nX^n$. On veut démontrer que $\chi_A(A) = 0$.`, e: [
      r`On note $B(X)$ la transposée de la comatrice de $XI_n - A$. La formule de la comatrice donne $(XI_n - A)B(X) = \chi_A(X)\,I_n$.`,
      r`Les coefficients de $B(X)$ sont, au signe près, des déterminants de taille $n - 1$. On peut donc écrire $B(X) = B_0 + XB_1 + \dots + X^{n-1}B_{n-1}$, avec des matrices $B_k$ constantes.`,
      r`On reporte cette écriture de $B(X)$ dans la formule de la comatrice et on identifie les coefficients de $X^k$ : $B_{k-1} - AB_k = a_kI_n$ (avec $B_{-1} = B_n = 0$).`,
      r`On multiplie à gauche chacune des relations obtenues par $A^k$ : $A^kB_{k-1} - A^{k+1}B_k = a_kA^k$.`,
      r`On additionne ces nouvelles égalités pour $k$ de $0$ à $n$. À gauche, la somme est télescopique et vaut $0$. À droite, on reconnaît $\chi_A(A)$.`
    ], r: r`On ne remplace jamais $X$ par $A$ dans un déterminant : on travaille avec les coefficients.` },
    abel: { nom: 'lemme d\'Abel', th: r`Soit $z_0 \neq 0$ tel que la suite $(a_nz_0^n)$ soit bornée, et $z$ tel que $|z| < |z_0|$. On veut démontrer que $\sum a_nz^n$ converge absolument.`, e: [
      r`La suite $(a_nz_0^n)$ est bornée : il existe $M$ tel que $|a_nz_0^n| \le M$ pour tout $n$.`,
      r`Pour utiliser ce majorant $M$, on pose $q = \dfrac{|z|}{|z_0|}$ et on écrit $|a_nz^n| = |a_nz_0^n|\,q^n$.`,
      r`Dans ce produit, on majore le premier facteur : $|a_nz^n| \le Mq^n$.`,
      r`Comme $|z| < |z_0|$, on a $0 \le q < 1$ : la série géométrique $\sum Mq^n$, qui sert de majorant, converge.`,
      r`Par comparaison avec cette série géométrique convergente, $\sum |a_nz^n|$ converge.`
    ], r: r`S'éloigner un peu du bord fait gagner un facteur $q^n$ : c'est ce qui permet de comparer à une série géométrique.` },
    der: { nom: 'dérivation sous le signe intégrale', th: r`Soit $F(x) = \displaystyle\int_I f(x, t)\,dt$. On suppose les intégrales bien définies, $\dfrac{\partial f}{\partial x}$ continue, et $\left|\dfrac{\partial f}{\partial x}(x, t)\right| \le \psi(t)$ pour tous $x$ et $t$, avec $\psi$ intégrable sur $I$. On veut démontrer que $F$ est dérivable en $x$.`, e: [
      r`Soit $(x_n)$ une suite qui tend vers $x$, avec $x_n \neq x$. On pose $g_n(t) = \dfrac{f(x_n, t) - f(x, t)}{x_n - x}$.`,
      r`Par linéarité de l'intégrale, le taux d'accroissement de $F$ s'écrit avec ces fonctions $g_n$ : $\dfrac{F(x_n) - F(x)}{x_n - x} = \displaystyle\int_I g_n(t)\,dt$.`,
      r`On veut passer à la limite dans cette dernière intégrale. D'abord, pour $t$ fixé, $g_n(t) \to \dfrac{\partial f}{\partial x}(x, t)$ par définition de la dérivée partielle.`,
      r`En plus de cette convergence simple, il faut une domination. L'inégalité des accroissements finis, avec $\left|\dfrac{\partial f}{\partial x}\right| \le \psi$, donne $|g_n(t)| \le \psi(t)$.`,
      r`La fonction $\psi$ qui domine les $g_n$ est intégrable : le théorème de convergence dominée donne $\displaystyle\int_I g_n(t)\,dt \to \int_I \dfrac{\partial f}{\partial x}(x, t)\,dt$.`,
      r`Cette limite est la même pour toute suite $(x_n)$ : $F$ est dérivable en $x$, et cette limite est $F'(x)$.`
    ], r: r`Taux d'accroissement, convergence simple, domination, conclusion : c'est le plan type d'une preuve par convergence dominée.` }
  };
  const numerote = (l) => l.map((x, i) => `**Étape ${i + 1}** : ${x}`).join('\n\n');

  const ordrePrf = () => { const p = PREUVES[pick(['cs', 'proj', 'reel', 'rec', 'noy', 'ch', 'abel', 'der'])]; return preuve(p.nom, p.th, p.e, p.r); };

  /** [démonstration, hypothèse, étape, explication] */
  const HYP_PRF = [
    ['cs', r`$x \neq 0_E$`, 3, r`Sans elle, le coefficient de $t^2$ serait nul : il n'y aurait pas de trinôme du second degré, donc pas de discriminant. C'est pour cela que le cas $x = 0_E$ se traite à part.`],
    ['cs', r`le produit scalaire est symétrique`, 2, r`On réunit $\langle tx, y \rangle$ et $\langle y, tx \rangle$ en un seul terme $2\langle x, y \rangle t$.`],
    ['cs', r`le produit scalaire est positif : $\langle a, a \rangle \ge 0$ pour tout vecteur $a$`, 4, r`Elle donne $P(t) \ge 0$ pour tout $t$, avec $a = tx + y$.`],
    ['proj', r`$y$ appartient à $F$`, 3, r`Il faut que $p(x) - y$ soit dans $F$ pour qu'il soit orthogonal à $z$.`],
    ['proj', r`la projection est **orthogonale**`, 1, r`C'est la définition du projeté orthogonal qui donne $x - p(x) \in F^{\perp}$.`],
    ['reel', r`$A$ est à coefficients **réels**`, 2, r`En conjuguant $AX = \lambda X$, on obtient $\overline{A}\,\overline{X} = \overline{\lambda}\,\overline{X}$. Il faut $\overline{A} = A$ pour retrouver $A$.`],
    ['reel', r`$A$ est **symétrique**`, 3, r`En transposant, on obtient $\,{}^t\overline{X}\,{}^tA$. Il faut $\,{}^tA = A$ pour retrouver $A$.`],
    ['reel', r`le vecteur $X$ n'est pas nul`, 6, r`Elle permet de diviser par $\sum |x_i|^2$, qui est alors strictement positif.`],
    ['rec', r`le théorème est vrai en dimension $n - 1$ (hypothèse de récurrence)`, 4, r`On l'applique à $H$, qui est de dimension $n - 1$.`],
    ['rec', r`$u$ est symétrique (première utilisation, l'existence d'une valeur propre réelle étant admise)`, 3, r`Elle permet d'écrire $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle$.`],
    ['noy', r`$P$ et $Q$ sont premiers entre eux`, 1, r`C'est elle qui donne la relation de Bézout. Tout le reste en découle.`],
    ['noy', r`$(PQ)(u)(x) = 0_E$`, 4, r`Elle annule $U(u)\big((PQ)(u)(x)\big)$, donc $Q(u)(z)$. La décomposition de l'étape $2$, elle, est vraie pour tout $x$.`],
    ['abel', r`la suite $(a_nz_0^n)$ est bornée`, 1, r`Elle fournit le majorant $M$. On n'a pas besoin de savoir que la série converge en $z_0$.`],
    ['abel', r`$|z| < |z_0|$, avec une inégalité **stricte**`, 4, r`Elle donne $q < 1$. Si $q = 1$, la série $\sum Mq^n$ diverge dès que $M \neq 0$.`],
    ['der', r`la dérivée partielle est dominée par $\psi$`, 4, r`Avec l'inégalité des accroissements finis, elle donne la domination des taux d'accroissement.`],
    ['der', r`$\psi$ est **intégrable** sur $I$`, 5, r`C'est l'hypothèse du théorème de convergence dominée. Une majoration par une fonction non intégrable ne suffirait pas.`]
  ];
  const hypothesePrf = () => {
    const [id, h, n, p] = pick(HYP_PRF), P = PREUVES[id];
    return exo({
      title: 'Où sert l\'hypothèse ?', skill: 'Repérer l\'étape qui utilise une hypothèse',
      statement: `${P.th}\n\n${numerote(P.e)}\n\n**À quelle étape utilise-t-on l'hypothèse suivante :** ${h} ?\n\n*Écrire seulement le numéro de l'étape.*`,
      answer: String(n), placeholder: 'Un numéro',
      hint1: 'Imagine que cette hypothèse est fausse : quelle phrase ne pourrais-tu plus écrire ?', hint2: 'Cherche l\'étape dont la justification disparaît la première, et non celles qui reprennent seulement son résultat.',
      solution: `L'hypothèse sert à l'étape $${n}$ :\n\n« ${P.e[n - 1]} »\n\n${p}`
    });
  };

  /** [démonstration, étape cachée, trois phrases fausses, explication] */
  const PHRASES = [
    ['cs', 5, [r`Un trinôme qui ne change pas de signe a un discriminant positif ou nul : $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \ge 0$.`, r`Un trinôme positif a deux racines réelles distinctes, donc $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 > 0$.`, r`Un trinôme positif a un discriminant nul : $4\langle x, y \rangle^2 = 4\|x\|^2\|y\|^2$.`], r`Si le discriminant était strictement positif, le trinôme aurait deux racines et prendrait des valeurs négatives entre elles. Il peut être nul, mais ce n'est pas toujours le cas.`,
      [r`Prends $t^2 + 1$ : il est toujours positif, et son discriminant vaut $-4$. Quel est donc le signe à écrire ?`,
        r`Un trinôme qui a deux racines distinctes change de signe entre elles : ce n'est pas le cas de $P$.`,
        r`Le discriminant peut être nul, mais il ne l'est pas toujours : $t^2 + 1$ est positif et son discriminant vaut $-4$.`]],
    ['cs', 3, [r`Comme $\|y\|^2 \neq 0$, cette expression développée est un trinôme du second degré en $t$.`, r`Comme $\langle x, y \rangle \neq 0$, cette expression développée est un trinôme du second degré en $t$.`, r`Pour tout vecteur $x$, cette expression développée est un trinôme du second degré en $t$.`], r`Le coefficient de $t^2$ est $\|x\|^2$ : c'est lui qui doit être non nul, et il l'est car $x \neq 0_E$.`,
      [r`Quel est le coefficient de $t^2$ dans l'expression développée ? Ce n'est pas $\|y\|^2$.`,
        r`$\langle x, y \rangle$ est dans le coefficient de $t$, pas dans celui de $t^2$ : ce n'est pas lui qui donne le degré.`,
        r`Pour $x = 0_E$, le terme en $t^2$ disparaît : il faut une hypothèse sur $x$.`]],
    ['proj', 3, [r`Le second vecteur de cette somme est dans $F^{\perp}$, car $p(x)$ et $y$ y sont. Il est donc orthogonal à $z$.`, r`Le second vecteur de cette somme est nul, car $p(x)$ et $y$ sont dans $F$. Il est donc orthogonal à $z$.`, r`Le second vecteur de cette somme est colinéaire à $z$, car $p(x)$ et $y$ sont dans $F$.`], r`$F$ est un sous-espace : la différence de deux de ses vecteurs est dans $F$. Et $z \in F^{\perp}$.`,
      [r`$p(x)$ et $y$ sont deux vecteurs de $F$, pas de $F^{\perp}$. Où est alors leur différence ?`,
        r`Deux vecteurs de $F$ ne sont pas toujours égaux : $p(x) - y$ n'est nul que si $y = p(x)$.`,
        r`Si ce vecteur était colinéaire à $z$, il ne lui serait pas orthogonal en général. Or l'étape suivante utilise le théorème de Pythagore.`]],
    ['proj', 1, [r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z \in F$.`, r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z$ est de norme $1$.`, r`On pose $z = x - p(x)$. Par définition du projeté orthogonal, $z$ est colinéaire à $p(x)$.`], r`$p(x)$ est dans $F$, et c'est la différence $x - p(x)$ qui est orthogonale à $F$.`,
      [r`C'est $p(x)$ qui est dans $F$. La différence $x - p(x)$ est nulle ou en dehors de $F$.`,
        r`Rien n'impose la longueur de $x - p(x)$ : elle est égale à la distance de $x$ à $F$.`,
        r`Fais un dessin dans le plan, avec une droite $F$ : quelle est la direction de $x - p(x)$ par rapport à $p(x)$ ?`]],
    ['reel', 2, [r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $A\overline{X} = \lambda\overline{X}$.`, r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $A$ est réelle, $AX = \overline{\lambda}X$.`, r`Pour obtenir une seconde expression de $s$, on conjugue $AX = \lambda X$. Comme $X$ est réel, $AX = \overline{\lambda}X$.`], r`On conjugue chaque facteur : $\overline{A} = A$, mais $X$ et $\lambda$ sont complexes et deviennent $\overline{X}$ et $\overline{\lambda}$.`,
      [r`On conjugue tous les facteurs : que devient $\lambda$, qui est un nombre complexe ?`,
        r`On conjugue tous les facteurs : que devient $X$, dont les coordonnées sont complexes ?`,
        r`$X$ est un vecteur de $\mathbb{C}^n$ : l'énoncé ne dit pas que ses coordonnées sont réelles.`]],
    ['reel', 6, [r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum x_i^2$ est non nul : $\lambda = \overline{\lambda}$, donc $\lambda$ est réel.`, r`Comme $X \neq 0$, le facteur $\,{}^t\overline{X}X = \sum |x_i|^2$ est strictement positif : $\lambda = 0$, donc $\lambda$ est réel.`, r`Comme $\lambda \neq \overline{\lambda}$, le facteur $\,{}^t\overline{X}X$ est nul : $X = 0$, donc $\lambda$ est réel.`], r`Avec des modules, la somme est strictement positive. La somme des $x_i^2$, sans modules, peut être nulle : c'est le cas pour $X = (1, i)$.`,
      [r`Une somme de carrés de nombres complexes peut être nulle : c'est le cas pour $X = (1, i)$.`,
        r`Le facteur non nul est $\,{}^t\overline{X}X$. L'égalité $(\lambda - \overline{\lambda})\,{}^t\overline{X}X = 0$ ne dit pas que $\lambda$ est nul.`,
        r`Cette phrase contredit l'énoncé : $X$ n'est pas nul. Lequel des deux facteurs du produit est donc nul ?`]],
    ['rec', 3, [r`$H$ est stable par $u$. En effet, si $y \in H$, alors $u(y) = \lambda_1y$.`, r`$H$ est stable par $u$, car tout sous-espace de dimension $n - 1$ est stable par $u$.`, r`$H$ est stable par $u$. En effet, si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle u(y), u(e_1) \rangle = \langle y, e_1 \rangle = 0$.`], r`On utilise que $u$ est symétrique, puis que $e_1$ est propre. Rien ne dit que $y$ est propre, ni que $u$ conserve le produit scalaire.`,
      [r`$y$ est un vecteur quelconque de $H$ : rien ne dit qu'il est un vecteur propre.`,
        r`C'est faux dès le plan : si $u$ a pour matrice $\begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, la droite dirigée par $(1, 1)$ n'est pas stable, car $u(1, 1) = (1, 2)$.`,
        r`$\langle u(y), u(e_1) \rangle = \langle y, e_1 \rangle$ est vrai pour une isométrie. Ici, $u$ est symétrique : quelle égalité a-t-on ?`]],
    ['rec', 2, [r`On note $H$ l'orthogonal de ce vecteur $e_1$ : c'est un sous-espace de dimension $1$.`, r`On note $H$ la droite dirigée par ce vecteur $e_1$ : c'est un sous-espace de dimension $n - 1$.`, r`On note $H$ un supplémentaire quelconque de la droite dirigée par ce vecteur $e_1$.`], r`On a besoin de l'orthogonal, et non d'un supplémentaire quelconque : c'est ce qui rend $H$ stable et la base finale orthonormée.`,
      [r`Les vecteurs orthogonaux à un vecteur non nul vérifient une seule équation : combien de dimensions perd-on ?`,
        r`Une droite est de dimension $1$, pas $n - 1$ en général. Il faut un sous-espace où il reste $n - 1$ vecteurs à trouver.`,
        r`Un supplémentaire quelconque n'est pas toujours stable par $u$, et la base obtenue ne serait pas orthonormée.`]],
    ['noy', 1, [r`$P$ et $Q$ sont premiers entre eux : il existe des polynômes $U$ et $V$ tels que $UP + VQ = 0$.`, r`$P$ et $Q$ sont premiers entre eux : il existe un polynôme $U$ tel que $Q = UP$.`, r`$P$ et $Q$ sont premiers entre eux : ils n'ont pas de racine réelle.`], r`C'est la relation de Bézout. La relation $UP + VQ = 0$ existe toujours, avec $U = Q$ et $V = -P$ : elle ne donne rien.`,
      [r`Cette relation est toujours possible, avec $U = Q$ et $V = -P$ : elle n'apporte rien. Que faut-il au second membre pour retrouver $x$ ?`,
        r`Cela voudrait dire que $P$ divise $Q$ : pour des polynômes premiers entre eux, c'est le contraire, sauf si $P$ est constant.`,
        r`$X$ et $X - 1$ sont premiers entre eux et ont pourtant des racines réelles : ils n'ont pas de racine commune.`]],
    ['noy', 4, [r`Le vecteur $z$ est un multiple de $x$, donc $Q(u)(z) = 0_E$. De même, $P(u)(y) = 0_E$.`, r`Les polynômes en $u$ commutent, donc $P(u)(z) = U(u)\big(P(u)(x)\big) = 0_E$. De même, $Q(u)(y) = 0_E$.`, r`Les polynômes en $u$ sont injectifs, donc $z = 0_E$ et $y = 0_E$.`], r`$Q(u)(z) = (QUP)(u)(x)$ : on regroupe $P$ et $Q$ pour utiliser $(PQ)(u)(x) = 0_E$. Rien ne dit que $P(u)(x)$ est nul.`,
      [r`$z = (UP)(u)(x)$ n'est pas en général un multiple de $x$. Et même si c'était le cas, $Q(u)(x)$ n'est pas forcément nul.`,
        r`L'énoncé donne $(PQ)(u)(x) = 0_E$, pas $P(u)(x) = 0_E$. Quel polynôme faut-il appliquer à $z$ pour faire apparaître $PQ$ ?`,
        r`Un polynôme en $u$ n'est pas toujours injectif : son noyau est justement ce que l'on étudie.`]],
    ['ch', 4, [r`On remplace $X$ par $A$ dans chacune des relations obtenues : $B_{k-1} - AB_k = a_kI_n$ devient $\chi_A(A) = 0$.`, r`On multiplie chacune des relations obtenues, à gauche, par $A$ : $AB_{k-1} - A^2B_k = a_kA$.`, r`On additionne les relations obtenues sans les modifier : la somme des $a_kI_n$ est $\chi_A(A)$.`], r`On multiplie la relation de rang $k$ par $A^k$ : le second membre devient $a_kA^k$, un terme de $\chi_A(A)$, et la somme des premiers membres est télescopique. Avec le même facteur $A$ partout, la somme des seconds membres serait $(a_0 + \dots + a_n)A$.`,
      [r`$X$ n'est plus dans ces relations, qui sont des égalités entre matrices constantes : il n'y a plus rien à remplacer.`,
        r`Avec le même facteur $A$ partout, la somme des seconds membres serait $(a_0 + \dots + a_n)A$. Que faut-il pour faire apparaître $a_kA^k$ ?`,
        r`La somme des $a_kI_n$ est $\chi_A(1)I_n$, et non $\chi_A(A)$ : il manque les puissances de $A$.`]],
    ['abel', 4, [r`Comme $|z| < |z_0|$, on a $q > 1$ : la série géométrique $\sum Mq^n$, qui sert de majorant, converge.`, r`Comme $M$ est fini, la série géométrique $\sum Mq^n$, qui sert de majorant, converge, quel que soit $q$.`, r`Comme $q^n \to 0$, la série géométrique $\sum Mq^n$ converge : un terme général qui tend vers $0$ suffit toujours.`], r`Une série géométrique de raison $q \ge 0$ converge si et seulement si $q < 1$. Un terme général qui tend vers $0$ ne suffit pas en général.`,
      [r`$q$ est le quotient de $|z|$ par $|z_0|$ : est-il plus grand ou plus petit que $1$ ? Et une série géométrique de raison $q > 1$ diverge.`,
        r`Pour $q = 1$ et $M \neq 0$, la série $\sum Mq^n$ diverge : la valeur de $q$ compte.`,
        r`Un terme général qui tend vers $0$ ne suffit pas : pense à la série $\sum \frac{1}{n}$.`]],
    ['abel', 3, [r`Dans ce produit, on majore le second facteur : $|a_nz^n| \le M$.`, r`Dans ce produit, on majore le premier facteur : $|a_nz^n| \le Mq$.`, r`Dans ce produit, le premier facteur tend vers $0$ : $|a_nz^n| \le q^n$.`], r`On garde le facteur $q^n$ : la majoration par $M$ seule est vraie, mais $\sum M$ diverge. Et rien ne dit que $a_nz_0^n$ tend vers $0$.`,
      [r`Cette majoration est vraie, mais on perd le facteur $q^n$ : la série $\sum M$ ne converge pas si $M \neq 0$.`,
        r`Le facteur $q^n$ dépend de $n$ : il ne devient pas $q$ quand on majore l'autre facteur.`,
        r`La suite $(a_nz_0^n)$ est bornée, mais rien ne dit qu'elle tend vers $0$, ni que son majorant est $1$.`]],
    ['der', 4, [r`En plus de cette convergence simple, il faut une domination. L'égalité $g_n(t) = \dfrac{\partial f}{\partial x}(x, t)$ donne $|g_n(t)| \le \psi(t)$.`, r`En plus de cette convergence simple, il faut une domination. Comme $g_n(t)$ converge pour tout $t$, on a $|g_n(t)| \le 1$.`, r`Cette convergence simple suffit : on peut toujours échanger une limite simple et une intégrale.`], r`$g_n(t)$ n'est pas égal à la dérivée partielle en $x$, il tend seulement vers elle. C'est l'inégalité des accroissements finis qui donne la majoration.`,
      [r`$g_n(t)$ est un taux d'accroissement : il tend vers la dérivée partielle, mais il ne lui est pas égal.`,
        r`Une suite convergente est bornée, mais par un nombre qui dépend de $t$, et qui n'est pas toujours $1$.`,
        r`La convergence simple ne suffit pas : l'intégrale de $n\,\mathbf{1}_{]0 ; 1/n]}$ vaut $1$, et cette suite tend vers $0$ en tout point.`]]
  ];
  const phrasePrf = () => {
    const [id, k, faux, p, mess] = pick(PHRASES), P = PREUVES[id];
    return qcm({
      title: 'Phrase manquante d\'une démonstration', skill: 'Compléter une démonstration',
      statement: `${P.th}\n\n${numerote(P.e.map((x, i) => (i === k - 1 ? '[phrase manquante]' : x)))}\n\n**Quelle phrase faut-il écrire à l'étape ${k} ?**`,
      options: [P.e[k - 1], ...faux], explanations: ['', ...mess],
      hint1: 'Lis l\'étape qui suit : de quoi a-t-elle besoin ?', hint2: 'Élimine les phrases qui affirment quelque chose de faux ou qui utilisent une hypothèse absente de l\'énoncé.',
      solution: `La phrase manquante est :\n\n« ${P.e[k - 1]} »\n\n${p}`
    });
  };

  const FAUSSES = [
    { i: r`**Énoncé à démontrer :** pour toute matrice $A \in \mathcal{M}_n(\mathbb{K})$, $\chi_A(A) = 0$.`, f: 2, l: [r`Par définition, $\chi_A(X) = \det(XI_n - A)$.`, r`On remplace $X$ par la matrice $A$ dans cette égalité : $\chi_A(A) = \det(AI_n - A)$.`, r`Or $AI_n - A = 0$, et le déterminant de la matrice nulle est $0$.`, r`Donc $\chi_A(A) = 0$.`], p: r`Le membre de gauche serait une matrice et celui de droite un nombre : cette égalité n'a pas de sens. On ne peut pas remplacer $X$ par une matrice à l'intérieur d'un déterminant.`, c: r`L'énoncé est vrai, mais il faut passer par la formule de la comatrice $(XI_n - A)B(X) = \chi_A(X)I_n$, identifier les coefficients et multiplier chaque relation à gauche par $A^k$.` },
    { i: r`**Énoncé à démontrer :** pour tous vecteurs $x$ et $y$ d'un espace préhilbertien réel, $|\langle x, y \rangle| \le \|x\|\,\|y\|$.`, f: 3, l: [r`Soit $x, y \in E$. Pour tout $t \in \mathbb{R}$, $P(t) = \|tx + y\|^2$ est positif ou nul.`, r`En développant, $P(t) = \|x\|^2t^2 + 2\langle x, y \rangle t + \|y\|^2$.`, r`Pour tous $x$ et $y$, $P$ est donc un trinôme du second degré.`, r`Comme il ne change pas de signe, $4\langle x, y \rangle^2 - 4\|x\|^2\|y\|^2 \le 0$, d'où l'inégalité.`], p: r`Si $x = 0_E$, le coefficient de $t^2$ est nul : $P$ est constant et n'a pas de discriminant.`, c: r`On traite d'abord le cas $x = 0_E$ : les deux membres sont nuls. On suppose ensuite $x \neq 0_E$, et le raisonnement est valable.` },
    { i: r`**Énoncé à démontrer :** si la suite $(a_nz_0^n)$ est bornée, alors $\sum a_nz^n$ converge absolument pour tout $z$ tel que $|z| \le |z_0|$ (avec $z_0 \neq 0$).`, f: 4, l: [r`Il existe $M$ tel que $|a_nz_0^n| \le M$ pour tout $n$.`, r`Soit $z$ tel que $|z| \le |z_0|$. On pose $q = \dfrac{|z|}{|z_0|}$, donc $0 \le q \le 1$.`, r`Alors $|a_nz^n| = |a_nz_0^n|\,q^n \le Mq^n$.`, r`La série géométrique $\sum Mq^n$ converge, car $0 \le q \le 1$.`, r`Par comparaison, $\sum |a_nz^n|$ converge.`], p: r`Pour $q = 1$, la série $\sum M$ diverge dès que $M \neq 0$. Il faut $q < 1$.`, c: r`L'énoncé lui-même est faux : avec $a_n = 1$ et $z = z_0 = 1$, la suite est bornée et $\sum 1$ diverge. Il devient vrai avec l'inégalité stricte $|z| < |z_0|$.` },
    { i: r`**Énoncé à démontrer :** si $A$ est une matrice symétrique à coefficients **complexes**, toutes ses valeurs propres sont réelles.`, f: 2, l: [r`Soit $X \neq 0$ tel que $AX = \lambda X$, et $s = \,{}^t\overline{X}AX$. Alors $s = \lambda\,{}^t\overline{X}X$.`, r`On conjugue $AX = \lambda X$ : on obtient $A\overline{X} = \overline{\lambda}\,\overline{X}$.`, r`On transpose, avec $\,{}^tA = A$ : $\,{}^t\overline{X}A = \overline{\lambda}\,{}^t\overline{X}$, donc $s = \overline{\lambda}\,{}^t\overline{X}X$.`, r`Comme $\,{}^t\overline{X}X > 0$, on en déduit $\lambda = \overline{\lambda}$.`], p: r`La conjugaison donne $\overline{A}\,\overline{X} = \overline{\lambda}\,\overline{X}$. On ne peut remplacer $\overline{A}$ par $A$ que si $A$ est réelle.`, c: r`L'énoncé est faux : la matrice $iI_n$ est symétrique et sa valeur propre est $i$. Il devient vrai si $A$ est symétrique **réelle**.` },
    { i: r`**Énoncé à démontrer :** si $P$ et $Q$ sont deux polynômes distincts, alors $\text{Ker}\,P(u) \cap \text{Ker}\,Q(u) = \{0_E\}$.`, f: 1, l: [r`Comme $P \neq Q$, il existe deux polynômes $U$ et $V$ tels que $UP + VQ = 1$.`, r`On remplace $X$ par $u$ dans cette relation : pour tout $x \in E$, $x = (UP)(u)(x) + (VQ)(u)(x)$.`, r`Si $x$ est dans les deux noyaux, alors $(UP)(u)(x) = U(u)(P(u)(x)) = 0_E$, et de même $(VQ)(u)(x) = 0_E$.`, r`Donc $x = 0_E$ : l'intersection est réduite à $\{0_E\}$.`], p: r`La relation de Bézout demande que $P$ et $Q$ soient **premiers entre eux**. Deux polynômes distincts peuvent avoir une racine commune.`, c: r`L'énoncé est faux : $P = X$ et $Q = X^2$ sont distincts, et pour $u = 0$ les deux noyaux sont égaux à $E$. Il devient vrai si $P$ et $Q$ sont premiers entre eux.` },
    { i: r`**Énoncé à démontrer :** si $(e_1, \dots, e_p)$ est une base d'un sous-espace $F$, le projeté orthogonal de $x$ sur $F$ est $p(x) = \sum_i \langle x, e_i \rangle e_i$.`, f: 3, l: [r`On pose $y = \sum_i \langle x, e_i \rangle e_i$ : c'est un vecteur de $F$.`, r`Pour montrer que $y$ est le projeté, il suffit de vérifier que $x - y$ est orthogonal à chaque $e_j$.`, r`Pour chaque $j$, on a $\langle y, e_j \rangle = \sum_i \langle x, e_i \rangle\langle e_i, e_j \rangle = \langle x, e_j \rangle$.`, r`Donc $\langle x - y, e_j \rangle = 0$ pour tout $j$, et $y = p(x)$.`], p: r`La simplification de la somme utilise $\langle e_i, e_j \rangle = 0$ pour $i \neq j$ et $\langle e_j, e_j \rangle = 1$ : il faut une base **orthonormée**.`, c: r`L'énoncé est faux : pour $F = \text{Vect}(e_1)$ avec $e_1 = (2, 0)$ dans $\mathbb{R}^2$ et $x = (1, 0)$, la formule donne $(4, 0)$ au lieu de $(1, 0)$. Il devient vrai pour une base orthonormée.` },
    { i: r`**Énoncé à démontrer :** soit $f(x, t)$ à valeurs **complexes**, avec $\left|\dfrac{\partial f}{\partial x}\right| \le \psi(t)$. Alors les taux d'accroissement $g_n(t) = \dfrac{f(x_n, t) - f(x, t)}{x_n - x}$ sont dominés par $\psi$.`, f: 2, l: [r`On fixe $t$. La fonction $h : y \mapsto f(y, t)$ est dérivable, de dérivée $h'(y) = \dfrac{\partial f}{\partial x}(y, t)$.`, r`D'après l'égalité des accroissements finis, il existe $\theta$ entre $x$ et $x_n$ tel que $h(x_n) - h(x) = (x_n - x)h'(\theta)$.`, r`Donc $|g_n(t)| = |h'(\theta)|$.`, r`Comme $|h'(\theta)| \le \psi(t)$, on a $|g_n(t)| \le \psi(t)$.`], p: r`L'**égalité** des accroissements finis est fausse pour une fonction à valeurs complexes. Par exemple, $h(y) = e^{iy}$ prend la même valeur en $0$ et en $2\pi$, mais sa dérivée ne s'annule jamais.`, c: r`La conclusion est vraie, avec l'**inégalité** des accroissements finis : $|h(x_n) - h(x)| \le \psi(t)\,|x_n - x|$. Elle est valable aussi pour les fonctions à valeurs complexes.` },
    { i: r`**Énoncé à démontrer :** pour tout sous-espace $F$ d'un espace préhilbertien réel $E$, on a $E = F \oplus F^{\perp}$.`, f: 2, l: [r`Si $x \in F \cap F^{\perp}$, alors $\langle x, x \rangle = 0$, donc $x = 0_E$ : la somme est directe.`, r`Soit $(e_1, \dots, e_p)$ une base orthonormée de $F$, qui existe toujours.`, r`Pour $x \in E$, on pose $y = \sum_i \langle x, e_i \rangle e_i$ : c'est un vecteur de $F$, et $x - y$ est orthogonal à chaque $e_j$.`, r`Donc $x = y + (x - y)$, avec $y \in F$ et $x - y \in F^{\perp}$ : $E = F \oplus F^{\perp}$.`], p: r`Une base orthonormée finie n'existe que si $F$ est de **dimension finie**.`, c: r`L'énoncé est faux en général : dans l'espace des fonctions continues sur $[0 ; 1]$, le sous-espace des fonctions nulles en $0$ a un orthogonal réduit à $\{0\}$. Il devient vrai si $F$ est de dimension finie.` },
    { i: r`**Énoncé à démontrer :** si un endomorphisme $u$ d'un plan euclidien a une valeur propre réelle $\lambda_1$, alors ce plan a une base orthonormée de vecteurs propres de $u$.`, f: 3, l: [r`Soit $e_1$ un vecteur propre de norme $1$ : $u(e_1) = \lambda_1e_1$.`, r`On note $H$ l'orthogonal de $e_1$ : c'est une droite, dirigée par un vecteur $e_2$ de norme $1$.`, r`$H$ est stable par $u$ : si $y \in H$, alors $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle = \lambda_1\langle y, e_1 \rangle = 0$.`, r`Donc $u(e_2)$ est colinéaire à $e_2$ : $e_2$ est un vecteur propre.`, r`$(e_1, e_2)$ est une base orthonormée de vecteurs propres.`], p: r`L'égalité $\langle u(y), e_1 \rangle = \langle y, u(e_1) \rangle$ demande que $u$ soit **symétrique**. L'énoncé ne le dit pas.`, c: r`L'énoncé est faux : l'endomorphisme de matrice $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ a la valeur propre $1$, mais il n'est pas diagonalisable. Il devient vrai si $u$ est symétrique.` }
  ];
  const erreurPrf = () => {
    const e = pick(FAUSSES);
    return G._errorQuestion({ sujet: 'une démonstration', competence: 'Contrôler chaque étape d\'une démonstration', intro: e.i, lignes: e.l, fausse: e.f, pourquoi: e.p, correction: e.c, indice: 'À chaque ligne, demande-toi quelle hypothèse ou quel théorème la justifie, et si cette hypothèse est dans l\'énoncé.', indice2: 'Teste la démonstration sur un cas particulier simple : à quelle ligne le résultat annoncé devient-il faux ?' }, 'L2-PRF', 3);
  };

  const N0 = r`\begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}`;
  /** { t: théorème, h: hypothèse retirée, o: [contre-exemple, trois autres], p: explication } */
  const CONTRE = [
    { t: r`Si $P$ et $Q$ sont premiers entre eux, $\text{Ker}\,(PQ)(u) = \text{Ker}\,P(u) \oplus \text{Ker}\,Q(u)$.`, h: r`« premiers entre eux »`, o: [r`$P = Q = X$ et $u$ de matrice $${N0}$.`, r`$P = X$, $Q = X - 1$ et $u$ de matrice $${N0}$.`, r`$P = Q = X$ et $u$ de matrice $I_2$.`, r`$P = X$, $Q = X + 1$ et $u = 0$.`],
      f: [
        r`$X$ et $X - 1$ sont premiers entre eux : le théorème s'applique, la conclusion est vraie.`,
        r`Avec $u = \text{Id}$, tous ces noyaux sont réduits à $\{0\}$ : l'égalité est vraie.`,
        r`$X$ et $X + 1$ sont premiers entre eux : le théorème s'applique, la conclusion est vraie.`
      ], p: r`Ici, $(PQ)(u) = u^2 = 0$ : son noyau est de dimension $2$. Mais $\text{Ker}\,P(u) = \text{Ker}\,Q(u)$ est une droite : la somme n'est pas directe et ne donne pas tout.

Avec $u$ de matrice $I_2$, tous les noyaux sont nuls et la formule reste vraie. Dans les deux autres réponses, $P$ et $Q$ sont premiers entre eux : le théorème s'applique.` },
    { t: r`Toute matrice symétrique **réelle** est diagonalisable.`, h: r`« réelle »`, o: [r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$`, r`$${N0}$`, r`$\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} i & 0 \\ 0 & 1 \end{pmatrix}$`],
      f: [
        r`Cette matrice n'est pas symétrique : elle ne vérifie pas l'hypothèse qui reste.`,
        r`Cette matrice est réelle et symétrique : le théorème s'applique, elle est diagonalisable.`,
        r`Cette matrice est symétrique et complexe, mais elle est déjà diagonale : la conclusion est vraie.`
      ], p: r`Cette matrice $S$ est symétrique, et $S^2 = 0$ avec $S \neq 0$ : elle est nilpotente et non nulle, donc non diagonalisable.

La matrice $${N0}$ n'est pas symétrique : elle ne vérifie pas les autres hypothèses. $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ est réelle. $\begin{pmatrix} i & 0 \\ 0 & 1 \end{pmatrix}$ est déjà diagonale.` },
    { t: r`Toute matrice réelle **symétrique** est diagonalisable sur $\mathbb{R}$.`, h: r`« symétrique »`, o: [r`$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix}$`, r`$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$`, r`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`],
      f: [
        r`Cette matrice est symétrique réelle : le théorème s'applique, elle est diagonalisable.`,
        r`Cette matrice n'est pas symétrique, mais elle a deux valeurs propres distinctes, $1$ et $2$ : elle est diagonalisable.`,
        r`Cette matrice est symétrique réelle, de valeurs propres $1$ et $-1$ : elle est diagonalisable.`
      ], p: r`Sa seule valeur propre est $1$ et elle est différente de $I_2$ : elle n'est pas diagonalisable.

$\begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$ n'est pas symétrique non plus, mais elle a deux valeurs propres distinctes : elle est diagonalisable. Les deux autres matrices sont symétriques.` },
    { t: r`Si $(a_nz_0^n)$ est bornée et $|z| < |z_0|$, la série $\sum a_nz^n$ converge.`, h: r`l'inégalité **stricte** (on accepte $|z| = |z_0|$)`, o: [r`$a_n = 1$, $z_0 = 1$ et $z = 1$.`, r`$a_n = \dfrac{1}{(n + 1)^2}$, $z_0 = 1$ et $z = 1$.`, r`$a_n = n$, $z_0 = 1$ et $z = 1$.`, r`$a_n = 1$, $z_0 = 1$ et $z = \dfrac{1}{2}$.`],
      f: [
        r`La série $\sum \frac{1}{(n + 1)^2}$ converge : la conclusion est vraie pour cet exemple.`,
        r`La suite $(a_nz_0^n)$ est ici la suite $(n)$, qui n'est pas bornée : l'hypothèse qui reste n'est pas vérifiée.`,
        r`Ici, $|z| < |z_0|$ : toutes les hypothèses du théorème sont vraies, et la série converge.`
      ], p: r`La suite constante égale à $1$ est bornée, mais $\sum 1$ diverge.

Avec $\frac{1}{(n + 1)^2}$, la série converge. Avec $a_n = n$, la suite $(a_nz_0^n)$ n'est pas bornée : l'autre hypothèse n'est pas vérifiée. Avec $z = \frac{1}{2}$, le théorème s'applique.` },
    { t: r`Pour un produit scalaire, si $|\langle x, y \rangle| = \|x\|\,\|y\|$, alors $x$ et $y$ sont colinéaires.`, h: r`« défini » (on garde une forme bilinéaire, symétrique et positive, avec $\|x\|^2 = \langle x, x \rangle$)`, o: [r`$\langle x, y \rangle = x_{1}y_{1}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (1, 1)$.`, r`$\langle x, y \rangle = x_{1}y_{1}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (2, 0)$.`, r`$\langle x, y \rangle = x_{1}y_{1} + x_{2}y_{2}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (1, 1)$.`, r`$\langle x, y \rangle = x_{1}y_{1} - x_{2}y_{2}$ sur $\mathbb{R}^2$, avec $x = (1, 0)$ et $y = (0, 1)$.`],
      f: [
        r`$(1, 0)$ et $(2, 0)$ sont colinéaires : la conclusion est vraie pour cet exemple.`,
        r`C'est le produit scalaire canonique, qui est défini. De plus, $\langle x, y \rangle = 1$ et $\|x\|\,\|y\| = \sqrt{2}$ : il n'y a pas égalité.`,
        r`Cette forme n'est pas positive : pour $y = (0, 1)$, $\langle y, y \rangle = -1$. L'hypothèse qui reste n'est pas vérifiée.`
      ], p: r`$\langle x, y \rangle = 1$ et $\|x\| = \|y\| = 1$ : il y a égalité, mais $x$ et $y$ ne sont pas colinéaires.

Avec $y = (2, 0)$, les vecteurs sont colinéaires. Avec le produit scalaire canonique, $\langle x, y \rangle = 1$ et $\|x\|\,\|y\| = \sqrt{2}$ : il n'y a pas égalité. La dernière forme n'est pas positive.` },
    { t: r`Si $(e_1, e_2)$ est une base orthonormée de $F = \mathbb{R}^2$, alors $x = \langle x, e_1 \rangle e_1 + \langle x, e_2 \rangle e_2$ pour tout $x$.`, h: r`« orthonormée »`, o: [r`$e_1 = (1, 0)$, $e_2 = (1, 1)$ et $x = (1, 0)$.`, r`$e_1 = (0, 1)$, $e_2 = (-1, 0)$ et $x = (1, 0)$.`, r`$e_1 = \left(\frac{3}{5}, \frac{4}{5}\right)$, $e_2 = \left(-\frac{4}{5}, \frac{3}{5}\right)$ et $x = (1, 0)$.`, r`$e_1 = (1, 0)$, $e_2 = (2, 0)$ et $x = (0, 1)$.`],
      f: [
        r`Ces deux vecteurs sont orthogonaux et de norme $1$ : la base est orthonormée, et la formule est vraie.`,
        r`Calcule les normes et le produit scalaire : cette base est orthonormée, et la formule est vraie.`,
        r`Ces deux vecteurs sont colinéaires : ils ne forment pas une base de $\mathbb{R}^2$, l'hypothèse qui reste n'est pas vérifiée.`
      ], p: r`La formule donne $1 \times (1, 0) + 1 \times (1, 1) = (2, 1)$, et non $(1, 0)$.

Les deux bases suivantes sont orthonormées : la formule est vraie. La famille $\big((1, 0), (2, 0)\big)$ n'est pas une base : elle ne vérifie pas les hypothèses qui restent.` },
    { t: r`Si $F$ est un sous-espace de dimension finie d'un espace préhilbertien $E$, alors $E = F \oplus F^{\perp}$.`, h: r`« de dimension finie »`, o: [r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions nulles en $0$.`, r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions constantes.`, r`$E = \mathcal{C}([0 ; 1])$ et $F = E$.`, r`$E = \mathcal{C}([0 ; 1])$ et $F$ le sous-espace des fonctions affines.`],
      f: [
        r`Les fonctions constantes forment un sous-espace de dimension $1$ : le théorème s'applique.`,
        r`Ce sous-espace est de dimension infinie, mais $F^{\perp} = \{0\}$ et $F = E$ : l'égalité est vraie.`,
        r`Les fonctions affines forment un sous-espace de dimension $2$ : le théorème s'applique.`
      ], p: r`On utilise le produit scalaire $\langle f, g \rangle = \int_0^{\,1} f(t)g(t)\,dt$. Une fonction $g$ orthogonale à $F$ est orthogonale à $t \mapsto tg(t)$, qui est nulle en $0$ : $\int_0^{\,1} tg(t)^2\,dt = 0$, donc $g = 0$. Ainsi $F^{\perp} = \{0\}$, alors que $F \neq E$.

Les fonctions constantes et les fonctions affines forment des sous-espaces de dimension finie. Pour $F = E$, la dimension est infinie, mais $F^{\perp} = \{0\}$ et l'égalité est vraie.` },
    { t: r`Si $P_1$, $P_2$, $P_3$ sont **deux à deux** premiers entre eux, $\text{Ker}\,(P_1P_2P_3)(u)$ est la somme directe des trois noyaux $\text{Ker}\,P_i(u)$.`, h: r`« deux à deux » (on suppose seulement qu'aucun polynôme non constant ne divise les trois)`, o: [r`$P_1 = P_2 = X$, $P_3 = X - 1$ et $u$ de matrice $${N0}$.`, r`$P_1 = X$, $P_2 = X + 1$, $P_3 = X - 1$ et $u$ de matrice $${N0}$.`, r`$P_1 = P_2 = P_3 = X$ et $u$ de matrice $${N0}$.`, r`$P_1 = X$, $P_2 = X - 2$, $P_3 = X - 1$ et $u$ de matrice $I_2$.`],
      f: [
        r`Ces trois polynômes sont premiers entre eux deux à deux : le théorème s'applique, la conclusion est vraie.`,
        r`$X$ divise les trois polynômes : l'hypothèse affaiblie n'est pas vérifiée.`,
        r`Ces trois polynômes sont premiers entre eux deux à deux : le théorème s'applique, la conclusion est vraie.`
      ], p: r`Aucun polynôme non constant ne divise à la fois $X$ et $X - 1$. Pourtant $\text{Ker}\,P_1(u) = \text{Ker}\,P_2(u)$ est une droite : la somme n'est pas directe.

Avec $P_1 = P_2 = P_3 = X$, le polynôme $X$ divise les trois : l'hypothèse affaiblie n'est pas vérifiée. Dans les deux autres réponses, les polynômes sont premiers entre eux deux à deux.` }
  ];
  const contreExemplePrf = () => {
    const c = pick(CONTRE);
    return qcm({
      title: 'Contre-exemple quand on retire une hypothèse', skill: 'Montrer qu\'une hypothèse est nécessaire',
      statement: `**Théorème.** ${c.t}\n\nOn retire l'hypothèse ${c.h}.\n\n**Quel exemple prouve que le résultat devient faux ?**`,
      options: c.o, explanations: ['', ...c.f], hint1: 'Un bon contre-exemple vérifie toutes les hypothèses qui restent, mais pas la conclusion.', hint2: 'Pour chaque réponse, pose deux questions : les hypothèses restantes sont-elles vraies ? La conclusion est-elle fausse ?',
      solution: `Le contre-exemple est : ${c.o[0]}\n\n${c.p}`
    });
  };

  const PRF_VRAI = [
    propo(r`Dans la preuve de Cauchy-Schwarz, le cas $x = 0_E$ se traite à part, car $t \mapsto \|tx + y\|^2$ n'est alors plus un trinôme du second degré.`, true, r`Le coefficient de $t^2$ est $\|x\|^2$ : il est nul pour $x = 0_E$.`),
    propo(r`Le lemme des noyaux reste vrai si $E$ est de dimension infinie.`, true, r`La preuve utilise seulement la relation de Bézout et la commutation des polynômes en $u$.`),
    propo(r`Si la suite $(a_n3^n)$ est bornée, alors $\sum a_n2^n$ converge absolument.`, true, r`C'est le lemme d'Abel avec $z_0 = 3$ et $z = 2$.`),
    propo(r`Si $u \circ u = u$, alors $E = \text{Ker}\,u \oplus \text{Ker}(u - \text{Id}_E)$.`, true, r`$X$ et $X - 1$ sont premiers entre eux et leur produit annule $u$.`),
    propo(r`On peut projeter orthogonalement sur un sous-espace de dimension finie, même si $E$ est de dimension infinie.`, true, r`Seul $F$ doit être de dimension finie, pour avoir une base orthonormée finie.`),
    propo(r`Si $A$ est inversible, le théorème de Cayley-Hamilton permet d'écrire $A^{-1}$ comme un polynôme en $A$.`, true, r`Le terme constant de $\chi_A$ est $(-1)^n\det(A) \neq 0$ : on isole $I_n$ dans $\chi_A(A) = 0$.`)
  ];
  const PRF_FAUX = [
    propo(r`L'égalité $\chi_A(A) = \det(A - A) = 0$ est une preuve correcte du théorème de Cayley-Hamilton.`, false, r`$\chi_A(A)$ est une matrice et un déterminant est un nombre.`),
    propo(r`Pour dériver sous le signe intégrale, la fonction qui domine $\frac{\partial f}{\partial x}(x, t)$ peut dépendre de $x$.`, false, r`Elle ne doit dépendre que de $t$, au moins pour $x$ dans chaque segment.`),
    propo(r`Si $\sum a_nz^n$ converge pour $z = 3$, son rayon de convergence est $3$.`, false, r`On sait seulement que $R \ge 3$. Pour $a_n = \frac{1}{n!}$, le rayon est infini.`),
    propo(r`Une matrice symétrique complexe est toujours diagonalisable.`, false, r`$\begin{pmatrix} 1 & i \\ i & -1 \end{pmatrix}$ est nilpotente et non nulle.`),
    propo(r`Dans la preuve du théorème spectral par récurrence, on peut remplacer l'orthogonal de $e_1$ par un supplémentaire quelconque.`, false, r`Un supplémentaire quelconque n'est pas toujours stable par $u$, et la base finale ne serait pas orthonormée.`),
    propo(r`Si $x \neq 0_E$ et si $|\langle x, y \rangle| = \|x\|\,\|y\|$, on peut seulement dire que $y = x$ ou $y = -x$.`, false, r`Le discriminant est nul, donc $y$ est un multiple quelconque de $x$. Par exemple, $y = 2x$ convient.`)
  ];
  const jugerPrf = () => juger({
    titre: 'Démonstrations : juger des affirmations', competence: 'Connaître la portée d\'un théorème et de sa preuve', sujet: r`$E$ est un espace vectoriel (préhilbertien réel quand on utilise un produit scalaire), $u$ un endomorphisme de $E$ et $A \in \mathcal{M}_n(\mathbb{C})$.`,
    vrai: PRF_VRAI, faux: PRF_FAUX, indice: 'Pour chaque affirmation, retrouve la preuve du cours et l\'étape où l\'hypothèse est utilisée.', indice2: r`Pour réfuter, un seul exemple suffit : pense à $${N0}$, à $\sum z^n$ et au vecteur nul.`
  });

  Object.assign(G, {
    'complement_L2-DET'(tier) {
      return tire(tier, {
        1: [detAire, detSignature, detManquant],
        2: [detGrille, detBlocs, detLiee],
        3: [detErreur, detTri, detPolyNombre, detJuger, detOrdre],
        4: [detPolyInverse, detSysteme, detOrdre]
      });
    },
    'complement_L2-RED1'(tier) {
      return tire(tier, {
        1: [vecteursPropres, autreValeur, parametreValeur],
        2: [figurePropre, rangDiag, jugerRed1, erreurRed1],
        3: [diagParam, critere, polyEndo, ordreRed1],
        4: [puissance, suiteOrdre2, retrouverMatrice, ordreRed1]
      });
    },
    'complement_L2-RED2'(tier) {
      return tire(tier, {
        1: [polyMatrice, minimalDiag, racinesAnnulateur],
        2: [minimalTri, decompNoyaux, dimCaract, nilpotentParam],
        3: [dunfordN, argumentDiag, manqueRed2, jugerRed2, ordreRed2],
        4: [expDunford, puissDouble, trigo3, ordreRed2]
      });
    },
    'complement_L2-DUA'(tier) {
      return tire(tier, {
        1: [formeOuPas, valeurBase, memeNoyau],
        2: [niveaux, transRang, nbEquations],
        3: [baseDuale3, lagrangeVal, equationsR4, jugerDua, ordreDua],
        4: [anteduale3, lagrangeDer, quadrature, combNoyaux, ordreDua]
      });
    },
    'complement_L2-PRE'(tier) {
      return tire(tier, {
        1: [psMatrices, normeComb, coordOrtho],
        2: [projFigure, normalePlan, paramOrtho],
        3: [regression, schmidt3, matProj, erreurPre, manquePre, jugerPre, ordrePre],
        4: [schmidtPoly, distanceR4, retrouverPlan, ordrePre]
      });
    },
    'complement_L2-SYM'(tier) {
      return tire(tier, {
        1: [adjoint, formePolaire, completerOrtho],
        2: [axeSymetrie, composeSym, defPos2, ellipseFigure],
        3: [signature3, defPos3, troisiemePropre, natureConique, manqueSym, jugerSym, ordreSym],
        4: [racineCarree, axeRotation, reductionSim, ordreSym]
      });
    },
    'complement_L2-CRB'(tier) {
      return tire(tier, {
        1: [tangenteParam, pointPolaire, normaleCourbe],
        2: [pointStationnaire, associerCourbe, equationTangente, pointDouble],
        3: [anglePolaire, brancheInfinie, acceleration, manqueCrb, jugerCrb, ordreCrb],
        4: [centreCourbure, courbureInverse, helice, ordreCrb]
      });
    },
    'complement_L2-PRF'(tier) {
      return tire(tier, {
        1: [phrasePrf, hypothesePrf],
        2: [phrasePrf, hypothesePrf, ordrePrf],
        3: [erreurPrf, hypothesePrf, ordrePrf, jugerPrf],
        4: [contreExemplePrf, erreurPrf, ordrePrf, jugerPrf]
      });
    }
  });
})();
