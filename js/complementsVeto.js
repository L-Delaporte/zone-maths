/**
 * Exercices générés supplémentaires de la filière véto (BCPST), chapitres veto-01 à veto-07 : README, « Aides à l'apprentissage dans l'entraînement ».
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice ; generateForChapter (js/generatorsCore.js) en tire une grande
 * partie des questions (COMPLEMENT_RATE_SUP). Recalcul indépendant de chaque famille : scripts/tests/sup_verify_veto.js, lancé par
 * test_complements_sup.js. Les autres chapitres sont dans js/complementsVetoB.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
  /** Une des familles prévues au palier demandé, ou null */
  const tire = (tier, familles) => (familles[tier] ? bornes(pick(familles[tier])(tier)) : null);
  /** Borne supérieure 1 d'une intégrale, classe C^1 : écrites {{1}}, pour ne pas les confondre avec un exposant 1 inutile */
  const borne1 = (s) => (typeof s === 'string' ? s.replace(/(_(?:\{[^{}]*\}|\w))\^(?:\{1\}|1(?!\d))/g, '$1^{{1}}').replace(/\bC\^1\b/g, 'C^{{1}}') : s);
  const bornes = (q) => {
    for (const k of ['statement', 'solution', 'hint1', 'hint2']) q[k] = borne1(q[k]);
    if (q.options) q.options = q.options.map(borne1);
    return q;
  };
  const fr = (n, d) => G.formatFraction(n, d).replace('\\frac', '\\dfrac');
  const qa = (n, d) => G.fracAnswer(n, d);
  const nb = (v) => { const x = G.roundNum(v, 8); return Number.isInteger(x) ? G.formatThousands(x) : G.formatDecimal(x); };
  const txt = (x) => G.formatDecimal(G.roundNum(x, 8), { text: true });
  const par = (x) => (x < 0 ? `(${nb(x)})` : nb(x));
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (x) => (x < 0 ? `- ${nb(-x)}` : `+ ${nb(x)}`);
  /** Coefficient devant une lettre : 1 → « », -1 → « - » */
  const co = (a) => G.formatCoef(a);
  const poly = (c, v = 'x') => G.formatPoly(c).replace(/x/g, v);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
  const col = (v) => mat(v.map((x) => [x]));
  const suite = (n, f = (i) => i) => [...Array(n).keys()].map(f);
  const total = (l) => G.roundNum(l.reduce((s, x) => s + x, 0), 8);
  const IRR = '\n\n*Écrire un entier ou une fraction irréductible, par exemple 3/4.*';
  const DEC = '\n\n*Écrire un nombre décimal, par exemple 0,25.*';
  const COUPLE = '\n\n*Écrire un couple, par exemple (3 ; -2).*';
  const TRIPLET = '\n\n*Écrire un triplet, par exemple (3 ; -2 ; 0).*';
  const code = (lignes) => '\n\n```python\n' + lignes.join('\n') + '\n```\n\n';
  /** Plusieurs bonnes réponses : deux banques [proposition, justification], une à trois justes sur quatre */
  const juger = (o) => {
    const k = rnd(1, 3), carte = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: o.titre, competence: o.competence, sujet: o.sujet, indice: o.indice, indice2: o.indice2,
      propositions: G.shuffle(o.vrais).slice(0, k).map(carte(true)).concat(G.shuffle(o.faux).slice(0, 4 - k).map(carte(false)))
    });
  };
  const preuve = (o) => G._orderQuestion(Object.assign({}, o, { titre: 'Ordonner une preuve : ' + o.titre }));

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const dot = (x, y, c = INK, k = 4) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${k}" fill="${c}"/>`;
  const trace = (pts, c = BLUE, w = 2.6) => `<polyline points="${pts.map(([x, y]) => `${R2(x)},${R2(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
  /** Flèche de (x1, y1) à (x2, y2), en pixels */
  const fleche = (x1, y1, x2, y2, c = BLUE) => {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (t) => `${R2(x2 - 10 * Math.cos(a + t))},${R2(y2 - 10 * Math.sin(a + t))}`;
    return L(x1, y1, x2, y2, { c, w: 2.6 }) + `<polygon points="${R2(x2)},${R2(y2)} ${p(0.4)} ${p(-0.4)}" fill="${c}"/>`;
  };
  /** Repère quadrillé de pas 1 : u et v pixels par unité */
  const repere = (xmin, xmax, ymin, ymax, u = 34, v = u) => {
    const X = (x) => 34 + (x - xmin) * u, Y = (y) => 16 + (ymax - y) * v, x0 = Math.min(Math.max(0, xmin), xmax), y0 = Math.min(Math.max(0, ymin), ymax);
    let b = '';
    for (let x = xmin; x <= xmax; x++) b += L(X(x), Y(ymin), X(x), Y(ymax), { c: SOFT, w: 0.5 }) + (x ? T(X(x), Y(y0) + 16, String(x).replace('-', '−'), { s: 12, w: 500, c: SOFT }) : '');
    for (let y = ymin; y <= ymax; y++) b += L(X(xmin), Y(y), X(xmax), Y(y), { c: SOFT, w: 0.5 }) + (y ? T(X(x0) - 7, Y(y) + 4, String(y).replace('-', '−'), { s: 12, w: 500, c: SOFT, a: 'end' }) : '');
    b += L(X(xmin), Y(y0), X(xmax), Y(y0), { w: 1.8 }) + L(X(x0), Y(ymin), X(x0), Y(ymax), { w: 1.8 });
    return { X, Y, b, w: X(xmax) + 18, h: Y(ymin) + 26 };
  };

  // ===================================================================== veto-01 : logique, récurrence, dénombrement
  const sommeConstante01 = () => {
    const p = pick([0, 1, 2, 3, 5]), n = rnd(p + 6, 30), c = pick([-3, -2, 2, 3, 4, 5]);
    return exo({
      title: 'Somme d\'une constante', skill: 'Compter les termes d\'une somme',
      statement: r`Calcule $\displaystyle S = \sum_{k=${p}}^{${n}} ${par(c)}$.`, answer: String(c * (n - p + 1)), placeholder: 'Un entier',
      hint1: r`Le nombre $${c}$ ne dépend pas de $k$. Combien de fois est-il écrit dans la somme ?`,
      hint2: r`Il y a $n - p + 1$ entiers $k$ tels que $p \le k \le n$ : on compte les deux bornes.`,
      solution: r`L'indice $k$ prend toutes les valeurs entières de $${p}$ à $${n}$, soit $${n} - ${p} + 1 = ${n - p + 1}$ valeurs.

Le même nombre est donc ajouté $${n - p + 1}$ fois : $S = ${n - p + 1} \times ${par(c)} = ${c * (n - p + 1)}$.`
    });
  };
  const changeIndice01 = () => {
    const d = pick([-3, -2, -1, 1, 2, 3]), a = rnd(Math.max(0, -d), 5), b = rnd(12, 40);
    return exo({
      title: 'Bornes après un changement d\'indice', skill: 'Changer d\'indice dans une somme',
      statement: r`On pose $j = k ${pm(d)}$ dans la somme $\displaystyle \sum_{k=${a}}^{${b}} u_{k ${pm(d)}}$. Elle s'écrit alors $\displaystyle \sum_{j=p}^{q} u_j$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${a + d} ; ${b + d})`, placeholder: '(p ; q)',
      hint1: r`Cherche la valeur de $j$ pour la première valeur de $k$, puis pour la dernière.`, hint2: r`Ici, $p = ${a} ${pm(d)}$.`,
      solution: r`Quand $k = ${a}$, $j = ${a} ${pm(d)} = ${a + d}$. Quand $k = ${b}$, $j = ${b} ${pm(d)} = ${b + d}$.

Donc $(p ; q) = (${a + d} ; ${b + d})$.

**Contrôle.** Les deux sommes ont le même nombre de termes : $${b} - ${a} + 1 = ${b - a + 1}$ et $${b + d} - ${a + d} + 1 = ${b - a + 1}$.`
    });
  };
  const valeurAbsolue01 = () => {
    const a = rnd(-6, 7, [0]), h = rnd(1, 6), large = Math.random() < 0.5, op = large ? r`\le` : '<';
    return exo({
      title: 'Valeur absolue et intervalle', skill: 'Traduire une inégalité avec une valeur absolue', answerType: 'intervalle',
      statement: r`Quel est l'ensemble des réels $x$ tels que $|x ${pm(-a)}| ${op} ${h}$ ?

*Écrire un intervalle, par exemple [-1 ; 4] ou ]-1 ; 4[.*`, answer: large ? `[${a - h} ; ${a + h}]` : `]${a - h} ; ${a + h}[`, placeholder: 'Un intervalle',
      hint1: r`$|x ${pm(-a)}|$ est la distance entre $x$ et un nombre à repérer.`, hint2: r`$|x - a| \le r$ équivaut à $a - r \le x \le a + r$. L'inégalité est ici ${large ? 'large' : 'stricte'} : pense aux crochets.`,
      solution: r`$|x ${pm(-a)}|$ est la distance de $x$ à $${a}$. Elle doit être ${large ? 'inférieure ou égale' : 'strictement inférieure'} à $${h}$.

Donc $${a} - ${h} ${op} x ${op} ${a} + ${h}$, c'est-à-dire $x \in ${large ? '[' : ']'}${a - h} ; ${a + h}${large ? ']' : '['}$.`
    });
  };
  const REGLES01 = [
    { r: 'Si un chien est vacciné, alors il est immunisé.', s: 'des chiens', A: 'Vacciné', a: 'Non vacciné', B: 'Immunisé', b: 'Non immunisé' },
    { r: 'Si une vache est traitée, alors elle guérit.', s: 'des vaches', A: 'Traitée', a: 'Non traitée', B: 'Guérie', b: 'Non guérie' },
    { r: 'Si une plante est arrosée, alors elle fleurit.', s: 'des plantes', A: 'Arrosée', a: 'Non arrosée', B: 'Fleurie', b: 'Non fleurie' },
    { r: 'Si un chat est stérilisé, alors il est en surpoids.', s: 'des chats', A: 'Stérilisé', a: 'Non stérilisé', B: 'En surpoids', b: 'Sans surpoids' }
  ];
  const contreExemples01 = () => {
    const x = pick(REGLES01), n = [rnd(12, 60), rnd(2, 11), rnd(5, 30), rnd(8, 40)];
    return exo({
      title: 'Compter les contre-exemples d\'une règle', skill: 'Nier une implication',
      statement: r`Une équipe observe ${x.s} et veut tester la règle : « ${x.r} »

|  | ${x.B} | ${x.b} |
| --- | --- | --- |
| ${x.A} | $${n[0]}$ | $${n[1]}$ |
| ${x.a} | $${n[2]}$ | $${n[3]}$ |

**Combien de cas observés contredisent cette règle ?**`, answer: String(n[1]), placeholder: 'Un entier',
      hint1: 'La règle ne dit rien des individus qui ne vérifient pas sa condition.', hint2: r`La négation de « $P \Rightarrow Q$ » est « $P$ et non $Q$ ».`,
      solution: r`Un contre-exemple vérifie la condition (${x.A.toLowerCase()}) sans vérifier la conclusion (${x.b.toLowerCase()}). Le tableau en compte $${n[1]}$.

Les $${n[2] + n[3]}$ cas de la seconde ligne ne prouvent rien contre la règle, car la condition n'y est pas remplie.`
    });
  };
  const toursBoucle01 = () => {
    const a = rnd(0, 6), p = pick([1, 2, 3, 4, 5]), b = rnd(a + 9, a + 34), list = [];
    for (let k = a; k < b; k += p) list.push(k);
    const n = list.length, z = list[n - 1];
    return exo({
      title: 'Nombre de tours d\'une boucle', skill: 'Lire l\'instruction range en Python',
      statement: `Combien d'éléments contient la liste L à la fin de ce programme ?${code(['L = []', `for k in range(${a}, ${b}${p > 1 ? `, ${p}` : ''}):`, '    L.append(k)'])}*Écrire un entier.*`, answer: String(n), placeholder: 'Un entier',
      hint1: 'Écris les premières valeurs de k, puis cherche la dernière.', hint2: `La borne ${b} n'est jamais atteinte${p > 1 ? `, et k augmente de ${p} à chaque tour` : ''}.`,
      solution: r`La variable $k$ part de $${a}$, augmente de $${p}$ à chaque tour et reste strictement inférieure à $${b}$. Sa dernière valeur est $${z}$.

Nombre de tours : ${p > 1 ? r`$\dfrac{${z} - ${a}}{${p}} + 1 = ${n}$` : r`$${b} - ${a} = ${n}$`}. La liste a donc $${n}$ éléments.`
    });
  };
  const intervalleVersAbs01 = () => {
    const h = rnd(2, 9), a = rnd(-8, 9, [0, h, -h]);
    return exo({
      title: 'Écrire un intervalle avec une valeur absolue', skill: 'Trouver le centre et le rayon d\'un intervalle',
      statement: r`L'intervalle $[${a - h} ; ${a + h}]$ est l'ensemble des réels $x$ tels que $|x - a| \le r$.

**Donne le couple $(a ; r)$.**${COUPLE}`, answer: `(${a} ; ${h})`, placeholder: '(a ; r)',
      hint1: r`$a$ est le milieu de l'intervalle.`, hint2: r`$r$ est la distance du milieu à une borne : la moitié de la longueur.`,
      solution: r`Le milieu est $a = \dfrac{${a - h} ${pm(a + h)}}{2} = ${a}$. La longueur est $${a + h} - ${par(a - h)} = ${2 * h}$, donc $r = ${h}$.

**Contrôle.** $${a} - ${h} = ${a - h}$ et $${a} + ${h} = ${a + h}$.`
    });
  };
  const sommeDouble01 = () => {
    const n = rnd(4, 9), c = pick([1, 2, 3]), f = pick(['c', 'j', 'i']), k = c === 1 ? '' : String(c), t = f === 'c' ? String(c) : k + f;
    const S = c * (f === 'c' ? n * (n + 1) / 2 : f === 'j' ? n * (n + 1) * (n + 2) / 6 : n * (n + 1) * (2 * n + 1) / 6);
    const dedans = { c: r`${k}i`, j: c === 2 ? 'i(i+1)' : r`${k}\dfrac{i(i+1)}{2}`, i: r`${k}i^2` }[f];
    const rows = suite(n, (z) => c * (f === 'c' ? z + 1 : f === 'j' ? (z + 1) * (z + 2) / 2 : (z + 1) ** 2)), x = k ? k + r` \times ` : '';
    return exo({
      title: 'Somme double sur un triangle', skill: 'Calculer une somme double en commençant par l\'intérieur',
      statement: r`Calcule $\displaystyle S = \sum_{i=1}^{${n}} \sum_{j=1}^{i} ${t}$.`, answer: String(S), placeholder: 'Un entier',
      hint1: r`Fixe $i$ et calcule d'abord la somme intérieure, où seul $j$ varie.`,
      hint2: { c: r`La somme intérieure a $i$ termes égaux.`, j: r`$1 + 2 + \dots + i = \dfrac{i(i+1)}{2}$.`, i: r`Dans la somme intérieure, $i$ est une constante : on l'ajoute $i$ fois.` }[f],
      solution: r`Pour $i$ fixé, $\displaystyle \sum_{j=1}^{i} ${t} = ${dedans}$.

On ajoute ensuite ces valeurs pour $i$ allant de $1$ à $${n}$ : $S = ${rows.join(' + ')} = ${S}$.${f === 'j' ? '' : r`

**Contrôle avec la formule.** ${f === 'c' ? r`$${x}\dfrac{${n} \times ${n + 1}}{2} = ${S}$.` : r`$${x}\dfrac{${n} \times ${n + 1} \times ${2 * n + 1}}{6} = ${S}$.`}`}`
    });
  };
  const programmeDouble01 = () => {
    const n = rnd(3, 4), forme = pick([['1, i + 1', (i, j) => j <= i, r`de $1$ à $i$`], ['i, n + 1', (i, j) => j >= i, r`de $i$ à $n$`], ['i + 1, n + 1', (i, j) => j > i, r`de $i + 1$ à $n$`]]);
    const e = pick([['1', () => 1], ['j', (i, j) => j], ['i', (i) => i], ['i * j', (i, j) => i * j]]);
    const rows = [];
    for (let i = 1; i <= n; i++) { const l = []; for (let j = 1; j <= n; j++) if (forme[1](i, j)) l.push(e[1](i, j)); rows.push(l); }
    const S = total(rows.flat());
    return exo({
      title: 'Programme : deux boucles imbriquées', skill: 'Exécuter à la main une somme double programmée',
      statement: `On définit la fonction suivante.${code(['def f(n):', '    s = 0', '    for i in range(1, n + 1):', `        for j in range(${forme[0]}):`, `            s = s + ${e[0]}`, '    return s'])}**Que renvoie \`f(${n})\` ?**`, answer: String(S), placeholder: 'Un entier',
      hint1: 'Fais un tableau : une ligne par valeur de i, avec les valeurs prises par j.', hint2: r`Pour chaque $i$, $j$ prend les valeurs entières ${forme[2]}, bornes comprises.`,
      solution: r`Pour chaque valeur de $i$, l'indice $j$ va ${forme[2]}. Les nombres ajoutés à $s$ sont :

${rows.map((l, k) => r`• $i = ${k + 1}$ : ${l.length ? '$' + l.join(' + ') + (l.length > 1 ? ' = ' + total(l) : '') + '$' : 'aucun, la boucle est vide'}`).join(' ;\n')}.

Au total, la fonction renvoie $${S}$.`
    });
  };
  const intervertir01 = () => {
    const c = pick([1, 2, 3, 4]), k = pick(['c', 'i', 'k']), n = pick([8, 12, 20, 40]), K = c === 1 ? '' : String(c);
    const S = k === 'c' ? c * n : k === 'i' ? c * n * (n + 3) / 4 : c * n / 2;
    const tex = k === 'c' ? r`\dfrac{${c}}{j}` : k === 'i' ? r`\dfrac{${K}i}{j}` : r`\dfrac{${K}i}{j(j+1)}`;
    return exo({
      title: 'Intervertir une somme double', skill: 'Changer l\'ordre de sommation sur un triangle',
      statement: r`Calcule $\displaystyle S = \sum_{i=1}^{${n}} \sum_{j=i}^{${n}} ${tex}$.`, answer: String(S), placeholder: 'Un entier',
      hint1: r`La somme intérieure en $j$ n'a pas de formule simple. Commence plutôt par sommer sur $i$.`, hint2: r`Les couples vérifient $1 \le i \le j \le ${n}$ : pour $j$ fixé, $i$ va de $1$ à $j$.`,
      solution: r`On décrit autrement les couples $1 \le i \le j \le ${n}$ : $j$ va de $1$ à $${n}$ et, pour $j$ fixé, $i$ va de $1$ à $j$.

$$S = \sum_{j=1}^{${n}} \sum_{i=1}^{j} ${tex}$$

${k === 'c' ? r`Pour $j$ fixé, on ajoute $j$ fois le nombre $\dfrac{${c}}{j}$ : la somme intérieure vaut $${c}$. Donc $S = ${n} \times ${c} = ${S}$.`
    : k === 'i' ? r`Pour $j$ fixé, $\displaystyle \sum_{i=1}^{j} i = \dfrac{j(j+1)}{2}$, donc la somme intérieure vaut $\dfrac{${K}(j+1)}{2}$.

Alors $S = \dfrac{${c}}{2}\displaystyle\sum_{j=1}^{${n}}(j + 1) = \dfrac{${c}}{2}\left(\dfrac{${n} \times ${n + 1}}{2} + ${n}\right) = \dfrac{${c}}{2} \times ${n * (n + 3) / 2} = ${S}$.`
    : r`Pour $j$ fixé, $\displaystyle \sum_{i=1}^{j} i = \dfrac{j(j+1)}{2}$, donc la somme intérieure vaut $${fr(c, 2)}$, quel que soit $j$. Donc $S = ${n} \times ${fr(c, 2)} = ${S}$.`}`
    });
  };
  const erreurSomme01 = () => {
    const faux = rnd(2, 3), commun = { competence: 'Contrôler le calcul d\'une somme', indice: 'Vérifie chaque ligne à partir de la précédente, sans refaire tout de suite tout le calcul.' };
    if (Math.random() < 0.5) {
      const q = pick([2, 3]), m = rnd(4, 6), e = faux === 2 ? m : m + 1, x = q ** e - 1, l3 = faux === 3 ? 1 - q ** e : x;
      return G._errorQuestion(Object.assign({
        sujet: 'somme géométrique', intro: r`On veut calculer $S = \displaystyle\sum_{k=0}^{${m}} ${q}^k$. Voici le travail d'un étudiant.`,
        lignes: [r`$S$ est une somme de $${m + 1}$ termes. Le premier est $1$ et la raison est $${q}$.`, r`$S = \dfrac{${q}^{${e}} - 1}{${q} - 1}$`, r`$S = \dfrac{${l3}}{${q - 1}}$`, r`$S = ${l3 / (q - 1)}$`],
        fausse: faux, pourquoi: faux === 2 ? r`L'exposant est le nombre de termes, $${m + 1}$, et non le dernier exposant $${m}$.` : r`$${q}^{${e}} - 1 = ${x}$ : le signe a été changé en route.`,
        correction: r`$S = \dfrac{${q}^{${m + 1}} - 1}{${q} - 1} = \dfrac{${q ** (m + 1) - 1}}{${q - 1}} = ${(q ** (m + 1) - 1) / (q - 1)}$.`, indice2: r`$\displaystyle\sum_{k=0}^{n} q^k$ comporte $n + 1$ termes.`
      }, commun), 'veto-01', 3);
    }
    const n = rnd(5, 12), a = rnd(2, 5), b = rnd(2, 7), s = n * (n + 1) / 2, cst = faux === 2 ? b : b * n, l3 = faux === 3 ? s + a * n : a * s;
    return G._errorQuestion(Object.assign({
      sujet: 'linéarité d\'une somme', intro: r`On veut calculer $S = \displaystyle\sum_{k=1}^{${n}} (${a}k + ${b})$. Voici le travail d'un étudiant.`,
      lignes: [r`$S = ${a}\displaystyle\sum_{k=1}^{${n}} k + \sum_{k=1}^{${n}} ${b}$`, r`$S = ${a} \times \dfrac{${n} \times ${n + 1}}{2} + ${faux === 2 ? '' : n + r` \times `}${b}$`, r`$S = ${l3} + ${cst}$`, r`$S = ${l3 + cst}$`],
      fausse: faux, pourquoi: faux === 2 ? r`La somme de la constante $${b}$ comporte $${n}$ termes : elle vaut $${n} \times ${b} = ${n * b}$.` : r`$${a} \times \dfrac{${n} \times ${n + 1}}{2} = ${a} \times ${s} = ${a * s}$.`,
      correction: r`$S = ${a} \times ${s} + ${n} \times ${b} = ${a * s} + ${n * b} = ${a * s + n * b}$.`, indice2: r`La somme d'une constante $c$ pour $k$ allant de $1$ à $n$ vaut $nc$.`
    }, commun), 'veto-01', 3);
  };
  const VRAI01 = [
    [r`La négation de « $\forall x \in E,\ P(x)$ » est « $\exists x \in E,\ \text{non } P(x)$ ».`, r`Dire que « tous » est faux, c'est dire qu'il existe au moins une exception.`],
    [r`Pour démontrer $P \Rightarrow Q$, on peut démontrer $\text{non } Q \Rightarrow \text{non } P$.`, r`C'est la contraposée : elle a toujours la même valeur de vérité que $P \Rightarrow Q$.`],
    [r`Si $f : E \to F$ et $g : F \to H$ sont injectives, alors $g \circ f$ est injective.`, r`$g(f(x)) = g(f(x'))$ donne $f(x) = f(x')$, puis $x = x'$.`],
    [r`Toute partie non vide et majorée de $\mathbb{R}$ a une borne supérieure.`, r`C'est le résultat admis du cours : le plus petit des majorants existe.`],
    [r`Un ensemble à $10$ éléments a autant de parties à $3$ éléments que de parties à $7$ éléments.`, r`Choisir $3$ éléments à garder revient à choisir les $7$ que l'on laisse : $\binom{10}{3} = \binom{10}{7}$.`],
    [r`Pour tous réels $x$ et $y$, $|x + y| \le |x| + |y|$.`, r`C'est l'inégalité triangulaire.`]
  ];
  const FAUX01 = [
    [r`La négation de $P \Rightarrow Q$ est $P \Rightarrow \text{non } Q$.`, r`La négation de $P \Rightarrow Q$ est « $P$ et non $Q$ » : ce n'est pas une implication.`],
    [r`Si $P \Rightarrow Q$ est vraie, alors $Q \Rightarrow P$ est vraie.`, r`« $x = 2 \Rightarrow x^2 = 4$ » est vraie, mais $x^2 = 4$ n'entraîne pas $x = 2$ (penser à $-2$).`],
    [r`Toute partie non vide et majorée de $\mathbb{R}$ a un maximum.`, r`$[0 ; 1[$ est majorée et sa borne supérieure est $1$, mais $1$ n'appartient pas à l'ensemble.`],
    [r`Pour tous réels $x$ et $y$, $\lfloor x + y \rfloor = \lfloor x \rfloor + \lfloor y \rfloor$.`, r`Avec $x = y = 0{,}5$ : $\lfloor 1 \rfloor = 1$, alors que $\lfloor 0{,}5 \rfloor + \lfloor 0{,}5 \rfloor = 0$.`],
    [r`Pour tous ensembles finis $A$ et $B$, $\text{card}(A \cup B) = \text{card}(A) + \text{card}(B)$.`, r`Il faut retirer $\text{card}(A \cap B)$ : si $A = B = \{1\}$, la réunion n'a qu'un élément.`],
    [r`Si $f : E \to F$ et $g : F \to H$ sont telles que $g \circ f$ est injective, alors $g$ est injective.`, r`Prends $f : \{0\} \to \{0, 1\}$ avec $f(0) = 0$, et $g : \{0, 1\} \to \{0\}$. Alors $g \circ f$ est injective, mais $g(0) = g(1)$.`],
    [r`« $\forall x \in \mathbb{R},\ \exists y \in \mathbb{R},\ y > x$ » et « $\exists y \in \mathbb{R},\ \forall x \in \mathbb{R},\ y > x$ » ont le même sens.`, r`La première est vraie ($y = x + 1$ convient). La seconde est fausse : aucun réel ne dépasse tous les autres.`]
  ];
  const juger01 = () => juger({
    titre: 'Logique et ensembles : juger des affirmations', competence: 'Distinguer une règle vraie d\'une règle fausse', sujet: r`$P$ et $Q$ sont des propositions. $E$, $F$ et $H$ sont des ensembles non vides.`,
    vrais: VRAI01, faux: FAUX01, indice: 'Pour chaque affirmation générale, cherche un contre-exemple tout simple avant de la croire.', indice2: r`Pense à l'intervalle $[0 ; 1[$, au nombre $0{,}5$ et aux ensembles à un ou deux éléments.`
  });
  const ordre01 = () => pick([
    () => preuve({
      titre: 'une inégalité par récurrence', sujet: r`On veut démontrer que, pour tout entier $n \ge 0$, $2^n \ge n + 1$, en commençant par l'initialisation.`,
      etapes: [
        r`**Initialisation.** Pour $n = 0$ : $2^0 = 1$ et $n + 1 = 1$, donc l'inégalité est vraie.`,
        r`**Hérédité.** On fixe un entier $n \ge 0$ tel que $2^n \ge n + 1$.`,
        r`On multiplie cette hypothèse par $2$ : $2^{n+1} \ge 2n + 2$.`,
        r`Or $2n + 2 \ge n + 2$, car $n \ge 0$. Donc $2^{n+1} \ge (n + 1) + 1$ : l'inégalité est vraie au rang suivant.`,
        r`**Conclusion.** Par récurrence, l'inégalité est vraie pour tout $n \ge 0$.`
      ],
      retenir: r`Dans l'hérédité, on fixe un seul entier $n$, on part de l'hypothèse et on arrive à l'énoncé au rang $n + 1$.`
    }),
    () => preuve({
      titre: 'l\'irrationalité de la racine de 2', sujet: r`On veut démontrer par l'absurde que $\sqrt 2$ n'est pas un nombre rationnel. On sait que, si $n^2$ est pair, alors $n$ est pair.`,
      etapes: [
        r`On suppose que $\sqrt 2 = \dfrac{p}{q}$, avec $p$ et $q$ entiers et une fraction irréductible.`,
        r`En élevant cette égalité au carré, on obtient $p^2 = 2q^2$. Donc $p^2$ est pair, et $p$ aussi.`,
        r`On peut donc écrire $p = 2k$ avec $k$ entier. On remplace : $4k^2 = 2q^2$, soit $q^2 = 2k^2$.`,
        r`Alors $q^2$ est pair, donc $q$ est pair lui aussi.`,
        r`Ainsi $p$ et $q$ sont tous les deux divisibles par $2$ : la fraction n'était pas irréductible, c'est absurde.`
      ],
      retenir: r`Un raisonnement par l'absurde commence par « on suppose le contraire » et se termine sur une contradiction avec une hypothèse précise.`
    }),
    () => preuve({
      titre: 'injectivité et composition', sujet: r`Soit $f : E \to F$ et $g : F \to H$. On suppose que $g \circ f$ est injective. On veut démontrer que $f$ est injective.`,
      etapes: [
        r`Soient $x$ et $x'$ dans $E$ tels que $f(x) = f(x')$.`,
        r`On applique $g$ aux deux membres de cette égalité : $g(f(x)) = g(f(x'))$.`,
        r`Cela s'écrit aussi $(g \circ f)(x) = (g \circ f)(x')$.`,
        r`Comme $g \circ f$ est injective, on en déduit $x = x'$ : l'application $f$ est injective.`
      ],
      retenir: r`Pour montrer qu'une application est injective, on part toujours de $f(x) = f(x')$ et on arrive à $x = x'$.`
    })
  ])();
  const telescopeFactorielle01 = () => {
    const p = rnd(1, 4), n = rnd(p + 4, 30), commun = { title: 'Télescopage avec des factorielles', skill: 'Reconnaître une différence de termes consécutifs', placeholder: '(a ; b)' };
    if (Math.random() < 0.5) return exo(Object.assign({
      statement: r`On admet que, pour tout $k \ge 1$, $\dfrac{k}{(k+1)!} = \dfrac{1}{k!} - \dfrac{1}{(k+1)!}$. La somme $\displaystyle S = \sum_{k=${p}}^{${n}} \dfrac{k}{(k+1)!}$ s'écrit $S = \dfrac{1}{a!} - \dfrac{1}{b!}$, avec $a$ et $b$ entiers, $a \ge 1$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${p} ; ${n + 1})`,
      hint1: r`Écris les deux premiers termes et le dernier avec l'égalité admise.`, hint2: r`Chaque $-\dfrac{1}{(k+1)!}$ est compensé par le premier morceau du terme suivant.`,
      solution: r`$$S = \left(\frac{1}{${p}!} - \frac{1}{${p + 1}!}\right) + \left(\frac{1}{${p + 1}!} - \frac{1}{${p + 2}!}\right) + \dots + \left(\frac{1}{${n}!} - \frac{1}{${n + 1}!}\right)$$

Tout se simplifie, sauf le premier et le dernier nombre : $S = \dfrac{1}{${p}!} - \dfrac{1}{${n + 1}!}$, donc $(a ; b) = (${p} ; ${n + 1})$.

**L'égalité admise.** $\dfrac{1}{k!} - \dfrac{1}{(k+1)!} = \dfrac{(k+1) - 1}{(k+1)!} = \dfrac{k}{(k+1)!}$.`
    }, commun));
    return exo(Object.assign({
      statement: r`Soit $\displaystyle S = \sum_{k=${p}}^{${n}} k \times k!$. En écrivant $k = (k + 1) - 1$, on montre que $S = a! - b!$, avec $a$ et $b$ entiers, $b \ge 1$.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${n + 1} ; ${p})`,
      hint1: r`Développe $\left((k+1) - 1\right) \times k!$.`, hint2: r`$(k+1) \times k! = (k+1)!$ : chaque terme est une différence de deux factorielles consécutives.`,
      solution: r`$k \times k! = (k+1) \times k! - k! = (k+1)! - k!$.

La somme est télescopique : dans $\displaystyle\sum_{k=${p}}^{${n}} \left((k+1)! - k!\right)$, il ne reste que le dernier et le premier nombre.

$S = ${n + 1}! - ${p}!$, donc $(a ; b) = (${n + 1} ; ${p})$.

**Contrôle avec un seul terme** ($k = ${p}$) : $${p} \times ${p}! = ${p * [1, 1, 2, 6, 24][p]}$ et $${p + 1}! - ${p}! = ${(p + 1) * [1, 1, 2, 6, 24][p]} - ${[1, 1, 2, 6, 24][p]} = ${p * [1, 1, 2, 6, 24][p]}$.`
    }, commun));
  };
  const ADN01 = [
    { t: 'deux A consécutifs', s: 1, a: 'un A', b: 'C, G ou T' }, { t: 'deux T consécutifs', s: 1, a: 'un T', b: 'A, C ou G' },
    { t: 'deux purines consécutives (les purines sont A et G)', s: 2, a: 'une purine (A ou G)', b: 'C ou T' }, { t: 'deux pyrimidines consécutives (les pyrimidines sont C et T)', s: 2, a: 'une pyrimidine (C ou T)', b: 'A ou G' }
  ];
  const adn01 = () => {
    const m = pick(ADN01), s = m.s, n = rnd(3, s === 1 ? 5 : 6), u = [1, 4];
    for (let i = 2; i <= n; i++) u.push((4 - s) * u[i - 1] + s * (4 - s) * u[i - 2]);
    return exo({
      title: 'Séquences d\'ADN évitant un motif', skill: 'Compter en établissant une relation de récurrence',
      statement: r`Une séquence d'ADN de longueur $n$ est une suite de $n$ lettres choisies parmi A, C, G et T. On note $u_n$ le nombre de séquences de longueur $n$ qui ne contiennent pas ${m.t}. Ainsi $u_1 = 4$.

**Calcule $u_{${n}}$.**`, answer: String(u[n]), placeholder: 'Un entier',
      hint1: r`Trie les séquences de longueur $n + 2$ selon leur dernière lettre, pour relier $u_{n+2}$ à $u_{n+1}$ et $u_n$.`, hint2: r`Si la dernière lettre est ${m.b}, les $n + 1$ premières forment une séquence permise quelconque. Sinon, l'avant-dernière lettre est forcément ${m.b}.`,
      solution: r`On trie les séquences permises de longueur $n + 2$ selon leur dernière lettre.

• C'est ${m.b} : $${4 - s}$ choix, et les $n + 1$ premières lettres forment une séquence permise. Cela fait $${4 - s}u_{n+1}$ séquences.
• C'est ${m.a} : l'avant-dernière lettre est alors ${m.b}, et les $n$ premières forment une séquence permise. Cela fait ${s === 1 ? r`$3u_n$` : r`$2 \times 2 \times u_n = 4u_n$`} séquences.

Donc $u_{n+2} = ${4 - s}u_{n+1} + ${s * (4 - s)}u_n$, avec $u_1 = 4$ et $u_2 = 16 - ${s * s} = ${u[2]}$ (on retire les séquences interdites de deux lettres).

${u.slice(3).map((x, i) => r`$u_{${i + 3}} = ${4 - s} \times ${u[i + 2]} + ${s * (4 - s)} \times ${u[i + 1]} = ${x}$.`).join('\n\n')}`
    });
  };

  // ===================================================================== veto-02 : trigonométrie, nombres complexes, polynômes
  const TRIPLETS02 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25]];
  /** Écriture algébrique d'un complexe à parties entières */
  const cpx02 = (a, b) => (b === 0 ? `${a}` : `${a === 0 ? '' : a} ${a === 0 ? (b < 0 ? '-' : '') : b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}i`.trim().replace(/^- /, '-').replace(/ i$/, ' i'));
  const cosDouble02 = () => {
    const q = rnd(3, 9); let p = rnd(1, q - 1); while (G.gcd(p, q) > 1) p = rnd(1, q - 1);
    const s = pick([1, -1]) * p, f = pick(['cos', 'sin']), n = f === 'cos' ? 2 * p * p - q * q : q * q - 2 * p * p;
    return exo({
      title: 'Cosinus de l\'angle double', skill: 'Utiliser une formule de duplication',
      statement: r`Un réel $a$ vérifie $${'\\' + f} a = ${fr(s, q)}$. **Calcule $\cos(2a)$.**${IRR}`, answer: qa(n, q * q), placeholder: 'Fraction irréductible',
      hint1: r`Il n'est pas nécessaire de trouver $a$. Quelle formule donne $\cos(2a)$ avec seulement $${'\\' + f} a$ ?`, hint2: f === 'cos' ? r`$\cos(2a) = 2\cos^2 a - 1$.` : r`$\cos(2a) = 1 - 2\sin^2 a$.`,
      solution: f === 'cos' ? r`$\cos(2a) = 2\cos^2 a - 1 = 2 \times ${fr(p * p, q * q)} - 1 = \dfrac{${2 * p * p} - ${q * q}}{${q * q}} = ${fr(n, q * q)}$.

Le signe de $\cos a$ n'intervient pas, car on prend son carré.` : r`$\cos(2a) = 1 - 2\sin^2 a = 1 - 2 \times ${fr(p * p, q * q)} = \dfrac{${q * q} - ${2 * p * p}}{${q * q}} = ${fr(n, q * q)}$.

Le signe de $\sin a$ n'intervient pas, car on prend son carré.`
    });
  };
  const moduleQuotient02 = () => {
    const t = pick(TRIPLETS02), k = pick([1, 1, 2]), u = pick(TRIPLETS02.filter((x) => x[2] !== t[2])), e = () => pick([1, -1]);
    const a = [k * t[0] * e(), k * t[1] * e()], b = [u[0] * e(), u[1] * e()], prod = Math.random() < 0.35, m = k * t[2];
    return exo({
      title: 'Module d\'un produit ou d\'un quotient', skill: 'Utiliser les propriétés du module',
      statement: prod ? r`Calcule le module de $z = (${cpx02(...a)})(${cpx02(...b)})$.` : r`Calcule le module de $z = \dfrac{${cpx02(...a)}}{${cpx02(...b)}}$.${IRR}`,
      answer: prod ? String(m * u[2]) : qa(m, u[2]), placeholder: prod ? 'Un entier' : 'Fraction irréductible',
      hint1: r`Ne calcule pas $z$ sous forme algébrique : c'est inutile.`, hint2: prod ? r`$|z_1z_2| = |z_1|\,|z_2|$.` : r`$\left|\dfrac{z_1}{z_2}\right| = \dfrac{|z_1|}{|z_2|}$.`,
      solution: r`$|${cpx02(...a)}| = \sqrt{${a[0] ** 2} + ${a[1] ** 2}} = \sqrt{${m * m}} = ${m}$ et $|${cpx02(...b)}| = \sqrt{${b[0] ** 2} + ${b[1] ** 2}} = ${u[2]}$.

${prod ? r`Le module d'un produit est le produit des modules : $|z| = ${m} \times ${u[2]} = ${m * u[2]}$.` : r`Le module d'un quotient est le quotient des modules : $|z| = ${fr(m, u[2])}$.`}`
    });
  };
  const degre02 = () => {
    const n = rnd(3, 6), a = rnd(2, 5), m = rnd(1, n - 1), b = rnd(1, 5), c = rnd(1, 6), chute = Math.random() < 0.65, k = chute ? -a : pick([a + 1, -a - 2]), e = rnd(-6, 6, [0, -c]);
    const P = `${a}X^${n} ${pm(b)}X^${m} ${pm(c)}`.replace('X^1 ', 'X '), Q = `${k}X^${n} ${pm(e)}`, d = chute ? m : n;
    return exo({
      title: 'Degré d\'une somme et d\'un produit', skill: 'Calculer avec les degrés',
      statement: r`Soit $P = ${P}$ et $Q = ${Q}$.

**Donne le couple (degré de $P + Q$ ; degré de $PQ$).**${COUPLE}`, answer: `(${d} ; ${2 * n})`, placeholder: '(degré de P + Q ; degré de PQ)',
      hint1: r`Pour la somme, regarde ce que devient le terme en $X^{${n}}$.`, hint2: r`$\deg(PQ) = \deg P + \deg Q$, mais on sait seulement que $\deg(P + Q) \le \max(\deg P, \deg Q)$.`,
      solution: r`**Somme.** Le terme en $X^{${n}}$ a pour coefficient $${a} ${pm(k)} = ${a + k}$. ${chute ? r`Il disparaît. Le terme suivant, en ${m === 1 ? '$X$' : `$X^{${m}}$`}, reste : le degré est $${m}$.` : r`Il n'est pas nul : le degré est $${n}$.`}

**Produit.** Le terme de plus haut degré est $${a} \times ${par(k)}\,X^{${2 * n}}$, donc le degré est $${n} + ${n} = ${2 * n}$.`
    });
  };
  const viete02 = () => {
    const a = pick([1, 2, 3, 4, 5]); let b, c; do { b = rnd(-9, 9, [0]); c = rnd(1, 12); } while (b * b - 4 * a * c >= 0);
    return exo({
      title: 'Somme et produit des solutions', skill: 'Utiliser les coefficients d\'une équation du second degré',
      statement: r`Les deux solutions complexes de $${poly([a, b, c], 'z')} = 0$ sont $z_1$ et $z_2$.

**Donne le couple $(z_1 + z_2 ; z_1z_2)$ sans résoudre l'équation.**

*Écrire un couple d'entiers ou de fractions irréductibles, par exemple (1/2 ; 3).*`, answer: `(${qa(-b, a)} ; ${qa(c, a)})`, placeholder: '(somme ; produit)',
      hint1: r`Écris l'équation sous la forme $az^2 + bz + c = 0$ et repère $a$, $b$ et $c$ avec leurs signes.`, hint2: r`La somme des solutions vaut $-\dfrac{b}{a}$ et leur produit $\dfrac{c}{a}$.`,
      solution: r`Ici, $a = ${a}$, $b = ${b}$ et $c = ${c}$.

$z_1 + z_2 = -\dfrac{b}{a} = ${fr(-b, a)}$ et $z_1z_2 = \dfrac{c}{a} = ${fr(c, a)}$.

**Contrôle.** $\Delta = ${b * b} - ${4 * a * c} = ${b * b - 4 * a * c} < 0$ : les solutions sont conjuguées, donc leur somme est réelle et leur produit $|z_1|^2$ est positif.`
    });
  };
  const sinQuadrant02 = () => {
    const [p, s, h] = pick(TRIPLETS02), sg = pick([1, -1]), z = pick([[r`]0 ; \pi[`, 1], [r`]-\pi ; 0[`, -1]]), quoi = pick(['sin', 'tan', 'sin2']);
    const [n, d] = quoi === 'sin' ? [z[1] * s, h] : quoi === 'tan' ? [z[1] * s * sg, p] : [2 * z[1] * s * sg * p, h * h], nom = { sin: r`\sin a`, tan: r`\tan a`, sin2: r`\sin(2a)` }[quoi];
    return exo({
      title: 'Du cosinus au sinus, avec le bon signe', skill: 'Utiliser cos² a + sin² a = 1 et un intervalle',
      statement: r`Un réel $a$ de $${z[0]}$ vérifie $\cos a = ${fr(sg * p, h)}$. **Calcule $${nom}$.**${IRR}`, answer: qa(n, d), placeholder: 'Fraction irréductible',
      hint1: r`Commence par $\sin^2 a = 1 - \cos^2 a$.`, hint2: r`Sur $${z[0]}$, le sinus est strictement ${z[1] > 0 ? 'positif' : 'négatif'}.${quoi === 'sin' ? '' : quoi === 'tan' ? r` Ensuite, $\tan a = \dfrac{\sin a}{\cos a}$.` : r` Ensuite, $\sin(2a) = 2\sin a\cos a$.`}`,
      solution: r`$\sin^2 a = 1 - \cos^2 a = 1 - ${fr(p * p, h * h)} = ${fr(s * s, h * h)}$, donc $\sin a = \pm ${fr(s, h)}$.

Comme $a \in ${z[0]}$, on a $\sin a ${z[1] > 0 ? '>' : '<'} 0$, donc $\sin a = ${fr(z[1] * s, h)}$.${quoi === 'sin' ? '' : quoi === 'tan' ? r`

$\tan a = \dfrac{\sin a}{\cos a} = ${fr(n, d)}$.` : r`

$\sin(2a) = 2\sin a\cos a = 2 \times \left(${fr(z[1] * s, h)}\right) \times \left(${fr(sg * p, h)}\right) = ${fr(n, d)}$.`}`
    });
  };
  const unPlusTan02 = () => {
    let p, q; do { p = rnd(1, 7); q = rnd(1, 5); } while (G.gcd(p, q) > 1); const s = pick([1, -1]) * p, c2 = [q * q, p * p + q * q], quoi = pick(['cos2', 'cosd']), n = quoi === 'cos2' ? c2[0] : q * q - p * p;
    return exo({
      title: 'Passer de la tangente au cosinus', skill: 'Utiliser 1 + tan² a = 1/cos² a',
      statement: r`Un réel $a$ vérifie $\tan a = ${fr(s, q)}$. **Calcule $${quoi === 'cos2' ? r`\cos^2 a` : r`\cos(2a)`}$.**${IRR}`, answer: qa(n, c2[1]), placeholder: 'Fraction irréductible',
      hint1: r`Une formule relie $\tan^2 a$ et $\cos^2 a$.`, hint2: r`$1 + \tan^2 a = \dfrac{1}{\cos^2 a}$.${quoi === 'cos2' ? '' : r` Ensuite, $\cos(2a) = 2\cos^2 a - 1$.`}`,
      solution: r`La formule $1 + \tan^2 a = \dfrac{1}{\cos^2 a}$ évite de chercher $a$ : $\dfrac{1}{\cos^2 a} = 1 + \tan^2 a = 1 + ${fr(p * p, q * q)} = ${fr(c2[1], q * q)}$, donc $\cos^2 a = ${fr(q * q, c2[1])}$.${quoi === 'cos2' ? '' : r`

$\cos(2a) = 2\cos^2 a - 1 = ${fr(2 * q * q, c2[1])} - 1 = ${fr(n, c2[1])}$.`}`
    });
  };
  const produitReel02 = () => {
    const reel = Math.random() < 0.5, x = rnd(-6, 6, [0]); let a, b, c;
    do { b = rnd(-5, 5, [0]); c = rnd(-5, 5, [0]); a = reel ? -x * c / b : x * b / c; } while (!Number.isInteger(a) || Math.abs(a) > 12);
    // (x + ia)(b + ic) = (xb - ac) + i(xc + ab)
    return exo({
      title: 'Rendre un produit réel ou imaginaire pur', skill: 'Séparer partie réelle et partie imaginaire',
      statement: r`Trouve le réel $x$ pour lequel $z = (${cpx02(0, a) === '0' ? 'x' : `x ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}i`})(${cpx02(b, c)})$ est ${reel ? 'un nombre réel' : 'un imaginaire pur'}.`, answer: String(x), placeholder: 'Un entier',
      hint1: r`Développe le produit et regroupe les termes sans $i$ et les termes avec $i$.`, hint2: reel ? r`$z$ est réel si et seulement si $\text{Im}(z) = 0$.` : r`$z$ est imaginaire pur si et seulement si $\text{Re}(z) = 0$.`,
      solution: r`On développe avec $i^2 = -1$ : $\text{Re}(z) = ${co(b)}x ${pm(-a * c)}$ et $\text{Im}(z) = ${co(c)}x ${pm(a * b)}$.

${reel ? r`$z$ est réel quand $${co(c)}x ${pm(a * b)} = 0$, donc $x = ${x}$.

**Contrôle.** Pour $x = ${x}$, $z = ${x * b - a * c}$.` : r`$z$ est imaginaire pur quand $${co(b)}x ${pm(-a * c)} = 0$, donc $x = ${x}$.

**Contrôle.** Pour $x = ${x}$, $z = ${cpx02(0, x * c + a * b)}$.`}`
    });
  };
  const quotient02 = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-5, 5, [0]), c = rnd(-7, 7, [0]), P = [1, b - a, c - a * b, -a * c];
    return exo({
      title: 'Quotient d\'un polynôme par X − α', skill: 'Factoriser en identifiant les coefficients', answerType: 'developpement',
      statement: r`Le réel $${a}$ est racine de $P = ${poly(P, 'X')}$. Donc $P = (X ${pm(-a)})\,Q$, avec $Q$ un polynôme de degré $2$.

**Donne $Q$ sous forme développée.**

*Écrire par exemple 2X^2-3X+1.*`, answer: poly([1, b, c], 'X').replace(/ /g, ''), placeholder: 'X^2 + …',
      hint1: r`Pose $Q = X^2 + bX + c$. Le coefficient de $X^2$ est $1$, comme celui de $X^3$ dans $P$.`, hint2: r`Développe $(X ${pm(-a)})(X^2 + bX + c)$. Le coefficient de $X^2$ donne $b$, le coefficient constant donne $c$.`,
      solution: r`On pose $Q = X^2 + bX + c$. En développant, $(X ${pm(-a)})Q = X^3 + (b ${pm(-a)})X^2 + (c ${pm(-a)}b)X ${a > 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}c$.

• Terme constant : $${co(-a)}c = ${P[3]}$, donc $c = ${c}$.
• Terme en $X^2$ : $b ${pm(-a)} = ${P[1]}$, donc $b = ${b}$.
• Contrôle avec le terme en $X$ : $${c} ${pm(-a * b)} = ${P[2]}$, c'est bien le coefficient de $P$.

Donc $Q = ${poly([1, b, c], 'X')}$.`.replace(/\(c ([+-]) 1b\)/, '(c $1 b)')
    });
  };
  const figureComplexe02 = () => {
    const pts = []; const pris = (p) => pts.some((q) => q[0] === p[0] && q[1] === p[1]);
    while (pts.length < 2) { const p = [rnd(-4, 4, [0]), rnd(-3, 3, [0])]; if (!pris(p) && (!pts.length || (Math.abs(p[0] - pts[0][0]) + Math.abs(p[1] - pts[0][1]) >= 4 && p[0] !== pts[0][0] && p[1] !== pts[0][1]))) pts.push(p); }
    const [A, B] = pts, quoi = pick(['module', 'conj', 'prod']), g = repere(-5, 5, -4, 4, 34), lab = (n, p) => `point ${n} d'abscisse ${p[0]} et d'ordonnée ${p[1]}`;
    const fig = svg(g.w, g.h, `Plan complexe quadrillé avec le ${lab('A', A)}, et le ${lab('B', B)}`, g.b + [['A', A], ['B', B]].map(([n, p]) => dot(g.X(p[0]), g.Y(p[1]), n === 'A' ? BLUE : RED, 5) + T(g.X(p[0]) + 12, g.Y(p[1]) - 9, n, { c: n === 'A' ? BLUE : RED, s: 16 })).join(''));
    const d = [B[0] - A[0], B[1] - A[1]], n = quoi === 'module' ? d[0] ** 2 + d[1] ** 2 : quoi === 'conj' ? 2 * A[0] : A[0] * B[0] - A[1] * B[1];
    const nom = { module: '|z_B - z_A|^2', conj: r`z_A + \overline{z_A}`, prod: r`\text{Re}(z_Az_B)` }[quoi];
    return exo({
      title: 'Lire des affixes dans le plan complexe', skill: 'Passer du dessin au calcul',
      statement: r`Dans le plan complexe, on a placé les points $A$ et $B$, d'affixes $z_A$ et $z_B$.${fig}**Calcule $${nom}$.**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Lis les coordonnées de ${quoi === 'conj' ? '$A$' : '$A$ et de $B$'} : l'affixe d'un point de coordonnées $(a ; b)$ est $a + ib$.`,
      hint2: { module: r`$|z_B - z_A|$ est la distance $AB$.`, conj: r`$z_A$ et son conjugué ont la même partie réelle et des parties imaginaires opposées.`, prod: r`$(a + ib)(c + id) = (ac - bd) + i(ad + bc)$.` }[quoi],
      solution: r`On lit les coordonnées sur les axes gradués : $z_A = ${cpx02(...A)}$${quoi === 'conj' ? '' : r` et $z_B = ${cpx02(...B)}$`}.

${{ module: r`$z_B - z_A = ${cpx02(...d)}$, donc $|z_B - z_A|^2 = ${par(d[0])}^2 + ${par(d[1])}^2 = ${n}$. C'est le carré de la distance $AB$.`, conj: r`$z_A + \overline{z_A} = (${cpx02(...A)}) + (${cpx02(A[0], -A[1])}) = ${n}$. C'est le double de la partie réelle.`, prod: r`$\text{Re}(z_Az_B) = ${par(A[0])} \times ${par(B[0])} - ${par(A[1])} \times ${par(B[1])} = ${n}$.` }[quoi]}`
    });
  };
  const programmeTrinomes02 = () => {
    const L = []; while (L.length < 4) { const b = rnd(-6, 6); if (!L.includes(b)) L.push(b); } const c = pick([1, 4, 9, 2, 3]), val = L.map((b) => { const d = b * b - 4 * c; return d > 0 ? 2 : d === 0 ? 1 : 0; }), S = total(val);
    return exo({
      title: 'Programme : compter les racines réelles', skill: 'Suivre un programme avec des conditions',
      statement: `La fonction racines étudie le trinôme $az^2 + bz + c$.${code(['def racines(a, b, c):', '    d = b * b - 4 * a * c', '    if d > 0:', '        return 2', '    if d == 0:', '        return 1', '    return 0', '', 'def total(L, c):', '    s = 0', '    for b in L:', '        s = s + racines(1, b, c)', '    return s'])}**Que renvoie \`total([${L.join(', ')}], ${c})\` ?**`, answer: String(S), placeholder: 'Un entier',
      hint1: 'La boucle prend une à une les valeurs de la liste et les met dans b. Fais un tableau avec b, d et la valeur renvoyée par racines.', hint2: r`Ici, $a = 1$ et $c = ${c}$, donc $d = b^2 - ${4 * c}$.`,
      solution: r`Pour chaque $b$ de la liste, $d = b^2 - ${4 * c}$ :

${L.map((b, i) => r`• $b = ${b}$ : $d = ${b * b - 4 * c}$, la fonction renvoie $${val[i]}$`).join(' ;\n')}.

Le programme renvoie la somme de ces quatre nombres : $${S}$. C'est le nombre total de racines réelles de ces quatre trinômes.`
    });
  };
  const VRAI02 = [
    [r`Si un polynôme de degré au plus $n$ a au moins $n + 1$ racines distinctes, c'est le polynôme nul.`, r`Un polynôme non nul de degré $d \le n$ a au plus $d$ racines distinctes.`],
    [r`Pour tous complexes $z$ et $z'$, $|zz'| = |z|\,|z'|$.`, r`Le module est multiplicatif.`],
    [r`Si $P$ est à coefficients réels et si $P(2 + i) = 0$, alors $P(2 - i) = 0$.`, r`Pour un polynôme à coefficients réels, le conjugué d'une racine est une racine.`],
    [r`Un complexe $z$ est réel si et seulement si $\overline{z} = z$.`, r`$\overline z = z$ équivaut à $\text{Im}(z) = 0$.`],
    [r`Tout polynôme non constant de $\mathbb{C}[X]$ a au moins une racine complexe.`, r`C'est le théorème de d'Alembert-Gauss.`],
    [r`Pour tout réel $x$, $\sin(\pi - x) = \sin x$.`, r`Les points repérés par $x$ et $\pi - x$ sont symétriques par rapport à l'axe vertical : ils ont la même ordonnée.`]
  ];
  const FAUX02 = [
    [r`Pour tous complexes $z$ et $z'$, $|z + z'| = |z| + |z'|$.`, r`Avec $z = 1$ et $z' = -1$ : $0$ d'un côté, $2$ de l'autre. Seule l'inégalité $|z + z'| \le |z| + |z'|$ est vraie.`],
    [r`Pour tous polynômes $P$ et $Q$, $\deg(P + Q) = \max(\deg P, \deg Q)$.`, r`$X^2 + (1 - X^2) = 1$ : deux polynômes de degré $2$ ont ici une somme de degré $0$.`],
    [r`Si $P'(\alpha) = 0$, alors $\alpha$ est une racine multiple de $P$.`, r`Il faut aussi $P(\alpha) = 0$. Pour $P = X^2 + 1$, $P'(0) = 0$, mais $P(0) = 1$.`],
    [r`Pour tout réel $x$, $\arccos(\cos x) = x$.`, r`$\arccos$ prend ses valeurs dans $[0 ; \pi]$ : $\arccos(\cos(-\pi/3)) = \pi/3$.`],
    [r`Pour tout complexe $z$, $z^2 = |z|^2$.`, r`Avec $z = i$ : $z^2 = -1$ et $|z|^2 = 1$. La formule juste est $z\,\overline z = |z|^2$.`],
    [r`Si $a + ib \neq 0$, alors $\arctan\dfrac{b}{a}$ est toujours un argument de $a + ib$.`, r`C'est vrai seulement si $a > 0$. Pour $-1 - i$, on trouverait $\pi/4$, alors que $-3\pi/4$ est un argument.`]
  ];
  const juger02 = () => juger({
    titre: 'Complexes et polynômes : juger des affirmations', competence: 'Connaître les hypothèses des propriétés', sujet: r`Pour chaque affirmation, demande-toi si elle est vraie **dans tous les cas**.`,
    vrais: VRAI02, faux: FAUX02, indice: 'Teste chaque égalité sur un exemple très simple.', indice2: r`Essaie $z = i$, $z' = -1$ et le polynôme $X^2 + 1$.`
  });
  const racineCarree02 = () => {
    const x = rnd(1, 6), y = rnd(-5, 5, [0]), a = x * x - y * y, b = 2 * x * y, m = x * x + y * y;
    return exo({
      title: 'Racine carrée d\'un complexe', skill: 'Résoudre z² = a par identification',
      statement: r`L'équation $z^2 = ${cpx02(a, b)}$ a deux solutions opposées. Soit $x + iy$ celle dont la partie réelle est strictement positive.

**Donne le couple $(x ; y)$.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
      hint1: r`Développe $(x + iy)^2$ et égale les parties réelles, puis les parties imaginaires.`, hint2: r`L'égalité des modules donne une troisième équation : $x^2 + y^2 = |${cpx02(a, b)}| = ${m}$.`,
      solution: r`$(x + iy)^2 = x^2 - y^2 + 2ixy$. On obtient $x^2 - y^2 = ${a}$ et $2xy = ${b}$.

Les modules donnent $x^2 + y^2 = \sqrt{${a * a} + ${b * b}} = ${m}$.

On additionne : $2x^2 = ${a + m}$, donc $x^2 = ${x * x}$ et $x = ${x}$ car $x > 0$. Puis $y = \dfrac{${b}}{2 \times ${x}} = ${y}$.

**Contrôle.** $${x}^2 - ${par(y)}^2 = ${a}$.`
    });
  };
  const racineDouble02 = () => {
    const a = rnd(-3, 3, [0]), b = rnd(-5, 5, [a, -a / 2]), m = -2 * a - b, p = a * a + 2 * a * b, q = -a * a * b;
    return exo({
      title: 'Paramètres pour une racine double', skill: 'Traduire une racine multiple par deux équations',
      statement: r`Le réel $${a}$ est une racine multiple de $P = X^3 ${m ? `${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : Math.abs(m)}X^2 ` : ''}+ pX + q$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(p ; q)',
      hint1: r`Une racine multiple annule aussi le polynôme dérivé.`, hint2: r`Écris d'abord $P'(${a}) = 0$ pour trouver $p$, puis $P(${a}) = 0$ pour trouver $q$.`,
      solution: r`$P' = 3X^2 ${m ? `${m < 0 ? '-' : '+'} ${2 * Math.abs(m)}X ` : ''}+ p$. La condition $P'(${a}) = 0$ s'écrit $${3 * a * a} ${m ? pm(2 * m * a) + ' ' : ''}+ p = 0$, donc $p = ${p}$.

La condition $P(${a}) = 0$ s'écrit $${a ** 3} ${m ? pm(m * a * a) + ' ' : ''}${pm(p * a)} + q = 0$, donc $q = ${q}$.

**Contrôle.** $P = (X ${pm(-a)})^2${b === 0 ? r`\,X` : `(X ${pm(-b)})`}$ : son coefficient constant est bien $${q}$.`
    });
  };
  const ANGLES02 = [[1, 6, 'S3', 1], [1, 4, 1, 1], [1, 3, 1, 'S3'], [2, 3, -1, 'S3'], [3, 4, -1, 1], [5, 6, '-S3', 1]];
  /** Multiple pπ/q en LaTeX, fraction réduite */
  const ang02 = (p, q) => { const [n, d] = G.simplifyFraction(p, q); const a = Math.abs(n); return n === 0 ? '0' : `${n < 0 ? '-' : ''}${d === 1 ? `${a === 1 ? '' : a}\\pi` : `\\dfrac{${a === 1 ? '' : a}\\pi}{${d}}`}`; };
  const partie02 = (x, k) => (typeof x === 'number' ? String(x * k) : (x[0] === '-' ? '-' : '') + (k === 1 ? '' : k) + r`\sqrt{3}`);
  /** k(a + ib) avec a, b dans {±1, ±√3}, conj : opposer la partie imaginaire */
  const alg02 = ([, , a, b], k, conj) => { const y = partie02(b, k); return `${partie02(a, k)} ${conj ? '-' : '+'} ${y === '1' ? 'i' : y.includes('sqrt') ? 'i' + y.replace(/^(\d)(.*)/, '$2').replace(/^/, '') : y + 'i'}`; };
  const COS02 = { 1: [r`\dfrac{\sqrt{3}}{2}`, r`\dfrac{1}{2}`], 4: [r`\dfrac{\sqrt{2}}{2}`, r`\dfrac{\sqrt{2}}{2}`] };
  const erreurArgument02 = () => {
    const A = pick(ANGLES02.slice(3)), k = A[2] === -1 && A[3] === 1 ? 1 : pick([1, 1]), [p, q] = A, conj = Math.random() < 0.5, s = conj ? -1 : 1, faux = pick([2, 3, 4]);
    const mod = q === 4 ? r`\sqrt{2}` : '2', cosV = q === 4 ? COS02[4][0] : q === 6 ? COS02[1][0] : COS02[1][1], sinV = q === 4 ? COS02[4][1] : q === 6 ? COS02[1][1] : COS02[1][0];
    const t = faux === 2 ? [(q === 3 ? 5 : q === 6 ? 4 : 1), (q === 3 || q === 6) ? 6 : 4] : faux === 3 ? [p - q, q] : [p, q]; // angle lu par l'étudiant
    const l2 = faux === 2 ? (q === 4 ? [cosV, sinV, false] : [sinV, cosV, true]) : [cosV, sinV, true];
    const n = pick([2, 3]), m2 = q === 4 ? (n === 2 ? '2' : r`2\sqrt{2}`) : String(2 ** n), mf = q === 4 ? (n === 2 ? '4' : r`3\sqrt{2}`) : String(2 * n === 4 ? 8 : 6);
    return G._errorQuestion({
      sujet: 'argument et puissance d\'un complexe', competence: 'Contrôler une mise sous forme exponentielle',
      intro: r`Voici le travail d'un étudiant sur $z = ${alg02(A, k, conj)}$. On note $\theta$ un argument de $z$.`,
      lignes: [r`Le module est $|z| = ${mod}$.`, r`$\cos\theta = ${l2[2] ? '-' : ''}${l2[0]}$ et $\sin\theta = ${s < 0 ? '-' : ''}${l2[1]}$`, r`$\theta = ${ang02(s * t[0], t[1])}$ convient.`, r`$z^{${n}} = ${faux === 4 ? mf : m2}\,e^{i\theta'}$, avec $\theta' = ${ang02(s * n * t[0], t[1])}$`],
      fausse: faux,
      pourquoi: { 2: r`Il fallait diviser les parties réelle et imaginaire de $z$ par le module : $\cos\theta = -${cosV}$ et $\sin\theta = ${s < 0 ? '-' : ''}${sinV}$.`, 3: r`La partie réelle est négative : $\theta = ${ang02(s * (p - q), q)}$ a la bonne tangente, mais un cosinus positif. Il faut ajouter $\pi$.`.replace(s < 0 ? 'ajouter' : '¤', s < 0 ? 'retrancher' : '¤'), 4: r`Le module de $z^{${n}}$ est $|z|^{${n}} = ${m2}$.` }[faux],
      correction: r`$|z| = ${mod}$, $\theta = ${ang02(s * p, q)}$, donc $z^{${n}} = ${m2}\,e^{i\theta'}$ avec $\theta' = ${n}\theta = ${ang02(s * n * p, q)}$.`,
      indice: r`Contrôle le signe de $\cos\theta$ et de $\sin\theta$ à chaque ligne.`, indice2: r`$\cos\theta = \dfrac{\text{Re}(z)}{|z|}$, $\sin\theta = \dfrac{\text{Im}(z)}{|z|}$ et $z^n = |z|^n e^{in\theta}$.`
    }, 'veto-02', 3);
  };
  const solutionsTrigo02 = () => {
    const f = pick(['cos', 'sin']), k = rnd(2, 6), c = pick([[1, 2], [-1, 2], [1, 3], [-2, 3], [1, 1], [-1, 1]]), dem = Math.random() < 0.4, extr = Math.abs(c[0]) === c[1];
    // solutions u = kx dans [0 ; 2πk[ (ou [0 ; πk[), dénombrées à partir des solutions sur un tour, en tours
    const v = c[0] / c[1], b1 = f === 'cos' ? Math.acos(v) : Math.asin(v), base = [...new Set((f === 'cos' ? [b1, -b1] : [b1, Math.PI - b1]).map((x) => (((x / (2 * Math.PI)) % 1) + 1) % 1).map((x) => +(x % 1).toFixed(9)))], fin = dem ? k / 2 : k;
    const N = base.reduce((s, x) => { let n = 0; for (let j = 0; j <= k; j++) if (x + j < fin - 1e-9) n++; return s + n; }, 0);
    return exo({
      title: 'Nombre de solutions sur un intervalle', skill: 'Résoudre une équation trigonométrique en changeant d\'angle',
      statement: r`Combien l'équation $${'\\' + f}(${k}x) = ${fr(...c)}$ a-t-elle de solutions dans $[0 ; ${dem ? '' : '2'}\pi[$ ?`, answer: String(N), placeholder: 'Un entier',
      hint1: r`Pose $u = ${k}x$. Dans quel intervalle varie $u$ ?`, hint2: r`Quand $x$ parcourt $[0 ; ${dem ? '' : '2'}\pi[$, $u$ parcourt $[0 ; ${dem ? co(k) : 2 * k}\pi[$. Compte les solutions tour par tour, sur le cercle.`,
      solution: r`On pose $u = ${k}x$ : $x \in [0 ; ${dem ? '' : '2'}\pi[$ équivaut à $u \in [0 ; ${dem ? k : 2 * k}\pi[$.

Sur un tour complet, l'équation $${'\\' + f} u = ${fr(...c)}$ a ${extr ? 'une seule solution' : 'deux solutions'}, car ${extr ? 'c\'est une valeur extrême' : r`$-1 < ${fr(...c)} < 1$`}.

${dem ? r`L'intervalle $[0 ; ${k}\pi[$ contient ${k % 2 ? `$${(k - 1) / 2}$ tour${k > 3 ? 's' : ''} complet${k > 3 ? 's' : ''} et un demi-tour, $[${k - 1}\\pi ; ${k}\\pi[$` : `$${k / 2}$ tour${k > 2 ? 's' : ''} complet${k > 2 ? 's' : ''}`}. ${k % 2 ? r`Sur ce demi-tour, le point du cercle est dans la moitié supérieure ($\sin u \ge 0$), et on y trouve $${N - (k - 1) / 2 * base.length}$ solution${N - (k - 1) / 2 * base.length > 1 ? 's' : ''}.` : ''}` : r`L'intervalle $[0 ; ${2 * k}\pi[$ contient $${k}$ tours complets.`} L'équation a donc $${N}$ solutions.`.replace('donc $1$ solutions', 'donc $1$ solution')
    });
  };
  const ordre02 = () => pick([
    () => preuve({
      titre: 'le conjugué d\'une racine', sujet: r`Soit $P = a_nX^n + \dots + a_1X + a_0$ un polynôme à coefficients **réels**, et $z$ une racine complexe de $P$. On veut démontrer que $\overline z$ est aussi une racine de $P$.`,
      etapes: [
        r`Comme $z$ est racine de $P$, on a $a_nz^n + \dots + a_1z + a_0 = 0$.`,
        r`On prend le conjugué des deux membres de cette égalité : $\overline{a_nz^n + \dots + a_1z + a_0} = 0$.`,
        r`Le conjugué d'une somme est la somme des conjugués, et de même pour un produit : $\overline{a_n}\,\overline z^{\,n} + \dots + \overline{a_1}\,\overline z + \overline{a_0} = 0$.`,
        r`Les coefficients sont réels, donc $\overline{a_k} = a_k$ : il reste $a_n\overline z^{\,n} + \dots + a_1\overline z + a_0 = 0$.`,
        r`Le membre de gauche est maintenant $P(\overline z)$ : donc $\overline z$ est racine de $P$.`
      ],
      retenir: r`L'hypothèse « coefficients réels » sert à une étape précise. Sans elle, le résultat est faux : $X - i$ a pour seule racine $i$.`
    }),
    () => preuve({
      titre: 'le module d\'un produit', sujet: r`On veut démontrer que, pour tous complexes $z$ et $z'$, $|zz'| = |z|\,|z'|$.`,
      etapes: [
        r`On calcule le carré du module avec la formule $|w|^2 = w\,\overline w$, pour $w = zz'$ : $|zz'|^2 = zz' \times \overline{zz'}$.`,
        r`On remplace le conjugué du produit par le produit des conjugués : $|zz'|^2 = zz' \times \overline z\;\overline{z'}$.`,
        r`On regroupe les facteurs autrement : $|zz'|^2 = (z\,\overline z)(z'\,\overline{z'}) = |z|^2\,|z'|^2$.`,
        r`Les nombres $|zz'|$ et $|z|\,|z'|$ sont positifs et ont le même carré : ils sont égaux.`
      ],
      retenir: r`Pour démontrer une égalité de modules, on travaille avec les carrés, grâce à $|z|^2 = z\,\overline z$.`
    }),
    () => preuve({
      titre: 'réduire a cos x + b sin x', sujet: r`Soit $(a, b) \neq (0, 0)$. On veut écrire $a\cos x + b\sin x$ sous la forme $r\cos(x - \varphi)$.`,
      etapes: [
        r`On pose $r = \sqrt{a^2 + b^2}$. Ce nombre est strictement positif, car $(a, b) \neq (0, 0)$.`,
        r`On met ce nombre $r$ en facteur : $a\cos x + b\sin x = r\left(\dfrac{a}{r}\cos x + \dfrac{b}{r}\sin x\right)$.`,
        r`La somme des carrés des deux coefficients dans la parenthèse vaut $1$ : il existe un réel $\varphi$ tel que $\dfrac{a}{r} = \cos\varphi$ et $\dfrac{b}{r} = \sin\varphi$.`,
        r`Avec cet angle $\varphi$, la parenthèse devient $\cos\varphi\cos x + \sin\varphi\sin x$.`,
        r`On reconnaît la formule d'addition : cette somme vaut $\cos(x - \varphi)$, ce qui donne le résultat.`
      ],
      retenir: r`On factorise par $\sqrt{a^2 + b^2}$ pour faire apparaître un cosinus et un sinus du même angle.`
    })
  ])();
  const polynomeRacines02 = () => {
    const a = rnd(-3, 3), b = rnd(1, 4), c = rnd(-4, 4, [0]), s = 2 * a, m = a * a + b * b, P = [1, -s - c, m + s * c, -m * c];
    return exo({
      title: 'Retrouver un polynôme à partir de ses racines', skill: 'Utiliser les racines conjuguées', answerType: 'developpement',
      statement: r`$P$ est un polynôme de degré $3$ à coefficients réels, de coefficient dominant $1$. Il a pour racines $${c}$ et $${cpx02(a, b)}$.

**Donne $P$ sous forme développée.**

*Écrire par exemple X^3-2X^2+X-5.*`, answer: poly(P, 'X').replace(/ /g, ''), placeholder: 'X^3 + …',
      hint1: r`Les coefficients de $P$ sont réels : quelle est la troisième racine ?`, hint2: r`$(X - z)(X - \overline z) = X^2 - 2\,\text{Re}(z)\,X + |z|^2$.`,
      solution: r`Comme $P$ est à coefficients réels, $${cpx02(a, -b)}$ est aussi racine. On a ainsi les trois racines, donc $P = (X ${pm(-c)})(X - z)(X - \overline z)$ avec $z = ${cpx02(a, b)}$.

$(X - z)(X - \overline z) = X^2 - 2\,\text{Re}(z)\,X + |z|^2 = ${poly([1, -s, m], 'X')}$.

$P = (X ${pm(-c)})(${poly([1, -s, m], 'X')}) = ${poly(P, 'X')}$.

**Contrôle.** $P(${c}) = ${P.map((x, i) => (i ? pm(x * c ** (3 - i)) : String(x * c ** 3))).filter((x) => !/^\+ 0$/.test(x)).join(' ')} = 0$.`
    });
  };
  const puissance02 = () => {
    const A = pick(ANGLES02), conj = Math.random() < 0.4, k = pick([1, 1, 2]), [p, q] = A, s = conj ? -1 : 1;
    const but = pick([['un nombre réel', r`$n\theta$ est un multiple de $\pi$`, (n) => (n * p) % q === 0], ['un réel strictement positif', r`$n\theta$ est un multiple de $2\pi$`, (n) => (n * p) % (2 * q) === 0]].concat(q === 3 ? [] : [['un imaginaire pur', r`$n\theta$ est égal à $\dfrac{\pi}{2}$ plus un multiple de $\pi$`, (n) => (2 * n * p) % (2 * q) === q % (2 * q) && (2 * n * p) % q === 0 && (n * p) % q !== 0]]));
    let n = 1; while (!but[2](n)) n++;
    return exo({
      title: 'Plus petite puissance réelle ou imaginaire', skill: 'Raisonner sur l\'argument d\'une puissance',
      statement: r`Soit $z = ${alg02(A, k === 2 && q === 4 ? 2 : 1, conj)}$. **Quel est le plus petit entier $n \ge 1$ tel que $z^n$ soit ${but[0]} ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écris $z$ sous forme exponentielle : seul l'argument compte ici.`, hint2: r`$z^n = |z|^n e^{in\theta}$ : la condition signifie que ${but[1]}.`,
      solution: r`$z = |z|\,e^{i\theta}$ avec $\theta = ${ang02(s * p, q)}$. Donc $z^n$ a pour argument $n\theta$.

$z^n$ est ${but[0]} si et seulement si ${but[1]}.

${n > 1 ? r`Pour $n = 1${n > 2 ? r`, \dots, ${n - 1}` : ''}$, ce n'est pas le cas. ` : ''}Pour $n = ${n}$, $n\theta = ${ang02(s * n * p, q)}$ convient. La réponse est $${n}$.`
    });
  };
  const telescopePoly02 = () => {
    const u = rnd(1, 4), v = rnd(-5, 5, [0]), a = 2 * u, b = u + v;
    return exo({
      title: 'Polynôme vérifiant P(X + 1) − P(X) donné', skill: 'Identifier les coefficients', answerType: 'developpement',
      statement: r`Trouve le polynôme $P$ de degré $2$ tel que $P(X + 1) - P(X) = ${poly([a, b], 'X')}$ et $P(0) = 0$.

*Écrire $P$ sous forme développée, par exemple 3X^2-2X.*`, answer: poly([u, v, 0], 'X').replace(/ /g, ''), placeholder: 'aX^2 + bX',
      hint1: r`Pose $P = uX^2 + vX$ : le coefficient constant est nul, car $P(0) = 0$.`, hint2: r`$P(X + 1) - P(X) = 2uX + u + v$. Identifie les coefficients.`,
      solution: r`On pose $P = uX^2 + vX$ (car $P(0) = 0$).

$P(X + 1) - P(X) = u\left((X + 1)^2 - X^2\right) + v = 2uX + u + v$.

Deux polynômes égaux ont les mêmes coefficients : $2u = ${a}$ et $u + v = ${b}$, donc $u = ${u}$ et $v = ${v}$. Ainsi $P = ${poly([u, v, 0], 'X')}$.

**À quoi ça sert.** Par télescopage, $\displaystyle\sum_{k=0}^{n-1} (${poly([a, b], 'k')}) = P(n) - P(0) = ${poly([u, v, 0], 'n')}$.`
    });
  };

  // ===================================================================== veto-03 : suites et séries
  const pointFixe03 = () => {
    const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4], [4, 5], [3, 5], [-1, 2], [-1, 3], [2, 1], [3, 1], [-2, 1]]), l = rnd(-8, 12, [0]) * (d === 1 ? 1 : pick([1, 2])), b = l * (d - n) / d;
    const [bn, bd] = G.simplifyFraction(l * (d - n), d);
    return exo({
      title: 'Suite constante solution', skill: 'Trouver le point fixe d\'une relation de récurrence',
      statement: r`On considère la relation $u_{n+1} = ${fr(n, d)}u_n ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$. **Pour quelle valeur de $u_0$ la suite $(u_n)$ est-elle constante ?**${IRR}`, answer: String(l), placeholder: 'Un nombre',
      hint1: r`Si la suite est constante, égale à $\ell$, que devient la relation ?`, hint2: r`Résous $\ell = ${fr(n, d)}\ell ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$.`,
      solution: r`La suite est constante, égale à $\ell$, si et seulement si $\ell = ${fr(n, d)}\ell ${bn < 0 ? '-' : '+'} ${fr(Math.abs(bn), bd)}$.

On regroupe : $\left(1 ${n < 0 ? '+' : '-'} ${fr(Math.abs(n), d)}\right)\ell = ${fr(bn, bd)}$, soit $${fr(d - n, d)}\ell = ${fr(bn, bd)}$, donc $\ell = ${l}$.

C'est ce nombre $\ell$ que l'on retranche pour obtenir une suite géométrique $v_n = u_n - \ell$.`.replace(r`$-1\ell`, r`$-\ell`)
    });
  };
  /** Relation u_{n+2} = a u_{n+1} + b u_n */
  const rec03 = (a, b) => `u_{n+2} = ${a ? `${co(a)}u_{n+1} ${b < 0 ? '-' : '+'} ${co(Math.abs(b))}u_n` : `${co(b)}u_n`}`;
  const racines03 = () => { let p, q; do { p = rnd(-4, 5, [0]); q = rnd(-4, 5, [0]); } while (p >= q); return [p, q]; };
  const caracteristique03 = () => {
    const [p, q] = racines03(), a = p + q, b = -p * q;
    return exo({
      title: 'Racines de l\'équation caractéristique', skill: 'Écrire et résoudre l\'équation caractéristique',
      statement: r`On cherche les suites **géométriques** qui vérifient $${rec03(a, b)}$ pour tout $n$. Leur raison $r$ est racine de l'équation caractéristique.

**Donne le couple des deux raisons possibles, la plus petite d'abord.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(r₁ ; r₂)',
      hint1: r`Remplace $u_n$ par $r^n$, puis simplifie par $r^n$.`, hint2: r`On obtient $r^2 = ${a ? `${co(a)}r ${pm(b)}` : b}$. Tu peux chercher deux nombres de somme $${a}$ et de produit $${-b}$.`,
      solution: r`L'équation caractéristique est $r^2 ${a ? `${a > 0 ? '-' : '+'} ${co(Math.abs(a))}r ` : ''}${pm(-b)} = 0$.

Son discriminant est $${a * a} ${pm(4 * b)} = ${(q - p) ** 2} = ${q - p}^2$, donc ses racines sont $\dfrac{${a} - ${q - p}}{2} = ${p}$ et $\dfrac{${a} + ${q - p}}{2} = ${q}$.

**Contrôle.** Leur somme est $${a}$ et leur produit $${-b}$.`
    });
  };
  const equivalent03 = () => {
    let a, b, p, q; do { p = rnd(1, 4); q = rnd(1, 4); a = rnd(2, 12); b = rnd(2, 12); } while (a % b || p === q); const c = a / b, e = p - q, u = rnd(1, 9), v = rnd(1, 9), s = pick([1, -1]) * a;
    const N = `${s}n^${p} ${pm(u)}`.replace('n^1 ', 'n '), D = `${b}n^${q} ${pm(v)}`.replace('n^1 ', 'n ');
    return exo({
      title: 'Équivalent d\'un quotient', skill: 'Garder les termes dominants',
      statement: r`Quand $n \to +\infty$, $\dfrac{${N}}{${D}}$ est équivalent à $c\,n^p$, avec $c$ et $p$ entiers relatifs.

**Donne le couple $(c ; p)$.**${COUPLE}`, answer: `(${s / b} ; ${e})`, placeholder: '(c ; p)',
      hint1: r`Un polynôme en $n$ est équivalent à son terme de plus haut degré.`, hint2: r`On peut diviser des équivalents. Un exposant négatif est possible : $\dfrac{1}{n^2} = n^{-2}$.`,
      solution: r`Le numérateur est équivalent à $${s}n^{${p}}$ et le dénominateur à $${b}n^{${q}}$.

On divise les équivalents : $\dfrac{${s}n^{${p}}}{${b}n^{${q}}} = ${s / b}\,n^{${p} - ${q}} = ${s / b}\,n^{${e}}$. Donc $(c ; p) = (${s / b} ; ${e})$.

**Conséquence.** La suite ${e < 0 ? 'tend vers $0$' : `tend vers $${s > 0 ? '+' : '-'}\\infty$`}.`.replace(/n\^\{1\}/g, 'n')
    });
  };
  const escalier03 = (tier) => {
    // f affine par morceaux sur [0 ; 6], valeurs entières aux entiers ; on suit u_{n+1} = f(u_n)
    let f, u, k; do { f = suite(7, () => rnd(0, 6)); u = [rnd(0, 6)]; k = tier === 1 ? 2 : 3; for (let i = 0; i < k; i++) u.push(f[u[i]]); } while (new Set(u).size < k + 1);
    const g = repere(0, 6, 0, 6, 36), fig = svg(g.w, g.h, `Repère quadrillé. Droite d'équation y = x en pointillés. Courbe de f : ligne brisée joignant les points ${f.map((y, x) => `(${x} ; ${y})`).join(', ')}`, g.b + L(g.X(0), g.Y(0), g.X(6), g.Y(6), { c: SOFT, d: '6 5', w: 1.6 }) + trace(f.map((y, x) => [g.X(x), g.Y(y)])) + f.map((y, x) => dot(g.X(x), g.Y(y), BLUE, 3.5)).join(''));
    return exo({
      title: 'Lire les termes d\'une suite sur une courbe', skill: 'Construire les termes de u_{n+1} = f(u_n)',
      statement: r`La courbe (ligne brisée) est celle de la fonction $f$. La droite en pointillés a pour équation $y = x$.${fig}La suite $(u_n)$ vérifie $u_0 = ${u[0]}$ et $u_{n+1} = f(u_n)$. **Lis la valeur de $u_{${k}}$.**`, answer: String(u[k]), placeholder: 'Un entier',
      hint1: r`Place $u_0 = ${u[0]}$ sur l'axe des abscisses et lis son image : c'est $u_1$.`, hint2: r`$u_1$ est lu sur l'axe des ordonnées. La droite $y = x$ permet de le reporter en abscisse, puis on recommence.`,
      solution: r`On lit les images l'une après l'autre :

${suite(k, (i) => r`• $u_{${i + 1}} = f(u_{${i}}) = f(${u[i]}) = ${u[i + 1]}$`).join(' ;\n')}.

Sur la figure, on monte de l'axe à la courbe, puis on va à la droite $y = x$ : l'ordonnée devient la nouvelle abscisse.`
    });
  };
  const seuil03 = () => {
    const cas = pick([[2, 1], [2, -1], [3, -2], [2, 3], [3, 1]]), [a, b] = cas, u0 = rnd(2, 5), u = [u0], k = rnd(3, 5); while (u.length <= k) u.push(a * u[u.length - 1] + b);
    const M = rnd(u[k - 1] + 1, u[k]), quoi = pick(['n', 'u']);
    return exo({
      title: 'Programme : chercher un seuil', skill: 'Exécuter une boucle while',
      statement: `On définit la fonction suivante.${code(['def seuil(M):', `    u = ${u0}`, '    n = 0', '    while u < M:', `        u = ${a} * u ${b < 0 ? '-' : '+'} ${Math.abs(b)}`, '        n = n + 1', `    return ${quoi}`])}**Que renvoie \`seuil(${M})\` ?**`, answer: String(quoi === 'n' ? k : u[k]), placeholder: 'Un entier',
      hint1: 'Écris les valeurs successives de u et de n dans un tableau, ligne par ligne.', hint2: `La boucle s'arrête dès que u atteint ou dépasse ${M}. La fonction renvoie ${quoi === 'n' ? 'le rang n, pas la valeur de u' : 'la valeur de u, pas le rang n'}.`,
      solution: r`Les valeurs successives sont :

${u.map((x, i) => r`• $n = ${i}$ : $u = ${x}$, ${x < M ? r`$${x} < ${M}$, on continue` : r`$${x} \ge ${M}$, on s'arrête`}`).join(' ;\n')}.

La fonction renvoie ${quoi} : c'est $${quoi === 'n' ? k : u[k]}$. ${quoi === 'n' ? r`C'est le plus petit rang $n$ tel que $u_n \ge ${M}$.` : r`C'est le premier terme de la suite supérieur ou égal à $${M}$.`}`
    });
  };
  const ECHELLE03 = [[r`\ln n`, 'logarithme'], [r`(\ln n)^3`, 'logarithme au cube'], [r`\sqrt{n}`, 'puissance'], ['n', 'puissance'], ['n^2', 'puissance'], ['n^5', 'puissance'], ['1{,}1^n', 'géométrique'], ['2^n', 'géométrique'], ['5^n', 'géométrique'], ['n!', 'factorielle']];
  const croissances03 = () => {
    const ix = G.shuffle(suite(10)).slice(0, 4).sort((a, b) => a - b), aff = G.shuffle(ix), lettres = 'ABCD', rep = ix.map((i) => lettres[aff.indexOf(i)]);
    if (ix[3] < 6 || ix[0] > 5) return croissances03(); // au moins deux types de croissance
    return exo({
      title: 'Ranger des suites selon leur croissance', skill: 'Utiliser les croissances comparées',
      statement: r`Ces quatre suites tendent vers $+\infty$.

${aff.map((i, k) => `**${lettres[k]}.** $${ECHELLE03[i][0]}$`).join('\n\n')}

**Quel est leur ordre, de la plus lente à la plus rapide ?** Une suite est plus lente qu'une autre si leur quotient tend vers $0$.

*Écrire les 4 lettres dans l'ordre, par exemple DBAC.*`, answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' ; ', ';', '<', ' < '].map((s) => rep.join(s)), placeholder: '4 lettres',
      hint1: r`Classe d'abord les suites par famille : logarithmes, puissances de $n$, suites géométriques, factorielle.`, hint2: r`Entre deux suites géométriques, la plus grande raison l'emporte. Entre deux puissances de $n$, c'est le plus grand exposant.`,
      solution: r`Du plus lent au plus rapide : logarithmes, puissances de $n$, suites géométriques de raison supérieure à $1$, factorielle.

L'ordre est donc $${ix.map((i) => ECHELLE03[i][0]).join(r`$, puis $`)}$, soit **${rep.join('')}**.

L'exposant ne change rien entre deux familles : même $n^5$ finit par être négligeable devant $1{,}1^n$.`
    });
  };
  const constantes03 = () => {
    const [p, q] = racines03(), a = p + q, b = -p * q, l = rnd(-4, 5, [0]), m = rnd(-4, 5, [0]), u0 = l + m, u1 = l * p + m * q;
    return exo({
      title: 'Constantes d\'une récurrence d\'ordre 2', skill: 'Utiliser les deux premiers termes',
      statement: r`Une suite vérifie $${rec03(a, b)}$, avec $u_0 = ${u0}$ et $u_1 = ${u1}$. Son terme général s'écrit $u_n = \lambda ${par(p)}^n + \mu ${par(q)}^n$.

**Donne le couple $(\lambda ; \mu)$.**${COUPLE}`.replace(r`\lambda 1^n`, r`\lambda`).replace(r`\mu 1^n`, r`\mu`).replace(/\\(lambda|mu) (\d)/g, String.raw`\$1 \times $2`), answer: `(${l} ; ${m})`, placeholder: '(λ ; μ)',
      hint1: r`Écris l'égalité pour $n = 0$, puis pour $n = 1$ : tu obtiens un système.`, hint2: r`$\lambda + \mu = ${u0}$ et $${co(p)}\lambda ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}\mu = ${u1}$.`,
      solution: r`Pour $n = 0$ : $\lambda + \mu = ${u0}$. Pour $n = 1$ : $${co(p)}\lambda ${q < 0 ? '-' : '+'} ${co(Math.abs(q))}\mu = ${u1}$.

On retranche $${p}$ fois la première égalité à la seconde : $${co(q - p)}\mu = ${u1} ${pm(-p * u0)} = ${u1 - p * u0}$, donc $\mu = ${m}$ puis $\lambda = ${l}$.

**Contrôle.** $u_2 = ${a ? `${a} \\times ${par(u1)} ${pm(b)} \\times ${par(u0)} = ` : `${b} \\times ${par(u0)} = `}${a * u1 + b * u0}$ et la formule donne $${l} \times ${p * p} ${pm(m)} \times ${q * q} = ${l * p * p + m * q * q}$.`.replace(r`${u1} + 0 =`, `${u1} =`)
    });
  };
  const limitePointsFixes03 = (tier) => {
    // f(x) = x + (x - p)(x - q)/K, croissante sur [0 ; +∞[ si K ≥ p + q
    const p = rnd(1, 5), q = rnd(p + 2, p + 6), K = pick([p + q, p + q + 1, 2 * (p + q)].filter((k) => k >= p + q)), zone = tier === 3 ? pick([0, 1]) : pick([0, 1, 2]);
    const u0 = zone === 0 ? rnd(0, p - 1) : zone === 1 ? rnd(p + 1, q - 1) : rnd(q + 1, q + 4), inf = zone === 2, [c1n, c1d] = G.simplifyFraction(K - p - q, K), [c0n, c0d] = G.simplifyFraction(p * q, K);
    const F = `${fr(1, K)}x^2 ${c1n ? `+ ${fr(c1n, c1d)}x ` : ''}+ ${fr(c0n, c0d)}`;
    return exo({
      title: 'Étude guidée : quelle limite ?', skill: 'Étudier une suite u_{n+1} = f(u_n) avec deux points fixes',
      statement: r`Soit $f(x) = ${F}$. On admet que $f$ est croissante sur $[0 ; +\infty[$, que ses points fixes sont $${p}$ et $${q}$, et que $f(x) - x = \dfrac{(x - ${p})(x - ${q})}{${K}}$.

La suite $(u_n)$ vérifie $u_0 = ${u0}$ et $u_{n+1} = f(u_n)$. **Quelle est sa limite ?**

*Écrire un nombre, ou +∞.*`, answer: inf ? '+∞' : String(p), placeholder: 'Un nombre ou +∞',
      hint1: r`Place $u_0$ par rapport aux deux points fixes. Quel est le signe de $f(x) - x$ dans cette zone ?`, hint2: r`${inf ? r`Si la suite convergeait, sa limite serait un point fixe. Compare avec $u_0$.` : r`Montre par récurrence que la suite reste dans l'intervalle, qu'elle est monotone, puis que sa limite est un point fixe.`}`,
      solution: [r`**Intervalle.** $f$ est croissante, $f(${p}) = ${p}$ et $f(0) = ${fr(c0n, c0d)} \ge 0$ : par récurrence, $0 \le u_n \le ${p}$.

**Monotonie.** Pour $0 \le x \le ${p}$, $f(x) - x \ge 0$ (les deux facteurs sont négatifs) : la suite est croissante.

**Limite.** Croissante et majorée, elle converge. $f$ est continue, donc la limite est un point fixe de $[0 ; ${p}]$ : c'est $${p}$.`,
      r`**Intervalle.** $f$ est croissante, $f(${p}) = ${p}$ et $f(${q}) = ${q}$ : par récurrence, $${p} \le u_n \le ${q}$.

**Monotonie.** Pour $${p} \le x \le ${q}$, $f(x) - x \le 0$ : la suite est décroissante, donc $u_n \le u_0 = ${u0} < ${q}$.

**Limite.** Décroissante et minorée, elle converge vers un point fixe inférieur ou égal à $${u0}$ : c'est $${p}$, pas $${q}$.`,
      r`**Monotonie.** Pour $x > ${q}$, $f(x) - x > 0$. Comme $f$ est croissante et $f(${q}) = ${q}$, tous les termes restent supérieurs à $${q}$ : la suite est croissante.

**Par l'absurde.** Si elle convergeait, sa limite serait un point fixe supérieur ou égal à $u_0 = ${u0}$. Il n'y en a pas, car les points fixes sont $${p}$ et $${q}$.

Croissante et non convergente, la suite n'est pas majorée : elle tend vers $+\infty$.`][zone]
    });
  };
  const rangGaranti03 = () => {
    const [k, base] = pick([[r`\dfrac{1}{2}`, 2], [r`\dfrac{1}{3}`, 3], [r`\dfrac{1}{5}`, 5], [r`\dfrac{1}{10}`, 10], [r`\dfrac{1}{4}`, 4]]), e = pick([2, 3, 4, 6]), c = pick([1, 1, 2, 5]), M = c * 10 ** e; let n = 0; while (base ** n < M) n++;
    const aide = { 2: r`$2^{10} = 1\,024$`, 3: r`$3^5 = 243$ et $3^7 = 2\,187$`, 5: r`$5^4 = 625$ et $5^5 = 3\,125$`, 10: r`les puissances de $10$`, 4: r`$4^5 = 1\,024$` }[base];
    return exo({
      title: 'Rang garanti par une majoration', skill: 'Exploiter une vitesse de convergence',
      statement: r`Avec l'inégalité des accroissements finis, on a montré que, pour tout $n$, $|u_n - \ell| \le ${c === 1 ? '' : c}\left(${k}\right)^n$.

**Quel est le plus petit entier $n$ pour lequel cette majoration garantit $|u_n - \ell| \le 10^{-${e}}$ ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Transforme l'inégalité pour comparer une puissance de $${base}$ à $${nb(M)}$.`, hint2: r`Sans calculatrice, pars de ${aide}.`,
      solution: r`On cherche le plus petit $n$ tel que $\dfrac{${c}}{${base}^n} \le \dfrac{1}{10^{${e}}}$, c'est-à-dire $${base}^n \ge ${nb(M)}$.

$${n === 2 ? base : `${base}^{${n - 1}} = ${nb(base ** (n - 1))}`} < ${nb(M)}$ et $${base}^{${n}} = ${nb(base ** n)} \ge ${nb(M)}$. La réponse est $n = ${n}$.

C'est une garantie : la suite peut être assez proche de $\ell$ plus tôt.`
    });
  };
  const serieExpo03 = (tier) => {
    const x = rnd(2, 5), a = rnd(1, 4), b = rnd(-3, 5, [0]), carre = tier === 4, K = carre ? a * (x * x + x) + b : a * x + b, t = carre ? `${co(a)}n^2 ${pm(b)}` : `${co(a)}n ${pm(b)}`;
    return exo({
      title: 'Somme d\'une série exponentielle', skill: 'Se ramener à la série exponentielle',
      statement: r`La somme $\displaystyle S = \sum_{n=0}^{+\infty} (${t})\,\dfrac{${x}^n}{n!}$ s'écrit $S = K e^{${x}}$, avec $K$ entier.

**Donne $K$.**`, answer: String(K), placeholder: 'Un entier',
      hint1: carre ? r`Sépare la somme. Pour le terme en $n^2$, écris $n^2 = n(n - 1) + n$.` : r`Sépare la somme en deux séries convergentes.`, hint2: r`Pour $n \ge 1$, $n\,\dfrac{x^n}{n!} = x\,\dfrac{x^{n-1}}{(n-1)!}$ : après un changement d'indice, on retrouve $x e^x$.${carre ? r` De même, $\displaystyle\sum n(n-1)\dfrac{x^n}{n!} = x^2e^x$.` : ''}`,
      solution: r`On sait que $\displaystyle\sum_{n=0}^{+\infty} \dfrac{x^n}{n!} = e^x$ pour tout réel $x$. Ici, $x = ${x}$.

• $\displaystyle\sum_{n=0}^{+\infty} n\,\dfrac{${x}^n}{n!} = ${x}\sum_{n=1}^{+\infty} \dfrac{${x}^{n-1}}{(n-1)!} = ${x}e^{${x}}$.${carre ? r`
• $\displaystyle\sum_{n=0}^{+\infty} n(n-1)\,\dfrac{${x}^n}{n!} = ${x}^2\sum_{n=2}^{+\infty} \dfrac{${x}^{n-2}}{(n-2)!} = ${x * x}e^{${x}}$.
• Comme $n^2 = n(n-1) + n$, $\displaystyle\sum_{n=0}^{+\infty} n^2\,\dfrac{${x}^n}{n!} = (${x * x} + ${x})e^{${x}} = ${x * x + x}e^{${x}}$.` : ''}

Par linéarité, $S = \left(${a === 1 ? '' : a + r` \times `}${carre ? x * x + x : x} ${pm(b)}\right)e^{${x}} = ${K}e^{${x}}$, donc $K = ${K}$.`
    });
  };
  const VRAI03 = [
    [r`Toute suite croissante et majorée converge.`, r`C'est le théorème de la limite monotone.`],
    [r`Si $(u_{2n})$ et $(u_{2n+1})$ convergent vers le même réel $\ell$, alors $(u_n)$ converge vers $\ell$.`, r`Tous les rangs sont pairs ou impairs : c'est la propriété du cours.`],
    [r`Si la série $\sum u_n$ converge, alors $u_n \to 0$.`, r`$u_n = S_n - S_{n-1}$, et ces deux sommes partielles ont la même limite.`],
    [r`Si $|u_n| \le \dfrac{1}{n^2}$ pour tout $n \ge 1$, alors la série $\sum u_n$ converge.`, r`Par comparaison, $\sum |u_n|$ converge. La convergence absolue entraîne la convergence.`],
    [r`Si $u_n \ge 0$, $v_n > 0$ et $u_n \sim v_n$, alors les séries $\sum u_n$ et $\sum v_n$ sont de même nature.`, r`C'est le critère d'équivalence, valable pour des termes positifs.`],
    [r`Si $0 \le u_n \le v_n$ pour tout $n$ et si $v_n \to 0$, alors $u_n \to 0$.`, r`C'est le théorème des gendarmes, avec la suite nulle à gauche.`]
  ];
  const FAUX03 = [
    [r`Si $u_n \to 0$, alors la série $\sum u_n$ converge.`, r`$\dfrac{1}{n} \to 0$, mais la série harmonique $\sum \dfrac{1}{n}$ diverge.`],
    [r`Une suite croissante et majorée par $5$ converge vers $5$.`, r`Elle converge vers un réel inférieur ou égal à $5$. Par exemple, $2 - \dfrac{1}{n} \to 2$.`],
    [r`Si $u_{n+1} - u_n \to 0$, alors $(u_n)$ converge.`, r`Pour $u_n = \ln n$, $u_{n+1} - u_n = \ln\left(1 + \frac{1}{n}\right) \to 0$, mais $u_n \to +\infty$.`],
    [r`Si $u_n \sim v_n$, alors $u_n - v_n \to 0$.`, r`$n^2 + n \sim n^2$, mais la différence est $n$, qui tend vers $+\infty$.`],
    [r`Toute suite bornée converge.`, r`$(-1)^n$ reste entre $-1$ et $1$ et n'a pas de limite.`],
    [r`Si $u_n < v_n$ pour tout $n$ et si les deux suites convergent, alors $\lim u_n < \lim v_n$.`, r`À la limite, l'inégalité devient large : $0 < \dfrac{1}{n}$ pour $n \ge 1$, et les deux limites valent $0$.`]
  ];
  const juger03 = () => juger({
    titre: 'Suites et séries : juger des affirmations', competence: 'Distinguer un théorème de sa réciproque', sujet: r`$(u_n)$ et $(v_n)$ sont des suites réelles.`,
    vrais: VRAI03, faux: FAUX03, indice: 'Pour chaque affirmation, cherche une suite simple qui la mettrait en défaut.', indice2: r`Essaie $\dfrac{1}{n}$, $\ln n$, $(-1)^n$ et $n^2 + n$.`
  });
  const ordre03 = () => pick([
    () => preuve({
      titre: 'un encadrement par récurrence', sujet: r`La suite $(u_n)$ vérifie $u_0 = 0$ et $u_{n+1} = \sqrt{u_n + 2}$. On veut démontrer que $0 \le u_n \le 2$ pour tout $n$, en commençant par l'initialisation.`,
      etapes: [
        r`**Initialisation.** $u_0 = 0$ est bien compris entre $0$ et $2$.`,
        r`**Hérédité.** On fixe un entier $n$ tel que $0 \le u_n \le 2$.`,
        r`On ajoute $2$ à chaque membre de cet encadrement : $2 \le u_n + 2 \le 4$.`,
        r`La fonction racine carrée est croissante, donc $\sqrt 2 \le \sqrt{u_n + 2} \le 2$.`,
        r`Comme $\sqrt 2 \ge 0$, on obtient $0 \le u_{n+1} \le 2$ : la propriété est vraie au rang suivant. Elle est donc vraie pour tout $n$ par récurrence.`
      ],
      retenir: r`Pour $u_{n+1} = f(u_n)$, on applique les opérations de $f$ une par une à l'encadrement de $u_n$.`
    }),
    () => preuve({
      titre: 'le terme d\'une série convergente', sujet: r`On note $S_n$ les sommes partielles de la série $\sum u_n$. On veut démontrer que si la série converge, alors $u_n \to 0$.`,
      etapes: [
        r`On suppose que la série converge : $S_n$ tend vers un réel $S$.`,
        r`La suite décalée $(S_{n-1})$ tend alors vers ce même réel $S$.`,
        r`Or, pour $n \ge 1$, $u_n = S_n - S_{n-1}$ : le terme $u_n$ est la différence de ces deux suites convergentes.`,
        r`En passant à la limite dans cette différence, $u_n \to S - S = 0$.`
      ],
      retenir: r`On utilise surtout la contraposée : si $u_n$ ne tend pas vers $0$, la série diverge.`
    }),
    () => preuve({
      titre: 'la divergence de la série harmonique', sujet: r`On note $H_n = 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$. On veut démontrer que la série harmonique diverge.`,
      etapes: [
        r`On suppose, par l'absurde, que $H_n$ tend vers un réel $H$.`,
        r`Alors $H_{2n}$ tend aussi vers $H$, donc la différence $H_{2n} - H_n$ tend vers $0$.`,
        r`Or cette différence est égale à $\dfrac{1}{n+1} + \dots + \dfrac{1}{2n}$. Elle comporte $n$ termes, tous supérieurs ou égaux à $\dfrac{1}{2n}$.`,
        r`Ces $n$ termes ont donc une somme supérieure ou égale à $n \times \dfrac{1}{2n} = \dfrac{1}{2}$.`,
        r`En passant à la limite dans l'inégalité $H_{2n} - H_n \ge \dfrac{1}{2}$, on obtient $0 \ge \dfrac{1}{2}$ : c'est absurde.`
      ],
      retenir: r`Le terme $\dfrac{1}{n}$ tend vers $0$, et pourtant la série diverge : la condition $u_n \to 0$ est nécessaire, pas suffisante.`
    })
  ])();
  const erreurSuite03 = () => {
    const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [1, 4]]), l = d * rnd(1, 5), b = l * (d - n) / d, u0 = l + rnd(-5, 6, [0, -l]), faux = pick([1, 3, 4]), l1 = faux === 1 ? -l : l, v0 = faux === 3 ? u0 : u0 - l1, q = r`\left(${fr(n, d)}\right)^n`;
    return G._errorQuestion({
      sujet: 'suite arithmético-géométrique', competence: 'Contrôler les étapes d\'une méthode',
      intro: r`La suite $(u_n)$ vérifie $u_0 = ${u0}$ et $u_{n+1} = ${fr(n, d)}u_n + ${b}$. Un étudiant cherche $u_n$.`,
      lignes: [r`L'équation $\ell = ${fr(n, d)}\ell + ${b}$ a pour solution $\ell = ${l1}$.`, r`La suite $v_n = u_n - \ell$ est géométrique de raison $${fr(n, d)}$.`, r`Son premier terme est $v_0 = ${v0}$.`, r`Donc, pour tout $n$, $u_n = ${v0} \times ${q} ${faux === 4 ? pm(-l1) : pm(l1)}$.`],
      fausse: faux, pourquoi: { 1: r`$${fr(d - n, d)}\ell = ${b}$ donne $\ell = ${l}$, et non $${-l}$.`, 3: r`$v_0 = u_0 - \ell = ${u0} - ${l} = ${u0 - l}$ : il ne faut pas oublier de retrancher $\ell$.`, 4: r`$u_n = v_n + \ell$ : on **ajoute** $\ell = ${l}$ pour revenir à $u_n$.` }[faux],
      correction: r`$\ell = ${l}$, $v_0 = ${u0 - l}$, donc $u_n = ${u0 - l} \times ${q} + ${l}$. Pour $n = 0$, on retrouve bien $${u0}$.`,
      indice: r`Contrôle la dernière formule avec $n = 0$, puis remonte.`, indice2: r`$v_n = u_n - \ell$, donc $v_0 = u_0 - \ell$ et $u_n = v_n + \ell$.`
    }, 'veto-03', 3);
  };
  const auxiliaire03 = () => {
    const c = rnd(1, 4), a = rnd(1, 5), n = pick([5, 10, 20, 50, 100]), u0 = r`${c === 1 ? '1' : fr(1, c)}`;
    return exo({
      title: 'Suite auxiliaire inverse', skill: 'Transformer une suite homographique en suite arithmétique',
      statement: r`Dans une population, la fréquence d'un gène évolue selon $u_{n+1} = \dfrac{u_n}{1 + ${co(a)}u_n}$, avec $u_0 = ${u0}$. On admet que $u_n > 0$ pour tout $n$.

**Calcule $u_{${n}}$.**${IRR}`, answer: qa(1, c + a * n), placeholder: 'Fraction irréductible',
      hint1: r`Pose $v_n = \dfrac{1}{u_n}$ et calcule $v_{n+1}$.`, hint2: r`$v_{n+1} = \dfrac{1 + ${co(a)}u_n}{u_n} = v_n + ${a}$ : la suite $(v_n)$ est arithmétique.`,
      solution: r`On pose $v_n = \dfrac{1}{u_n}$, possible car $u_n > 0$. Alors $v_{n+1} = \dfrac{1 + ${co(a)}u_n}{u_n} = \dfrac{1}{u_n} + ${a} = v_n + ${a}$.

$(v_n)$ est arithmétique de raison $${a}$ et de premier terme $v_0 = ${c}$, donc $v_n = ${c} + ${co(a)}n$ et $u_n = \dfrac{1}{${c} + ${co(a)}n}$.

$u_{${n}} = \dfrac{1}{${c} + ${a * n}} = ${fr(1, c + a * n)}$. La fréquence tend vers $0$, mais lentement.`
    });
  };
  const bevertonHolt03 = () => {
    const R = rnd(2, 6), M = pick([10, 20, 50, 100, 200]), K = M * (R - 1);
    return exo({
      title: 'Modèle de Beverton-Holt : effectif limite', skill: 'Étudier une suite avec v_n = 1/u_n',
      statement: r`L'effectif $N_n$ d'une population de poissons, l'année $n$, vérifie $N_{n+1} = \dfrac{${R}N_n}{1 + \dfrac{N_n}{${M}}}$, avec $N_0 > 0$.

On pose $v_n = \dfrac{1}{N_n}$. **Vers quel nombre la suite $(N_n)$ tend-elle ?**`, answer: String(K), placeholder: 'Un entier',
      hint1: r`Exprime $v_{n+1}$ en fonction de $v_n$ : tu obtiens une suite arithmético-géométrique.`, hint2: r`$v_{n+1} = \dfrac{1}{${R}}v_n + \dfrac{1}{${R * M}}$. Cherche sa limite, puis reviens à $N_n$.`,
      solution: r`$v_{n+1} = \dfrac{1 + N_n/${M}}{${R}N_n} = \dfrac{1}{${R}}v_n + \dfrac{1}{${R * M}}$ : c'est une suite arithmético-géométrique de raison $\dfrac{1}{${R}}$, comprise entre $-1$ et $1$.

Sa limite vérifie $\ell = \dfrac{1}{${R}}\ell + \dfrac{1}{${R * M}}$. On multiplie par $${R * M}$ : $${R * M}\ell = ${M}\ell + 1$, donc $\ell = \dfrac{1}{${K}}$.

Comme $\ell \neq 0$, $N_n = \dfrac{1}{v_n} \to ${K}$. **Contrôle.** $\dfrac{${R} \times ${K}}{1 + ${K}/${M}} = \dfrac{${R * K}}{${R}} = ${K}$ : c'est bien un effectif d'équilibre.`
    });
  };

  // ===================================================================== veto-04 : limites, continuité, dérivation, développements limités
  const deriveeArctan04 = () => {
    const a = rnd(2, 5) * pick([1, -1]), x = rnd(-1, 2), b = rnd(-3, 3, [-a * x]), u = a * x + b, k = pick([1, 1, 2, 3]);
    return exo({
      title: 'Dérivée d\'une arctangente en un point', skill: 'Dériver une fonction composée avec arctan',
      statement: r`Soit $f(x) = ${k === 1 ? '' : k}\arctan(${poly([a, b])})$. **Calcule $f'(${x})$.**${IRR}`, answer: qa(k * a, 1 + u * u), placeholder: 'Fraction irréductible',
      hint1: r`$f$ est de la forme $${k === 1 ? '' : k}\arctan(u)$. Quelle est la dérivée de $u$ ?`, hint2: r`$(\arctan u)' = \dfrac{u'}{1 + u^2}$.`,
      solution: r`On pose $u(x) = ${poly([a, b])}$, donc $u'(x) = ${a}$ et $f'(x) = \dfrac{${k * a}}{1 + (${poly([a, b])})^2}$.

En $${x}$, $u(${x}) = ${u}$, donc $f'(${x}) = \dfrac{${k * a}}{1 + ${u * u}} = ${fr(k * a, 1 + u * u)}$.`
    });
  };
  const tangente04 = () => {
    let c, a, m, p; do { c = [pick([0, 1, 1, -1]), rnd(-3, 3), rnd(-5, 5), rnd(-6, 6)]; if (!c[0] && !c[1]) c[1] = 2; a = pick([-2, -1, 1, 2]); m = 3 * c[0] * a * a + 2 * c[1] * a + c[2]; p = G.evalPoly ? G.evalPoly(c, a) - m * a : ((c[0] * a + c[1]) * a + c[2]) * a + c[3] - m * a; } while (!m || !p || Math.abs(p) > 25 || !c[3]);
    const fa = m * a + p, d = c[0] ? [3 * c[0], 2 * c[1], c[2]] : [2 * c[1], c[2]], f = c[0] ? c : c.slice(1);
    return exo({
      title: 'Équation d\'une tangente', skill: 'Écrire l\'équation réduite d\'une tangente', answerType: 'equationDroite',
      statement: r`Soit $f(x) = ${poly(f)}$. **Donne l'équation réduite de la tangente à la courbe au point d'abscisse $${a}$.**

*Écrire par exemple y = 2x - 3.*`, answer: `y = ${poly([m, p])}`, placeholder: 'y = …',
      hint1: r`Il faut deux nombres : $f(${a})$ et $f'(${a})$.`, hint2: r`La tangente en $a$ a pour équation $y = f(a) + f'(a)(x - a)$. Développe ensuite.`,
      solution: r`$f(${a}) = ${fa}$. $f'(x) = ${poly(d)}$, donc $f'(${a}) = ${m}$.

L'équation est $y = ${fa} ${pm(m)}(x ${pm(-a)})$, soit $y = ${poly([m, p])}$.

**Contrôle.** Pour $x = ${a}$, on trouve $y = ${m * a} ${pm(p)} = ${fa}$.`.replace(/([+-]) 1\(/, '$1 (')
    });
  };
  const puissanceFraction04 = () => {
    const [b, q] = pick([[2, 3], [3, 3], [2, 4], [4, 2], [5, 2], [3, 2], [2, 5], [10, 3], [10, 2], [3, 4], [2, 2]]), p = pick([1, 2, 3, 4, 5].filter((x) => G.gcd(x, q) === 1 && b ** x <= 1000)), s = pick([1, 1, -1]), X = b ** q, v = b ** p;
    const [n, d] = s < 0 ? [1, v] : [v, 1];
    return exo({
      title: 'Puissance d\'exposant fractionnaire', skill: 'Utiliser les règles sur les puissances réelles',
      statement: r`**Calcule sans calculatrice $${nb(X)}^{\,${s < 0 ? '-' : ''}${p}/${q}}$.**${IRR}`, answer: qa(n, d), placeholder: 'Un nombre exact',
      hint1: r`Écris $${nb(X)}$ comme une puissance de $${b}$.`, hint2: r`$(a^b)^c = a^{bc}$${s < 0 ? r` et $a^{-n} = \dfrac{1}{a^n}$` : ''}.`,
      solution: r`$${nb(X)} = ${b}^{${q}}$, donc $${nb(X)}^{\,${s < 0 ? '-' : ''}${p}/${q}} = ${b}^{${q} \times (${s < 0 ? '-' : ''}${p}/${q})}$ : l'exposant devient $${s * p}$.

On obtient ${s < 0 ? r`$${b}^{${-p}} = ${fr(1, v)}$` : p === 1 ? `$${b}$` : r`$${b}^{${p}} = ${nb(v)}$`}.

En allométrie, une relation comme $B = a\,M^{3/4}$ demande ce calcul : on prend d'abord la racine, puis la puissance.`
    });
  };
  const continuite04 = () => {
    const c = rnd(-2, 3, [0]), a = rnd(1, 3), b = rnd(-5, 5, [0]), g = a * c * c + b, d = rnd(-6, 6, [0]), n = g - d;
    return exo({
      title: 'Paramètre pour une fonction continue', skill: 'Écrire la continuité en un point de raccord',
      statement: r`Une fonction $f$ est définie par $f(x) = ${poly([a, 0, b])}$ si $x \le ${c}$, et $f(x) = mx ${pm(d)}$ si $x > ${c}$.

**Pour quelle valeur de $m$ la fonction $f$ est-elle continue en $${c}$ ?**${IRR}`, answer: qa(n, c), placeholder: 'Un nombre exact',
      hint1: r`Les deux formules doivent donner la même valeur au point de raccord.`, hint2: r`$f(${c})$ se calcule avec la première formule. La limite à droite se calcule avec la seconde.`,
      solution: r`$f(${c}) = ${g}$, et c'est aussi la limite à gauche.

La limite à droite est $${co(c)}m ${pm(d)}$. $f$ est continue en $${c}$ si et seulement si $${co(c)}m ${pm(d)} = ${g}$, donc $m = ${fr(n, c)}$.`
    });
  };
  const figureSolutions04 = () => {
    let y; do { y = suite(8, () => rnd(-3, 4)); } while (y.some((v, i) => (i && v === y[i - 1])) || y.slice(1, 7).filter((v, i) => (v - y[i]) * (y[i + 2] - v) < 0).length < 2);
    const m = rnd(-2, 3); let N = 0; y.forEach((v, i) => { if (v === m) N++; if (i && (v - m) * (y[i - 1] - m) < 0) N++; });
    const g = repere(-1, 6, -3, 4, 36), X = (i) => i - 1, fig = svg(g.w, g.h, `Courbe de f sur l'intervalle de -1 à 6 : ligne brisée joignant les points ${y.map((v, i) => `(${X(i)} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(X(i)), g.Y(v)])) + y.map((v, i) => dot(g.X(X(i)), g.Y(v), BLUE, 3.5)).join(''));
    return exo({
      title: 'Nombre de solutions lu sur une courbe', skill: 'Lire des antécédents sur un graphique',
      statement: r`Voici la courbe d'une fonction $f$ continue sur $[-1 ; 6]$.${fig}**Combien l'équation $f(x) = ${m}$ a-t-elle de solutions ?**`, answer: String(N), placeholder: 'Un entier',
      hint1: r`Trace mentalement la droite horizontale d'équation $y = ${m}$.`, hint2: r`Chaque point commun entre la courbe et cette droite donne une solution. N'oublie pas les extrémités de la courbe.`,
      solution: r`On compte les points de la courbe d'ordonnée $${m}$ :

${y.map((v, i) => (v === m ? r`• au point d'abscisse $${X(i)}$` : '')).concat(y.map((v, i) => (i && (v - m) * (y[i - 1] - m) < 0 ? r`• entre $x = ${X(i - 1)}$ et $x = ${X(i)}$, où $f$ passe de $${y[i - 1]}$ à $${v}$` : ''))).filter(Boolean).join(' ;\n') || r`aucun : la courbe ne coupe pas la droite $y = ${m}$`}.

${N ? r`L'équation a donc $${N}$ solution${N > 1 ? 's' : ''}. Entre deux points situés de part et d'autre de la droite, le théorème des valeurs intermédiaires garantit un passage, car $f$ est continue.` : 'L\'équation n\'a donc aucune solution.'}`
    });
  };
  const dichotomie04 = () => {
    const k = rnd(2, 30, [4, 9, 16, 25]), b = [4, 8].find((x) => x * x > k && x >= 4), n = 3, L2 = [0, b]; let g = 0, d = b; const etapes = [];
    for (let i = 0; i < n; i++) { const m = (g + d) / 2, v = m * m - k; etapes.push([m, v]); if (v < 0) g = m; else d = m; }
    if (etapes.some((e) => e[1] === 0)) return dichotomie04();
    const quoi = pick(['g', 'd']), rep = quoi === 'g' ? g : d;
    return exo({
      title: 'Programme : suivre une dichotomie', skill: 'Exécuter la méthode de dichotomie',
      statement: `Ce programme approche la solution positive de $x^2 = ${k}$.${code(['def f(x):', `    return x * x - ${k}`, '', 'def dicho(g, d, n):', '    for i in range(n):', '        m = (g + d) / 2', '        if f(m) < 0:', '            g = m', '        else:', '            d = m', `    return ${quoi}`])}**Que renvoie \`dicho(0, ${b}, ${n})\` ?**${DEC}`, answer: txt(rep), placeholder: 'Un nombre décimal',
      hint1: `La boucle est exécutée ${n} fois. Note à chaque tour m, le signe de f(m), puis les nouvelles valeurs de g et d.`, hint2: r`$f$ est croissante sur $[0 ; ${b}]$. Si $f(m) < 0$, la solution est à droite de $m$ : c'est g qui change.`,
      solution: r`Au départ, $g = 0$ et $d = ${b}$.

${(() => { let a = 0, c = b; return etapes.map(([m, v], i) => { if (v < 0) a = m; else c = m; return r`• Tour ${i + 1} : $m = ${nb(m)}$, $f(m) = ${nb(v)}$, donc ${v < 0 ? 'g' : 'd'} change. L'intervalle devient $[${nb(a)} ; ${nb(c)}]$`; }).join(' ;\n'); })()}.

Le programme renvoie ${quoi}, c'est-à-dire $${nb(rep)}$. La solution est dans un intervalle de longueur $\dfrac{${b}}{2^{${n}}} = ${nb(b / 8)}$.`
    });
  };
  const pic04 = () => {
    const tau = rnd(2, 8), forme = pick(['tau', 'k']), n = pick([1, 1, 2]), a = rnd(2, 9), num = forme === 'k' ? pick([[1, 2], [1, 4], [1, 5], [2, 5], [2, 3]]) : [1, tau], T0 = n * num[1] / num[0], [tn, td] = G.simplifyFraction(n * num[1], num[0]);
    return exo({
      title: 'Instant du pic de concentration', skill: 'Trouver un maximum avec le signe de la dérivée',
      statement: r`Après une prise orale, la concentration d'un médicament (en mg/L), au bout de $t$ heures, est modélisée par $C(t) = ${a}t${n === 2 ? '^2' : ''}\,e^{-${num[0] === 1 && num[1] === 1 ? '' : `${num[0] === 1 ? '' : num[0]}t/${num[1]}`}}$, pour $t \ge 0$.

**Au bout de combien d'heures est-elle maximale ?**${IRR}`, answer: qa(tn, td), placeholder: 'Durée en heures',
      hint1: r`Dérive le produit, puis mets l'exponentielle en facteur : elle est toujours positive.`, hint2: r`$C'(t) = ${a}${n === 2 ? 't' : ''}\left(${n} - ${fr(num[0], num[1])}t\right)e^{-${num[0] === 1 ? '' : num[0]}t/${num[1]}}$. Cherche son signe.`,
      solution: r`On dérive un produit : $C'(t) = ${a * n}${n === 2 ? 't' : ''}\,e^{-kt} - ${a}k\,t${n === 2 ? '^2' : ''}\,e^{-kt} = ${a}${n === 2 ? 't' : ''}\,(${n} - kt)\,e^{-kt}$, avec $k = ${fr(num[0], num[1])}$.

L'exponentielle est strictement positive, donc $C'(t)$ a le signe de $${n} - kt$ pour $t > 0$ : positif avant $t = \dfrac{${n}}{k}$, négatif après.

$C$ est croissante puis décroissante : le maximum est atteint pour $t = \dfrac{${n}}{k} = ${fr(tn, td)}$ h.${n * num[1] % num[0] === 0 ? '' : ` Soit environ $${nb(Math.round(T0 * 100) / 100)}$ h.`}`
    });
  };
  const equivalentDL04 = (tier) => {
    const a = rnd(2, 6), c = [
      { f: r`e^{${a}x} - 1 - ${a}x`, n: a * a, d: 2, p: 2, g: r`$e^{${a}x} = 1 + ${a}x + \dfrac{${a * a}x^2}{2} + o(x^2)$` },
      { f: r`\cos(${a}x) - 1`, n: -a * a, d: 2, p: 2, g: r`$\cos(${a}x) = 1 - \dfrac{${a * a}x^2}{2} + o(x^2)$` },
      { f: r`\ln(1 + ${a}x) - ${a}x`, n: -a * a, d: 2, p: 2, g: r`$\ln(1 + ${a}x) = ${a}x - \dfrac{${a * a}x^2}{2} + o(x^2)$` },
      { f: r`\sin(${a}x) - ${a}x`, n: -(a ** 3), d: 6, p: 3, g: r`$\sin(${a}x) = ${a}x - \dfrac{${a ** 3}x^3}{6} + o(x^3)$` },
      { f: r`\sqrt{1 + ${2 * a}x} - 1 - ${a}x`, n: -a * a, d: 2, p: 2, g: r`$\sqrt{1 + ${2 * a}x} = 1 + ${a}x - \dfrac{${4 * a * a}x^2}{8} + o(x^2)$` }
    ], dur = [
      { f: r`e^x - 1 - \sin x - \dfrac{x^2}{2}`, n: 1, d: 3, p: 3, g: r`$e^x = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + o(x^3)$ et $\sin x = x - \dfrac{x^3}{6} + o(x^3)$` },
      { f: r`x\cos(${a}x) - \sin x`, n: 1 - 3 * a * a, d: 6, p: 3, g: r`$x\cos(${a}x) = x - \dfrac{${a * a}x^3}{2} + o(x^3)$ et $\sin x = x - \dfrac{x^3}{6} + o(x^3)$` },
      { f: r`\ln(1 + ${a}x) - ${a}\sin x`, n: -a * a, d: 2, p: 2, g: r`$\ln(1 + ${a}x) = ${a}x - \dfrac{${a * a}x^2}{2} + o(x^2)$ et $${a}\sin x = ${a}x + o(x^2)$` },
      { f: r`e^{${a}x} - \cos(${a}x) - ${a}x`, n: a * a, d: 1, p: 2, g: r`$e^{${a}x} = 1 + ${a}x + \dfrac{${a * a}x^2}{2} + o(x^2)$ et $\cos(${a}x) = 1 - \dfrac{${a * a}x^2}{2} + o(x^2)$` }
    ], q = pick(tier === 4 ? dur : c);
    return exo({
      title: 'Équivalent en 0 par développement limité', skill: 'Trouver le premier terme non nul',
      statement: r`Quand $x \to 0$, $f(x) = ${q.f}$ est équivalente à $c\,x^p$.

**Donne le couple $(c ; p)$.**

*Écrire $c$ sous forme d'entier ou de fraction irréductible, par exemple (-1/2 ; 3).*`, answer: `(${qa(q.n, q.d)} ; ${q.p})`, placeholder: '(c ; p)',
      hint1: r`Écris les développements limités usuels en $0$. À quel ordre faut-il aller pour ne pas tout perdre ?`, hint2: r`Le premier terme non nul du développement limité donne l'équivalent. Ici, l'ordre $${q.p}$ suffit.`,
      solution: r`${q.g}.

Les termes de degré inférieur à $${q.p}$ se compensent. Il reste $f(x) = ${fr(q.n, q.d)}\,x^${q.p} + o(x^${q.p})$, donc $f(x) \sim ${fr(q.n, q.d)}\,x^${q.p}$.

On ne peut pas obtenir ce résultat en soustrayant des équivalents : il faut passer par les développements limités.`.replace(/(\$|= |sim )1\\,x/g, '$1x').replace(/-1\\,x/g, '-x')
    });
  };
  const puissanceX04 = (tier) => {
    const a = rnd(1, 4), b = rnd(-3, 5, [0]), c = tier === 4 ? rnd(2, 5) : 1, n = c * (a + b);
    if (!n) return puissanceX04(tier);
    return exo({
      title: 'Dériver une puissance d\'exposant variable', skill: 'Écrire u^v sous forme exponentielle',
      statement: r`Pour $x > 0$, on pose $f(x) = ${c === 1 ? 'x' : `(x^${c})`}^{${poly([a, b])}}$. **Calcule $f'(1)$.**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`La règle $(x^n)' = nx^{n-1}$ ne s'applique pas ici : l'exposant dépend de $x$.`, hint2: r`$f(x) = e^{(${poly([a, b])})\ln(${c === 1 ? 'x' : `x^${c}`})}$. Dérive l'exposant avec la formule du produit.`,
      solution: r`$f(x) = e^{g(x)}$ avec $g(x) = ${c === 1 ? '' : `${c}(`}${c === 1 ? `(${poly([a, b])})` : poly([a, b])}${c === 1 ? '' : ')'}\ln x$${c === 1 ? '' : r`, car $\ln(x^${c}) = ${c}\ln x$`}.

$g'(x) = ${co(a * c)}\ln x + \dfrac{${c === 1 ? poly([a, b]) : `${c}(${poly([a, b])})`}}{x}$, et $f'(x) = g'(x)f(x)$.

En $1$ : $\ln 1 = 0$, donc $f(1) = 1$ et $g'(1) = ${c === 1 ? '' : r`${c} \times `.replace('${c}', c)}${c === 1 ? `${a} ${pm(b)}` : `(${a} ${pm(b)})`} = ${n}$. Ainsi $f'(1) = ${n}$.`
    });
  };
  const raccordC1_04 = (tier) => {
    const c = pick([-2, -1, 1, 2, 3]), a = pick([1, 1, 2, -1]), b = rnd(-3, 4), d = rnd(-4, 4), m = 2 * a * c + b, p = a * c * c + b * c + d - m * c;
    if (!m) return raccordC1_04(tier);
    return exo({
      title: 'Raccorder une droite sans angle', skill: 'Écrire la continuité et la dérivabilité en un point',
      statement: r`Une fonction $f$ est définie par $f(x) = ${poly([a, b, d])}$ si $x \le ${c}$, et $f(x) = mx + p$ si $x > ${c}$. Elle est continue **et dérivable** en $${c}$.

**Donne le couple $(m ; p)$.**${COUPLE}`, answer: `(${m} ; ${p})`, placeholder: '(m ; p)',
      hint1: r`Il y a deux conditions : une sur les valeurs, une sur les dérivées.`, hint2: r`La dérivée à droite vaut $m$. Commence par elle.`,
      solution: r`**Dérivabilité.** À gauche, la dérivée de $${poly([a, b, d])}$ est $${poly([2 * a, b])}$, qui vaut $${m}$ en $${c}$. À droite, elle vaut $m$. Donc $m = ${m}$.

**Continuité.** $f(${c}) = ${a * c * c + b * c + d}$ doit être égal à $${c === 1 ? '' : par(c) + r` \times `}m + p$, donc $p = ${a * c * c + b * c + d} ${pm(-m * c)} = ${p}$.

La droite $y = ${poly([m, p])}$ est la tangente à la parabole au point d'abscisse $${c}$.`
    });
  };
  const troisSolutions04 = () => {
    const a = pick([1, 1, 2]), k = rnd(-4, 5), s = pick([1, -1]), f = [s, 0, -3 * s * a * a, k], M = k + 2 * a ** 3, m = k - 2 * a ** 3;
    return exo({
      title: 'Nombre de solutions selon un paramètre', skill: 'Lire un tableau de variations avec un paramètre', answerType: 'intervalle',
      statement: r`Soit $f(x) = ${poly(f)}$. **Pour quelles valeurs de $m$ l'équation $f(x) = m$ a-t-elle exactement trois solutions réelles ?**

*Écrire un intervalle, par exemple ]-1 ; 4[.*`, answer: `]${m} ; ${M}[`, placeholder: 'Un intervalle',
      hint1: r`Étudie les variations de $f$ : cherche les zéros de $f'$.`, hint2: r`$f'(x) = ${poly([3 * s, 0, -3 * s * a * a])}$ s'annule en $${-a}$ et en $${a}$. Calcule les deux extremums.`,
      solution: r`$f'(x) = ${poly([3 * s, 0, -3 * s * a * a])} = ${3 * s}(x - ${a})(x + ${a})$ s'annule en $${-a}$ et $${a}$.

$f$ est ${s > 0 ? 'croissante, puis décroissante, puis croissante' : 'décroissante, puis croissante, puis décroissante'}. Ses extremums sont $f(${-a}) = ${s > 0 ? M : m}$ et $f(${a}) = ${s > 0 ? m : M}$, et ses limites sont infinies, de signes opposés.

Sur chacun des trois intervalles, $f$ est continue et strictement monotone. $m$ y a un antécédent dans les trois cas si et seulement si $${m} < m < ${M}$.

Pour $m = ${m}$ ou $m = ${M}$, il n'y a que deux solutions : l'intervalle est ouvert.`
    });
  };
  const maxDifference04 = () => {
    const A = 4 * rnd(1, 15), k = pick([[1, 3], [1, 5], [1, 7], [1, 9]]), u = `t/${k[1]}`, quoi = 'max';
    return exo({
      title: 'Maximum d\'une différence d\'exponentielles', skill: 'Changer d\'inconnue pour trouver un maximum',
      statement: r`Un médicament passe de l'intestin au sang, puis est éliminé. Sa concentration (en $\mu$g/L) est $C(t) = ${A}\left(e^{-${u}} - e^{-2${u}}\right)$ pour $t \ge 0$.

${quoi === 'max' ? '**Quelle est la concentration maximale ?**' : r`Le maximum est atteint pour $t = ${k[1]}\ln q$. **Donne le nombre $q$.**`}`, answer: quoi === 'max' ? String(A / 4) : '2', placeholder: 'Un nombre entier',
      hint1: r`Pose $x = e^{-${u}}$. Comment s'écrit $C$ en fonction de $x$ ?`, hint2: r`$C = ${A}(x - x^2)$, avec $x \in \,]0 ; 1]$. C'est un trinôme : où est son maximum ?`,
      solution: r`On pose $x = e^{-${u}}$. Alors $e^{-2${u}} = x^2$ et $C = ${A}(x - x^2) = ${A}\left(\dfrac{1}{4} - \left(x - \dfrac{1}{2}\right)^2\right)$.

Quand $t$ parcourt $[0 ; +\infty[$, $x$ parcourt $]0 ; 1]$, qui contient $\dfrac{1}{2}$. Le maximum est donc $\dfrac{${A}}{4} = ${A / 4}$ $\mu$g/L.

Il est atteint quand $e^{-${u}} = \dfrac{1}{2}$, c'est-à-dire pour $t = ${k[1]}\ln 2$ heures.`
    });
  };
  const VRAI04 = [
    [r`Si $f$ est dérivable en $a$, alors $f$ est continue en $a$.`, r`Le taux d'accroissement a une limite finie, donc $f(a + h) - f(a) \to 0$.`],
    [r`Si $f$ est continue sur $[0 ; 1]$ avec $f(0) = -1$ et $f(1) = 2$, l'équation $f(x) = 0$ a au moins une solution dans $[0 ; 1]$.`, r`C'est le théorème des valeurs intermédiaires.`],
    [r`Une fonction continue sur un segment $[a ; b]$ est bornée.`, r`Elle est bornée et elle atteint ses bornes : c'est un théorème du cours.`],
    [r`Si $|f'(x)| \le 2$ pour tout réel $x$, alors $|f(5) - f(3)| \le 4$.`, r`Accroissements finis : $|f(5) - f(3)| \le 2 \times |5 - 3|$.`],
    [r`Quand $x \to 0$, $\ln(1 + x) \sim x$.`, r`$\dfrac{\ln(1 + x)}{x} \to 1$ : c'est le nombre dérivé de $\ln(1 + x)$ en $0$.`],
    [r`Si $f$ est dérivable sur $\mathbb{R}$ et paire, alors $f'(0) = 0$.`, r`En dérivant $f(-x) = f(x)$, on obtient $-f'(-x) = f'(x)$. En $0$, cela donne $f'(0) = 0$.`]
  ];
  const FAUX04 = [
    [r`Si $f$ est continue en $a$, alors $f$ est dérivable en $a$.`, r`$x \mapsto |x|$ est continue en $0$, mais n'y est pas dérivable.`],
    [r`Si $f'(a) = 0$, alors $f$ a un extremum local en $a$.`, r`Pour $f(x) = x^3$, $f'(0) = 0$, mais $f$ est strictement croissante.`],
    [r`Si $f$ est continue sur $[0 ; 1]$ avec $f(0) = -1$ et $f(1) = 2$, l'équation $f(x) = 0$ a une unique solution dans $[0 ; 1]$.`, r`Le théorème donne l'existence. Pour l'unicité, il faut par exemple la stricte monotonie.`],
    [r`Si $f'(x) > 0$ pour tout $x \neq 0$, alors $f$ est croissante sur $\mathbb{R}^*$.`, r`$\mathbb{R}^*$ n'est pas un intervalle. Pour $f(x) = -\dfrac{1}{x}$, $f' > 0$, mais $f(-1) = 1 > f(1) = -1$.`],
    [r`Quand $x \to 0$, comme $e^x \sim 1$ et $\cos x \sim 1$, on a $e^x - \cos x \sim 0$.`, r`On ne soustrait pas des équivalents. Avec les développements limités, $e^x - \cos x \sim x$.`],
    [r`Pour tout réel $x$, $\arctan(\tan x) = x$.`, r`$\arctan$ prend ses valeurs dans $\left]-\dfrac{\pi}{2} ; \dfrac{\pi}{2}\right[$ : $\arctan(\tan\pi) = 0$.`]
  ];
  const juger04 = () => juger({
    titre: 'Continuité et dérivée : juger des affirmations', competence: 'Vérifier les hypothèses d\'un théorème', sujet: r`$f$ est une fonction définie sur l'ensemble indiqué, à valeurs réelles.`,
    vrais: VRAI04, faux: FAUX04, indice: 'Relie chaque affirmation à un théorème, puis vérifie si toutes ses hypothèses sont là.', indice2: r`Teste avec $|x|$, $x^3$ et $-\dfrac{1}{x}$.`
  });
  const ordre04 = () => pick([
    () => preuve({
      titre: 'de Rolle aux accroissements finis', sujet: r`$f$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$. On note $p = \dfrac{f(b) - f(a)}{b - a}$ la pente de la corde. On veut trouver $c \in \,]a ; b[$ tel que $f'(c) = p$.`,
      etapes: [
        r`On retranche la corde : on pose $g(x) = f(x) - f(a) - p(x - a)$ sur $[a ; b]$.`,
        r`Cette fonction $g$ est continue sur $[a ; b]$ et dérivable sur $]a ; b[$, comme $f$. De plus, $g(a) = 0$ et $g(b) = 0$.`,
        r`Toutes les hypothèses du théorème de Rolle sont vérifiées : il existe $c \in \,]a ; b[$ tel que $g'(c) = 0$.`,
        r`Or $g'(x) = f'(x) - p$. En $x = c$, on obtient $f'(c) - p = 0$, donc $f'(c) = p$.`
      ],
      retenir: r`On se ramène à un théorème connu grâce à une fonction auxiliaire. L'égalité $g(b) = 0$ vient du choix de $p$.`
    }),
    () => {
      const [k, c] = pick([[1, 1], [2, 1], [3, 2], [1, 3], [2, 5], [1, 4]]), h = [1, 2].find((x) => x ** 3 + k * x - c > 0);
      return preuve({
        titre: 'une unique solution', sujet: r`Soit $f(x) = x^3 + ${co(k)}x - ${c}$. On veut démontrer que l'équation $f(x) = 0$ a une unique solution réelle $\alpha$, et que $0 < \alpha < ${h}$.`,
        etapes: [
          r`$f$ est un polynôme, donc elle est dérivable, et $f'(x) = 3x^2 + ${k}$.`,
          r`Cette dérivée est strictement positive, donc $f$ est strictement croissante sur $\mathbb{R}$ : l'équation a **au plus** une solution.`,
          r`Il reste à montrer qu'il y en a une. On calcule $f(0) = ${-c} < 0$ et $f(${h}) = ${h ** 3 + k * h - c} > 0$.`,
          r`$f$ est continue et change de signe entre ces deux points : le théorème des valeurs intermédiaires donne $\alpha \in \,]0 ; ${h}[$ tel que $f(\alpha) = 0$.`,
          r`Ces deux parties réunies prouvent que $\alpha$ existe et qu'il est unique.`
        ],
        retenir: r`Unicité : stricte monotonie. Existence : continuité et changement de signe. Il faut les deux.`
      });
    },
    () => preuve({
      titre: 'une dérivée positive et une fonction croissante', sujet: r`$f$ est dérivable sur un intervalle $I$, avec $f'(t) \ge 0$ pour tout $t \in I$. On veut démontrer que $f$ est croissante sur $I$.`,
      etapes: [
        r`On prend deux réels $x < y$ de $I$, et on veut comparer $f(x)$ et $f(y)$.`,
        r`Comme $I$ est un intervalle, il contient tout le segment $[x ; y]$ : $f$ y est continue, et elle est dérivable sur $]x ; y[$.`,
        r`On peut donc appliquer l'égalité des accroissements finis : il existe $c \in \,]x ; y[$ tel que $f(y) - f(x) = f'(c)(y - x)$.`,
        r`Dans ce produit, $f'(c) \ge 0$ et $y - x > 0$, donc $f(y) - f(x) \ge 0$.`,
        r`On a montré que $x < y$ entraîne $f(x) \le f(y)$ : $f$ est croissante sur $I$.`
      ],
      retenir: r`L'hypothèse « intervalle » sert dès la deuxième étape. Sans elle, $-\dfrac{1}{x}$ sur $\mathbb{R}^*$ est un contre-exemple.`
    })
  ])();
  const erreurDerivee04 = () => {
    const a = rnd(2, 6), b = rnd(-7, 7, [0]), c = rnd(2, 4) * pick([1, -1]), faux = pick([2, 3, 4]);
    const p = a * c, q = a + b * c, d1 = faux === 2 ? [0, a + b] : [p, q], d2 = d1; let z = [-d2[1], d2[0]]; const E = `e^{${co(c)}x}`;
    if (!q || a + b === 0) return erreurDerivee04();
    const l2 = faux === 2 ? r`$f'(x) = ${a}${E} + (${poly([a, b])})${E}$` : r`$f'(x) = ${a}${E} + (${poly([a, b])}) \times (${c}${E})$`;
    const q3 = faux === 2 ? [a, a + b] : faux === 3 ? [p, a - b * c] : [p, q], zero = faux === 4 ? [q3[1], q3[0]] : [-q3[1], q3[0]];
    if (!q3[1]) return erreurDerivee04();
    return G._errorQuestion({
      sujet: 'dériver un produit avec une exponentielle', competence: 'Contrôler une dérivée et ses zéros',
      intro: r`Un étudiant étudie $f(x) = (${poly([a, b])})\,${E}$ et cherche où $f'$ s'annule.`,
      lignes: [r`$f = uv$ avec $u(x) = ${poly([a, b])}$ et $v(x) = ${E}$, donc $u'(x) = ${a}$.`, l2, r`$f'(x) = (${poly(q3)})\,${E}$`, r`$f'(x) = 0$ si et seulement si $x = ${fr(...zero)}$.`],
      fausse: faux, pourquoi: { 2: r`La dérivée de $${E}$ est $${c}${E}$ : il manque le facteur $${c}$.`, 3: r`En mettant $${E}$ en facteur, on trouve $${a} ${pm(c)}(${poly([a, b])}) = ${poly([p, q])}$.`, 4: r`$${poly([p, q])} = 0$ donne $x = ${fr(-q, p)}$ : il y a une erreur de signe.` }[faux],
      correction: r`$f'(x) = ${a}${E} ${pm(c)}(${poly([a, b])})${E} = (${poly([p, q])})${E}$. L'exponentielle ne s'annule pas, donc $f'(x) = 0$ si et seulement si $x = ${fr(-q, p)}$.`,
      indice: r`Refais le calcul sans regarder les lignes, puis compare.`, indice2: r`$(uv)' = u'v + uv'$ et $(e^{cx})' = c\,e^{cx}$.`
    }, 'veto-04', 3);
  };

  // ===================================================================== veto-05 : primitives et intégrales
  const primitiveCondition05 = () => {
    const n = pick([1, 2]), a = rnd(1, 3) * (n + 1) * pick([1, -1]), b = rnd(-6, 6), x0 = rnd(-1, 2), y0 = rnd(-5, 8), x1 = rnd(x0 + 1, 4), f = n === 2 ? [a, 0, b] : [a, b], P = (x) => a / (n + 1) * x ** (n + 1) + b * x, C = y0 - P(x0), v = P(x1) + C;
    const F0 = n === 2 ? [a / 3, 0, b, 0] : [a / 2, b, 0];
    return exo({
      title: 'Primitive avec une condition', skill: 'Trouver la constante d\'une primitive',
      statement: r`$F$ est la primitive de $f(x) = ${poly(f)}$ sur $\mathbb{R}$ telle que $F(${x0}) = ${y0}$. **Calcule $F(${x1})$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Écris toutes les primitives de $f$ : elles contiennent une constante $C$.`, hint2: r`La condition $F(${x0}) = ${y0}$ donne $C$. Remplace ensuite $x$ par $${x1}$.`,
      solution: r`Les primitives de $f$ sont $F(x) = ${poly(F0)} + C$.

La condition $F(${x0}) = ${y0}$ s'écrit $${P(x0)} + C = ${y0}$, donc $C = ${C}$.

Ainsi $F(${x1}) = ${P(x1)} ${pm(C)} = ${v}$.${''}

**Autre méthode.** $F(${x1}) = F(${x0}) + \displaystyle\int_{${x0}}^{${x1}} f(t)\,dt$ : la constante n'est alors pas nécessaire.`.replace(/ \+ 0 =/, ' =')
    });
  };
  const chasles05 = () => {
    const a = rnd(-3, 1, [0]), b = a + rnd(2, 4), c = b + rnd(2, 5), I = rnd(-6, 9, [0]), J = rnd(-6, 9, [0, I]), k = rnd(2, 4), m = rnd(-3, 3, [0]), t = pick([0, 1, 2]);
    const int = (p, q, f = 'f(t)') => r`\displaystyle\int_{${p}}^{${q}} ${f}\,dt`;
    const [q, v, s] = [
      [int(b, c), J - I, r`$${int(a, c)} = ${int(a, b)} + ${int(b, c)}$, donc l'intégrale cherchée vaut $${J} ${pm(-I)} = ${J - I}$.`],
      [int(a, c, `(${k}f(t) ${pm(m)})`), k * J + m * (c - a), r`Par linéarité, l'intégrale vaut $${k} \times ${par(J)} ${pm(m)} \times (${c} ${pm(-a)}) = ${k * J} ${pm(m * (c - a))} = ${k * J + m * (c - a)}$. L'intégrale de la constante $${m}$ est $${m}$ multiplié par la longueur de l'intervalle.`],
      [int(c, b), I - J, r`D'abord, $${int(b, c)} = ${J} ${pm(-I)} = ${J - I}$ d'après la relation de Chasles. Quand on échange les bornes, l'intégrale change de signe : le résultat est $${I - J}$.`]
    ][t];
    return exo({
      title: 'Chasles et linéarité', skill: 'Utiliser les propriétés de l\'intégrale',
      statement: r`$f$ est une fonction continue sur $\mathbb{R}$ telle que $${int(a, b)} = ${I}$ et $${int(a, c)} = ${J}$.

**Calcule $${q}$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: t === 1 ? r`Coupe l'intégrale d'une somme en deux intégrales.` : r`Place les trois bornes $${a}$, $${b}$ et $${c}$ sur un axe.`, hint2: t === 1 ? r`$${int(a, c, m)} = ${m} \times (${c} ${pm(-a)})$.` : r`Relation de Chasles : $\int_p^r f = \int_p^q f + \int_q^r f$.${t === 2 ? r` Et $\int_p^q f = -\int_q^p f$.` : ''}`, solution: s.replace(/\(([-\d]+) \+ 0\)/, '$1')
    });
  };
  const parite05 = (tier) => {
    const a = rnd(1, 3), I = rnd(1, 9), imp = pick([r`t^3\cos t`, r`\dfrac{t}{1 + t^2}`, r`t\,e^{-t^2}`, r`\sin(t^3)`]), k = rnd(2, 5), c = rnd(1, 4);
    const direct = tier === 1, poly3 = [rnd(1, 9), 3 * rnd(1, 3), rnd(-9, 9, [0]), rnd(1, 5)], v2 = 2 * (poly3[1] / 3 * a ** 3 + poly3[3] * a);
    if (direct) return exo({
      title: 'Intégrale et parité', skill: 'Utiliser la symétrie d\'une fonction',
      statement: r`Calcule $I = \displaystyle\int_{-${a}}^{${a}} (${poly(poly3, 't')})\,dt$.`, answer: String(v2), placeholder: 'Un entier',
      hint1: r`L'intervalle est symétrique par rapport à $0$. Sépare les puissances impaires et les puissances paires de $t$.`, hint2: r`Sur $[-a ; a]$, l'intégrale d'une fonction impaire est nulle. Celle d'une fonction paire est le double de l'intégrale sur $[0 ; a]$.`,
      solution: r`Les termes $${poly([poly3[0], 0, 0, 0], 't')}$ et $${poly([poly3[2], 0], 't')}$ sont impairs : leur intégrale sur $[-${a} ; ${a}]$ est nulle.

Il reste la partie paire : $I = 2\displaystyle\int_0^{${a}} (${poly([poly3[1], 0, poly3[3]], 't')})\,dt = 2\left[${poly([poly3[1] / 3, 0, poly3[3], 0], 't')}\right]_0^{${a}} = 2 \times ${v2 / 2} = ${v2}$.`
    });
    const v = 2 * k * I + 2 * a * c;
    return exo({
      title: 'Intégrale et parité', skill: 'Utiliser la symétrie d\'une fonction',
      statement: r`$g$ est une fonction continue et **paire** telle que $\displaystyle\int_0^{${a}} g(t)\,dt = ${I}$.

**Calcule $\displaystyle\int_{-${a}}^{${a}} \left(${k}g(t) + ${imp} + ${c}\right)dt$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Coupe l'intégrale en trois. Un des trois termes a une intégrale nulle : lequel ?`, hint2: r`$t \mapsto ${imp}$ est impaire.`,
      solution: r`• $g$ est paire : $\displaystyle\int_{-${a}}^{${a}} g(t)\,dt = 2 \times ${I} = ${2 * I}$.
• $t \mapsto ${imp}$ est impaire et l'intervalle est symétrique : son intégrale est nulle. Inutile de chercher une primitive.
• L'intégrale de la constante $${c}$ vaut $${c} \times ${2 * a} = ${2 * a * c}$.

Le total est $${k} \times ${2 * I} + ${2 * a * c} = ${v}$.`
    });
  };
  const deriverIntegrale05 = (tier) => {
    const k = rnd(1, 4), n = pick([1, 2]), c = rnd(1, 3), a = rnd(0, 1), carre = tier >= 3, x = carre ? c * c : c;
    const f = pick([{ t: (z) => r`\dfrac{${k}}{1 + ${z}^2}`, n: k, d: 1 + x * x }, { t: (z) => r`\dfrac{${z}}{${z} + ${k}}`, n: x, d: x + k }, { t: (z) => r`\sqrt{${z}^2 + ${2 * x + 1}}`, n: x + 1, d: 1 }]), [N, D] = carre ? [2 * c * f.n, f.d] : [f.n, f.d];
    return exo({
      title: 'Dériver une fonction définie par une intégrale', skill: 'Appliquer le théorème fondamental de l\'analyse',
      statement: r`Pour $x \ge 0$, on pose $F(x) = \displaystyle\int_{${a}}^{${carre ? 'x^2' : 'x'}} ${f.t('t')}\,dt$. **Calcule $F'(${c})$.**${IRR}`, answer: qa(N, D), placeholder: 'Fraction irréductible',
      hint1: carre ? r`Pose $G(x) = \displaystyle\int_{${a}}^{x} ${f.t('t')}\,dt$. Alors $F(x) = G(x^2)$.` : r`Il est inutile de calculer l'intégrale.`, hint2: carre ? r`$F'(x) = 2x\,G'(x^2)$, et $G'$ est la fonction qui est sous l'intégrale.` : r`Si $f$ est continue, $x \mapsto \displaystyle\int_a^x f(t)\,dt$ a pour dérivée $f$.`,
      solution: r`La fonction $f : t \mapsto ${f.t('t')}$ est continue sur $[0 ; +\infty[$. D'après le théorème fondamental, $x \mapsto \displaystyle\int_{${a}}^x f(t)\,dt$ a pour dérivée $f$.

${carre ? r`Ici, la borne est $x^2$ : c'est une fonction composée, donc $F'(x) = 2x\,f(x^2)$.

$F'(${c}) = ${2 * c} \times f(${c * c}) = ${2 * c} \times ${fr(f.n, f.d)} = ${fr(N, D)}$.` : r`Donc $F'(${c}) = f(${c}) = ${fr(N, D)}$.

La borne $${a}$ ne joue aucun rôle : la changer ajoute une constante à $F$.`}`
    });
  };
  const aireFigure05 = () => {
    let y; do { y = suite(7, () => rnd(-3, 4)); } while (y.filter((v) => v < 0).length < 2 || y.filter((v) => v > 0).length < 2 || y.some((v, i) => i && v * y[i - 1] < 0 && v !== -y[i - 1]));
    const t = suite(6, (i) => (y[i] + y[i + 1]) / 2), I = total(t), g = repere(0, 6, -3, 4, 40, 34);
    const fig = svg(g.w, g.h, `Courbe de f sur l'intervalle de 0 à 6 : ligne brisée joignant les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(i), g.Y(v)])) + y.map((v, i) => dot(g.X(i), g.Y(v), BLUE, 3.5)).join(''));
    const pos = total(t.filter((x) => x > 0)), neg = total(t.filter((x) => x < 0));
    return exo({
      title: 'Lire une intégrale sur une courbe', skill: 'Interpréter une intégrale comme une aire algébrique',
      statement: r`Voici la courbe d'une fonction $f$, affine par morceaux.${fig}**Calcule $\displaystyle\int_0^6 f(t)\,dt$.**${DEC}`, answer: txt(I), placeholder: 'Un nombre',
      hint1: r`Découpe en bandes de largeur $1$ : ce sont des triangles et des trapèzes.`, hint2: r`Une aire située sous l'axe des abscisses compte négativement. Sur une bande, l'intégrale est la moyenne des deux hauteurs.`,
      solution: r`Sur chaque bande de largeur $1$, l'intégrale vaut $\dfrac{f(k) + f(k + 1)}{2}$ :

${t.map((v, i) => r`• de $${i}$ à $${i + 1}$ : $${nb(v)}$`).join(' ;\n')}.

La partie au-dessus de l'axe donne $${nb(pos)}$ et la partie en dessous $${nb(neg)}$. Donc $\displaystyle\int_0^6 f(t)\,dt = ${nb(pos)} ${pm(neg)} = ${nb(I)}$.${neg === 0 ? '' : r`

L'aire totale coloriée serait $${nb(pos - neg)}$ : ce n'est pas la même chose que l'intégrale.`}`.replace(/ \+ 0 =/, ' =')
    });
  };
  const trapezes05 = () => {
    const T = [0]; while (T.length < 5) T.push(T[T.length - 1] + pick([1, 1, 2, 2, 4])); const pic = rnd(4, 9) * 2, C = [0, rnd(2, pic / 2) * 2 - 2, pic, rnd(1, pic / 2 - 1) * 2, pick([0, 2])]; C[4] = Math.min(C[4], C[3]);
    const p = suite(4, (i) => (C[i] + C[i + 1]) / 2 * (T[i + 1] - T[i])), S = total(p);
    return exo({
      title: 'Programme : aire sous une courbe de concentration', skill: 'Exécuter la méthode des trapèzes',
      statement: `On a mesuré la concentration d'un antibiotique dans le sang d'un cheval : C[i] (en mg/L) à l'instant T[i] (en heures).${code([`T = [${T.join(', ')}]`, `C = [${C.join(', ')}]`, '', 'def aire(T, C):', '    s = 0', '    for i in range(len(T) - 1):', '        s = s + (C[i] + C[i + 1]) / 2 * (T[i + 1] - T[i])', '    return s'])}**Que renvoie \`aire(T, C)\` ?**`, answer: txt(S), placeholder: 'Un nombre',
      hint1: 'Chaque tour de boucle ajoute l\'aire d\'un trapèze, entre deux mesures qui se suivent.', hint2: r`Aire d'un trapèze : moyenne des deux hauteurs, multipliée par la largeur. Attention, les largeurs ne sont pas toutes égales.`,
      solution: r`Il y a $5$ mesures, donc $4$ trapèzes :

${p.map((v, i) => r`• $\dfrac{${C[i]} + ${C[i + 1]}}{2} \times (${T[i + 1]} - ${T[i]}) = ${nb(v)}$`).join(' ;\n').replace(/\+ 0\}/g, '+ {0}}')}.

La somme vaut $${nb(S)}$. En pharmacologie, c'est une valeur approchée de l'exposition au médicament, en mg·h/L.`
    });
  };
  const changeAffine05 = () => {
    const a = pick([2, 3, 4, 5, -1, -2]), b = rnd(-5, 5, [0]), p = rnd(-1, 2), q = p + rnd(1, 3), A = a * p + b, B = a * q + b, I = rnd(1, 12) * pick([1, -1]), [lo, hi] = [Math.min(A, B), Math.max(A, B)];
    return exo({
      title: 'Changement de variable affine', skill: 'Transformer les bornes et l\'élément différentiel',
      statement: r`$f$ est continue sur $\mathbb{R}$ et $\displaystyle\int_{${lo}}^{${hi}} f(u)\,du = ${I}$. **Calcule $\displaystyle\int_{${p}}^{${q}} f(${poly([a, b], 't')})\,dt$.**${IRR}`, answer: qa(I, Math.abs(a)), placeholder: 'Un nombre exact',
      hint1: r`Pose $u = ${poly([a, b], 't')}$. Que deviennent les bornes ? Que devient $dt$ ?`, hint2: r`$du = ${co(a)}dt$, donc $dt = ${fr(1, a)}du$. Quand $t = ${p}$, $u = ${A}$.`,
      solution: r`On pose $u = ${poly([a, b], 't')}$, donc $du = ${co(a)}dt$ et $dt = ${fr(1, a)}\,du$.

Quand $t = ${p}$, $u = ${A}$. Quand $t = ${q}$, $u = ${B}$.

$\displaystyle\int_{${p}}^{${q}} f(${poly([a, b], 't')})\,dt = ${fr(1, a)}\int_{${A}}^{${B}} f(u)\,du${a < 0 ? r` = ${fr(1, -a)}\int_{${B}}^{${A}} f(u)\,du` : ''} = ${fr(I, Math.abs(a))}$.${a < 0 ? ' Le signe disparaît quand on remet les bornes dans l\'ordre.' : ''}`.replace(/-1\\,du/, '-du').replace(/= 1\\int/, r`= \int`).replace(/= -1\\int/, r`= -\int`)
    });
  };
  const racineChange05 = () => {
    const a = rnd(2, 5), k = pick([1, 1, 2, 3]), A = 2 * k * (a - 1), B = 2 * k;
    return exo({
      title: 'Changement de variable avec une racine', skill: 'Changer de variable, puis intégrer par parties',
      statement: r`Avec le changement de variable $x = t^2$, on trouve $\displaystyle\int_0^{${a * a}} ${k === 1 ? '' : k}e^{\sqrt{x}}\,dx = a\,e^{${a}} + b$, avec $a$ et $b$ entiers.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${A} ; ${B})`, placeholder: '(a ; b)',
      hint1: r`$x = t^2$ avec $t \ge 0$ : alors $\sqrt{x} = t$ et $dx = 2t\,dt$. Pense aux bornes.`, hint2: r`Il reste $\displaystyle${2 * k}\int_0^{${a}} t\,e^t\,dt$ : intègre par parties, en dérivant $t$.`,
      solution: r`On pose $x = t^2$, avec $t \in [0 ; ${a}]$. Alors $dx = 2t\,dt$ et $\sqrt{x} = t$ : l'intégrale vaut $\displaystyle ${2 * k}\int_0^{${a}} t\,e^t\,dt$.

Par parties : $\displaystyle\int_0^{${a}} t\,e^t\,dt = \left[t\,e^t\right]_0^{${a}} - \int_0^{${a}} e^t\,dt = ${a}e^{${a}} - (e^{${a}} - 1) = ${a - 1 === 1 ? '' : a - 1}e^{${a}} + 1$.

On multiplie par $${2 * k}$ : on obtient $${A}e^{${a}} + ${B}$, donc $(a ; b) = (${A} ; ${B})$.`
    });
  };
  const gauss05 = (tier) => {
    const s = rnd(2, 6), m = rnd(-4, 9, [0]), k = tier === 4 ? pick([0, 1]) : pick([0, 0, 2]), c = rnd(2, 5);
    // 0 : e^{-(x-m)²/(2s²)} ; 1 : (cx + d) e^{…}, avec d entier ; 2 : e^{-x²/(2/s²)} = e^{-s²x²/2}
    const d = rnd(-4, 6, [0, -c * m]), e = r`e^{-\frac{(x ${pm(-m)})^2}{${2 * s * s}}}`, K = k === 0 ? [s, 1] : k === 1 ? [s * (c * m + d), 1] : [1, s];
    return exo({
      title: 'Se ramener à l\'intégrale de Gauss', skill: 'Changer de variable dans une intégrale généralisée',
      statement: r`On rappelle que $\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = \sqrt{2\pi}$.

On a alors $\displaystyle\int_{-\infty}^{+\infty} ${k === 1 ? `(${poly([c, d])})\\,` : ''}${k === 2 ? r`e^{-\frac{${s * s}x^2}{2}}` : e}\,dx = K\sqrt{2\pi}$. **Calcule $K$.**${IRR}`, answer: qa(...K), placeholder: 'Un nombre exact',
      hint1: k === 2 ? r`Pose $t = ${s}x$ : que devient l'exposant ?` : r`Pose $t = \dfrac{x ${pm(-m)}}{${s}}$ : que devient l'exposant ?`, hint2: k === 2 ? r`$dx = \dfrac{1}{${s}}\,dt$.` : k === 1 ? r`$x = ${s}t ${pm(m)}$ et $dx = ${s}\,dt$. De plus, $t \mapsto t\,e^{-t^2/2}$ est impaire.` : r`$dx = ${s}\,dt$. Les bornes restent infinies.`,
      solution: k === 2 ? r`On pose $t = ${s}x$ : $\dfrac{${s * s}x^2}{2} = \dfrac{t^2}{2}$ et $dx = \dfrac{1}{${s}}\,dt$. Les bornes restent $-\infty$ et $+\infty$.

L'intégrale vaut $\dfrac{1}{${s}}\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = \dfrac{1}{${s}}\sqrt{2\pi}$, donc $K = \dfrac{1}{${s}}$.` : r`On pose $t = \dfrac{x ${pm(-m)}}{${s}}$ : l'exposant devient $-\dfrac{t^2}{2}$, et $dx = ${s}\,dt$. Les bornes restent $-\infty$ et $+\infty$.

${k === 0 ? r`L'intégrale vaut $${s}\displaystyle\int_{-\infty}^{+\infty} e^{-t^2/2}\,dt = ${s}\sqrt{2\pi}$, donc $K = ${s}$.

C'est ce calcul qui donne le coefficient $\dfrac{1}{\sigma\sqrt{2\pi}}$ de la loi normale.` : r`On a $x = ${s}t ${pm(m)}$, donc $${poly([c, d])} = ${c * s}t ${pm(c * m + d)}$.

$t \mapsto t\,e^{-t^2/2}$ est impaire et son intégrale converge : elle est nulle. Il reste $${s} \times ${par(c * m + d)}\sqrt{2\pi}$, donc $K = ${K[0]}$.`}`
    });
  };
  const reste05 = () => {
    const cas = pick([0, 1]), e = pick([1, 2, 3]), k = rnd(1, 6), c = pick([1, 2, 5]);
    if (cas === 0) { // ∫_A^∞ c/t² = c/A ≤ 10^-e
      const n = c * 10 ** e;
      return exo({
        title: 'Où couper une intégrale infinie ?', skill: 'Majorer le reste d\'une intégrale convergente',
        statement: r`Pour programmer le calcul de $\displaystyle\int_1^{+\infty} \dfrac{${c}}{t^2 + ${k}t}\,dt$, on s'arrête à une borne $A$. L'erreur est $R(A) = \displaystyle\int_A^{+\infty} \dfrac{${c}}{t^2 + ${k}t}\,dt$. On majore $\dfrac{${c}}{t^2 + ${k}t}$ par $\dfrac{${c}}{t^2}$.

**Quel est le plus petit entier $A$ pour lequel cette majoration garantit $R(A) \le 10^{-${e}}$ ?**`, answer: String(n), placeholder: 'Un entier',
        hint1: r`Calcule $\displaystyle\int_A^{x} \dfrac{${c}}{t^2}\,dt$, puis fais tendre $x$ vers $+\infty$.`, hint2: r`$\displaystyle\int_A^{+\infty} \dfrac{${c}}{t^2}\,dt = \dfrac{${c}}{A}$.`,
        solution: r`Pour $t \ge 1$, $0 \le \dfrac{${c}}{t^2 + ${k}t} \le \dfrac{${c}}{t^2}$.

$\displaystyle\int_A^x \dfrac{${c}}{t^2}\,dt = \dfrac{${c}}{A} - \dfrac{${c}}{x}$, qui tend vers $\dfrac{${c}}{A}$ quand $x \to +\infty$. Donc $R(A) \le \dfrac{${c}}{A}$.

$\dfrac{${c}}{A} \le 10^{-${e}}$ équivaut à $A \ge ${c === 1 ? '' : c + r` \times `}10^{${e}} = ${nb(n)}$.`.replace('10^{1}', '10')
      });
    }
    const p = pick([2, 3, 4]), a = pick([[1, 1], [1, 2], [1, 5], [1, 10]]), n = Math.ceil(a[1] * p * Math.LN10 - 1e-9), M = r`e^{-${a[1] === 1 ? 't' : `t/${a[1]}`}}`;
    return exo({
      title: 'Où couper une intégrale infinie ?', skill: 'Majorer le reste d\'une intégrale convergente',
      statement: r`Un produit est éliminé à la vitesse $v(t) = ${fr(1, a[1])}${M}$ (en g/h). La quantité encore à éliminer à l'instant $A$ est $R(A) = \displaystyle\int_A^{+\infty} v(t)\,dt$.

**Quel est le plus petit nombre entier d'heures $A$ tel que $R(A) \le 10^{-${p}}$ g ?** On donne $\ln 10 \approx 2{,}303$.`.replace(r`= 1e`, '= e'), answer: String(n), placeholder: 'Un entier',
      hint1: r`Calcule d'abord $R(A)$ avec une primitive.`, hint2: r`$R(A) = e^{-A${a[1] === 1 ? '' : `/${a[1]}`}}$. Prends ensuite le logarithme.`,
      solution: r`Une primitive de $v$ est $-${M}$. Donc $\displaystyle\int_A^x v(t)\,dt = ${M.replace('t', 'A')} - ${M.replace('t', 'x')}$, et $R(A) = ${M.replace('t', 'A')}$ quand $x \to +\infty$.

$${M.replace('t', 'A')} \le 10^{-${p}}$ équivaut à $A \ge ${a[1] === 1 ? '' : a[1] + r` \times `}${p}\ln 10 \approx ${nb(Math.round(a[1] * p * 2.302585 * 100) / 100)}$.

Le plus petit entier est $${n}$.`
    });
  };
  const lnPuissance05 = (tier) => {
    const n = tier === 3 ? pick([2, 3]) : pick([3, 4, 5]), c = pick([1, 1, 2, 3]), I = [[1, -1]]; // I_0 = e - 1
    for (let k = 1; k <= n; k++) I.push([1 - k * I[k - 1][0], -k * I[k - 1][1]]);
    const e2 = ([a, b]) => `${co(a)}e${b ? ' ' + pm(b) : ''}`.replace(/^0e \+ /, '').replace(/^0e - /, '-');
    return exo({
      title: 'Suite d\'intégrales avec un logarithme', skill: 'Trouver et utiliser une relation de récurrence',
      statement: r`Pour $n \ge 0$, on pose $I_n = \displaystyle\int_1^e (\ln x)^n\,dx$. On a $${c === 1 ? '' : c}I_{${n}} = a\,e + b$, avec $a$ et $b$ entiers.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${c * I[n][0]} ; ${c * I[n][1]})`, placeholder: '(a ; b)',
      hint1: r`Intègre par parties en écrivant $(\ln x)^n = 1 \times (\ln x)^n$ : une primitive de $1$ est $x$.`, hint2: r`On obtient $I_n = e - n\,I_{n-1}$ pour $n \ge 1$, avec $I_0 = e - 1$.`,
      solution: r`**Récurrence.** Par parties, avec $u(x) = x$ et $v(x) = (\ln x)^n$ : $I_n = \left[x(\ln x)^n\right]_1^e - \displaystyle\int_1^e x \times \dfrac{n(\ln x)^{n-1}}{x}\,dx = e - n\,I_{n-1}$ pour $n \ge 1$.

**Calcul.** $I_0 = e - 1$, puis :

${suite(n, (k) => r`• $I_{${k + 1}} = e - ${k ? k + 1 : ''}${I[k][0] ? `(${e2(I[k])})` : r` \times ${par(I[k][1])}`} = ${e2(I[k + 1])}$`).join(' ;\n')}.${c === 1 ? '' : r`

On multiplie par $${c}$.`}

Donc $(a ; b) = (${c * I[n][0]} ; ${c * I[n][1]})$.`
    });
  };
  const exposition05 = () => {
    const [p, q] = pick([[2, 1], [3, 1], [4, 1], [4, 2], [5, 2], [6, 2], [6, 3], [8, 2], [10, 5]]), a = rnd(2, 15), e = (n) => (n === 1 ? 'e^{-t}' : `e^{-t/${n}}`), Cl = pick([2, 4, 5, 10]), S = a * (p - q), dose = Math.random() < 0.5;
    return exo({
      title: 'Exposition totale à un médicament', skill: 'Calculer une intégrale généralisée de différence d\'exponentielles',
      statement: r`Après une prise orale, la concentration (en mg/L) est $C(t) = ${a}\left(${e(p)} - ${e(q)}\right)$, avec $t$ en heures. L'exposition totale est $E = \displaystyle\int_0^{+\infty} C(t)\,dt$.

${dose ? r`La quantité éliminée est $${Cl} \times E$ (en mg), car le volume de sang épuré est de $${Cl}$ L par heure. **Calcule cette quantité.**` : '**Calcule $E$, en mg·h/L.**'}`, answer: String(dose ? S * Cl : S), placeholder: 'Un entier',
      hint1: r`Calcule d'abord $\displaystyle\int_0^{+\infty} e^{-t/k}\,dt$ pour $k > 0$.`, hint2: r`$\displaystyle\int_0^x e^{-t/k}\,dt = k(1 - e^{-x/k}) \to k$. Les deux intégrales convergent : tu peux donc les soustraire.`,
      solution: r`Pour $k > 0$, $\displaystyle\int_0^x e^{-t/k}\,dt = \left[-k\,e^{-t/k}\right]_0^x = k - k\,e^{-x/k}$, qui tend vers $k$ quand $x \to +\infty$.

Les deux intégrales convergent, donc, par linéarité, $E = ${a}(${p} - ${q}) = ${S}$ mg·h/L.${dose ? r`

La quantité éliminée est $${Cl} \times ${S} = ${S * Cl}$ mg.` : ''}`
    });
  };
  const VRAI05 = [
    [r`L'intégrale $\displaystyle\int_1^{+\infty} \dfrac{dt}{t^2}$ converge.`, r`$\displaystyle\int_1^x \dfrac{dt}{t^2} = 1 - \dfrac{1}{x} \to 1$.`],
    [r`Si $f$ est continue et positive sur $[0 ; 1]$ avec $\displaystyle\int_0^1 f(t)\,dt = 0$, alors $f$ est nulle sur $[0 ; 1]$.`, r`C'est la propriété du cours. Les trois hypothèses servent : continue, positive, intégrale nulle.`],
    [r`Si $f$ est continue sur $\mathbb{R}$, alors $x \mapsto \displaystyle\int_0^x f(t)\,dt$ est dérivable, de dérivée $f$.`, r`C'est le théorème fondamental de l'analyse.`],
    [r`Si $f$ est continue et impaire, alors $\displaystyle\int_{-2}^{2} f(t)\,dt = 0$.`, r`Les deux moitiés se compensent : on le voit avec le changement de variable $u = -t$.`],
    [r`Si $f \le g$ sur $[0 ; 1]$, avec $f$ et $g$ continues, alors $\displaystyle\int_0^1 f(t)\,dt \le \int_0^1 g(t)\,dt$.`, r`C'est la croissance de l'intégrale. Les bornes sont dans le bon sens.`],
    [r`Deux primitives d'une même fonction sur un intervalle diffèrent d'une constante.`, r`Leur différence a une dérivée nulle sur un intervalle : elle est constante.`]
  ];
  const FAUX05 = [
    [r`Si $f(t) \to 0$ quand $t \to +\infty$, alors $\displaystyle\int_1^{+\infty} f(t)\,dt$ converge.`, r`$\dfrac{1}{t} \to 0$, mais $\displaystyle\int_1^x \dfrac{dt}{t} = \ln x \to +\infty$.`],
    [r`Si $f$ est continue sur $[0 ; 1]$ avec $\displaystyle\int_0^1 f(t)\,dt = 0$, alors $f$ est nulle sur $[0 ; 1]$.`, r`Il manque « positive ». Pour $f(t) = 2t - 1$, l'intégrale est nulle.`],
    [r`Si $f$ et $g$ sont continues, alors $\displaystyle\int_0^1 f(t)g(t)\,dt = \int_0^1 f(t)\,dt \times \int_0^1 g(t)\,dt$.`, r`Pour $f(t) = g(t) = t$ : $\dfrac{1}{3}$ d'un côté, $\dfrac{1}{4}$ de l'autre.`],
    [r`$\displaystyle\int_{-1}^{1} \dfrac{dt}{t^2} = \left[-\dfrac{1}{t}\right]_{-1}^{1} = -2$.`, r`La fonction n'est pas définie en $0$, et l'intégrale diverge. Une fonction positive ne peut d'ailleurs pas avoir une intégrale négative.`],
    [r`Si $f$ est continue sur $[0 ; 1]$, alors $\left|\displaystyle\int_0^1 f(t)\,dt\right| = \int_0^1 |f(t)|\,dt$.`, r`On a seulement $\le$. Pour $f(t) = 2t - 1$, le membre de gauche est nul et celui de droite vaut $\dfrac{1}{2}$.`],
    [r`$\displaystyle\int_0^1 \dfrac{dt}{t}$ converge, car l'intervalle est de longueur finie.`, r`$\displaystyle\int_x^1 \dfrac{dt}{t} = -\ln x \to +\infty$ quand $x \to 0^+$ : l'intégrale diverge.`]
  ];
  const juger05 = () => juger({
    titre: 'Intégrales : juger des affirmations', competence: 'Vérifier les hypothèses avant de conclure', sujet: r`Pour chaque affirmation, cherche si toutes les hypothèses utiles sont présentes.`,
    vrais: VRAI05, faux: FAUX05, indice: 'Pour les intégrales généralisées, reviens à la définition : une limite.', indice2: r`Teste avec $\dfrac{1}{t}$ et avec $f(t) = 2t - 1$ sur $[0 ; 1]$.`
  });
  const ordre05 = () => pick([
    () => preuve({
      titre: 'l\'intégrale d\'une fonction impaire', sujet: r`$f$ est continue et impaire sur $[-a ; a]$. On veut démontrer que $\displaystyle\int_{-a}^{a} f(t)\,dt = 0$.`,
      etapes: [
        r`La relation de Chasles coupe l'intégrale en $0$ : $\displaystyle\int_{-a}^{a} f(t)\,dt = \int_{-a}^{0} f(t)\,dt + \int_0^a f(t)\,dt$.`,
        r`Dans la première de ces deux intégrales, on pose $u = -t$, donc $dt = -du$ : elle devient $\displaystyle\int_{a}^{0} f(-u)(-du)$.`,
        r`On remet les bornes dans l'ordre, ce qui absorbe le signe : on obtient $\displaystyle\int_0^a f(-u)\,du$.`,
        r`$f$ est impaire, donc $f(-u) = -f(u)$ : cette intégrale est égale à $\displaystyle -\int_0^a f(u)\,du$.`,
        r`La somme des deux morceaux est donc nulle.`
      ],
      retenir: r`Le même calcul avec une fonction paire donne $2\displaystyle\int_0^a f(t)\,dt$.`
    }),
    () => preuve({
      titre: 'convergence sans primitive connue', sujet: r`On veut démontrer que $\displaystyle\int_1^{+\infty} e^{-t^2}\,dt$ converge, en revenant à la définition.`,
      etapes: [
        r`Pour $t \ge 1$, on a $t^2 \ge t$, donc $0 \le e^{-t^2} \le e^{-t}$.`,
        r`On intègre cet encadrement entre $1$ et $x$ : $\displaystyle 0 \le \int_1^x e^{-t^2}\,dt \le \int_1^x e^{-t}\,dt$.`,
        r`La dernière intégrale se calcule : elle vaut $e^{-1} - e^{-x}$, donc elle est inférieure à $e^{-1}$. La fonction $F(x) = \displaystyle\int_1^x e^{-t^2}\,dt$ est donc majorée.`,
        r`De plus, $F'(x) = e^{-x^2} > 0$ : cette fonction $F$ est aussi croissante.`,
        r`Croissante et majorée, $F$ a une limite finie en $+\infty$ : par définition, l'intégrale converge.`
      ],
      retenir: r`Quand on ne connaît pas de primitive, on compare à une fonction que l'on sait intégrer. On prouve la convergence, pas la valeur.`
    }),
    () => preuve({
      titre: 'une somme minorée par une intégrale', sujet: r`On note $H_n = 1 + \dfrac{1}{2} + \dots + \dfrac{1}{n}$. On veut démontrer que $H_n \ge \ln(n + 1)$.`,
      etapes: [
        r`Soit $k \ge 1$ un entier. Pour $t \in [k ; k + 1]$, la décroissance de la fonction inverse donne $\dfrac{1}{t} \le \dfrac{1}{k}$.`,
        r`On intègre cette inégalité sur $[k ; k + 1]$, de longueur $1$ : $\displaystyle\int_k^{k+1} \dfrac{dt}{t} \le \dfrac{1}{k}$.`,
        r`On ajoute les inégalités obtenues pour $k = 1, 2, \dots, n$. La relation de Chasles donne $\displaystyle\int_1^{n+1} \dfrac{dt}{t} \le H_n$.`,
        r`Le membre de gauche vaut $\ln(n + 1) - \ln 1 = \ln(n + 1)$, ce qui donne l'inégalité annoncée.`
      ],
      retenir: r`Comparer une somme et une intégrale : encadrer $f(t)$ sur $[k ; k + 1]$, intégrer, puis additionner.`
    })
  ])();
  const erreurIPP05 = () => {
    const a = rnd(2, 6), b = rnd(-5, 7, [0, -a]), faux = pick([2, 3, 4, 5]), P = poly([a, b], 't'), E = (x, y) => `${co(x)}e${y ? ' ' + pm(y) : ''}`;
    if (faux === 5 && b === 0) return erreurIPP05();
    const cr = faux === 3 ? [a + b, 0] : [a + b, -b], it = faux === 4 ? [a, 0] : [a, -a], s = faux === 2 ? 1 : -1, fin = faux === 5 ? [b, -b - a] : [cr[0] + s * it[0], cr[1] + s * it[1]];
    return G._errorQuestion({
      sujet: 'une intégration par parties', competence: 'Contrôler une intégration par parties',
      intro: r`Un étudiant calcule $I = \displaystyle\int_0^1 (${P})\,e^t\,dt$.`,
      lignes: [r`On pose $v(t) = ${P}$ et $u'(t) = e^t$, donc $v'(t) = ${a}$ et $u(t) = e^t$.`, r`$I = \left[(${P})\,e^t\right]_0^1 ${s < 0 ? '-' : '+'} \displaystyle\int_0^1 ${a}e^t\,dt$`, r`$\left[(${P})\,e^t\right]_0^1 = ${E(...cr)}$`, r`$\displaystyle\int_0^1 ${a}e^t\,dt = ${E(...it)}$`, r`$I = ${E(...fin).replace(/^0e \+ /, '').replace(/^0e - /, '-')}$`],
      fausse: faux, pourquoi: { 2: r`La formule est $\int u'v = [uv] - \int uv'$ : il faut un signe moins.`, 3: r`Il faut retrancher la valeur en $0$, qui est $${b}$ : elle n'est pas nulle, car $e^0 = 1$.`, 4: r`$\displaystyle\int_0^1 ${a}e^t\,dt = ${a}(e - 1)$ : la valeur en $0$ n'est pas nulle.`, 5: r`On soustrait toute l'intégrale, donc $-(${E(a, -a)}) = -${a}e + ${a}$. Le signe du second terme a été oublié.` }[faux],
      correction: r`$I = (${E(a + b, -b)}) - (${E(a, -a)}) = ${E(b, a - b)}$.`,
      indice: r`Écris la formule d'intégration par parties, puis compare ligne par ligne.`, indice2: r`$e^0 = 1$ : une valeur en $0$ ne disparaît pas toute seule.`
    }, 'veto-05', 3);
  };

  // ===================================================================== veto-06 : équations différentielles
  /** e^{cx} : exposant écrit sans 1 inutile */
  const ex06 = (c, v = 'x') => `e^{${co(c)}${v}}`;
  const retrouverEquation06 = () => {
    const a = rnd(1, 6) * pick([1, 1, -1]), c = rnd(-6, 8, [0]), l = rnd(-5, 6, [0]);
    return exo({
      title: 'Retrouver l\'équation à partir d\'une solution', skill: 'Vérifier qu\'une fonction est solution',
      statement: r`La fonction $y(x) = ${co(l)}${ex06(-a)} ${pm(c)}$ est solution sur $\mathbb{R}$ d'une équation $y' + ay = b$, avec $a$ et $b$ constants.

**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${a * c})`, placeholder: '(a ; b)',
      hint1: r`Calcule $y'$, puis $y' + ay$. Que faut-il pour que l'exponentielle disparaisse ?`, hint2: r`Les solutions de $y' + ay = b$ sont $x \mapsto \lambda e^{-ax} + \dfrac{b}{a}$. Compare avec $y$.`,
      solution: r`$y'(x) = ${co(-a * l)}${ex06(-a)}$. L'exponentielle disparaît dans $y' + ay$ si $a = ${a}$.

Il reste alors $b = ${a} \times ${par(c)} = ${a * c}$.

L'équation est $y' ${a < 0 ? '-' : '+'} ${co(Math.abs(a))}y = ${a * c}$ : la constante $${c}$ en est la solution d'équilibre.`
    });
  };
  const penteSolution06 = () => {
    const x = rnd(-2, 3, [0]), y = rnd(-4, 5, [0]), t = pick([0, 1, 2]), a = rnd(2, 5), b = rnd(-6, 6, [0]);
    const [eq, v, calc] = [
      [r`y' + ${a}xy = ${b}`, b - a * x * y, r`${b} - ${a} \times ${par(x)} \times ${par(y)}`],
      [r`y' = ${a}y - x^2`, a * y - x * x, r`${a} \times ${par(y)} - ${par(x)}^2`],
      [r`y' - xy = ${a}x`, a * x + x * y, r`${a} \times ${par(x)} + ${par(x)} \times ${par(y)}`]
    ][t];
    return exo({
      title: 'Pente d\'une courbe solution', skill: 'Lire la dérivée dans une équation différentielle',
      statement: r`Une solution $y$ de l'équation $${eq}$ vérifie $y(${x}) = ${y}$. **Quel est le coefficient directeur de la tangente à sa courbe au point d'abscisse $${x}$ ?**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Il est inutile de résoudre l'équation.`, hint2: r`Le coefficient directeur est $y'(${x})$. L'équation permet de le calculer à partir de $x = ${x}$ et $y = ${y}$.`,
      solution: r`Le coefficient directeur est $y'(${x})$. On isole $y'$ dans l'équation, puis on remplace $x$ par $${x}$ et $y(${x})$ par $${y}$ :

$y'(${x}) = ${calc} = ${v}$.

La méthode d'Euler utilise exactement cette idée : à chaque pas, elle suit la tangente donnée par l'équation.`
    });
  };
  const demiVie06 = () => {
    const T = pick([2, 3, 4, 6, 8, 12]), n = rnd(2, 5), q = rnd(1, 9), C0 = q * 2 ** n, quoi = pick(['C', 't']);
    return exo({
      title: 'Demi-vie d\'un médicament', skill: 'Utiliser une décroissance exponentielle',
      statement: r`La concentration d'un médicament vérifie $C'(t) = -kC(t)$. Sa demi-vie est de $${T}$ heures : c'est le temps nécessaire pour que $C$ soit divisée par $2$. Au départ, $C(0) = ${C0}$ mg/L.

**${quoi === 'C' ? r`Quelle est la concentration, en mg/L, au bout de $${n * T}$ heures ?` : r`Au bout de combien d'heures la concentration est-elle de $${q}$ mg/L ?`}**`, answer: String(quoi === 'C' ? q : n * T), placeholder: 'Un entier',
      hint1: r`${quoi === 'C' ? r`Combien de demi-vies y a-t-il dans $${n * T}$ heures ?` : r`Combien de fois faut-il diviser $${C0}$ par $2$ pour obtenir $${q}$ ?`}`, hint2: r`$C(t) = C(0)e^{-kt}$ : au bout de $n$ demi-vies, $C$ est divisée par $2^n$.`,
      solution: quoi === 'C' ? r`$${n * T}$ heures représentent $\dfrac{${n * T}}{${T}} = ${n}$ demi-vies. La concentration est divisée par $2^{${n}} = ${2 ** n}$.

$C(${n * T}) = \dfrac{${C0}}{${2 ** n}} = ${q}$ mg/L. Il n'est pas nécessaire de calculer $k = \dfrac{\ln 2}{${T}}$.` : r`$\dfrac{${C0}}{${q}} = ${2 ** n} = 2^{${n}}$ : il faut $${n}$ demi-vies.

La durée est $${n} \times ${T} = ${n * T}$ heures. Il n'est pas nécessaire de calculer $k = \dfrac{\ln 2}{${T}}$.`
    });
  };
  const figureEquilibre06 = (tier) => {
    // F affine par morceaux, zéros entiers, signe alterné ; y(0) entier ou demi-entier
    let y, z, y0, but, ok = false;
    while (!ok) {
      z = pick([[1, 4], [2, 5], [1, 5], [2, 4], [1, 3, 5], [0, 3], [0, 4], [1, 4, 6]]); let s = pick([1, -1]);
      y = suite(7, (i) => { if (z.includes(i)) { if (i > 0) s = -s; return 0; } return s * rnd(1, 3); }); y0 = pick(suite(7).filter((i) => !z.includes(i)));
      const S = y[y0]; but = S > 0 ? z.find((v) => v > y0) : [...z].reverse().find((v) => v < y0); ok = but !== undefined;
    }
    const g = repere(0, 6, -3, 3, 44, 36), fig = svg(g.w, g.h, `Courbe de F en fonction de y, pour y entre 0 et 6 : ligne brisée joignant les points ${y.map((v, i) => `(${i} ; ${v})`).join(', ')}`, g.b + trace(y.map((v, i) => [g.X(i), g.Y(v)])) + z.map((i) => dot(g.X(i), g.Y(0), RED, 4.5)).join('') + T(g.X(6) - 2, g.Y(0) - 8, 'y', { s: 15 }) + T(g.X(0) + 24, g.Y(3) + 14, 'F(y)', { s: 15, c: BLUE }));
    const nStable = z.filter((i) => (i === 0 || y[i - 1] > 0) && (i === 6 || y[i + 1] < 0)), quoi = tier === 1 || nStable.length !== 1 || Math.random() < 0.6 ? 'lim' : 'stable';
    return exo({
      title: 'Lire l\'évolution d\'une solution sur la courbe de F', skill: 'Lire le signe de F(y) pour y\' = F(y)',
      statement: r`Une population $y(t)$ (en milliers) vérifie $y' = F(y)$. Voici la courbe de $F$.${fig}${quoi === 'lim' ? r`Au départ, $y(0) = ${y0}$. On admet que $y$ reste entre deux équilibres voisins, ou du même côté d'un équilibre. **Vers quelle valeur $y(t)$ tend-elle ?**` : r`**Quel est l'équilibre stable ?** Les solutions voisines s'en rapprochent, des deux côtés.`}`, answer: String(quoi === 'lim' ? but : nStable[0]), placeholder: 'Un entier',
      hint1: r`Les équilibres sont les valeurs de $y$ où $F(y) = 0$. ${quoi === 'lim' ? r`Lis ensuite le signe de $F(${y0})$.` : 'Regarde le signe de $F$ de chaque côté.'}`, hint2: r`Si $F(y) > 0$, alors $y' > 0$ : la solution croît. Si $F(y) < 0$, elle décroît.`,
      solution: r`Les équilibres sont les zéros de $F$ : $${z.join('$, $')}$.

${quoi === 'lim' ? r`$F(${y0}) = ${y[y0]} ${y[y0] > 0 ? '>' : '<'} 0$ : la solution ${y[y0] > 0 ? 'croît' : 'décroît'} et se rapproche de l'équilibre voisin, $${but}$. Elle garde le même sens de variation, car $F$ ne change pas de signe entre $${Math.min(y0, but)}$ et $${Math.max(y0, but)}$. Donc $y(t) \to ${but}$.` : r`Autour de $${nStable[0]}$, $F$ est positive ${nStable[0] === 0 ? '' : 'à gauche (la solution croît) et '}négative à droite (la solution décroît) : les solutions se rapprochent de $${nStable[0]}$.

Autour de l'autre équilibre, elles s'éloignent.`.replace(/est positive négative/, 'est négative').replace('Autour de l\'autre équilibre, elles s\'éloignent.', z.length > 2 ? 'Autour des autres équilibres, elles s\'éloignent.' : 'Autour de l\'autre équilibre, elles s\'éloignent.')}`
    });
  };
  const combiner06 = () => {
    const p = rnd(2, 6) * pick([1, -1]), H = Math.random() < 0.4, eq = pick([r`y' + 2xy = \cos x`, r`y' + \dfrac{y}{x} = 3`, r`y' - 3y = x^2`, r`y'' + y' + 4y = e^t`, r`y'' + 9y = 2`]), k = H ? -p : 1 - p;
    return exo({
      title: 'Combiner deux solutions', skill: 'Utiliser la linéarité de l\'équation',
      statement: r`$u$ et $v$ sont deux solutions distinctes de l'équation $(E)$ : $${eq}$.

**Pour quelle valeur de $k$ la fonction $${co(p)}u + kv$ est-elle solution de ${H ? r`l'équation homogène $(H)$ associée` : r`$(E)$`} ?**`, answer: String(k), placeholder: 'Un entier',
      hint1: r`Remplace l'inconnue par $${co(p)}u + kv$ dans le membre de gauche. Il est linéaire.`, hint2: r`Le membre de gauche devient $(${p} + k)$ fois le second membre de $(E)$. ${H ? 'Il doit être nul.' : 'Il doit être égal à ce second membre.'}`,
      solution: r`On note $f$ le second membre de $(E)$. Le membre de gauche est linéaire : avec $${co(p)}u + kv$, il vaut $${co(p)}f + kf = (${p} + k)f$.

${H ? r`Pour une solution de $(H)$, il faut $(${p} + k)f = 0$. Comme $f$ n'est pas nulle, $k = ${k}$.

On retrouve un résultat du cours : la différence $u - v$ est solution de $(H)$, et tous ses multiples aussi.` : r`Pour une solution de $(E)$, il faut $(${p} + k)f = f$, donc $${p} + k = 1$ et $k = ${k}$.

Attention : la somme $u + v$, elle, n'est pas solution de $(E)$.`}`
    });
  };
  const homogeneVariable06 = () => {
    const n = rnd(1, 3), s = pick([1, -1]), x1 = pick([2, 3, 2]), q = rnd(1, 9), c = s > 0 ? q * x1 ** n : q, v = s > 0 ? q : q * x1 ** n; // y' + (s n/x) y = 0 : y = c x^{-sn}
    return exo({
      title: 'Coefficient en 1/x', skill: 'Résoudre une équation homogène à coefficient variable',
      statement: r`Sur $]0 ; +\infty[$, une fonction $y$ vérifie $y' ${s > 0 ? '+' : '-'} \dfrac{${n}}{x}\,y = 0$ et $y(1) = ${c}$. **Calcule $y(${x1})$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Les solutions sont $\lambda e^{-A(x)}$, avec $A$ une primitive de $x \mapsto ${s > 0 ? '' : '-'}\dfrac{${n}}{x}$.`, hint2: r`$A(x) = ${s > 0 ? '' : '-'}${n === 1 ? '' : n}\ln x$, et $e^{${s > 0 ? '-' : ''}${n === 1 ? '' : n}\ln x} = ${s > 0 ? r`\dfrac{1}{x${n > 1 ? `^${n}` : ''}}` : `x${n > 1 ? `^${n}` : ''}`}$.`,
      solution: r`Une primitive de $${s > 0 ? '' : '-'}\dfrac{${n}}{x}$ sur $]0 ; +\infty[$ est $A(x) = ${s > 0 ? '' : '-'}${n === 1 ? '' : n}\ln x$.

Donc $y(x) = \lambda e^{-A(x)} = ${s > 0 ? r`\dfrac{\lambda}{x${n > 1 ? `^${n}` : ''}}` : r`\lambda x${n > 1 ? `^${n}` : ''}`}$. La condition $y(1) = ${c}$ donne $\lambda = ${c}$.

$y(${x1}) = ${s > 0 ? r`\dfrac{${c}}{${x1 ** n}}` : r`${c} \times ${x1 ** n}`} = ${v}$. C'est une fonction puissance, pas une exponentielle.`
    });
  };
  const euler06 = () => {
    const [a, h, m] = pick([[1, 0.5, 1.5], [2, 0.5, 2], [4, 0.25, 2], [0.5, 1, 1.5], [1, 1, 2]]), y0 = m === 1.5 ? pick([16, 32, 48]) : pick([3, 5, 7, 10]), k = rnd(3, 4), u = [y0]; while (u.length <= k) u.push(u[u.length - 1] * m);
    const M = rnd(Math.floor(u[k - 1]) + 1, Math.floor(u[k])), quoi = pick(['n', 't']);
    return exo({
      title: 'Programme : Euler jusqu\'à un seuil', skill: 'Exécuter la méthode d\'Euler avec une boucle while',
      statement: `Ce programme approche, par la méthode d'Euler, la solution de $y' = ${co(a).replace('.', '{,}')}y$.${code(['def F(y):', `    return ${a === 1 ? 'y' : `${a} * y`}`, '', 'def euler(y, h, M):', '    n = 0', '    while y < M:', '        y = y + h * F(y)', '        n = n + 1', `    return ${quoi === 'n' ? 'n' : 'n * h'}`])}**Que renvoie \`euler(${y0}, ${h}, ${M})\` ?**${quoi === 't' ? DEC : ''}`, answer: txt(quoi === 'n' ? k : k * h), placeholder: 'Un nombre',
      hint1: 'Calcule les valeurs successives de y, une par tour de boucle.', hint2: r`À chaque tour, $y$ devient $y + ${nb(h)} \times ${a === 1 ? '' : nb(a)}y = ${nb(m)}y$.`,
      solution: r`À chaque tour, $y$ est multiplié par $1 + ${nb(a * h)} = ${nb(m)}$ :

${u.map((x, i) => r`• après ${i} tour${i > 1 ? 's' : ''} : $y = ${nb(x)}$${x >= M ? r`, et $${nb(x)} \ge ${M}$ : la boucle s'arrête` : ''}`).join(' ;\n')}.

${quoi === 'n' ? r`Le programme renvoie le nombre de pas, $${k}$.` : r`Le programme renvoie $n \times h = ${k} \times ${nb(h)} = ${nb(k * h)}$ : c'est l'instant où la valeur approchée atteint $${M}$.`}`
    });
  };
  const trigo06 = (tier) => {
    const cs = pick(['cos', 'sin']); let p, q, w, b = 0, c = 0;
    if (tier === 3) { p = rnd(1, 4); w = rnd(1, 3); q = w; } else do { w = rnd(1, 3); b = rnd(1, 3); c = rnd(1, 8); p = c - w * w; q = b * w; } while (!p || p * p + q * q > 60);
    const k = pick([1, 1, 2]), F = k * (p * p + q * q), A = cs === 'cos' ? k * p : -k * q, B = cs === 'cos' ? k * q : k * p, wt = `${co(w)}t`, lhs = tier === 3 ? `y' + ${co(p)}y` : `y'' + ${co(b)}y' + ${co(c)}y`;
    return exo({
      title: 'Solution particulière sinusoïdale', skill: 'Identifier les coefficients d\'un cosinus et d\'un sinus',
      statement: r`L'équation $${lhs} = ${F}\\${cs}(${wt})$ a une solution de la forme $A\cos(${wt}) + B\sin(${wt})$. **Donne le couple $(A ; B)$.**${COUPLE}`.replace(/\\\\(cos|sin)/g, '\\$1'), answer: `(${A} ; ${B})`, placeholder: '(A ; B)',
      hint1: r`Dérive la forme proposée${tier === 3 ? '' : ' deux fois'}, puis remplace dans l'équation.`, hint2: r`Regroupe les cosinus et les sinus : tu obtiens un système de deux équations d'inconnues $A$ et $B$.`,
      solution: tier === 3 ? r`$y' = -${co(w)}A\sin(${wt}) + ${co(w)}B\cos(${wt})$. En remplaçant :

• coefficient de $\cos(${wt})$ : $${co(p)}A + ${co(w)}B = ${cs === 'cos' ? F : 0}$ ;
• coefficient de $\sin(${wt})$ : $-${co(w)}A + ${co(p)}B = ${cs === 'cos' ? 0 : F}$.

La résolution donne $A = ${A}$ et $B = ${B}$. **Contrôle.** $${p} \times ${par(A)} ${pm(w)} \times ${par(B)} = ${p * A + w * B}$.

Il faut garder les deux termes, même si le second membre n'en contient qu'un.` : r`Avec $y = A\cos(${wt}) + B\sin(${wt})$, on a $y'' = -${w * w === 1 ? '' : w * w}y$ et $y' = -${co(w)}A\sin(${wt}) + ${co(w)}B\cos(${wt})$. En remplaçant :

• coefficient de $\cos(${wt})$ : $${co(p)}A + ${co(q)}B = ${cs === 'cos' ? F : 0}$ ;
• coefficient de $\sin(${wt})$ : $-${co(q)}A ${p < 0 ? '-' : '+'} ${co(Math.abs(p))}B = ${cs === 'cos' ? 0 : F}$.

La résolution donne $A = ${A}$ et $B = ${B}$. **Contrôle.** $${p} \times ${par(A)} ${pm(q)} \times ${par(B)} = ${p * A + q * B}$.`
    });
  };
  const variation06 = () => {
    const a = rnd(1, 4) * pick([1, -1]), n = rnd(1, 3), c = (n + 1) * rnd(1, 3), y0 = rnd(-3, 6, [0]), x1 = pick([1, 2]), K = c / (n + 1) * x1 ** (n + 1) + y0;
    return exo({
      title: 'Poser y = z(x)e^{−ax}', skill: 'Changer de fonction inconnue',
      statement: r`Soit $y$ la solution de $y' ${a > 0 ? '+' : '-'} ${co(Math.abs(a))}y = ${c}x${n > 1 ? `^${n}` : ''}\,${ex06(-a)}$ telle que $y(0) = ${y0}$.

On pose $y(x) = z(x)\,${ex06(-a)}$. Alors $y(${x1}) = K\,e^{${-a * x1}}$. **Calcule $K$.**`, answer: String(K), placeholder: 'Un entier',
      hint1: r`Calcule $y'$ avec la formule du produit, puis remplace dans l'équation : les termes en $z$ se compensent.`, hint2: r`Il reste $z'(x) = ${c}x${n > 1 ? `^${n}` : ''}$, avec $z(0) = y(0) = ${y0}$. Et $K = z(${x1})$.`,
      solution: r`$y' = (z' ${a > 0 ? '-' : '+'} ${co(Math.abs(a))}z)\,${ex06(-a)}$. L'équation devient $z'\,${ex06(-a)} = ${c}x${n > 1 ? `^${n}` : ''}\,${ex06(-a)}$, donc $z'(x) = ${c}x${n > 1 ? `^${n}` : ''}$.

On intègre : $z(x) = ${co(c / (n + 1))}x^${n + 1} + C$, et $z(0) = y(0) = ${y0}$ donne $C = ${y0}$.

$K = z(${x1}) = ${c / (n + 1) * x1 ** (n + 1)} ${pm(y0)} = ${K}$.

Ici, chercher une solution de la forme $A\,${ex06(-a)}$ échouerait : cette fonction est déjà solution de l'équation homogène.`
    });
  };
  const peche06 = (tier) => {
    let p, q, M; do { p = rnd(1, 6); q = rnd(p + 1, 10); M = pick([1, 2, 5, 10]); } while ((p * q) % M && M > 1 && tier === 3);
    const S = p + q, [an, ad] = G.simplifyFraction(S, M), [cn, cd] = G.simplifyFraction(p * q, M);
    return exo({
      title: 'Population avec prélèvement constant', skill: 'Trouver les équilibres et leur stabilité',
      statement: r`Une population de poissons $N(t)$ (en tonnes) vérifie $N' = ${an === 1 && ad === 1 ? '' : fr(an, ad)}N - ${M === 1 ? '' : fr(1, M)}N^2 - ${fr(cn, cd)}$. Le dernier terme est un prélèvement constant.

**Donne le couple (équilibre instable ; équilibre stable).**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(instable ; stable)',
      hint1: r`Les équilibres annulent le second membre : c'est une équation du second degré.`, hint2: r`${M === 1 ? 'Résous' : `Multiplie par $${M}$, puis résous`} $N^2 - ${S}N + ${p * q} = 0$. Étudie ensuite le signe du second membre.`,
      solution: r`Les équilibres vérifient $N^2 - ${S}N + ${p * q} = 0$${M === 1 ? '' : ` (on a multiplié par $-${M}$)`}. $\Delta = ${S * S - 4 * p * q} = ${q - p}^2$ : les racines sont $${p}$ et $${q}$.

Le second membre s'écrit $-${M === 1 ? '' : fr(1, M)}(N - ${p})(N - ${q})$ : il est positif entre $${p}$ et $${q}$, négatif à l'extérieur.

• Près de $${q}$ : croissance en dessous, décroissance au-dessus. L'équilibre est **stable**.
• Près de $${p}$ : c'est l'inverse, l'équilibre est **instable**. Si la population passe sous $${p}$ tonne${p > 1 ? 's' : ''}, elle s'effondre.`
    });
  };
  const perfusion06 = () => {
    const [pc, n] = pick([[50, 1], [70, 2], [75, 2], [80, 3], [87, 3], [90, 4], [95, 5], [96, 5], [97, 6], [98, 6], [99, 7]]), T = pick([2, 3, 4, 5, 6, 8, 12]), d = pick(['n', 'h']);
    return exo({
      title: 'Perfusion : temps pour atteindre le plateau', skill: 'Exploiter la solution de y\' + ky = d avec une demi-vie',
      statement: r`Un animal reçoit un médicament par perfusion à débit constant. La concentration vérifie $C' + kC = d$ et $C(0) = 0$, avec $k = \dfrac{\ln 2}{${T}}$ ($t$ en heures).

**Quel est le plus petit nombre entier de ${d === 'n' ? r`demi-vies (périodes de $${T}$ h)` : r`périodes de $${T}$ h`} au bout duquel $C$ atteint au moins $${pc}\,\%$ de sa valeur limite ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Résous l'équation : la valeur limite est $\dfrac{d}{k}$.`, hint2: r`$C(t) = \dfrac{d}{k}\left(1 - e^{-kt}\right)$, et $e^{-k \times ${T}n} = \dfrac{1}{2^n}$.`,
      solution: r`La solution est $C(t) = \dfrac{d}{k}(1 - e^{-kt})$, et elle tend vers $\dfrac{d}{k}$.

Au bout de $n$ périodes, $t = ${T}n$ et $e^{-kt} = e^{-n\ln 2} = \dfrac{1}{2^n}$. La fraction atteinte est donc $1 - \dfrac{1}{2^n}$.

On veut $\dfrac{1}{2^n} \le ${nb((100 - pc) / 100)}$. ${n > 1 ? r`Pour $n = ${n - 1}$, $\dfrac{1}{${2 ** (n - 1)}} ${1 / 2 ** (n - 1) > (100 - pc) / 100 ? '>' : r`\le`} ${nb((100 - pc) / 100)}$ : c'est insuffisant. ` : ''}Pour $n = ${n}$, $\dfrac{1}{${2 ** n}} \le ${nb((100 - pc) / 100)}$ : la réponse est $${n}$, soit $${n * T}$ h.

Ce nombre ne dépend pas du débit $d$ : augmenter le débit élève le plateau, sans l'atteindre plus vite.`
    });
  };
  const compartiments06 = () => {
    let a, b; do { a = rnd(1, 5); b = rnd(1, 6); } while (a === b); const X = Math.abs(b - a) * rnd(1, 8), K = X * a / (b - a);
    return exo({
      title: 'De l\'intestin au sang : deux compartiments', skill: 'Enchaîner deux équations différentielles',
      statement: r`Une dose de $${X}$ mg passe de l'intestin au sang. Les quantités $x(t)$ (intestin) et $y(t)$ (sang) vérifient :

$x' = -${co(a)}x$ avec $x(0) = ${X}$, et $y' = ${co(a)}x - ${co(b)}y$ avec $y(0) = 0$.

Alors $y(t) = K\left(${ex06(-a, 't')} - ${ex06(-b, 't')}\right)$. **Calcule $K$.**`, answer: String(K), placeholder: 'Un entier',
      hint1: r`Résous d'abord la première équation, puis remplace $x$ dans la seconde.`, hint2: r`$y' + ${co(b)}y = ${X * a}${ex06(-a, 't')}$. Cherche une solution particulière $A${ex06(-a, 't')}$.`,
      solution: r`**Intestin.** $x(t) = ${X}${ex06(-a, 't')}$.

**Sang.** $y' + ${co(b)}y = ${X * a}${ex06(-a, 't')}$. Avec $y_p = A${ex06(-a, 't')}$ : $(-${a} + ${b})A = ${X * a}$, donc $A = ${K}$.

Les solutions sont $y(t) = ${co(K)}${ex06(-a, 't')} + \lambda ${ex06(-b, 't')}$, et $y(0) = 0$ donne $\lambda = ${-K}$. Donc $K = ${K}$.

${K < 0 ? r`$K$ est négatif, mais la parenthèse l'est aussi pour $t > 0$, car $${b} < ${a}$ : la quantité $y(t)$ est bien positive.` : r`Pour $t > 0$, la parenthèse est positive, car $${a} < ${b}$ : la quantité $y(t)$ est bien positive.`}`
    });
  };
  const VRAI06 = [
    [r`La différence de deux solutions de $y' + a(x)y = f(x)$ est solution de $y' + a(x)y = 0$.`, r`Le second membre disparaît dans la soustraction.`],
    [r`Si une solution de $y' = 3y$ s'annule en un point, elle est nulle partout.`, r`Les solutions sont $\lambda e^{3x}$ : si l'une s'annule, alors $\lambda = 0$.`],
    [r`Si $F(c) = 0$, la fonction constante égale à $c$ est solution de $y' = F(y)$.`, r`Sa dérivée est nulle, et $F(c) = 0$ : l'égalité est vérifiée.`],
    [r`Si $a > 0$, toutes les solutions de $y' + ay = b$ tendent vers $\dfrac{b}{a}$ en $+\infty$.`, r`Elles s'écrivent $\dfrac{b}{a} + \lambda e^{-ax}$, et l'exponentielle tend vers $0$.`],
    [r`Si l'équation caractéristique a pour racines $-1 \pm 3i$, toutes les solutions de l'équation homogène tendent vers $0$ en $+\infty$.`, r`Elles s'écrivent $e^{-t}(\lambda\cos 3t + \mu\sin 3t)$ : la parenthèse est bornée.`],
    [r`Dans le modèle logistique, une population qui part de $N(0) = K$ reste constante.`, r`$K$ est un équilibre : le second membre s'y annule.`]
  ];
  const FAUX06 = [
    [r`La somme de deux solutions de $y' + y = 1$ est solution de $y' + y = 1$.`, r`La somme vérifie $y' + y = 2$. C'est vrai seulement pour une équation homogène.`],
    [r`Les solutions de $y' + 3y = 0$ sont les fonctions $x \mapsto \lambda e^{3x}$.`, r`Le signe est faux : ce sont les fonctions $\lambda e^{-3x}$.`],
    [r`Les solutions de $y'' + 4y = 0$ sont les fonctions $t \mapsto \lambda e^{2t} + \mu e^{-2t}$.`, r`L'équation caractéristique $r^2 + 4 = 0$ a pour racines $\pm 2i$ : les solutions sont $\lambda\cos 2t + \mu\sin 2t$.`],
    [r`Tout équilibre d'une équation $y' = F(y)$ est stable.`, r`Pour $y' = y$, l'équilibre $0$ est instable : les autres solutions s'en éloignent.`],
    [r`Dans le modèle logistique avec $0 < N(0) < K$, la population atteint la valeur $K$ au bout d'un temps fini.`, r`Elle s'en approche sans jamais l'atteindre : $N(t) \to K$ quand $t \to +\infty$.`],
    [r`La méthode d'Euler donne la valeur exacte de la solution dès que le pas est inférieur à $0{,}1$.`, r`Elle donne une valeur approchée. Pour $y' = y$, elle remplace $e^h$ par $1 + h$.`]
  ];
  const juger06 = () => juger({
    titre: 'Équations différentielles : juger des affirmations', competence: 'Vérifier des propriétés des solutions', sujet: r`Pour chaque affirmation, reviens à la forme des solutions.`,
    vrais: VRAI06, faux: FAUX06, indice: 'Remplace la fonction proposée dans l\'équation : c\'est la vérification la plus sûre.', indice2: r`$y' + ay = 0$ a pour solutions $\lambda e^{-ax}$.`
  });
  const ordre06 = () => pick([
    () => { const a = rnd(2, 6); return preuve({
      titre: 'toutes les solutions de y\' + ay = 0', sujet: r`On veut démontrer que les solutions de $(H) : y' + ${a}y = 0$ sur $\mathbb{R}$ sont exactement les fonctions $x \mapsto \lambda e^{-${a}x}$.`,
      etapes: [
        r`Soit $y$ une fonction dérivable sur $\mathbb{R}$. On pose $z(x) = y(x)\,e^{${a}x}$.`,
        r`On dérive ce produit : $z'(x) = (y'(x) + ${a}y(x))\,e^{${a}x}$.`,
        r`L'exponentielle ne s'annule jamais. Donc $y$ est solution de $(H)$ si et seulement si $z'$ est nulle.`,
        r`Sur l'intervalle $\mathbb{R}$, cela équivaut à : $z$ est constante, égale à un réel $\lambda$.`,
        r`En revenant à $y$, on obtient $y(x) = z(x)\,e^{-${a}x} = \lambda e^{-${a}x}$.`
      ],
      retenir: r`On travaille par équivalences : on obtient d'un coup que ces fonctions sont solutions et qu'il n'y en a pas d'autre.`
    }); },
    () => preuve({
      titre: 'la structure des solutions', sujet: r`$y_p$ est une solution de $(E) : y' + a(x)y = f(x)$. On veut démontrer que toute solution de $(E)$ est la somme de $y_p$ et d'une solution de l'équation homogène $(H)$.`,
      etapes: [
        r`Soit $y$ une solution quelconque de $(E)$. On pose $h = y - y_p$.`,
        r`On calcule $h' + a(x)h = (y' + a(x)y) - (y_p' + a(x)y_p)$.`,
        r`Les deux parenthèses sont égales à $f(x)$, car $y$ et $y_p$ sont solutions de $(E)$ : leur différence est nulle.`,
        r`Donc $h$ est solution de $(H)$, et $y = y_p + h$ a bien la forme annoncée.`
      ],
      retenir: r`Une seule solution particulière suffit, quelle que soit la façon de la trouver.`
    }),
    () => preuve({
      titre: 'résoudre le modèle logistique', sujet: r`Une population $N$ vérifie $N' = N(1 - N)$, avec $N(0) = \dfrac{1}{4}$. On admet que $N$ ne s'annule pas. On cherche $N(t)$ et sa limite en $+\infty$.`,
      etapes: [
        r`$N$ ne s'annule pas, donc on peut poser $z = \dfrac{1}{N}$. Alors $z' = -\dfrac{N'}{N^2}$.`,
        r`On remplace $N'$ par $N(1 - N)$ : on obtient $z' = -\dfrac{1}{N} + 1$, c'est-à-dire $z' = -z + 1$.`,
        r`Cette équation est linéaire. Ses solutions sont $z(t) = 1 + \lambda e^{-t}$.`,
        r`La condition $z(0) = \dfrac{1}{N(0)} = 4$ donne $\lambda = 3$.`,
        r`On revient à la population : $N(t) = \dfrac{1}{1 + 3e^{-t}}$, qui tend vers $1$.`
      ],
      retenir: r`Le changement de fonction $z = \dfrac{1}{N}$ transforme une équation non linéaire en équation linéaire. L'énoncé le donne toujours.`
    })
  ])();
  const erreurEDO06 = () => {
    const a = rnd(2, 5), c = rnd(-5, 5, [0]), b = -a * c, y0 = c + rnd(-6, 7, [0, -c]), faux = pick([1, 2, 3, 4]); // y' = ay + b
    const c1 = faux === 2 ? -c : c, l = faux === 3 ? y0 : y0 - c1, e = faux === 1 ? -a : a, cf = faux === 4 ? -c1 : c1;
    return G._errorQuestion({
      sujet: 'équation d\'ordre 1 avec condition initiale', competence: 'Contrôler la résolution d\'une équation différentielle',
      intro: r`Un étudiant résout $y' = ${a}y ${pm(b)}$, avec $y(0) = ${y0}$.`,
      lignes: [r`Les solutions de l'équation homogène sont $\lambda ${ex06(e)}$.`, r`La fonction constante égale à $${c1}$ est une solution particulière.`, r`La condition initiale donne $\lambda = ${l}$.`, r`La solution est $y(x) = ${co(l)}${ex06(e)} ${pm(cf)}$.`],
      fausse: faux, pourquoi: { 1: r`L'équation homogène est $y' = ${a}y$, soit $y' - ${a}y = 0$ : l'exponentielle est $${ex06(a)}$.`, 2: r`Une constante $c$ est solution si $0 = ${a}c ${pm(b)}$, donc $c = ${c}$.`, 3: r`La condition s'applique à la solution complète : $\lambda ${pm(c)} = ${y0}$, donc $\lambda = ${y0 - c}$.`, 4: r`On ajoute la solution particulière $${c}$, avec son signe. En $0$, la formule de l'étudiant ne redonne pas $${y0}$.` }[faux],
      correction: r`$y(x) = \lambda ${ex06(a)} ${pm(c)}$ et $\lambda = ${y0 - c}$, donc $y(x) = ${co(y0 - c)}${ex06(a)} ${pm(c)}$. On vérifie $y(0) = ${y0}$.`,
      indice: r`Vérifie d'abord chaque fonction en la remplaçant dans l'équation.`, indice2: r`Solution générale : solution particulière, plus $\lambda e^{${a}x}$. La condition initiale vient en dernier.`
    }, 'veto-06', 3);
  };

  // ===================================================================== veto-07 : fonctions de deux variables
  /** Somme de monômes [coefficient, exposant de x, exposant de y] en LaTeX */
  const mono07 = (l) => l.filter((m) => m[0]).map(([c, i, j], k) => {
    const v = (i ? (i > 1 ? `x^${i}` : 'x') : '') + (j ? (j > 1 ? `y^${j}` : 'y') : ''), a = Math.abs(c), s = v ? (a === 1 ? '' : nb(a)) + v : nb(a);
    return k ? `${c < 0 ? '-' : '+'} ${s}` : `${c < 0 ? '-' : ''}${s}`;
  }).join(' ') || '0';
  const val07 = (l, x, y) => total(l.map(([c, i, j]) => c * x ** i * y ** j));
  const dx07 = (l) => l.filter((m) => m[1]).map(([c, i, j]) => [c * i, i - 1, j]), dy07 = (l) => l.filter((m) => m[2]).map(([c, i, j]) => [c * j, i, j - 1]);
  const niveauPoint07 = () => {
    const f = [[rnd(1, 3), 2, 0], [rnd(-3, 3, [0]), 1, 1], [rnd(1, 3), 0, 2]], a = [rnd(-3, 3, [0]), rnd(-3, 3, [0])], k = val07(f, ...a), autre = Math.random() < 0.5, B = pick([[-a[0], -a[1]], [-a[0], -a[1]], [a[0], -a[1]], [a[1], a[0]]]), kB = val07(f, ...B); // f(-x, -y) = f(x, y)
    if (autre && B[0] === a[0] && B[1] === a[1]) return niveauPoint07();
    return exo({
      title: 'Niveau de la ligne qui passe par un point', skill: 'Reconnaître une ligne de niveau',
      statement: r`Soit $f(x, y) = ${mono07(f)}$. **${autre ? r`La ligne de niveau de $f$ qui passe par $A(${a[0]} ; ${a[1]})$ passe-t-elle aussi par $B(${B[0]} ; ${B[1]})$ ?` : r`Quel est le niveau $k$ de la ligne de niveau de $f$ qui passe par $A(${a[0]} ; ${a[1]})$ ?`}**${autre ? '\n\n*Écrire oui ou non.*' : ''}`, answer: autre ? (k === kB ? 'oui' : 'non') : String(k), placeholder: autre ? 'oui ou non' : 'Un entier',
      hint1: r`La ligne de niveau $k$ est l'ensemble des points où $f(x, y) = k$.`, hint2: autre ? r`Deux points sont sur la même ligne de niveau si $f$ y prend la même valeur.` : r`Remplace $x$ par $${a[0]}$ et $y$ par $${a[1]}$.`,
      solution: r`$f(${a[0]}, ${a[1]}) = ${f.map(([c, i, j], n) => `${n ? pm(c * a[0] ** i * a[1] ** j) : c * a[0] ** i * a[1] ** j}`).join(' ')} = ${k}$.

La ligne de niveau qui passe par $A$ a donc pour équation $${mono07(f)} = ${k}$.${autre ? r`

$f(${B[0]}, ${B[1]}) = ${kB}$ : ${k === kB ? r`c'est le même niveau, donc la ligne passe aussi par $B$.` : r`ce n'est pas le même niveau, donc elle ne passe pas par $B$.`}` : ''}`
    });
  };
  const deriveeSeconde07 = () => {
    const a = rnd(2, 5), b = rnd(-4, 5, [0]), c = rnd(1, 4), x = rnd(-2, 3, [0]), y = rnd(-2, 3, [0]), f = [[a, 3, 1], [b, 1, 2], [c, 0, 3]], quoi = pick(['x', 'y']), d1 = quoi === 'x' ? dx07(f) : dy07(f), d2 = quoi === 'x' ? dx07(d1) : dy07(d1), v = val07(d2, x, y);
    return exo({
      title: 'Dériver deux fois par rapport à la même variable', skill: 'Calculer une dérivée partielle seconde',
      statement: r`Soit $f(x, y) = ${mono07(f)}$. **Calcule $\dfrac{\partial^2 f}{\partial ${quoi}^2}(${x}, ${y})$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Dérive une première fois par rapport à $${quoi}$, en traitant $${quoi === 'x' ? 'y' : 'x'}$ comme une constante.`, hint2: r`$\dfrac{\partial f}{\partial ${quoi}}(x, y) = ${mono07(d1)}$. Dérive encore par rapport à $${quoi}$.`,
      solution: r`$\dfrac{\partial f}{\partial ${quoi}}(x, y) = ${mono07(d1)}$, puis $\dfrac{\partial^2 f}{\partial ${quoi}^2}(x, y) = ${mono07(d2)}$.

En $(${x}, ${y})$, on trouve $${v}$. On remplace $x$ et $y$ par leurs valeurs seulement à la fin.`
    });
  };
  const petiteVariation07 = () => {
    const f0 = rnd(5, 40), p = rnd(-9, 9, [0]), q = rnd(-9, 9, [0, p]), a = rnd(1, 5), b = rnd(1, 5), h = pick([0.1, 0.2, -0.1, 0.01, 0.02]), k = pick([0.1, -0.2, -0.1, 0.03, -0.01]), v = G.roundNum(f0 + h * p + k * q, 6);
    return exo({
      title: 'Estimer une valeur avec le gradient', skill: 'Utiliser la formule de petite variation',
      statement: r`$f$ est de classe $C^1$, avec $f(${a}, ${b}) = ${f0}$ et $\nabla f(${a}, ${b}) = (${p}, ${q})$.

**Donne la valeur approchée de $f(${nb(a + h)} ; ${nb(b + k)})$ fournie par le gradient.**${DEC}`, answer: txt(v), placeholder: 'Un nombre décimal',
      hint1: r`De combien varie $x$ ? De combien varie $y$ ? Attention aux signes.`, hint2: r`$f(a + h, b + k) \approx f(a, b) + h\,\partial_1 f(a, b) + k\,\partial_2 f(a, b)$.`,
      solution: r`Ici, $h = ${nb(h)}$ et $k = ${nb(k)}$. Chaque variable apporte sa contribution :

$f(${nb(a + h)} ; ${nb(b + k)}) \approx ${f0} + ${par(h)} \times ${par(p)} + ${par(k)} \times ${par(q)} = ${f0} ${pm(h * p)} ${pm(k * q)} = ${nb(v)}$.`
    });
  };
  const carteNiveaux07 = () => {
    const [u, v] = pick([[1, 1], [1, 2], [2, 1], [2, 3], [3, 2], [1, 3], [3, 1]]), m = (u * v) / G.gcd(u, v), s = m * pick([1, 2, 5, 10].filter((t) => t * m <= 30)), c = rnd(0, 3) * s, a = s / u, b = s / v;
    const X = 6, Y = 6, g = repere(0, X, 0, Y, 40), lignes = [];
    for (let j = 1; u * j <= X + X * u && j <= 8; j++) { // droite x/u + y/v = j, coupée par le cadre
      const pts = [[u * j, 0], [0, v * j], [X, v * (j - X / u)], [u * (j - Y / v), Y]].filter(([x, y]) => x >= 0 && x <= X && y >= 0 && y <= Y), uniq = pts.filter((p, i) => pts.findIndex((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) < 1e-9) === i);
      if (uniq.length === 2 && u * j <= X && v * j <= Y) lignes.push([j, uniq]);
    }
    const L3 = lignes.slice(0, 3), fig = svg(g.w, g.h, `Lignes de niveau : ${L3.map(([j]) => `niveau ${c + j * s}, droite passant par (${u * j} ; 0) et (0 ; ${v * j})`).join(' ; ')}. Au point (0 ; 0), le niveau est ${c}`, g.b + L3.map(([j]) => L(g.X(u * j), g.Y(0), g.X(0), g.Y(v * j), { c: BLUE, w: 2.6 }) + T(g.X(u * j * 0.5) + 12, g.Y(v * j * 0.5) - 6, String(c + j * s), { c: BLUE, s: 15 })).join('') + dot(g.X(0), g.Y(0), RED, 5) + T(g.X(0) + 14, g.Y(0) - 8, String(c), { c: RED, s: 15 }));
    return exo({
      title: 'Lire un gradient sur une carte', skill: 'Lire des lignes de niveau',
      statement: r`Voici des lignes de niveau d'une fonction $f(x, y) = ax + by + c$. Chaque droite porte son niveau, et le niveau à l'origine est indiqué en rouge.${fig}**Donne le couple $(a ; b)$.**${COUPLE}`, answer: `(${a} ; ${b})`, placeholder: '(a ; b)',
      hint1: r`Déplace-toi le long de l'axe des abscisses : de combien $f$ augmente-t-elle entre l'origine et la première droite ?`, hint2: r`$a$ est l'augmentation de $f$ quand $x$ augmente de $1$, à $y$ fixé. De même pour $b$.`,
      solution: r`**Axe des abscisses.** De $(0 ; 0)$ à $(${u} ; 0)$, $f$ passe de $${c}$ à $${c + s}$ : elle augmente de $${s}$ pour ${u > 1 ? `$${u}$ unités` : 'une unité'}. Donc $a = ${u > 1 ? `\\dfrac{${s}}{${u}} = ` : ''}${a}$.

**Axe des ordonnées.** De $(0 ; 0)$ à $(0 ; ${v})$, $f$ augmente aussi de $${s}$. Donc $b = ${v > 1 ? `\\dfrac{${s}}{${v}} = ` : ''}${b}$.

Le gradient $(${a}, ${b})$ est perpendiculaire aux lignes de niveau, et dirigé vers les niveaux plus élevés.`
    });
  };
  const sensibilite07 = () => {
    const [nom, tx, i, j, d] = pick([['Le volume d\'une cellule cylindrique est', r`V(x, y) = \pi x^2y`, 2, 1, r`$x$ est le rayon et $y$ la hauteur`], ['L\'indice de corpulence est', r`I(x, y) = \dfrac{x}{y^2}`, 1, -2, r`$x$ est la masse et $y$ la taille`], ['Le débit dans un petit vaisseau est proportionnel à', r`D(x, y) = \dfrac{x^4}{y}`, 4, -1, r`$x$ est le rayon et $y$ la longueur`], ['La surface d\'une feuille est modélisée par', r`S(x, y) = \dfrac{3}{4}xy`, 1, 1, r`$x$ est la longueur et $y$ la largeur`], ['La puissance dissipée est', r`P(x, y) = x\,y^2`, 1, 2, r`$x$ est la résistance et $y$ l'intensité`]]), a = pick([-2, -1, 1, 2, 3]), b = pick([-2, -1, 1, 2, 3]), v = i * a + j * b, nomF = tx[0];
    const pct = (z) => `${z > 0 ? 'augmente' : 'diminue'} de $${Math.abs(z)}\\,\\%$`;
    return exo({
      title: 'Effet de deux petites variations relatives', skill: 'Estimer une variation en pourcentage',
      statement: r`${nom} $${tx}$, où ${d}. $x$ ${pct(a)} et $y$ ${pct(b)}.

**Estime, au premier ordre, la variation de $${nomF}$ en pourcentage.** Compte une baisse négativement.`, answer: String(v), placeholder: 'Un entier relatif',
      hint1: r`Écris la petite variation de $${nomF}$ avec ses dérivées partielles, puis divise par $${nomF}$.`, hint2: r`Pour $${nomF} = c\,x^{i}y^{j}$, la variation relative est environ $i\,\dfrac{h}{x} + j\,\dfrac{k}{y}$.`,
      solution: r`Avec des accroissements $h$ et $k$, la variation de $${nomF}$ est environ $h\,\partial_1 ${nomF} + k\,\partial_2 ${nomF}$. On divise par $${nomF}(x, y)$ : on trouve $${i === 1 ? '' : i}\dfrac{h}{x} ${j < 0 ? '-' : '+'} ${Math.abs(j) === 1 ? '' : Math.abs(j)}\dfrac{k}{y}$, car $${nomF}$ contient $x$ à la puissance $${i}$ et $y$ à la puissance $${j}$.

La variation est donc d'environ $${i} \times ${par(a)} ${pm(j)} \times ${par(b)} = ${v}$, en pourcentage.

L'exposant mesure la sensibilité : ici, une erreur sur $${Math.abs(i) > Math.abs(j) ? 'x' : 'y'}$ ${Math.abs(i) === Math.abs(j) ? 'compte autant qu\'une erreur sur $x$' : `compte ${Math.max(Math.abs(i), Math.abs(j))} fois plus`}.`
    });
  };
  const retrouverF07 = () => {
    const a = rnd(1, 4), b = rnd(-4, 4, [0]), c = rnd(-3, 4, [0]), d = rnd(-6, 6, [0]), f = [[a, 2, 0], [b, 1, 1], [c, 0, 2]], x = rnd(-2, 3, [0]), y = rnd(-2, 3, [0]), v = val07(f, x, y) + d;
    return exo({
      title: 'Retrouver une fonction par son gradient', skill: 'Intégrer une variable après l\'autre',
      statement: r`Une fonction $f$ vérifie, pour tous $x$ et $y$ : $\partial_1 f(x, y) = ${mono07(dx07(f))}$, $\partial_2 f(x, y) = ${mono07(dy07(f))}$ et $f(0, 0) = ${d}$.

**Calcule $f(${x}, ${y})$.**`, answer: String(v), placeholder: 'Un entier',
      hint1: r`Cherche une primitive de $\partial_1 f$ par rapport à $x$, à $y$ fixé. La « constante » peut dépendre de $y$.`, hint2: r`$f(x, y) = ${mono07([f[0], f[1]])} + g(y)$. Dérive par rapport à $y$ pour trouver $g'$.`,
      solution: r`À $y$ fixé, on intègre par rapport à $x$ : $f(x, y) = ${mono07([f[0], f[1]])} + g(y)$.

On dérive par rapport à $y$ : $\partial_2 f(x, y) = ${mono07([[b, 1, 0]])} + g'(y)$. Donc $g'(y) = ${mono07([[2 * c, 0, 1]])}$ et $g(y) = ${mono07([[c, 0, 2]])} + C$, avec $C = f(0, 0) = ${d}$.

$f(x, y) = ${mono07(f)} ${pm(d)}$, donc $f(${x}, ${y}) = ${v}$.`
    });
  };
  const rayonNiveau07 = () => {
    const a = rnd(-4, 4, [0]), b = rnd(-4, 4, [0]), R2v = pick([1, 4, 9, 16, 25, 5, 10, 13]), k = R2v - a * a - b * b;
    return exo({
      title: 'Une ligne de niveau qui est un cercle', skill: 'Reconnaître une ligne de niveau par forme canonique',
      statement: r`Soit $f(x, y) = ${mono07([[1, 2, 0], [1, 0, 2], [-2 * a, 1, 0], [-2 * b, 0, 1]])}$. La ligne de niveau $${k}$ de $f$ est un cercle. **Quel est le carré de son rayon ?**`, answer: String(R2v), placeholder: 'Un entier',
      hint1: r`Écris $f(x, y) = ${k}$, puis fais apparaître deux carrés.`, hint2: r`$x^2 ${pm(-2 * a)}x = (x ${pm(-a)})^2 - ${a * a}$, et de même avec $y$.`,
      solution: r`$f(x, y) = (x ${pm(-a)})^2 - ${a * a} + (y ${pm(-b)})^2 - ${b * b}$.

L'équation $f(x, y) = ${k}$ devient $(x ${pm(-a)})^2 + (y ${pm(-b)})^2 = ${k} + ${a * a} + ${b * b} = ${R2v}$.

C'est le cercle de centre $(${a} ; ${b})$ ; le carré de son rayon est $${R2v}$. Le minimum de $f$, $${-a * a - b * b}$, est atteint au centre.`
    });
  };
  const sommeCarres07 = () => {
    const n = 3, P = suite(n, () => [rnd(-5, 7), rnd(-5, 7)]), sx = total(P.map((p) => p[0])), sy = total(P.map((p) => p[1]));
    if (sx % 3 || sy % 3 || new Set(P.map(String)).size < 3) return sommeCarres07();
    const noms = ['A', 'B', 'C'];
    return exo({
      title: 'Point le plus proche de trois points', skill: 'Minimiser une somme de carrés de distances',
      statement: r`On veut placer un abreuvoir $M(x ; y)$ pour trois enclos situés en ${P.map((p, i) => `$${noms[i]}(${p[0]} ; ${p[1]})$`).join(', ').replace(/, (?=[^,]*$)/, ' et ')}. On minimise $f(x, y) = MA^2 + MB^2 + MC^2$.

**Donne les coordonnées du point $M$ qui convient.**${COUPLE}`, answer: `(${sx / 3} ; ${sy / 3})`, placeholder: '(x ; y)',
      hint1: r`Écris $f(x, y)$ comme une somme de carrés, puis cherche le point critique.`, hint2: r`$\partial_1 f(x, y) = 2(x - x_A) + 2(x - x_B) + 2(x - x_C)$.`,
      solution: r`$\partial_1 f(x, y) = 2(3x ${pm(-sx).replace('+ 0', '- 0')}) = 0$ donne $x = ${sx / 3}$. $\partial_2 f(x, y) = 2(3y ${pm(-sy).replace('+ 0', '- 0')}) = 0$ donne $y = ${sy / 3}$.

Le seul point critique est $(${sx / 3} ; ${sy / 3})$ : c'est le point moyen des trois enclos.

**C'est un minimum.** En développant, $f(${sx / 3} + h, ${sy / 3} + k) - f(${sx / 3}, ${sy / 3}) = 3h^2 + 3k^2 \ge 0$.`.replace('f(0 + h', 'f(h').replace(', 0 + k)', ', k)').replace(/3([xy]) - 0/g, '3$1')
    });
  };
  const pointCritique07 = () => {
    const a = rnd(1, 3), b = rnd(-3, 3, [0]), c = rnd(1, 3), x = rnd(-3, 4), y = rnd(-3, 4), p = -(2 * a * x + b * y), q = -(b * x + 2 * c * y);
    if ((!x && !y) || 4 * a * c === b * b) return pointCritique07();
    return exo({
      title: 'Imposer un point critique', skill: 'Écrire que le gradient est nul',
      statement: r`Soit $f(x, y) = ${mono07([[a, 2, 0], [b, 1, 1], [c, 0, 2]])} + px + qy$. Le point $(${x}, ${y})$ est un point critique de $f$.

**Donne le couple $(p ; q)$.**${COUPLE}`, answer: `(${p} ; ${q})`, placeholder: '(p ; q)',
      hint1: r`En un point critique, les deux dérivées partielles sont nulles.`, hint2: r`$\partial_1 f(x, y) = ${mono07([[2 * a, 1, 0], [b, 0, 1]])} + p$ et $\partial_2 f(x, y) = ${mono07([[b, 1, 0], [2 * c, 0, 1]])} + q$.`,
      solution: r`$\partial_1 f(x, y) = ${mono07([[2 * a, 1, 0], [b, 0, 1]])} + p$. En $(${x}, ${y})$, cette expression vaut $${-p} + p$ : elle est nulle si $p = ${p}$.

$\partial_2 f(x, y) = ${mono07([[b, 1, 0], [2 * c, 0, 1]])} + q$. En $(${x}, ${y})$, elle vaut $${-q} + q$ : elle est nulle si $q = ${q}$.

Rien ne dit encore si ce point est un extremum : il faut étudier le signe de $f(${x} + h, ${y} + k) - f(${x}, ${y})$.`
    });
  };
  const parametreMin07 = () => {
    const a = rnd(1, 5), b = rnd(1, 5), B = 4 * a * b, m = Math.ceil(Math.sqrt(B)) - 1;
    return exo({
      title: 'Paramètre : minimum ou point col ?', skill: 'Étudier un signe par forme canonique',
      statement: r`Pour un réel $m$, soit $f(x, y) = ${mono07([[a, 2, 0]])} + mxy + ${mono07([[b, 0, 2]])}$. Son point critique est $(0, 0)$.

**Quel est le plus grand entier $m$ pour lequel $f(x, y) > 0$ dès que $(x, y) \neq (0, 0)$ ?**`, answer: String(m), placeholder: 'Un entier',
      hint1: r`Mets sous forme canonique en $x$, comme pour un trinôme.`, hint2: r`$f(x, y) = ${a === 1 ? '' : a}\left(x + \dfrac{m}{${2 * a}}y\right)^2 + \left(${b} - \dfrac{m^2}{${4 * a}}\right)y^2$.`,
      solution: r`Forme canonique en $x$ : $f(x, y) = ${a === 1 ? '' : a}\left(x + \dfrac{m}{${2 * a}}y\right)^2 + \left(${b} - \dfrac{m^2}{${4 * a}}\right)y^2$.

• Si $m^2 < ${B}$, les deux termes sont positifs et ne s'annulent ensemble qu'en $(0, 0)$ : $f(x, y) > 0$ ailleurs, c'est un minimum.
• Si $m^2 \ge ${B}$, on choisit $y = ${2 * a}$ et $x = -m$ : le premier carré est nul, et $f \le 0$. La condition n'est plus vérifiée.

Il faut donc $m^2 < ${B}$. Comme $${m}^2 = ${m * m} < ${B} \le ${(m + 1) ** 2} = ${m + 1}^2$, le plus grand entier est $${m}$.`
    });
  };
  const contrainte07 = (tier) => {
    // maximiser x y^n sous p x + q y = S : x = S/((n+1)p), y = nS/((n+1)q)
    const n = tier === 3 ? 1 : 2, p = rnd(1, 3), q = rnd(1, 3), x = rnd(1, 6) * (n === 2 && q > 1 ? q : 1) * (n === 1 && (p % q) ? q : 1), S = (n + 1) * p * x, y = n * S / ((n + 1) * q);
    if (!Number.isInteger(y) || S > 90) return contrainte07(tier);
    const g = n === 1 ? r`x\,\dfrac{${S} - ${co(p)}x}{${q}}` : '';
    return exo({
      title: 'Répartir une ressource', skill: 'Remplacer une contrainte dans une fonction de deux variables',
      statement: r`Une plante répartit $${S}$ unités d'azote entre $x$ feuilles et $y$ racines : $${co(p)}x + ${co(q)}y = ${S}$. On admet que sa croissance est $f(x, y) = xy${n === 2 ? '^2' : ''}$, avec $x \ge 0$ et $y \ge 0$.

**Donne le couple $(x ; y)$ qui rend $f$ maximale.**${COUPLE}`, answer: `(${x} ; ${y})`, placeholder: '(x ; y)',
      hint1: r`La contrainte lie $x$ et $y$ : exprime ${n === 2 ? r`$x$ en fonction de $y$` : r`$y$ en fonction de $x$`} pour obtenir une fonction d'une seule variable.`, hint2: n === 2 ? r`$x = ${p === 1 ? `${S} - ${co(q)}y` : r`\dfrac{${S} - ${co(q)}y}{${p}}`}$, donc il faut maximiser $(${S} - ${co(q)}y)\,y^2$.` : r`$y = ${q === 1 ? `${S} - ${co(p)}x` : r`\dfrac{${S} - ${co(p)}x}{${q}}`}$, donc il faut maximiser $x(${S} - ${co(p)}x)$.`,
      solution: n === 2 ? r`La contrainte donne ${p === 1 ? '' : r`$${p}x = ${S} - ${co(q)}y$, soit `}$x = ${p === 1 ? `${S} - ${co(q)}y` : r`\dfrac{${S} - ${co(q)}y}{${p}}`}$. ${p === 1 ? 'Il faut' : r`Au facteur $\dfrac{1}{${p}}$ près, il faut`} maximiser $g(y) = (${S} - ${co(q)}y)\,y^2 = ${S}y^2 - ${co(q)}y^3$ sur $\left[0 ; ${fr(S, q)}\right]$.

$g'(y) = ${2 * S}y - ${3 * q}y^2 = ${3 * q}y(${y} - y)$ : positif pour $0 < y < ${y}$, négatif ensuite. Le maximum est atteint en $y = ${y}$, puis $x = ${x}$.

Le gradient de $f$ n'est pas nul en ce point : la recherche se fait sur un segment, pas sur un ouvert.` : r`La contrainte donne $y = ${q === 1 ? `${S} - ${co(p)}x` : r`\dfrac{${S} - ${co(p)}x}{${q}}`}$. ${q === 1 ? 'Il faut' : r`Au facteur $\dfrac{1}{${q}}$ près, il faut`} maximiser $g(x) = x(${S} - ${co(p)}x) = ${S}x - ${co(p)}x^2$ sur $\left[0 ; ${fr(S, p)}\right]$.

C'est un trinôme : $g'(x) = ${S} - ${2 * p}x$ s'annule en $x = ${x}$, avec le signe $+$ avant et $-$ après. Alors $y = ${y}$.

Chaque organe reçoit la moitié de l'azote : $${p} \times ${x} = ${q} \times ${y} = ${S / 2}$.`
    });
  };
  const VRAI07 = [
    [r`Si $f$ est de classe $C^1$ sur un ouvert et a un minimum local en $(a, b)$, alors $\nabla f(a, b) = (0, 0)$.`, r`C'est la condition nécessaire du cours, valable sur un ouvert.`],
    [r`Si $f$ est de classe $C^2$, dériver par rapport à $x$ puis à $y$, ou l'inverse, donne le même résultat.`, r`C'est le théorème de Schwarz.`],
    [r`$\partial_1 f(a, b)$ est la dérivée en $a$ de la fonction d'une variable $x \mapsto f(x, b)$.`, r`C'est la définition : on bloque la seconde variable.`],
    [r`Pour $f(x, y) = x^2 + y^2$, la ligne de niveau $9$ est le cercle de centre $(0, 0)$ et de rayon $3$.`, r`$x^2 + y^2 = 9$ est l'équation de ce cercle.`],
    [r`La fonction $f(x, y) = (x - 1)^2 + (y + 2)^2$ a un minimum global en $(1, -2)$.`, r`Une somme de carrés est positive, et elle vaut $0$ en ce point.`],
    [r`Si $(x(t), y(t))$ reste sur une ligne de niveau de $f$, la dérivée de $t \mapsto f(x(t), y(t))$ est nulle.`, r`Cette fonction de $t$ est constante.`]
  ];
  const FAUX07 = [
    [r`Tout point critique de $f$ est un extremum local.`, r`Pour $f(x, y) = x^2 - y^2$, le point critique $(0, 0)$ est un point col.`],
    [r`Pour $f(x, y) = x^2y$, on a $\partial_1 f(x, y) = 2xy + x^2$.`, r`On bloque $y$ : $\partial_1 f(x, y) = 2xy$. Le terme $x^2$ vient de l'autre dérivée partielle.`],
    [r`Si $f(h, 0) \ge 0$ et $f(0, k) \ge 0$ pour tous $h$ et $k$, avec $f(0, 0) = 0$, alors $f$ a un minimum en $(0, 0)$.`, r`Regarder les axes ne suffit pas. Pour $f(x, y) = x^2 + y^2 + 3xy$, $f(1, -1) = -1 < 0$.`],
    [r`Le gradient de $f$ en un point est le nombre $\partial_1 f + \partial_2 f$.`, r`C'est un **vecteur**, dont les coordonnées sont les deux dérivées partielles.`],
    [r`Pour $g(t) = f(t, t)$, on a $g'(t) = \partial_1 f(t, t)$.`, r`Les deux variables bougent : $g'(t) = \partial_1 f(t, t) + \partial_2 f(t, t)$.`],
    [r`Sur le carré $[0 ; 1] \times [0 ; 1]$, bords compris, une fonction de classe $C^1$ a un gradient nul en tout point où elle est maximale.`, r`Sur un bord, c'est faux : $f(x, y) = x$ est maximale pour $x = 1$, et son gradient est $(1, 0)$.`]
  ];
  const juger07 = () => juger({
    titre: 'Deux variables : juger des affirmations', competence: 'Distinguer condition nécessaire et condition suffisante', sujet: r`$f$ est une fonction de deux variables, à valeurs réelles.`,
    vrais: VRAI07, faux: FAUX07, indice: 'Cherche dans chaque affirmation une hypothèse oubliée : ouvert, toutes les directions, les deux variables…', indice2: r`Teste avec $x^2 - y^2$ et $x^2 + y^2 + 3xy$.`
  });
  const ordre07 = () => pick([
    () => preuve({
      titre: 'le gradient s\'annule en un extremum', sujet: r`$f$ est de classe $C^1$ sur $\mathbb{R}^2$ et a un maximum local en $(a, b)$. On veut démontrer que $\nabla f(a, b) = (0, 0)$.`,
      etapes: [
        r`On fixe la seconde variable : on pose $\varphi(x) = f(x, b)$, une fonction d'**une** variable.`,
        r`Pour $x$ proche de $a$, on a $f(x, b) \le f(a, b)$, c'est-à-dire $\varphi(x) \le \varphi(a)$ : $\varphi$ a un maximum local en $a$.`,
        r`Cette fonction $\varphi$ est dérivable sur $\mathbb{R}$, donc sa dérivée est nulle en ce maximum : $\varphi'(a) = 0$.`,
        r`Or $\varphi'(a)$ est, par définition, $\partial_1 f(a, b)$. Donc $\partial_1 f(a, b) = 0$.`,
        r`On recommence avec $y \mapsto f(a, y)$ : on obtient de même $\partial_2 f(a, b) = 0$, et le gradient est nul.`
      ],
      retenir: r`On ramène un problème à deux variables à deux problèmes à une variable. La réciproque est fausse.`
    }),
    () => { const k = rnd(3, 6); return preuve({
      titre: 'un point critique qui n\'est pas un extremum', sujet: r`Soit $f(x, y) = x^2 + y^2 - ${k}xy$. On veut démontrer que $(0, 0)$ est un point critique, mais pas un extremum local.`,
      etapes: [
        r`On calcule $\partial_1 f(x, y) = 2x - ${k}y$ et $\partial_2 f(x, y) = 2y - ${k}x$.`,
        r`Ces deux dérivées partielles sont nulles en $(0, 0)$ : c'est bien un point critique. De plus, $f(0, 0) = 0$.`,
        r`On compare maintenant $f$ à cette valeur $0$, dans deux directions. Pour $h \neq 0$, le long de l'axe des abscisses, $f(h, 0) = h^2 > 0$.`,
        r`Le long de la droite $y = x$, au contraire, $f(h, h) = -${k - 2 === 1 ? '' : k - 2}h^2 < 0$.`,
        r`Aussi près que l'on veut de $(0, 0)$, $f$ prend donc des valeurs strictement positives et strictement négatives : ce n'est ni un minimum, ni un maximum.`
      ],
      retenir: r`Pour prouver qu'il n'y a pas d'extremum, deux directions suffisent. Pour prouver qu'il y en a un, il faut toutes les directions.`
    }); },
    () => { const m = pick([2, 4, 6]), h = m / 2, r0 = rnd(1, 4), b = h * h + r0; return preuve({
      titre: 'un minimum global par forme canonique', sujet: r`Soit $f(x, y) = x^2 + ${m}xy + ${b}y^2$. On veut démontrer que $f$ a un minimum global, atteint seulement en $(0, 0)$.`,
      etapes: [
        r`On regroupe les termes qui contiennent $x$ dans un carré : $x^2 + ${m}xy = (x + ${co(h)}y)^2 - ${h * h === 1 ? '' : h * h}y^2$.`,
        r`On remplace dans $f$ : $f(x, y) = (x + ${co(h)}y)^2 + ${co(r0)}y^2$.`,
        r`C'est une somme de deux termes positifs, donc $f(x, y) \ge 0 = f(0, 0)$ : $f$ a un minimum global en $(0, 0)$.`,
        r`Si $f(x, y) = 0$, les deux carrés sont nuls : $y = 0$, puis $x + ${co(h)}y = 0$.`,
        r`On en déduit $x = 0$ : le minimum n'est atteint qu'en $(0, 0)$.`
      ],
      retenir: r`La forme canonique traite toutes les directions à la fois : c'est l'argument à utiliser pour un minimum.`
    }); }
  ])();
  const erreurCritique07 = () => {
    const a = rnd(1, 3), b = rnd(1, 3) * pick([1, -1]), c = rnd(1, 3), x = rnd(-3, 3, [0]), y = rnd(-3, 3, [0, x]), D = 4 * a * c - b * b, d = -(2 * a * x + b * y), e = -(b * x + 2 * c * y), faux = pick([1, 2, 3, 4]);
    if (!d || !e || D <= 0) return erreurCritique07();
    const f = [[a, 2, 0], [b, 1, 1], [c, 0, 2], [d, 1, 0], [e, 0, 1]], g1 = [[2 * a, 1, 0], [b, 0, 1], [d, 0, 0]], g2 = [[b, 1, 0], [2 * c, 0, 1], [e, 0, 0]], v = val07(f, x, y), s1 = faux === 1 ? [[2 * a, 1, 0], [b, 0, 1]] : g1, s2 = faux === 2 ? [[b, 1, 0], [2 * c, 0, 1], [d, 0, 0]] : g2;
    if (faux === 2 && d === e) return erreurCritique07();
    let X = x, Y = y; const k1 = faux === 1 ? 0 : d, k2 = faux === 2 ? d : e;
    if (faux < 3) { X = (-k1 * 2 * c + k2 * b) / D; Y = (-k2 * 2 * a + k1 * b) / D; } else if (faux === 3) { X = y; Y = x; }
    if (!Number.isInteger(X) || !Number.isInteger(Y)) return erreurCritique07();
    const V = faux === 4 ? v + pick([2, -2, 4]) : val07(f, X, Y);
    if (faux === 3 && 2 * a * X + b * Y + d === 0) return erreurCritique07();
    return G._errorQuestion({
      sujet: 'recherche d\'un point critique', competence: 'Contrôler un calcul de point critique',
      intro: r`Un étudiant cherche le point critique de $f(x, y) = ${mono07(f)}$, puis la valeur de $f$ en ce point.`,
      lignes: [r`$\partial_1 f(x, y) = ${mono07(s1)}$`, r`$\partial_2 f(x, y) = ${mono07(s2)}$`, r`Ces deux expressions sont nulles pour $(x, y) = (${X}, ${Y})$.`, r`En ce point, $f$ vaut $${nb(V)}$.`],
      fausse: faux, pourquoi: { 1: r`Le terme $${mono07([[d, 1, 0]])}$ a pour dérivée $${d}$ par rapport à $x$ : il ne disparaît pas.`, 2: r`La constante doit venir du terme $${mono07([[e, 0, 1]])}$ : c'est $${e}$, et non $${d}$.`, 3: r`On a échangé les deux coordonnées : dans $\partial_1 f$, on trouve $${2 * a * X + b * Y + d}$ et non $0$.`, 4: r`$f(${x}, ${y}) = ${v}$.` }[faux],
      correction: r`$\partial_1 f(x, y) = ${mono07(g1)}$ et $\partial_2 f(x, y) = ${mono07(g2)}$ s'annulent en $(${x}, ${y})$, et $f(${x}, ${y}) = ${v}$.`,
      indice: r`Recalcule chaque dérivée partielle terme par terme, puis remplace.`, indice2: r`Pour dériver par rapport à $x$, $y$ est une constante. Vérifie le point dans les **deux** équations.`
    }, 'veto-07', 3);
  };

  Object.assign(G, {
    'complement_veto-01'(tier) {
      return tire(tier, { 1: [sommeConstante01, changeIndice01, valeurAbsolue01, contreExemples01, toursBoucle01], 2: [sommeDouble01, programmeDouble01, intervalleVersAbs01, juger01], 3: [intervertir01, juger01, ordre01, erreurSomme01], 4: [telescopeFactorielle01, adn01, ordre01, intervertir01] });
    },
    'complement_veto-02'(tier) {
      return tire(tier, { 1: [cosDouble02, moduleQuotient02, degre02, viete02], 2: [sinQuadrant02, unPlusTan02, produitReel02, quotient02, figureComplexe02, programmeTrinomes02, juger02], 3: [racineCarree02, racineDouble02, erreurArgument02, solutionsTrigo02, juger02, ordre02], 4: [polynomeRacines02, puissance02, telescopePoly02, ordre02, racineDouble02] });
    },
    'complement_veto-03'(tier) {
      return tire(tier, { 1: [pointFixe03, caracteristique03, equivalent03, escalier03], 2: [seuil03, croissances03, constantes03, escalier03, juger03], 3: [limitePointsFixes03, rangGaranti03, serieExpo03, juger03, ordre03, erreurSuite03], 4: [auxiliaire03, bevertonHolt03, serieExpo03, ordre03, limitePointsFixes03] });
    },
    'complement_veto-04'(tier) {
      return tire(tier, { 1: [deriveeArctan04, tangente04, puissanceFraction04, continuite04, figureSolutions04], 2: [dichotomie04, pic04, equivalentDL04, figureSolutions04, juger04], 3: [equivalentDL04, puissanceX04, raccordC1_04, juger04, ordre04, erreurDerivee04], 4: [troisSolutions04, maxDifference04, ordre04, equivalentDL04, puissanceX04] });
    },
    'complement_veto-05'(tier) {
      return tire(tier, { 1: [primitiveCondition05, chasles05, parite05, deriverIntegrale05], 2: [aireFigure05, trapezes05, changeAffine05, parite05, juger05], 3: [racineChange05, gauss05, deriverIntegrale05, juger05, ordre05, erreurIPP05, lnPuissance05], 4: [reste05, lnPuissance05, exposition05, ordre05, gauss05] });
    },
    'complement_veto-06'(tier) {
      return tire(tier, { 1: [retrouverEquation06, penteSolution06, demiVie06, figureEquilibre06], 2: [figureEquilibre06, combiner06, homogeneVariable06, euler06, juger06], 3: [trigo06, variation06, peche06, juger06, ordre06, erreurEDO06], 4: [perfusion06, compartiments06, trigo06, ordre06] });
    },
    'complement_veto-07'(tier) {
      return tire(tier, { 1: [niveauPoint07, deriveeSeconde07, petiteVariation07], 2: [carteNiveaux07, sensibilite07, retrouverF07, rayonNiveau07, juger07], 3: [sommeCarres07, pointCritique07, contrainte07, juger07, ordre07, erreurCritique07], 4: [parametreMin07, contrainte07, ordre07, retrouverF07] });
    }
  });
})();
