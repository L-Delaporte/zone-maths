/**
 * Exercices générés supplémentaires de L3, première moitié (groupes, anneaux, topologie, Banach, surfaces, démonstrations) :
 * README, « Aides à l'apprentissage dans l'entraînement ». Suite du niveau : js/complementsL3b.js.
 * Chaque méthode ['complement_' + id](palier) renvoie un exercice, ou null si le palier n'est pas prévu ; generateForChapter
 * (js/generatorsCore.js) en tire une grande partie des questions (COMPLEMENT_RATE_SUP).
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l3.js, lancé par test_complements_sup.js.
 * L'aria-label décrit exactement chaque figure : il sert aux lecteurs d'écran et au recalcul.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const suite = (a, b) => [...Array(b - a + 1)].map((_, i) => a + i);
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;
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
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  /** Décimal en LaTeX : « 0{,}25 » */
  const dec = (x) => String(Math.round(x * 1e6) / 1e6).replace('.', '{,}');
  const vec = (l) => `(${l.join(' ; ')})`;
  /** Réponse attendue d'un n-uplet */
  const rep = (l) => `(${l.join(';')})`;
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const ppcm = (a, b) => a * b / pgcd(a, b);
  const premier = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const diviseurs = (n) => suite(1, n).filter((d) => n % d === 0);
  const phi = (n) => suite(1, n).filter((k) => pgcd(k, n) === 1).length;
  const mod = (a, n) => ((a % n) + n) % n;
  const s_ = (n) => (n > 1 ? 's' : '');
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
  /** Raisonnement faux : { intro, l: lignes, f: rang de la première ligne fausse, p: pourquoi, c: correction, i, i2: indices } */
  const erreur = (sujet, competence, b) => G._errorQuestion({ sujet, competence, intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 });

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', SOFT = 'var(--text-muted, #64748b)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R2 = (v) => Math.round(v * 100) / 100;
  const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${R2(w)} ${R2(h)}" width="${R2(w)}" height="${R2(h)}" style="width:100%; max-width:${R2(w)}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  const T = (x, y, s, o = {}) => `<text x="${R2(x)}" y="${R2(y)}" text-anchor="${o.a || 'middle'}" font-family="system-ui, sans-serif" font-size="${o.s || 14}" font-weight="${o.w || 700}" fill="${o.c || INK}">${s}</text>`;
  const L = (x1, y1, x2, y2, o = {}) => `<line x1="${R2(x1)}" y1="${R2(y1)}" x2="${R2(x2)}" y2="${R2(y2)}" stroke="${o.c || INK}" stroke-width="${o.w || 2}"${o.d ? ` stroke-dasharray="${o.d}"` : ''}/>`;
  const cercle = (x, y, ray, o = {}) => `<circle cx="${R2(x)}" cy="${R2(y)}" r="${R2(ray)}" fill="${o.f || 'none'}" stroke="${o.c || BLUE}" stroke-width="${o.w || 2.4}"/>`;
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

  // Permutations : tableau des images, s[i] est l'image de i + 1
  const cycles = (s) => { const vu = new Set(), out = []; s.forEach((_, i) => { if (vu.has(i)) return; const c = []; for (let j = i; !vu.has(j); j = s[j] - 1) { vu.add(j); c.push(j + 1); } if (c.length > 1) out.push(c); }); return out; };
  const cyc = (list) => (list.length ? list.map((c) => `(${c.join(r`\,`)})`).join('') : r`\text{id}`);
  const deCycles = (n, list) => { const s = suite(1, n); list.forEach((c) => c.forEach((x, i) => { s[x - 1] = c[(i + 1) % c.length]; })); return s; };
  const deuxLignes = (s) => mat([suite(1, s.length), s]);
  const ordreDe = (s) => cycles(s).reduce((m, c) => ppcm(m, c.length), 1);
  const signe = (s) => (cycles(s).reduce((m, c) => m + c.length - 1, 0) % 2 ? -1 : 1);
  /** Classe de k dans Z/nZ : barre courte ou longue */
  const cl = (k) => (String(k).length > 1 ? r`\overline{${k}}` : r`\bar{${k}}`);
  const ZZ = (n) => r`\mathbb{Z}/${n}\mathbb{Z}`;

  // ===================================================================== L3-GRP1 : morphismes, sous-groupes distingués, quotients
  const permAlea = (n) => melange(suite(1, n));
  const lireCycle = (s) => cycles(s).map((c) => `$${c.concat(c[0]).join(r` \to `)}$`).join(', puis ');

  const permOrdreSigne = () => {
    const n = rnd(6, 8); let s;
    do s = permAlea(n); while (cycles(s).length < 2 || ordreDe(s) > 15);
    const c = cycles(s), o = ordreDe(s), e = signe(s), pairs = c.filter((x) => x.length % 2 === 0).length;
    return exo({
      title: 'Ordre et signature d\'une permutation donnée par ses images', skill: 'Décomposer une permutation en cycles disjoints',
      statement: r`Soit $\sigma = ${deuxLignes(s)}$ dans $\mathfrak{S}_{${n}}$.

**Donner l'ordre $m$ et la signature $\varepsilon$ de $\sigma$.**

*Écrire le couple $(m ; \varepsilon)$, par exemple (6 ; -1).*`,
      answer: rep([o, e]), placeholder: '(m ; ε)',
      hint1: r`Pars de $1$ et suis les images jusqu'à revenir à $1$ : tu obtiens un premier cycle. Recommence avec un nombre qui n'y figure pas.`, hint2: r`Pour des cycles disjoints, l'ordre est le PPCM des longueurs, et un cycle de longueur $k$ a pour signature $(-1)^{k-1}$.`,
      solution: r`**Cycles.** On suit les images : ${lireCycle(s)}. Donc $\sigma = ${cyc(c)}$.

**Ordre.** Les cycles sont disjoints : $m = \text{ppcm}(${c.map((x) => x.length).join(', ')}) = ${o}$.

**Signature.** Un cycle de longueur paire a pour signature $-1$, un cycle de longueur impaire $1$. Il y a ici ${pairs} cycle${s_(pairs)} de longueur paire, donc $\varepsilon = ${e}$.`
    });
  };

  const classeQuotient = () => {
    let n, d, g, a;
    do { n = pick([12, 15, 16, 18, 20, 24, 28, 30, 36, 40, 42]); g = rnd(4, n - 2); d = pgcd(g, n); a = rnd(5, n - 1); } while (d < 3 || d === g || a <= d || a % d === 0 || n / d < 3);
    return exo({
      title: 'Classes modulo un sous-groupe', skill: 'Décrire les classes d\'un quotient de Z/nZ',
      statement: r`Dans $G = ${ZZ(n)}$, soit $H$ le sous-groupe engendré par $${cl(g)}$.

**Donner l'indice $i = [G : H]$ et le plus petit entier $k \ge 0$ tel que $\bar{k}$ soit dans la classe $${cl(a)} + H$.**

*Écrire le couple $(i ; k)$.*`,
      answer: rep([d, a % d]), placeholder: '(i ; k)',
      hint1: r`Cherche un générateur plus simple de $H$ : c'est le PGCD de $${g}$ et de $${n}$ qui compte.`, hint2: r`Si $H = \langle \bar{d} \rangle$ avec $d$ diviseur de $${n}$, deux entiers sont dans la même classe si et seulement s'ils ont le même reste modulo $d$.`,
      solution: r`**Le sous-groupe.** $${g} \wedge ${n} = ${d}$. Donc $H = \langle ${cl(d)} \rangle$ : ce sont les classes des multiples de $${d}$. Il a $\dfrac{${n}}{${d}} = ${n / d}$ éléments.

**L'indice.** Par le théorème de Lagrange, $i = \dfrac{${n}}{${n / d}} = ${d}$.

**Le représentant.** $\bar{k} \in ${cl(a)} + H$ si et seulement si $k - ${a}$ est un multiple de $${d}$. Or $${a} = ${d} \times ${Math.floor(a / d)} + ${a % d}$, donc $k = ${a % d}$.`
    });
  };

  const estSousGroupe = (n, l) => l.includes(0) && l.every((a) => l.every((b) => l.includes(mod(a - b, n))));
  const sousGroupesZn = () => {
    const n = pick([12, 16, 18, 20, 24, 30]), D = diviseurs(n).filter((d) => d > 1 && d < n && n / d <= 6);
    const ens = (l) => r`\{${l.map(cl).join(', ')}\}`, mult = (d) => suite(0, n / d - 1).map((k) => k * d);
    const bons = melange(D).slice(0, rnd(1, Math.min(3, D.length))).map(mult);
    const faux = [];
    while (faux.length + bons.length < 4) {
      const d = pick(D), a = rnd(2, n - 1), m = mult(d);
      const l = pick([m.slice(1), m.map((x) => x + rnd(1, d - 1)), suite(0, rnd(2, 5)), [0, a, n - a].sort((x, y) => x - y), suite(0, Math.floor((n - 1) / 5)).map((k) => 5 * k), m.concat(pick(suite(1, n - 1).filter((x) => x % d))).sort((x, y) => x - y)]);
      if (new Set(l).size < l.length || l.length < 2 || l.length > 7 || l.some((x) => x >= n) || estSousGroupe(n, l) || faux.concat(bons).some((x) => String(x) === String(l))) continue;
      faux.push(l);
    }
    const raison = (l) => {
      if (!l.includes(0)) return r`Il ne contient pas le neutre $\bar{0}$.`;
      for (const a of l) for (const b of l) if (!l.includes((a + b) % n)) return r`Il n'est pas stable : $${cl(a)} + ${cl(b)} = ${cl((a + b) % n)}$ n'y est pas.`;
      return '';
    };
    return G._multiQuestion({
      titre: 'Reconnaître les sous-groupes de Z/nZ', competence: 'Appliquer la définition d\'un sous-groupe',
      sujet: r`On travaille dans le groupe additif $${ZZ(n)}$. Les propositions justes sont celles qui donnent un **sous-groupe**.`,
      propositions: bons.map((l) => propo(`$${ens(l)}$`, true, r`C'est l'ensemble des multiples de $${cl(l[1])}$, c'est-à-dire $\langle ${cl(l[1])} \rangle$.`)).concat(faux.map((l) => propo(`$${ens(l)}$`, false, raison(l)))),
      indice: r`Vérifie dans l'ordre : le neutre $\bar{0}$ est-il présent ? La somme de deux éléments reste-t-elle dans la partie ?`, indice2: r`Les sous-groupes de $${ZZ(n)}$ sont les ensembles de multiples de $\bar{d}$, avec $d$ diviseur de $${n}$.`
    });
  };

  const ordreClasse = () => {
    let n, d, x;
    do { n = pick([24, 30, 36, 40, 48, 60, 72, 84, 90]); d = pick(diviseurs(n).filter((k) => k >= 6 && k < n)); x = rnd(2, n - 1); } while (pgcd(x, d) === 1 || x % d === 0);
    const e = pgcd(x, d), o = d / e, og = n / pgcd(x, n);
    return exo({
      title: 'Ordre d\'une classe dans un quotient', skill: 'Calculer un ordre dans G/H',
      statement: r`Soit $G = ${ZZ(n)}$ et $H = \langle ${cl(d)} \rangle$.

**Quel est l'ordre de la classe $${cl(x)} + H$ dans le groupe quotient $G/H$ ?**`,
      answer: String(o), placeholder: 'Un entier',
      hint1: r`Le neutre de $G/H$ est la classe $H$. À quelle condition sur $m$ a-t-on $m\,${cl(x)} \in H$ ?`, hint2: r`$m\,${cl(x)} \in H$ équivaut à $${d} \mid ${x}m$. Utilise ensuite le PGCD de $${x}$ et de $${d}$.`,
      solution: r`On cherche le plus petit $m \ge 1$ tel que $m(${cl(x)} + H) = H$, c'est-à-dire $m\,${cl(x)} \in H$.

$H$ est formé des classes des multiples de $${d}$, car $${d}$ divise $${n}$. La condition est donc $${d} \mid ${x}m$.

Or $${x} \wedge ${d} = ${e}$. On divise par $${e}$ : $${o} \mid ${lin([x / e], ['m'])}$, avec $${x / e} \wedge ${o} = 1$. Par le lemme de Gauss, $${o} \mid m$. L'ordre est donc $${o}$.

**Contrôle.** $${o}$ divise bien $|G/H| = ${d}$. Attention : dans $G$, l'ordre de $${cl(x)}$ est $${og}$${og === o ? ' aussi, mais ce n\'est pas toujours le cas' : ', qui est un multiple de cet ordre'}.`
    });
  };

  const compose = (s, t) => t.map((x) => s[x - 1]);
  const produitCycles = () => {
    const n = rnd(5, 7); let a, b, p;
    do {
      a = melange(suite(1, n)).slice(0, rnd(2, 4)); b = melange(suite(1, n)).slice(0, rnd(3, 4));
      p = compose(deCycles(n, [a]), deCycles(n, [b]));
    } while (!a.some((x) => b.includes(x)) || !cycles(p).length || ordreDe(p) === ppcm(a.length, b.length));
    const c = cycles(p), o = ordreDe(p), ta = deCycles(n, [a]), tb = deCycles(n, [b]), x = c[0][0];
    return exo({
      title: 'Ordre d\'un produit de cycles non disjoints', skill: 'Ramener un produit à des cycles disjoints',
      statement: r`Dans $\mathfrak{S}_{${n}}$, soit $\sigma = ${cyc([a])}${cyc([b])}$. Le produit se lit de droite à gauche.

**Quel est l'ordre de $\sigma$ ?**`,
      answer: String(o), placeholder: 'Un entier',
      hint1: 'Les deux cycles ont un élément commun : le PPCM de leurs longueurs ne donne pas l\'ordre.', hint2: r`Calcule l'image de chaque nombre : d'abord par $${cyc([b])}$, puis par $${cyc([a])}$. Écris ensuite $\sigma$ avec des cycles disjoints.`,
      solution: r`On calcule les images, en commençant par le cycle de droite. Par exemple, $${x} \mapsto ${tb[x - 1]}$ par $${cyc([b])}$, puis $${tb[x - 1]} \mapsto ${ta[tb[x - 1] - 1]}$ par $${cyc([a])}$. Donc $\sigma(${x}) = ${p[x - 1]}$.

En continuant : $\sigma = ${deuxLignes(p)} = ${cyc(c)}$.

Les cycles sont maintenant disjoints : l'ordre est ${c.length > 1 ? `le PPCM de leurs longueurs, c'est-à-dire $${o}$` : `la longueur du cycle, c'est-à-dire $${o}$`}.

Le PPCM des longueurs de départ, $${ppcm(a.length, b.length)}$, aurait donné un résultat faux.`
    });
  };

  const resteEuler = () => {
    let n, a, k, f;
    do { n = pick([9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 24, 25, 26, 28, 30]); a = rnd(2, 13); f = phi(n); k = rnd(40, 300); } while (pgcd(a, n) > 1 || a >= n || k % f < 2 || k % f > 4);
    const s = k % f, v = a ** s, R = v % n;
    return exo({
      title: 'Reste d\'une puissance avec le théorème d\'Euler', skill: 'Réduire un exposant modulo φ(n)',
      statement: r`**Quel est le reste de la division euclidienne de $${a}^{${k}}$ par $${n}$ ?**

*L'entier $${n}$ n'est pas premier : c'est le théorème d'Euler qu'il faut utiliser.*`,
      answer: String(R), placeholder: `Un entier entre 0 et ${n - 1}`,
      hint1: r`$${a}$ et $${n}$ sont premiers entre eux. Combien y a-t-il d'éléments inversibles dans $${ZZ(n)}$ ?`, hint2: r`$${a}^{\varphi(${n})} \equiv 1 \pmod{${n}}$. Divise l'exposant $${k}$ par $\varphi(${n})$.`,
      solution: r`$${a} \wedge ${n} = 1$ : la classe de $${a}$ est dans le groupe des inversibles de $${ZZ(n)}$, d'ordre $\varphi(${n}) = ${f}$. Donc $${a}^{${f}} \equiv 1 \pmod{${n}}$.

On divise l'exposant : $${k} = ${f} \times ${Math.floor(k / f)} + ${s}$. Donc $${a}^{${k}} \equiv ${a}^{${s}} \pmod{${n}}$.

$${a}^{${s}} = ${v}${v >= n ? ` = ${n} \\times ${Math.floor(v / n)} + ${R}` : ''}$ : le reste est $${R}$.`
    });
  };

  const indiceEngendre = () => {
    let n, a, l, f;
    for (;;) {
      n = pick([7, 9, 11, 13, 15, 16, 17, 19, 20, 21, 24, 28]); a = rnd(2, n - 2); f = phi(n);
      if (pgcd(a, n) > 1) continue;
      l = [1]; for (let x = a; x !== 1; x = x * a % n) l.push(x);
      if (l.length > 1 && l.length < 7 && f / l.length > 1) break;
    }
    return exo({
      title: 'Indice d\'un sous-groupe engendré', skill: 'Appliquer le théorème de Lagrange aux inversibles de Z/nZ',
      statement: r`Soit $G = (${ZZ(n)})^{\times}$ le groupe multiplicatif des inversibles de $${ZZ(n)}$, et $H = \langle ${cl(a)} \rangle$.

**Quel est l'indice $[G : H]$ ?**`,
      answer: String(f / l.length), placeholder: 'Un entier',
      hint1: r`Calcule les puissances successives de $${a}$ modulo $${n}$ jusqu'à retrouver $1$.`, hint2: r`$|G| = \varphi(${n})$, et l'indice est $\dfrac{|G|}{|H|}$.`,
      solution: r`**Ordre de $G$.** $|G| = \varphi(${n}) = ${f}$.

**Ordre de $H$.** Les puissances de $${a}$ modulo $${n}$ sont $${l.join(', ')}$, puis on retrouve $1$. Donc $|H| = ${l.length}$.

**Indice.** Par le théorème de Lagrange, $[G : H] = \dfrac{${f}}{${l.length}} = ${f / l.length}$. En particulier, $${cl(a)}$ n'engendre pas $G$.`
    });
  };

  /** [groupe, sous-groupe, distingué ou non, raison] */
  const DISTINGUES = [
    [r`\mathfrak{S}_3`, r`\langle (1\,2\,3) \rangle`, true, r`Il est d'indice $2$ : c'est $\mathfrak{A}_3$, le noyau de la signature.`],
    [r`\mathfrak{S}_4`, r`\langle (1\,2)(3\,4), \; (1\,3)(2\,4) \rangle`, true, r`Il est formé de l'identité et des trois doubles transpositions. La conjugaison conserve les longueurs des cycles : elle permute ces trois éléments.`],
    [r`\mathfrak{A}_4`, r`\langle (1\,2)(3\,4), \; (1\,3)(2\,4) \rangle`, true, r`Il contient toutes les doubles transpositions, et la conjugaison envoie une double transposition sur une double transposition.`],
    [r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,2\,3\,4) \rangle`, true, r`Le grand groupe a $8$ éléments (ce sont les isométries d'un carré) et le petit $4$ : un sous-groupe d'indice $2$ est distingué.`],
    [r`\langle (1\,2\,3\,4\,5\,6) \rangle`, r`\langle (1\,3\,5)(2\,4\,6) \rangle`, true, r`Le grand groupe est cyclique, donc abélien : tous ses sous-groupes sont distingués.`],
    [r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,3)(2\,4) \rangle`, true, r`$(1\,3)(2\,4)$ commute avec les deux générateurs du groupe : il est dans le centre.`],
    [r`\mathfrak{S}_3`, r`\langle (1\,2) \rangle`, false, r`$(1\,3)(1\,2)(1\,3)^{-1} = (2\,3)$ n'est pas dans le sous-groupe.`],
    [r`\mathfrak{S}_4`, r`\langle (1\,2\,3) \rangle`, false, r`En conjuguant par $(3\,4)$, on obtient $(1\,2\,4)$, qui n'est pas dans le sous-groupe.`],
    [r`\mathfrak{A}_4`, r`\langle (1\,2\,3) \rangle`, false, r`En conjuguant $(1\,2\,3)$ par $(1\,2)(3\,4)$, on obtient $(2\,1\,4)$, qui n'est pas dans le sous-groupe.`],
    [r`\mathfrak{A}_4`, r`\langle (1\,2)(3\,4) \rangle`, false, r`En conjuguant $(1\,2)(3\,4)$ par $(1\,2\,3)$, on obtient $(2\,3)(1\,4)$, qui n'est pas dans le sous-groupe.`],
    [r`\mathfrak{S}_4`, r`\langle (1\,2\,3\,4) \rangle`, false, r`En conjuguant par $(1\,2)$, on obtient $(2\,1\,3\,4)$, qui n'est pas une puissance de $(1\,2\,3\,4)$.`],
    [r`\langle (1\,2\,3\,4), \; (1\,3) \rangle`, r`\langle (1\,3) \rangle`, false, r`En conjuguant $(1\,3)$ par $(1\,2\,3\,4)$, on obtient $(2\,4)$, qui n'est pas dans le sous-groupe.`]
  ];
  const distingues = () => {
    const v = DISTINGUES.map(([g, h, ok, p]) => propo(r`$${h}$ dans $${g}$.`, ok, p));
    return juger({
      titre: 'Reconnaître les sous-groupes distingués', competence: 'Tester si un sous-groupe est distingué',
      sujet: 'Chaque proposition donne un sous-groupe, puis le groupe dans lequel on le considère. Les propositions justes sont celles où le sous-groupe est **distingué**.',
      vrai: v.filter((x) => x.v), faux: v.filter((x) => !x.v),
      indice: r`Conjugue un générateur du sous-groupe par un élément bien choisi du groupe : $\tau\,(a\,b\,c)\,\tau^{-1} = (\tau(a)\,\tau(b)\,\tau(c))$.`, indice2: r`Trois raccourcis : le groupe est abélien ; l'indice vaut $2$ ; le sous-groupe contient tous les éléments d'un même type.`
    });
  };

  const ZxZ = (a, b) => r`${ZZ(a)} \times ${ZZ(b)}`, U = (n) => r`(${ZZ(n)})^{\times}`;
  const isomorphes = () => {
    let a, b, c, d; const p = pick([5, 7, 11, 13]), m = rnd(3, 9);
    do { a = rnd(2, 9); b = rnd(2, 9); } while (pgcd(a, b) > 1);
    do { c = rnd(2, 10); d = rnd(2, 10); } while (pgcd(c, d) === 1);
    const V = [
      propo(r`$${ZxZ(a, b)} \simeq ${ZZ(a * b)}$`, true, r`$${a} \wedge ${b} = 1$ : c'est le théorème chinois.`),
      propo(r`$${U(p)} \simeq ${ZZ(p - 1)}$`, true, r`$${p}$ est premier : le groupe des inversibles est cyclique d'ordre $${p - 1}$.`),
      propo(r`$${U(8)} \simeq ${ZxZ(2, 2)}$`, true, r`Il a $4$ éléments, et $3^2$, $5^2$, $7^2$ sont congrus à $1$ modulo $8$ : tous les éléments autres que le neutre sont d'ordre $2$.`),
      propo(r`$\mathbb{U}_{${m}} \simeq ${ZZ(m)}$`, true, r`Le groupe des racines $${m}$-ièmes de l'unité est cyclique d'ordre $${m}$, engendré par $e^{2i\pi/${m}}$.`),
      propo(r`$${U(10)} \simeq ${ZZ(4)}$`, true, r`Ses éléments sont $1, 3, 7, 9$, et $3$ est d'ordre $4$ modulo $10$.`)
    ], F = [
      propo(r`$${ZxZ(c, d)} \simeq ${ZZ(c * d)}$`, false, r`Tout élément $x$ du produit vérifie $${ppcm(c, d)}x = 0$ : aucun n'est d'ordre $${c * d}$.`),
      propo(r`$\mathfrak{S}_3 \simeq ${ZZ(6)}$`, false, r`$\mathfrak{S}_3$ n'est pas abélien.`),
      propo(r`$${U(8)} \simeq ${ZZ(4)}$`, false, r`$3^2$, $5^2$ et $7^2$ sont congrus à $1$ modulo $8$ : il n'y a aucun élément d'ordre $4$.`),
      propo(r`$\mathfrak{A}_4 \simeq ${ZxZ(2, 6)}$`, false, r`Les deux groupes ont $12$ éléments, mais $\mathfrak{A}_4$ n'est pas abélien.`),
      propo(r`$${ZxZ(4, 4)} \simeq ${ZxZ(2, 8)}$`, false, r`Le second contient un élément d'ordre $8$. Le premier n'en contient pas : tout élément y vérifie $4x = 0$.`),
      propo(r`$${U(12)} \simeq ${ZZ(4)}$`, false, r`$5^2$, $7^2$ et $11^2$ sont congrus à $1$ modulo $12$ : il n'y a aucun élément d'ordre $4$.`)
    ];
    return juger({
      titre: 'Groupes isomorphes ou non', competence: 'Comparer deux groupes de même ordre', sujet: r`Les groupes $${ZZ('n')}$ et leurs produits sont munis de l'addition ; $${U('n')}$ et $\mathbb{U}_n$ sont munis de la multiplication.`,
      vrai: V, faux: F, indice: r`Un isomorphisme conserve l'ordre des éléments : cherche un ordre présent dans un groupe et absent de l'autre.`, indice2: r`$${ZxZ('a', 'b')}$ est cyclique si et seulement si $a \wedge b = 1$.`
    });
  };

  const GRP1_VRAI = [
    propo(r`Si $f : G \to G'$ est un morphisme et si $G$ est fini, alors $|\text{Im}(f)|$ divise $|G|$.`, true, r`$|G| = |\text{Ker}(f)| \times |\text{Im}(f)|$ par le premier théorème d'isomorphisme.`),
    propo(r`Tout sous-groupe d'un groupe cyclique est cyclique.`, true, r`C'est le cas dans $${ZZ('n')}$, dont les sous-groupes sont les $\langle \overline{n/d} \rangle$, et tout groupe cyclique d'ordre $n$ lui est isomorphe.`),
    propo(r`Si $x^2 = e$ pour tout $x \in G$, alors $G$ est abélien.`, true, r`$(xy)^2 = e$ donne $xy = (xy)^{-1} = y^{-1}x^{-1} = yx$.`),
    propo(r`L'image réciproque d'un sous-groupe distingué par un morphisme est distinguée.`, true, r`C'est le noyau de $\pi \circ f$, où $\pi$ est la projection sur le quotient.`),
    propo(r`Le centre $Z(G)$ est un sous-groupe distingué de $G$.`, true, r`Si $z \in Z(G)$, alors $gzg^{-1} = z$ pour tout $g$.`),
    propo(r`Si $|G| = 77$, tout sous-groupe de $G$ différent de $G$ est cyclique.`, true, r`Son ordre divise $77$ et n'est pas $77$ : il vaut $1$, $7$ ou $11$. Un groupe d'ordre premier est cyclique.`)
  ];
  const GRP1_FAUX = [
    propo(r`Si $G$ est fini et si $d$ divise $|G|$, alors $G$ possède un sous-groupe d'ordre $d$.`, false, r`$\mathfrak{A}_4$, d'ordre $12$, n'a pas de sous-groupe d'ordre $6$.`),
    propo(r`La réunion de deux sous-groupes de $G$ est un sous-groupe de $G$.`, false, r`Dans $\mathbb{Z}$, $2\mathbb{Z} \cup 3\mathbb{Z}$ contient $2$ et $3$, mais pas leur somme $5$.`),
    propo(r`Si $x$ est d'ordre $a$ et $y$ d'ordre $b$, alors $xy$ est d'ordre $\text{ppcm}(a, b)$.`, false, r`Dans $\mathfrak{S}_3$, $(1\,2)$ et $(1\,3)$ sont d'ordre $2$, et leur produit est d'ordre $3$.`),
    propo(r`Si $K$ est distingué dans $H$ et $H$ distingué dans $G$, alors $K$ est distingué dans $G$.`, false, r`Dans $\mathfrak{A}_4$, soit $H$ le groupe formé de l'identité et des doubles transpositions. $K = \langle (1\,2)(3\,4) \rangle$ est distingué dans $H$, qui est abélien, et $H$ l'est dans $\mathfrak{A}_4$. Mais $K$ ne l'est pas dans $\mathfrak{A}_4$.`),
    propo(r`L'image directe d'un sous-groupe distingué par un morphisme est toujours distinguée.`, false, r`C'est vrai si le morphisme est surjectif. Sinon, l'inclusion de $\langle (1\,2) \rangle$ dans $\mathfrak{S}_3$ donne un contre-exemple.`),
    propo(r`Un groupe dont tous les sous-groupes, sauf lui-même, sont cycliques est cyclique.`, false, r`Les sous-groupes de $\mathfrak{S}_3$ autres que lui-même sont d'ordre $1$, $2$ ou $3$, donc cycliques. $\mathfrak{S}_3$ ne l'est pas.`)
  ];
  const jugerGrp1 = () => juger({
    titre: 'Groupes et quotients : juger des affirmations', competence: 'Distinguer un théorème de sa fausse réciproque', sujet: r`Soit $G$ un groupe quelconque.`,
    vrai: GRP1_VRAI, faux: GRP1_FAUX, indice: r`Teste chaque affirmation sur $\mathfrak{S}_3$, $\mathfrak{A}_4$ et $\mathbb{Z}$ avant de la croire.`, indice2: r`Le théorème de Lagrange ne va que dans un sens, et beaucoup de formules sur les ordres demandent que les éléments commutent.`
  });

  const ordreGrp1 = () => pick([
    () => preuve('un groupe d\'ordre premier est cyclique', r`Soit $G$ un groupe d'ordre $p$, avec $p$ premier. On veut démontrer que $G$ est cyclique.`, [
      r`Comme $p \ge 2$, il existe un élément $g \in G$ différent de $e$.`,
      r`On considère le sous-groupe $\langle g \rangle$ engendré par cet élément. D'après le théorème de Lagrange, son ordre divise $p$.`,
      r`Or $p$ est premier : cet ordre vaut $1$ ou $p$. Il n'est pas égal à $1$, car $\langle g \rangle$ contient $e$ et $g$.`,
      r`Donc $\langle g \rangle$ a $p$ éléments : c'est $G$ tout entier, et $G$ est cyclique.`
    ], r`N'importe quel élément différent de $e$ engendre un groupe d'ordre premier.`),
    () => preuve('un groupe dont tous les carrés valent e est abélien', r`Soit $G$ un groupe tel que $x^2 = e$ pour tout $x \in G$. On veut démontrer que $G$ est abélien.`, [
      r`Soit $x \in G$. L'égalité $x^2 = e$ signifie $x^{-1} = x$ : chaque élément est son propre inverse.`,
      r`Soient $x, y \in G$. On applique cette remarque au produit $xy$ : $xy = (xy)^{-1}$.`,
      r`L'inverse d'un produit s'écrit dans l'ordre inverse. L'égalité précédente devient $xy = y^{-1}x^{-1}$.`,
      r`Chacun de ces deux inverses se simplifie, toujours grâce à la remarque : $y^{-1}x^{-1} = yx$. Donc $xy = yx$.`
    ], r`L'hypothèse porte sur tous les éléments : on l'utilise pour $x$, pour $y$ et pour $xy$.`),
    () => preuve('un groupe est abélien si G/Z(G) est cyclique', r`Soit $G$ un groupe et $Z$ son centre. On suppose que $G/Z$ est cyclique et on veut démontrer que $G$ est abélien.`, [
      r`Soit $aZ$ un générateur du groupe cyclique $G/Z$, avec $a \in G$.`,
      r`Soit $x \in G$. Sa classe est une puissance de ce générateur : $xZ = a^kZ$ pour un entier $k$.`,
      r`On revient à $G$ : il existe $z \in Z$ tel que $x = a^kz$. De même, tout $y \in G$ s'écrit $y = a^lz'$ avec $z' \in Z$.`,
      r`On multiplie ces deux écritures. Comme $z$ et $z'$ commutent avec tout, $xy = a^kz\,a^lz' = a^{k+l}zz'$.`,
      r`Cette dernière expression ne change pas si l'on échange les rôles de $x$ et de $y$. Donc $xy = yx$ : $G$ est abélien.`
    ], r`Le quotient $G/Z(G)$ n'est donc jamais cyclique, sauf s'il est réduit à un élément. C'est l'argument clé pour les groupes d'ordre $p^2$.`),
    () => preuve('un sous-groupe d\'indice 2 est distingué', r`Soit $H$ un sous-groupe d'indice $2$ de $G$, $h \in H$ et $g \in G$. On veut démontrer que $ghg^{-1} \in H$. C'est clair si $g \in H$ : on suppose $g \notin H$.`, [
      r`Il n'y a que deux classes à gauche, et $g \notin H$ : ce sont $H$ et $gH$, et elles forment une partition de $G$.`,
      r`On raisonne par l'absurde : si $ghg^{-1} \notin H$, alors cette partition donne $ghg^{-1} \in gH$.`,
      r`Il existe donc $k \in H$ tel que $ghg^{-1} = gk$.`,
      r`On simplifie par $g$ à gauche dans cette égalité : $hg^{-1} = k$, donc $g = k^{-1}h$.`,
      r`Ainsi $g$ est un produit d'éléments de $H$, donc $g \in H$ : c'est la contradiction cherchée.`
    ], r`Tout repose sur le fait qu'il n'y a que deux classes. Pour l'indice $3$, le résultat est faux : $\langle (1\,2) \rangle$ dans $\mathfrak{S}_3$.`)
  ])();

  const GRP1_ERREURS = [
    { intro: r`Dans $\mathfrak{S}_3$, un étudiant cherche l'ordre de $xy$, avec $x = (1\,2)$ et $y = (1\,3)$.`,
      l: [r`$x$ et $y$ sont des transpositions, donc $x^2 = \text{id}$ et $y^2 = \text{id}$.`, r`Donc $(xy)^2 = x^2y^2 = \text{id}$.`, r`L'ordre de $xy$ divise donc $2$.`, r`Comme $x \neq y$, on a $xy \neq \text{id}$. L'ordre de $xy$ est $2$.`],
      f: 2, p: r`$(xy)^2 = xyxy$. On ne peut l'écrire $x^2y^2$ que si $x$ et $y$ commutent, ce qui n'est pas le cas ici.`, c: r`On calcule directement $xy = (1\,2)(1\,3) = (1\,3\,2)$ : c'est un cycle de longueur $3$, donc $xy$ est d'ordre $3$.`,
      i: r`Cherche une ligne qui utilise une propriété vraie seulement dans un groupe abélien.`, i2: r`Écris $(xy)^2$ sans rien regrouper : $xyxy$.` },
    { intro: r`Soit $H = \{\text{id}, (1\,2)\}$ dans $G = \mathfrak{S}_3$. Un étudiant étudie le quotient.`,
      l: [r`$|G| = 6$ et $|H| = 2$, donc il y a $3$ classes à gauche modulo $H$.`, r`L'opération $(xH)(yH) = xyH$ fait de $G/H$ un groupe d'ordre $3$.`, r`$3$ est premier, donc $G/H$ est cyclique.`, r`Donc $G/H \simeq \mathbb{Z}/3\mathbb{Z}$.`],
      f: 2, p: r`Cette opération n'est bien définie que si $H$ est distingué. Or $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin H$.`, c: r`L'ensemble $G/H$ a bien $3$ éléments, mais ce n'est pas un groupe pour cette opération. Le sous-groupe $\mathfrak{A}_3$, lui, est distingué, et $\mathfrak{S}_3/\mathfrak{A}_3 \simeq \mathbb{Z}/2\mathbb{Z}$.`,
      i: r`Compter les classes et les multiplier sont deux choses différentes.`, i2: r`À quelle condition sur $H$ peut-on multiplier les classes ?` },
    { intro: r`Un étudiant étudie le groupe $\mathfrak{A}_4$ des permutations de signature $1$ de $\{1, 2, 3, 4\}$.`,
      l: [r`$|\mathfrak{A}_4| = \dfrac{4!}{2} = 12$.`, r`L'entier $6$ divise $12$.`, r`D'après le théorème de Lagrange, $\mathfrak{A}_4$ possède donc un sous-groupe $H$ d'ordre $6$.`, r`Ce sous-groupe est d'indice $2$, donc il est distingué dans $\mathfrak{A}_4$.`],
      f: 3, p: r`Le théorème de Lagrange dit que l'ordre d'un sous-groupe divise l'ordre du groupe. Il ne dit pas que chaque diviseur est l'ordre d'un sous-groupe.`, c: r`$\mathfrak{A}_4$ n'a aucun sous-groupe d'ordre $6$. S'il en avait un, $H$, il serait distingué d'indice $2$ : dans le quotient, tout carré serait neutre, donc $H$ contiendrait tous les carrés. Or les $8$ cycles de longueur $3$ sont des carrés, car $c = (c^2)^2$ : c'est trop pour $H$.`,
      i: r`Relis l'énoncé exact du théorème de Lagrange.`, i2: r`Dans quel sens va l'implication : du sous-groupe vers le diviseur, ou l'inverse ?` },
    { intro: r`Un étudiant cherche un morphisme injectif de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/8\mathbb{Z}$.`,
      l: [r`Un morphisme de source $\mathbb{Z}/6\mathbb{Z}$ est entièrement déterminé par l'image de $\bar{1}$.`, r`En posant $f(\bar{1}) = \bar{1}$, on définit donc un morphisme $f(\bar{k}) = \bar{k}$ de $\mathbb{Z}/6\mathbb{Z}$ dans $\mathbb{Z}/8\mathbb{Z}$.`, r`Si $f(\bar{k}) = \bar{0}$ avec $0 \le k \le 5$, alors $k = 0$.`, r`Le noyau de $f$ est réduit au neutre, donc $f$ est injectif.`],
      f: 2, p: r`Il faut que l'image de $\bar{1}$ vérifie $6f(\bar{1}) = \bar{0}$. Or $6 \times \bar{1} = \bar{6} \neq \bar{0}$ dans $\mathbb{Z}/8\mathbb{Z}$ : $f$ n'est pas bien définie.`, c: r`Un tel morphisme n'existe pas : l'image d'un morphisme injectif serait un sous-groupe d'ordre $6$ de $\mathbb{Z}/8\mathbb{Z}$, et $6$ ne divise pas $8$.`,
      i: r`$\bar{0} = \bar{6}$ dans $\mathbb{Z}/6\mathbb{Z}$. Les deux écritures donnent-elles la même image ?`, i2: r`Une application définie sur un quotient doit donner le même résultat pour tous les représentants.` }
  ];
  const erreurGrp1 = () => erreur('raisonnement sur un groupe', 'Repérer l\'argument faux dans une étude de groupe', pick(GRP1_ERREURS));

  const sousCycliques = () => {
    let a, b, d, N; const divisant = (k) => pgcd(a, k) * pgcd(b, k);
    do {
      a = pick([4, 6, 8, 9, 10, 12, 15, 18, 20]); b = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]); d = pick([2, 3, 4, 5, 6, 9, 10]); N = 0;
      suite(1, a).forEach((x) => suite(1, b).forEach((y) => { if (ppcm(a / pgcd(x, a), b / pgcd(y, b)) === d) N++; }));
    } while (N / phi(d) < 2);
    const D = diviseurs(d).filter((k) => k < d);
    return exo({
      title: 'Sous-groupes cycliques d\'un produit', skill: 'Compter des sous-groupes à partir des ordres des éléments',
      statement: r`**Combien le groupe $G = ${ZxZ(a, b)}$ possède-t-il de sous-groupes cycliques d'ordre $${d}$ ?**`,
      answer: String(N / phi(d)), placeholder: 'Un entier',
      hint1: r`Compte d'abord les éléments d'ordre $${d}$ dans $G$.`, hint2: r`Un sous-groupe cyclique d'ordre $${d}$ contient exactement $\varphi(${d})$ éléments d'ordre $${d}$.`,
      solution: r`**Éléments d'ordre $${d}$.** L'équation $kx = 0$ a $k \wedge n$ solutions dans $${ZZ('n')}$. Le nombre d'éléments de $G$ dont l'ordre divise $${d}$ est donc $(${d} \wedge ${a})(${d} \wedge ${b}) = ${pgcd(a, d)} \times ${pgcd(b, d)} = ${divisant(d)}$.

On retire ceux dont l'ordre est un diviseur de $${d}$ plus petit que $${d}$ (${D.length > 1 ? 'ordres' : 'ordre'} $${D.join(', ')}$) : il y en a $${divisant(d) - N}$. Il reste $${N}$ éléments d'ordre $${d}$.

**Regrouper.** Chaque sous-groupe cyclique d'ordre $${d}$ contient $\varphi(${d}) = ${phi(d)}$ générateur${s_(phi(d))}, et un élément d'ordre $${d}$ n'engendre qu'un seul sous-groupe. Il y en a donc $\dfrac{${N}}{${phi(d)}} = ${N / phi(d)}$.`
    });
  };

  const quotientZ2 = () => {
    const a = rnd(2, 6), d = rnd(3, 9), b = rnd(1, d - 1), q = d / pgcd(b, d);
    return exo({
      title: 'Quotient de Z² par deux vecteurs', skill: 'Décrire un quotient et calculer un ordre',
      statement: r`Dans le groupe additif $\mathbb{Z}^2$, soit $H$ le sous-groupe engendré par $u = (${a} ; ${b})$ et $v = (0 ; ${d})$.

**Donner l'ordre $N$ du groupe quotient $\mathbb{Z}^2/H$, puis l'ordre $m$ de la classe de $(1 ; 0)$ dans ce quotient.**

*Écrire le couple $(N ; m)$.*`,
      answer: rep([a * d, a * q]), placeholder: '(N ; m)',
      hint1: r`En ajoutant des multiples de $u$, on peut ramener la première coordonnée entre $0$ et $${a - 1}$. Que permet ensuite $v$ ?`, hint2: r`$m$ est le plus petit entier strictement positif tel que $(m ; 0) = ku + lv$ avec $k, l$ entiers.`,
      solution: r`**Ordre du quotient.** Soit $(x ; y) \in \mathbb{Z}^2$. En retranchant un multiple de $u$, on ramène $x$ entre $0$ et $${a - 1}$. En retranchant ensuite un multiple de $v$, on ramène $y$ entre $0$ et $${d - 1}$ sans changer $x$. Ce représentant est unique, donc $N = ${a} \times ${d} = ${a * d}$.

**Ordre de $(1 ; 0)$.** $(m ; 0) = ku + lv$ équivaut à $m = ${a}k$ et $${lin([b, d], ['k', 'l'])} = 0$. La seconde égalité a une solution entière $l$ si et seulement si $${d}$ divise $${lin([b], ['k'])}$${b === 1 ? '' : `, c'est-à-dire si $${q}$ divise $k$`}.

Le plus petit $k \ge 1$ est $${q}$, donc $m = ${a} \times ${q} = ${a * q}$.

**Contrôle.** $${a * q}$ divise bien $${a * d}$.${q === d ? ' Ici, $m = N$ : le quotient est cyclique, engendré par la classe de $(1 ; 0)$.' : ''}`
    });
  };

  const centreDerive = () => {
    let n, a, l;
    for (;;) {
      n = rnd(5, 21); a = rnd(2, n - 1); if (pgcd(a, n) > 1) continue;
      l = [1]; for (let x = a; x !== 1; x = x * a % n) l.push(x);
      if (l.length < 7) break;
    }
    const g = pgcd(a - 1, n), ab = lin([a - 1], ['b']);
    return exo({
      title: 'Centre et groupe dérivé d\'un groupe d\'applications affines', skill: 'Calculer un centre et un groupe dérivé',
      statement: r`Soit $G$ le groupe, pour la composition, des bijections de $${ZZ(n)}$ de la forme $x \mapsto cx + b$, avec $b \in ${ZZ(n)}$ quelconque et $c \in \{${l.join(', ')}\}$ : ce sont les puissances de $${a}$ modulo $${n}$.

**Donner l'ordre du centre $Z(G)$ et l'ordre du groupe dérivé $D(G)$.**

*Écrire le couple $(|Z(G)| ; |D(G)|)$.*`,
      answer: rep([g, n / g]), placeholder: '(|Z| ; |D|)',
      hint1: r`Note $t_b : x \mapsto x + b$ et $h : x \mapsto ${a}x$. Calcule $h \circ t_b \circ h^{-1}$, puis le commutateur de $h$ et de $t_b$.`, hint2: r`On trouve que $[h, t_b]$ est la translation de vecteur $${ab}$. Pour quels $b$ a-t-on $${ab} = 0$ modulo $${n}$ ?`,
      solution: r`Soit $t_b : x \mapsto x + b$ et $h : x \mapsto ${a}x$. Ces applications engendrent $G$, et $h\,t_b\,h^{-1} = t_{${a}b}$.

**Centre.** Une application $x \mapsto cx + b$ qui commute avec $t_1$ vérifie $c = 1$ : le centre ne contient que des translations. $t_b$ commute avec $h$ si et seulement si $${a}b = b$, soit $${ab} = 0$ modulo $${n}$. Cette équation a $${a - 1} \wedge ${n} = ${g}$ solution${s_(g)}. Donc $|Z(G)| = ${g}$.

**Groupe dérivé.** $[h, t_b]$ est la translation de vecteur $${ab}$. On obtient ainsi toutes les translations dont le vecteur est un multiple de $${g}$ modulo $${n}$. Elles forment un sous-groupe distingué $N$, d'ordre $\dfrac{${n}}{${g}} = ${n / g}$. Dans $G/N$, la classe de $h$ commute avec celles des translations : le quotient est abélien, donc $D(G) \subset N$, et finalement $D(G) = N$.

Donc $|D(G)| = ${n / g}$.${l.length === 2 && a === n - 1 ? ` Ce groupe est isomorphe au groupe des isométries d'un polygone régulier à $${n}$ côtés.` : ''}`
    });
  };
  Object.assign(G, {
    'complement_L3-GRP1'(tier) {
      return tire(tier, {
        1: [permOrdreSigne, classeQuotient, sousGroupesZn],
        2: [ordreClasse, produitCycles, resteEuler, indiceEngendre],
        3: [distingues, isomorphes, jugerGrp1, ordreGrp1, erreurGrp1],
        4: [sousCycliques, quotientZ2, centreDerive, ordreGrp1]
      });
    }
  });

  // ===================================================================== L3-GRP2 : actions, groupe diédral, Burnside, Sylow
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
  const binom = (n, k) => (k < 0 || k > n ? 0 : Math.round(fact(n) / fact(k) / fact(n - k)));

  const orbitesPerm = () => {
    const n = rnd(7, 9); let s;
    do s = permAlea(n); while (cycles(s).length < 2 || cycles(s).length > 3 || ordreDe(s) > 20);
    const c = cycles(s), fixes = suite(1, n).filter((x) => s[x - 1] === x), k = pick(pick(c)), o = c.find((x) => x.includes(k)), N = c.length + fixes.length;
    return exo({
      title: 'Orbites d\'un groupe engendré par une permutation', skill: 'Déterminer des orbites',
      statement: r`Soit $\sigma = ${deuxLignes(s)}$. Le groupe $G = \langle \sigma \rangle$ agit sur $\{1, \dots, ${n}\}$ par $g \cdot k = g(k)$.

**Donner le nombre $N$ d'orbites, puis le cardinal $c$ de l'orbite de $${k}$.**

*Écrire le couple $(N ; c)$.*`,
      answer: rep([N, o.length]), placeholder: '(N ; c)',
      hint1: r`L'orbite de $${k}$ est formée de tous les nombres obtenus en appliquant $\sigma$ plusieurs fois à $${k}$.`, hint2: 'Les orbites sont les supports des cycles de la décomposition, sans oublier les points fixes, qui forment chacun une orbite.',
      solution: r`On décompose : $\sigma = ${cyc(c)}$. Appliquer les puissances de $\sigma$ à un point, c'est parcourir le cycle qui le contient. Les orbites sont donc les supports des cycles.

**Nombre d'orbites.** Il y a $${c.length}$ cycles${fixes.length ? ` et $${fixes.length}$ point${s_(fixes.length)} fixe${s_(fixes.length)} ($${fixes.join(', ')}$), qui ${fixes.length > 1 ? 'forment chacun' : 'forme à lui seul'} une orbite` : ' et aucun point fixe'}. Donc $N = ${N}$.

**Orbite de $${k}$.** C'est $\{${o.slice().sort((x, y) => x - y).join(', ')}\}$ : $c = ${o.length}$.

**Contrôle.** Les orbites forment une partition : la somme de leurs cardinaux vaut $${c.map((x) => x.length).concat(fixes.map(() => 1)).join(' + ')} = ${n}$.`
    });
  };

  const orbiteMult = () => {
    let n, a, x, l, o;
    for (;;) {
      n = pick([10, 12, 14, 15, 18, 20, 21, 24, 26, 28, 30]); a = rnd(2, n - 2); x = rnd(2, n - 1);
      if (pgcd(a, n) > 1 || pgcd(x, n) === 1) continue;
      l = [1]; for (let y = a; y !== 1; y = y * a % n) l.push(y);
      o = [x]; for (let y = x * a % n; y !== x; y = y * a % n) o.push(y);
      if (l.length < 7 && l.length > 2 && o.length < l.length) break;
    }
    return exo({
      title: 'Orbite et stabilisateur pour une multiplication', skill: 'Calculer une orbite et un stabilisateur',
      statement: r`Le groupe $G = \langle ${cl(a)} \rangle$, sous-groupe de $${U(n)}$, agit sur $${ZZ(n)}$ par multiplication : $g \cdot x = gx$.

**Pour $x = ${cl(x)}$, donner le cardinal de l'orbite $\mathcal{O}_x$ et l'ordre du stabilisateur $G_x$.**

*Écrire le couple $(|\mathcal{O}_x| ; |G_x|)$.*`,
      answer: rep([o.length, l.length / o.length]), placeholder: '(|O| ; |G|)',
      hint1: r`Multiplie $${x}$ par $${a}$ modulo $${n}$, encore et encore, jusqu'à retrouver $${x}$.`, hint2: r`Une fois l'orbite et l'ordre de $G$ connus, utilise $|G| = |\mathcal{O}_x| \times |G_x|$.`,
      solution: r`**Le groupe.** Les puissances de $${a}$ modulo $${n}$ sont $${l.join(', ')}$ : $|G| = ${l.length}$.

**L'orbite.** En partant de $${x}$ et en multipliant par $${a}$, on obtient $${o.join(', ')}$, puis on retrouve $${x}$. Donc $|\mathcal{O}_x| = ${o.length}$.

**Le stabilisateur.** $|G_x| = \dfrac{${l.length}}{${o.length}} = ${l.length / o.length}$.${o.length === 1 ? ` Le point $${cl(x)}$ est fixe : son stabilisateur est $G$.` : ` On le vérifie : les éléments $g$ de $G$ tels que $${x}g = ${x}$ modulo $${n}$ sont $${l.filter((g) => g * x % n === x).sort((p, q) => p - q).join(', ')}$.`}`
    });
  };

  const ACTIONS_VRAI = [
    propo(r`Sur $X = G$ : $\; g \cdot x = gx$.`, true, r`C'est l'action par translation : $g(hx) = (gh)x$.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = xg^{-1}$.`, true, r`$g \cdot (h \cdot x) = xh^{-1}g^{-1} = x(gh)^{-1}$.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = gxg^{-1}$.`, true, r`C'est l'action par conjugaison : $g(hxh^{-1})g^{-1} = (gh)x(gh)^{-1}$.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = x$.`, true, r`C'est l'action triviale : les deux axiomes sont évidents.`),
    propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(xg)$.`, true, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(xg) = f(xgh) = ((gh) \cdot f)(x)$.`),
    propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(g^{-1}x)$.`, true, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(g^{-1}x) = f(h^{-1}g^{-1}x) = f((gh)^{-1}x)$.`)
  ], ACTIONS_FAUX = [
    propo(r`Sur $X = G$ : $\; g \cdot x = xg$.`, false, r`$g \cdot (h \cdot x) = xhg$, alors que $(gh) \cdot x = xgh$ : l'ordre est renversé, et $G$ n'est pas abélien.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = g^{-1}xg$.`, false, r`$g \cdot (h \cdot x) = (hg)^{-1}x(hg)$ : on obtient l'action de $hg$ au lieu de celle de $gh$. Avec $g = (1\,2)$, $h = (1\,3)$ et $x = (1\,2)$, les résultats sont différents.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = g^{-1}x$.`, false, r`$g \cdot (h \cdot x) = g^{-1}h^{-1}x = (hg)^{-1}x$, qui n'est pas $(gh)^{-1}x$ en général.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = gxg$.`, false, r`$g \cdot (h \cdot x) = ghxhg$, alors que $(gh) \cdot x = ghxgh$.`),
    propo(r`Sur $X = G$ : $\; g \cdot x = g^2x$.`, false, r`$g \cdot (h \cdot x) = g^2h^2x$, alors que $(gh) \cdot x = (gh)^2x$ : ces éléments sont différents pour $g = (1\,2)$ et $h = (1\,3)$.`),
    propo(r`Sur l'ensemble $X$ des fonctions $f : G \to \mathbb{R}$ : $\; (g \cdot f)(x) = f(gx)$.`, false, r`$(g \cdot (h \cdot f))(x) = (h \cdot f)(gx) = f(hgx)$, alors qu'il faudrait $f(ghx)$.`)
  ];
  const reconnaitreActions = () => juger({
    titre: 'Reconnaître une action de groupe', competence: 'Vérifier les axiomes d\'une action',
    sujet: r`Soit $G = \mathfrak{S}_3$. Les propositions justes sont celles qui définissent une **action** de $G$ sur l'ensemble $X$.`, vrai: ACTIONS_VRAI, faux: ACTIONS_FAUX,
    indice: r`L'axiome $e \cdot x = x$ est presque toujours vérifié : c'est l'autre axiome qu'il faut tester.`, indice2: r`Calcule séparément $g \cdot (h \cdot x)$ et $(gh) \cdot x$, puis compare l'ordre dans lequel $g$ et $h$ apparaissent.`
  });

  const orbitesFixes = () => {
    const m = pick([4, 6, 8, 9, 10]), D = diviseurs(m); let a, n, N;
    do { a = D.map((d) => (d === 1 ? rnd(0, 4) : rnd(0, 2))); n = D.reduce((t, d, i) => t + d * a[i], 0); N = a.reduce((t, x) => t + x, 0); } while (a.filter((x) => x).length < 2 || n > 30 || n < 6);
    const fix = suite(0, m - 1).map((k) => D.reduce((t, d, i) => t + (k % d === 0 ? d * a[i] : 0), 0)), S = fix.reduce((t, x) => t + x, 0);
    return exo({
      title: 'Compter les orbites à partir des points fixes', skill: 'Appliquer la formule de Burnside',
      statement: r`Un groupe cyclique $G = \{e, \sigma, \dots, \sigma^{${m - 1}}\}$ d'ordre $${m}$ agit sur un ensemble $X$ à $${n}$ éléments. Voici le nombre de points de $X$ fixés par chaque élément du groupe.

| $k$ | ${suite(0, m - 1).map((k) => `$${k}$`).join(' | ')} |
|${'---|'.repeat(m + 1)}
| points fixes de $\sigma^k$ | ${fix.map((x) => `$${x}$`).join(' | ')} |

**Combien y a-t-il d'orbites ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`La ligne du tableau donne $|\text{Fix}(g)|$ pour chacun des $${m}$ éléments du groupe.`, hint2: r`Formule de Burnside : $N = \dfrac{1}{|G|} \displaystyle\sum_{g \in G} |\text{Fix}(g)|$.`,
      solution: r`Par la formule de Burnside, le nombre d'orbites est la moyenne du nombre de points fixes${fix.includes(0) ? ' (on n\'écrit pas les termes nuls)' : ''} :

$N = \dfrac{1}{${m}}(${fix.filter((x) => x).join(' + ')}) = \dfrac{${S}}{${m}} = ${N}$.

**Contrôle.** Le résultat est bien un entier. Diviser $|X|$ par $|G|$ donnerait $\dfrac{${n}}{${m}}$, ce qui n'a de sens que si toutes les orbites ont $${m}$ éléments.`
    });
  };

  // Type d'une permutation : longueurs des cycles, points fixes compris
  const TYPES = [[4, [2, 1, 1]], [4, [2, 2]], [4, [3, 1]], [5, [2, 2, 1]], [5, [3, 2]], [5, [3, 1, 1]], [5, [2, 1, 1, 1]], [5, [4, 1]], [6, [2, 2, 1, 1]], [6, [2, 2, 2]], [6, [3, 3]], [6, [4, 2]], [6, [3, 2, 1]], [6, [4, 1, 1]], [6, [3, 1, 1, 1]], [6, [5, 1]]];
  const classeCentralisateur = () => {
    const [n, t] = pick(TYPES), l = melange(suite(1, n)); let i = 0;
    const c = t.filter((k) => k > 1).map((k) => { const x = l.slice(i, i + k); i += k; const j = x.indexOf(Math.min(...x)); return x.slice(j).concat(x.slice(0, j)); });
    const mult = [...new Set(t)].map((k) => [k, t.filter((x) => x === k).length]), z = mult.reduce((p, [k, m]) => p * k ** m * fact(m), 1);
    return exo({
      title: 'Classe de conjugaison et centralisateur d\'une permutation', skill: 'Compter une classe de conjugaison',
      statement: r`Dans $\mathfrak{S}_{${n}}$, soit $\sigma = ${cyc(c)}$.

**Donner le cardinal $c$ de la classe de conjugaison de $\sigma$, puis l'ordre $z$ de son centralisateur** (le sous-groupe des permutations qui commutent avec $\sigma$).

*Écrire le couple $(c ; z)$.*`,
      answer: rep([fact(n) / z, z]), placeholder: '(c ; z)',
      hint1: r`La classe de $\sigma$ est formée de toutes les permutations qui ont les mêmes longueurs de cycles. L'une des deux réponses donne l'autre par la relation orbite-stabilisateur.`, hint2: r`Le centralisateur est d'ordre $\displaystyle\prod_k k^{m_k}\,m_k!$, où $m_k$ est le nombre de cycles de longueur $k$ (les points fixes comptent pour $k = 1$).`,
      solution: r`$\mathfrak{S}_{${n}}$ agit sur lui-même par conjugaison. L'orbite de $\sigma$ est sa classe, et son stabilisateur est le centralisateur : $c \times z = ${n}! = ${fact(n)}$.

**Longueurs des cycles** (points fixes compris) : $${t.join(', ')}$.

**Centralisateur.** $\tau\sigma\tau^{-1} = \sigma$ signifie que $\tau$ transforme chaque cycle de $\sigma$ en un cycle de $\sigma$ de même longueur. On compte les choix : ${mult.map(([k, m]) => (k === 1 ? `$${m}! = ${fact(m)}$ pour ${m > 1 ? `les $${m}$ points fixes` : 'le point fixe'}` : `$${k}${m > 1 ? `^{${m}}` : ''}${m > 1 ? ` \\times ${m}! = ${k ** m * fact(m)}` : ''}$ pour ${m > 1 ? `les $${m}$ cycles` : 'le cycle'} de longueur $${k}$`)).join(', ')}. Donc $z = ${z}$.

**Classe.** $c = \dfrac{${fact(n)}}{${z}} = ${fact(n) / z}$.`
    });
  };

  const bande = () => {
    const n = rnd(3, 7), k = n > 5 ? rnd(2, 3) : rnd(2, 5), h = Math.ceil(n / 2), N = (k ** n + k ** h) / 2, u = 40;
    const fig = svg(n * u + 20, u + 34, `Bande de ${n} cases carrées alignées, numérotées de 1 à ${n} ; le milieu de la bande est marqué par un trait vertical`,
      suite(0, n - 1).map((i) => `<rect x="${10 + i * u}" y="17" width="${u}" height="${u}" fill="none" stroke="${INK}" stroke-width="2"/>` + T(10 + (i + 0.5) * u, 17 + u / 2 + 5, String(i + 1), { w: 500, c: SOFT })).join('') + L(10 + n * u / 2, 4, 10 + n * u / 2, u + 30, { c: RED, d: '5 4' }));
    return exo({
      title: 'Colorier une bande à demi-tour près', skill: 'Compter des configurations à symétrie près',
      statement: r`Chaque case de cette bande reçoit une couleur parmi $${k}$. Deux bandes que l'on échange par un demi-tour sont considérées comme identiques.${fig}**Combien y a-t-il de bandes différentes ?**

*On n'est pas obligé d'utiliser toutes les couleurs.*`,
      answer: String(N), placeholder: 'Un entier',
      hint1: 'Le groupe qui agit n\'a que deux éléments : l\'identité et le demi-tour. Combien de coloriages chacun laisse-t-il inchangés ?', hint2: r`Un coloriage est inchangé par le demi-tour si les cases symétriques ont la même couleur : on ne choisit librement que $${h}$ couleurs.`,
      solution: r`Le groupe est $G = \{\text{id}, d\}$, où $d$ est le demi-tour.

**Points fixes de l'identité.** Tous les coloriages : $${k}^{${n}} = ${k ** n}$.

**Points fixes de $d$.** La case $i$ doit avoir la même couleur que la case $${n + 1} - i$.${n % 2 ? ` La case du milieu est sa propre symétrique.` : ''} On choisit donc $${h}$ couleurs : $${k}^{${h}} = ${k ** h}$ coloriages.

**Formule de Burnside.** $N = \dfrac{${k ** n} + ${k ** h}}{2} = ${N}$.

Diviser $${k ** n}$ par $2$ serait faux : un coloriage symétrique est seul dans son orbite.`
    });
  };

  const calculDiedral = () => {
    const n = rnd(5, 12), deux = Math.random() < 0.5, a = rnd(1, n - 1), b = rnd(2, n - 1), c = rnd(1, n - 1);
    const ra = (k) => (k === 1 ? 'r' : `r^{${k}}`), e = deux ? mod(a - b + c, n) : mod(a - b, n), brut = deux ? `${a} - ${b} + ${c}` : `${a} - ${b}`;
    return exo({
      title: 'Calculer dans le groupe diédral', skill: 'Utiliser la relation srs⁻¹ = r⁻¹',
      statement: r`Dans le groupe diédral $D_{${n}}$, $r$ est la rotation d'angle $\dfrac{2\pi}{${n}}$ et $s$ une réflexion.

**Le produit $g = ${ra(a)}\,s\,${ra(b)}\,s${deux ? `\\,${ra(c)}` : ''}$ est une rotation $r^k$. Donner l'entier $k$ compris entre $0$ et $${n - 1}$.**`,
      answer: String(e), placeholder: `Un entier entre 0 et ${n - 1}`,
      hint1: r`Commence par simplifier $s\,${ra(b)}\,s$.`, hint2: r`$s^2 = \text{Id}$ et $srs = r^{-1}$, donc $sr^bs = r^{-b}$. On termine modulo $${n}$, car $r^{${n}} = \text{Id}$.`,
      solution: r`Comme $s^2 = \text{Id}$, $s\,r^{${b}}\,s = (srs)^{${b}} = (r^{-1})^{${b}} = r^{-${b}}$.

Donc $g = ${ra(a)}\,r^{-${b}}${deux ? `\\,${ra(c)}` : ''} = r^{${brut}} = r^{${deux ? a - b + c : a - b}}$.

L'exposant se lit modulo $${n}$, car $r^{${n}} = \text{Id}$ : $k = ${e}$.

**Contrôle.** Le produit contient deux réflexions : il conserve l'orientation, c'est bien une rotation.`
    });
  };

  /** Solides de Platon : [nom, article contracté, faces, côtés d'une face, sommets, arêtes, faces par sommet, nom des faces] */
  const PLATON = [['tétraèdre', 4, 3, 4, 6, 3, 'triangulaires'], ['cube', 6, 4, 8, 12, 3, 'carrées'], ['octaèdre', 8, 3, 6, 12, 4, 'triangulaires'], ['dodécaèdre', 12, 5, 20, 30, 3, 'pentagonales'], ['icosaèdre', 20, 3, 12, 30, 5, 'triangulaires']];
  const rotationsSolide = () => {
    const [nom, F, c, S, A, , adj] = pick(PLATON), [quoi, nb] = pick([['d\'un sommet', S], ['d\'une arête (conservée globalement)', A]]), g = F * c;
    return exo({
      title: 'Compter les rotations d\'un solide régulier', skill: 'Appliquer la relation orbite-stabilisateur deux fois',
      statement: r`Un ${nom}${nom === 'cube' ? '' : ' régulier'} a $${F}$ faces ${adj}, $${S}$ sommets et $${A}$ arêtes. Le groupe $G$ des rotations de l'espace qui le conservent agit transitivement sur ses faces, sur ses sommets et sur ses arêtes.

**Donner l'ordre de $G$, puis l'ordre $t$ du stabilisateur ${quoi}.**

*Écrire le couple $(|G| ; t)$.*`,
      answer: rep([g, g / nb]), placeholder: '(|G| ; t)',
      hint1: r`Commence par les faces : quelles rotations conservent une face donnée ?`, hint2: r`Le stabilisateur d'une face est formé des $${c}$ rotations autour de l'axe qui passe par son centre. Utilise ensuite $|G| = |\mathcal{O}_x| \times |G_x|$ avec les faces, puis avec ${quoi.startsWith('d\'un s') ? 'les sommets' : 'les arêtes'}.`,
      solution: r`**Action sur les faces.** L'orbite d'une face a $${F}$ éléments, car l'action est transitive. Une rotation qui conserve une face tourne autour de l'axe passant par son centre : il y en a $${c}$, identité comprise. Donc $|G| = ${F} \times ${c} = ${g}$.

**Action sur les ${nb === S ? 'sommets' : 'arêtes'}.** L'orbite a $${nb}$ éléments, donc $t = \dfrac{${g}}{${nb}} = ${g / nb}$.

**Contrôle.** ${nb === S ? r`Autour d'un sommet se rejoignent $${g / nb}$ faces : on retrouve les $${g / nb}$ rotations d'axe passant par ce sommet.` : r`Ce stabilisateur est formé de l'identité et du demi-tour dont l'axe passe par le milieu de l'arête.`}`
    });
  };

  const classesDiedral = () => {
    const n = rnd(5, 24), pair = n % 2 === 0, N = pair ? n / 2 + 3 : (n + 3) / 2;
    return exo({
      title: 'Classes de conjugaison du groupe diédral', skill: 'Étudier la conjugaison dans un groupe concret',
      statement: r`**Combien le groupe diédral $D_{${n}}$, formé des $${2 * n}$ isométries d'un polygone régulier à $${n}$ côtés, a-t-il de classes de conjugaison ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Traite séparément les rotations $r^k$ et les réflexions $r^ks$. Conjugue chacune par $r$, puis par $s$.`, hint2: r`$s\,r^k\,s^{-1} = r^{-k}$ et $r\,(r^ks)\,r^{-1} = r^{k+2}s$. La parité de $${n}$ compte.`,
      solution: r`**Rotations.** $r^k$ commute avec $r$, et $s\,r^k\,s^{-1} = r^{-k}$. La classe de $r^k$ est donc $\{r^k, r^{-k}\}$. ${pair ? r`Elle est réduite à un élément pour $k = 0$ et pour $k = ${n / 2}$. Les $${n - 2}$ autres rotations se groupent par deux : cela fait $2 + ${(n - 2) / 2} = ${(n + 2) / 2}$ classes.` : r`Elle est réduite à un élément pour $k = 0$ seulement, car $${n}$ est impair. Les $${n - 1}$ autres rotations se groupent par deux : cela fait $1 + ${(n - 1) / 2} = ${(n + 1) / 2}$ classes.`}

**Réflexions.** $r\,(r^ks)\,r^{-1} = r^{k+2}s$ : la conjugaison ajoute $2$ à l'exposant, modulo $${n}$. ${pair ? r`Comme $${n}$ est pair, la parité de $k$ est conservée : il y a $2$ classes. Ce sont les réflexions d'axe passant par deux sommets, et celles d'axe passant par deux milieux de côtés.` : r`Comme $${n}$ est impair, on atteint ainsi tous les exposants : il y a une seule classe.`}

**Total.** $${pair ? (n + 2) / 2 : (n + 1) / 2} + ${pair ? 2 : 1} = ${N}$.`
    });
  };

  const facteurs = (n) => { const out = []; for (let p = 2; n > 1; p++) { let a = 0; while (n % p === 0) { n /= p; a++; } if (a) out.push([p, a]); } return out; };
  const nSylow = (N, p) => { let m = N; while (m % p === 0) m /= p; return diviseurs(m).filter((k) => k % p === 1); };
  const sylowDistingue = () => {
    const tous = []; [15, 20, 21, 28, 30, 33, 35, 36, 39, 40, 42, 44, 45, 48, 52, 54, 55, 56, 57, 60, 63, 66, 70, 75, 76, 78, 80, 84, 88, 90, 99, 100].forEach((N) => facteurs(N).forEach(([p, a]) => tous.push([N, p, a, nSylow(N, p)])));
    const pr = ([N, p, a, l]) => { const q = p ** a; return propo(r`$|G| = ${N}$ et $p = ${p}$.`, l.length === 1, r`$${N} = ${a > 1 ? `${p}^{${a}}` : p} \times ${N / q}$. ${l.length === 1 ? 'Le seul diviseur' : 'Les diviseurs'} de $${N / q}$ congru${s_(l.length)} à $1$ modulo $${p}$ ${l.length === 1 ? 'est' : 'sont'} $${l.join(', ')}$${l.length === 1 ? ` : $n_{${p}} = 1$` : r` : on ne peut pas conclure que $n_{${p}} = 1$ avec ces deux seules conditions`}.`); };
    return juger({
      titre: 'Quand Sylow impose un sous-groupe distingué', competence: 'Exploiter les deux conditions sur le nombre de p-Sylow',
      sujet: r`$G$ est un groupe quelconque d'ordre donné. Les propositions justes sont celles où les deux conditions du théorème de Sylow sur $n_p$ suffisent à montrer que $G$ a un **unique $p$-Sylow**.`,
      vrai: melange(tous.filter((x) => x[3].length === 1)).slice(0, 4).map(pr), faux: melange(tous.filter((x) => x[3].length > 1)).slice(0, 4).map(pr),
      indice: r`Écris $|G| = p^\alpha m$ avec $m$ non divisible par $p$, puis dresse la liste des diviseurs de $m$.`, indice2: r`$n_p$ divise $m$ et $n_p \equiv 1 \pmod p$. Le seul candidat est-il $1$ ?`
    });
  };

  const sylowSym = () => {
    const [n, p] = pick([[4, 3], [5, 3], [5, 5], [6, 5], [7, 5], [8, 5], [7, 7], [8, 7], [9, 7]]), c = binom(n, p) * fact(p - 1), N = c / (p - 1);
    return exo({
      title: 'Nombre de p-Sylow d\'un groupe symétrique', skill: 'Compter des sous-groupes de Sylow à partir des éléments',
      statement: r`**Combien $\mathfrak{S}_{${n}}$ possède-t-il de $${p}$-sous-groupes de Sylow ?**

*On rappelle que $${n}! = ${fact(n)}$.*`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Quelle est la plus grande puissance de $${p}$ qui divise $${n}!$ ? Quels sont alors les éléments d'un $${p}$-Sylow ?`, hint2: r`Un $${p}$-Sylow est ici engendré par un cycle de longueur $${p}$. Compte ces cycles, puis divise par le nombre de générateurs de chaque sous-groupe.`,
      solution: r`**Ordre d'un $${p}$-Sylow.** Entre $1$ et $${n}$, seul $${p}$ est un multiple de $${p}$ : $${n}!$ est divisible par $${p}$, mais pas par $${p}^2$. Un $${p}$-Sylow est donc d'ordre $${p}$, cyclique.

**Éléments d'ordre $${p}$.** Ce sont les cycles de longueur $${p}$ (deux cycles disjoints demanderaient $${2 * p}$ nombres). On choisit le support, puis l'ordre circulaire : $\dbinom{${n}}{${p}} \times ${p - 1}! = ${binom(n, p)} \times ${fact(p - 1)} = ${c}$.

**Regrouper.** Chaque sous-groupe contient $${p - 1}$ de ces cycles, et deux sous-groupes distincts d'ordre premier n'ont que l'identité en commun. Donc $n_{${p}} = \dfrac{${c}}{${p - 1}} = ${N}$.

**Contrôle.** $${N} = ${p} \times ${(N - 1) / p} + 1$ : on a bien $n_{${p}} \equiv 1 \pmod{${p}}$.`
    });
  };

  const GRP2_VRAI = [
    propo(r`Si $G$ est d'ordre $49$ et agit sur un ensemble à $10$ éléments, l'action a au moins un point fixe.`, true, r`Les orbites ont $1$, $7$ ou $49$ éléments. $10$ n'est pas un multiple de $7$ : il y a une orbite à un élément.`),
    propo(r`Si $x$ et $y$ sont dans la même orbite, leurs stabilisateurs ont le même ordre.`, true, r`Si $y = g \cdot x$, alors $G_y = g\,G_x\,g^{-1}$.`),
    propo(r`Tout groupe d'ordre $p^2$, avec $p$ premier, est abélien.`, true, r`Son centre n'est pas réduit à $e$. S'il était d'ordre $p$, $G/Z(G)$ serait cyclique et $G$ serait abélien : contradiction.`),
    propo(r`Un $p$-Sylow de $G$ est distingué si et seulement s'il est le seul $p$-Sylow.`, true, r`Les $p$-Sylow sont les conjugués de l'un d'eux.`),
    propo(r`Dans $\mathfrak{S}_n$, deux permutations sont conjuguées si et seulement si elles ont les mêmes longueurs de cycles.`, true, r`$\tau\,(a_1 \cdots a_k)\,\tau^{-1} = (\tau(a_1) \cdots \tau(a_k))$ : on peut toujours choisir $\tau$ qui fait correspondre les cycles.`),
    propo(r`Si $p$ est premier et divise $|G|$, alors $G$ a un élément d'ordre $p$.`, true, r`C'est le théorème de Cauchy, qui se déduit de l'existence d'un $p$-Sylow.`)
  ], GRP2_FAUX = [
    propo(r`Un groupe d'ordre $15$ peut agir transitivement sur un ensemble à $6$ éléments.`, false, r`Il n'y aurait qu'une orbite, de cardinal $6$. Or $6$ ne divise pas $15$.`),
    propo(r`Deux points d'une même orbite ont toujours le même stabilisateur.`, false, r`Ils sont conjugués, mais pas égaux en général : dans $\mathfrak{S}_3$, le stabilisateur de $1$ est $\langle (2\,3) \rangle$ et celui de $2$ est $\langle (1\,3) \rangle$.`),
    propo(r`Si $G$ et $X$ sont finis, le nombre d'orbites est $\dfrac{|X|}{|G|}$.`, false, r`C'est vrai seulement si tous les stabilisateurs sont réduits à $e$. En général, il faut la formule de Burnside.`),
    propo(r`Un groupe d'ordre $24$ a un unique sous-groupe d'ordre $8$.`, false, r`$\mathfrak{S}_4$ en a trois, tous isomorphes à $D_4$.`),
    propo(r`Un groupe d'ordre $p^3$, avec $p$ premier, est toujours abélien.`, false, r`$D_4$, d'ordre $8 = 2^3$, ne l'est pas.`),
    propo(r`Deux permutations de $\mathfrak{A}_n$ qui ont les mêmes longueurs de cycles sont toujours conjuguées dans $\mathfrak{A}_n$.`, false, r`Dans $\mathfrak{A}_3$, qui est abélien, $(1\,2\,3)$ et $(1\,3\,2)$ ne sont pas conjuguées.`)
  ];
  const jugerGrp2 = () => juger({
    titre: 'Actions et Sylow : juger des affirmations', competence: 'Vérifier les hypothèses d\'un théorème sur les actions', sujet: r`$G$ désigne un groupe fini.`, vrai: GRP2_VRAI, faux: GRP2_FAUX,
    indice: r`Teste chaque affirmation sur $\mathfrak{S}_3$, sur $\mathfrak{S}_4$ ou sur $D_4$.`, indice2: r`Le cardinal d'une orbite divise $|G|$, et $|G| = |\mathcal{O}_x| \times |G_x|$ : ces deux faits tranchent plusieurs cas.`
  });

  const ordreGrp2A = () => pick([
    () => preuve('théorème de Cayley', r`Soit $G$ un groupe d'ordre $n$. On veut démontrer que $G$ est isomorphe à un sous-groupe de $\mathfrak{S}_n$.`, [
      r`Pour $g \in G$, on note $\rho_g : x \mapsto gx$. C'est une bijection de $G$, de réciproque $\rho_{g^{-1}}$.`,
      r`L'application $\rho : g \mapsto \rho_g$ est donc à valeurs dans le groupe $\mathfrak{S}(G)$ des bijections de $G$. C'est un morphisme, car $\rho_g \circ \rho_h = \rho_{gh}$.`,
      r`On cherche le noyau de ce morphisme : si $\rho_g = \text{id}$, alors $\rho_g(e) = e$, c'est-à-dire $g = e$.`,
      r`Le noyau est donc réduit à $e$ : $\rho$ est injectif, et $G$ est isomorphe à $\text{Im}(\rho)$.`,
      r`Enfin, en numérotant les $n$ éléments de $G$, on identifie $\mathfrak{S}(G)$ à $\mathfrak{S}_n$ : cette image devient un sous-groupe de $\mathfrak{S}_n$.`
    ], r`Une action est un morphisme vers un groupe de permutations. Ici, l'action par translation est fidèle.`),
    () => preuve('relation orbite-stabilisateur', r`Un groupe fini $G$ agit sur $X$, et $x \in X$. On veut démontrer que $|G| = |\mathcal{O}_x| \times |G_x|$.`, [
      r`Soient $g, h \in G$. L'égalité $g \cdot x = h \cdot x$ équivaut à $(h^{-1}g) \cdot x = x$.`,
      r`Cette condition signifie $h^{-1}g \in G_x$, c'est-à-dire $gG_x = hG_x$.`,
      r`Par cette équivalence, $gG_x \mapsto g \cdot x$ est bien définie et injective, de $G/G_x$ dans $\mathcal{O}_x$.`,
      r`Cette application est aussi surjective, par définition de l'orbite : c'est une bijection.`,
      r`Donc $|\mathcal{O}_x| = [G : G_x]$, et le théorème de Lagrange donne le résultat.`
    ], r`« Bien définie » et « injective » sont les deux sens d'une même équivalence : on les démontre en une fois.`),
    () => preuve('stabilisateurs de deux points d\'une même orbite', r`Un groupe $G$ agit sur $X$. Soient $x \in X$, $g \in G$ et $y = g \cdot x$. On veut démontrer que $G_y = g\,G_x\,g^{-1}$.`, [
      r`Soit $h \in G$. Par définition, $h \in G_y$ signifie $h \cdot (g \cdot x) = g \cdot x$.`,
      r`On fait agir $g^{-1}$ sur les deux membres de cette égalité : elle équivaut à $(g^{-1}hg) \cdot x = x$.`,
      r`Cette nouvelle égalité signifie que $k = g^{-1}hg$ est dans $G_x$.`,
      r`Or $h = gkg^{-1}$. Donc $h \in G_y$ équivaut à $h \in g\,G_x\,g^{-1}$.`
    ], r`Les stabilisateurs d'une même orbite sont conjugués : ils ont le même ordre, sans être égaux en général.`)
  ])();

  const ordreGrp2B = () => pick([
    () => preuve('le centre d\'un p-groupe n\'est pas réduit au neutre', r`Soit $G$ un groupe d'ordre $p^\alpha$, avec $p$ premier et $\alpha \ge 1$. On veut démontrer que $Z(G) \neq \{e\}$.`, [
      r`On fait agir $G$ sur lui-même par conjugaison : $g \cdot x = gxg^{-1}$. Les orbites sont les classes de conjugaison.`,
      r`L'orbite de $x$ est réduite à $\{x\}$ si et seulement si $gx = xg$ pour tout $g$, c'est-à-dire si $x \in Z(G)$.`,
      r`Les autres orbites ont un cardinal strictement supérieur à $1$ qui divise $p^\alpha$ : ce cardinal est un multiple de $p$.`,
      r`On additionne les cardinaux de toutes ces orbites : $p^\alpha = |Z(G)| + (\text{un multiple de } p)$.`,
      r`D'après cette égalité, $p$ divise $|Z(G)|$. Comme $e \in Z(G)$, ce cardinal n'est pas nul : il vaut au moins $p$.`
    ], r`C'est l'équation aux classes, lue modulo $p$.`),
    () => preuve('formule de Burnside', r`Un groupe fini $G$ agit sur un ensemble fini $X$. On veut démontrer que le nombre d'orbites est $\dfrac{1}{|G|} \displaystyle\sum_{g \in G} |\text{Fix}(g)|$.`, [
      r`On compte les couples $(g ; x)$ de $G \times X$ tels que $g \cdot x = x$. En les classant selon $g$, on en trouve $\displaystyle\sum_{g} |\text{Fix}(g)|$.`,
      r`On compte ces mêmes couples en les classant selon $x$ : on en trouve $\displaystyle\sum_{x} |G_x|$. Les deux sommes sont donc égales.`,
      r`Dans cette seconde somme, on remplace $|G_x|$ par $\dfrac{|G|}{|\mathcal{O}_x|}$ : elle vaut $|G| \displaystyle\sum_{x} \dfrac{1}{|\mathcal{O}_x|}$.`,
      r`On regroupe les termes de cette dernière somme par orbite : une orbite $\mathcal{O}$ apporte $|\mathcal{O}| \times \dfrac{1}{|\mathcal{O}|} = 1$.`,
      r`Il reste $|G|$ fois le nombre d'orbites. On divise par $|G|$.`
    ], r`Compter de deux façons le même ensemble de couples : c'est l'idée de la preuve.`),
    () => preuve('tout groupe d\'ordre p² est abélien', r`Soit $G$ un groupe d'ordre $p^2$, avec $p$ premier, et $Z$ son centre. On veut démontrer que $G$ est abélien.`, [
      r`$G$ est un $p$-groupe, donc $Z \neq \{e\}$.`,
      r`D'après le théorème de Lagrange, $|Z|$ divise $p^2$. Comme $|Z| \neq 1$, il ne reste que $|Z| = p$ ou $|Z| = p^2$.`,
      r`On suppose que le premier de ces deux cas se produit : alors $G/Z$ est d'ordre $p$, donc cyclique.`,
      r`Un groupe dont le quotient par le centre est cyclique est abélien. On aurait alors $Z = G$, d'ordre $p^2$ : ce cas est donc impossible.`,
      r`Il ne reste que l'autre cas, $|Z| = p^2$ : $Z = G$, et $G$ est abélien.`
    ], r`Le résultat s'arrête à $p^2$ : $D_4$ est d'ordre $2^3$ et n'est pas abélien.`),
    () => preuve('tout groupe d\'ordre 15 est cyclique', r`Soit $G$ un groupe d'ordre $15$. On veut démontrer que $G$ est cyclique.`, [
      r`Les théorèmes de Sylow donnent $n_3 \mid 5$ avec $n_3 \equiv 1 \pmod 3$, et $n_5 \mid 3$ avec $n_5 \equiv 1 \pmod 5$. Donc $n_3 = n_5 = 1$.`,
      r`Le $3$-Sylow $P$ et le $5$-Sylow $Q$ sont donc distingués. De plus, $P \cap Q = \{e\}$, car son ordre divise $3$ et $5$.`,
      r`Soient $x \in P$ et $y \in Q$. Comme ces deux sous-groupes sont distingués, $xyx^{-1}y^{-1}$ est à la fois dans $P$ et dans $Q$.`,
      r`Ce commutateur est donc égal à $e$ : $xy = yx$.`,
      r`On choisit $x$ d'ordre $3$ et $y$ d'ordre $5$. Comme ils commutent et que $3 \wedge 5 = 1$, $xy$ est d'ordre $15$ : il engendre $G$.`
    ], r`La même preuve vaut pour l'ordre $pq$, avec $p < q$ premiers et $q \not\equiv 1 \pmod p$.`)
  ])();

  const GRP2_ERREURS = [
    { intro: r`Un étudiant compte les coloriages des $4$ sommets d'un carré avec $2$ couleurs, à rotation près.`,
      l: [r`Il y a $2^4 = 16$ coloriages en tout.`, r`Le groupe des rotations du carré a $4$ éléments.`, r`Chaque orbite contient donc $4$ coloriages.`, r`Le nombre d'orbites est $\dfrac{16}{4} = 4$.`],
      f: 3, p: r`Le cardinal d'une orbite divise $4$, mais il peut être plus petit : le coloriage d'une seule couleur est seul dans son orbite.`, c: r`Par la formule de Burnside, l'identité fixe $16$ coloriages, le demi-tour $4$ et chacun des quarts de tour $2$. Le nombre d'orbites est $\dfrac{16 + 4 + 2 + 2}{4} = 6$.`,
      i: r`Pense au coloriage dont tous les sommets ont la même couleur.`, i2: r`Quand peut-on dire que toutes les orbites ont autant d'éléments que le groupe ?` },
    { intro: r`Soit $G$ un groupe d'ordre $12$ qui possède trois $2$-Sylow. Un étudiant compte leurs éléments.`,
      l: [r`$12 = 2^2 \times 3$, donc chaque $2$-Sylow a $4$ éléments.`, r`Chaque $2$-Sylow contient $3$ éléments différents de $e$.`, r`Deux $2$-Sylow distincts n'ont que $e$ en commun.`, r`Leur réunion a donc $1 + 3 \times 3 = 10$ éléments.`],
      f: 3, p: r`Cet argument vaut pour des sous-groupes d'ordre premier. Ici, l'intersection peut être d'ordre $2$.`, c: r`Dans $D_6$, d'ordre $12$, les trois $2$-Sylow contiennent tous le demi-tour $r^3$. Leur réunion a $1 + 1 + 3 \times 2 = 8$ éléments.`,
      i: r`Quel est l'ordre possible de l'intersection de deux sous-groupes d'ordre $4$ ?`, i2: r`Le raisonnement « ordre premier, donc intersection réduite à $e$ » s'applique-t-il à l'ordre $4$ ?` },
    { intro: r`Un étudiant veut décrire tous les groupes $G$ d'ordre $21$.`,
      l: [r`$n_7$ divise $3$ et $n_7 \equiv 1 \pmod 7$, donc $n_7 = 1$.`, r`$n_3$ divise $7$ et $n_3 \equiv 1 \pmod 3$. Comme $7$ est premier, $n_3 = 1$.`, r`Les deux Sylow sont donc distingués, et leur intersection est $\{e\}$.`, r`Donc $G \simeq \mathbb{Z}/3\mathbb{Z} \times \mathbb{Z}/7\mathbb{Z} \simeq \mathbb{Z}/21\mathbb{Z}$.`],
      f: 2, p: r`Les diviseurs de $7$ sont $1$ et $7$, et $7 = 3 \times 2 + 1$ est congru à $1$ modulo $3$. On a donc $n_3 = 1$ ou $n_3 = 7$.`, c: r`Il existe un groupe d'ordre $21$ avec $n_3 = 7$ : celui des applications $x \mapsto cx + b$ de $\mathbb{Z}/7\mathbb{Z}$, avec $c \in \{1, 2, 4\}$. Il n'est pas abélien.`,
      i: r`Vérifie les deux conditions de Sylow pour chaque diviseur.`, i2: r`$7$ est-il congru à $1$ modulo $3$ ?` },
    { intro: r`Un étudiant étudie l'action de $\mathfrak{S}_4$ sur $\{1, 2, 3, 4\}$. On note $G_k$ le stabilisateur de $k$.`,
      l: [r`L'action est transitive : l'orbite de $1$ a $4$ éléments.`, r`Donc $|G_1| = \dfrac{24}{4} = 6$.`, r`Les stabilisateurs $G_1$, $G_2$, $G_3$ et $G_4$ sont conjugués.`, r`Ils sont donc égaux : une permutation qui fixe $1$ fixe aussi $2$, $3$ et $4$.`],
      f: 4, p: r`Des sous-groupes conjugués ont le même ordre. Mais tous les conjugués d'un sous-groupe ne sont égaux que si ce sous-groupe est distingué.`, c: r`$G_1$ est formé des permutations de $\{2, 3, 4\}$. Par exemple, $(2\,3)$ est dans $G_1$, mais pas dans $G_2$.`,
      i: r`Teste la conclusion sur la transposition $(2\,3)$.`, i2: r`Que veut dire « conjugués » ? À quelle condition un sous-groupe est-il égal à tous ses conjugués ?` }
  ];
  const erreurGrp2 = () => erreur('actions de groupes et Sylow', 'Repérer l\'argument faux dans un dénombrement', pick(GRP2_ERREURS));

  const colliers = () => {
    const n = rnd(6, 10), k = rnd(2, Math.floor(n / 2)), D = diviseurs(pgcd(n, k)), rot = D.map((d) => [d, phi(d), binom(n / d, k / d)]), R = rot.reduce((t, x) => t + x[1] * x[2], 0);
    const pair = n % 2 === 0, m = n / 2;
    const som = pair ? (k % 2 ? 2 * binom(m - 1, (k - 1) / 2) : binom(m, k / 2)) : binom((n - 1) / 2, Math.floor(k / 2)), mil = k % 2 ? 0 : binom(m, k / 2);
    const S = pair ? m * (som + mil) : n * som, N = (R + S) / (2 * n);
    return exo({
      title: 'Colliers de perles de deux couleurs', skill: 'Compter les orbites sous l\'action du groupe diédral',
      statement: r`Un collier circulaire porte $${n}$ perles régulièrement espacées : $${k}$ rouges et $${n - k}$ bleues. Deux colliers sont identiques si l'on passe de l'un à l'autre par une rotation ou par un retournement.

**Combien de colliers différents peut-on fabriquer ?**`,
      answer: String(N), placeholder: 'Un entier',
      hint1: r`Le groupe est $D_{${n}}$, d'ordre $${2 * n}$, et l'ensemble $X$ a $\dbinom{${n}}{${k}}$ éléments. Pour chaque isométrie, il faut compter les colliers qu'elle laisse inchangés.`, hint2: r`Un collier est inchangé par une isométrie si les perles d'un même cycle ont la même couleur : on répartit les $${k}$ perles rouges par cycles entiers.`,
      solution: r`On applique la formule de Burnside avec $G = D_{${n}}$, d'ordre $${2 * n}$.

**Rotations.** Une rotation d'ordre $d$ répartit les perles en $\dfrac{${n}}{d}$ cycles de longueur $d$. Il faut que $d$ divise $${k}$. ${rot.map(([d, f, b]) => (d === 1 ? r`L'identité fixe $\dbinom{${n}}{${k}} = ${b}$ colliers.` : r`${f > 1 ? `Les $${f}$ rotations` : 'La rotation'} d'ordre $${d}$ fixe${f > 1 ? 'nt chacune' : ''} $\dbinom{${n / d}}{${k / d}} = ${b}$ collier${s_(b)}.`)).join(' ')} Total : $${R}$.

**Réflexions.** ${pair ? r`Pour les $${m}$ réflexions dont l'axe passe par deux perles, il reste $${m - 1}$ paires de perles symétriques. ${k % 2 ? r`$${k}$ est impair : une seule des deux perles de l'axe est rouge ($2$ choix), et l'on choisit $${(k - 1) / 2}$ paire${s_((k - 1) / 2)} : $2 \times \dbinom{${m - 1}}{${(k - 1) / 2}} = ${som}$ colliers.` : r`$${k}$ est pair : les deux perles de l'axe ont la même couleur, ce qui donne $\dbinom{${m - 1}}{${k / 2}} + \dbinom{${m - 1}}{${k / 2 - 1}} = ${som}$ colliers.`} Pour les $${m}$ réflexions dont l'axe ne passe par aucune perle, il y a $${m}$ paires : ${k % 2 ? r`$${k}$ étant impair, aucun collier n'est fixe.` : r`on choisit $${k / 2}$ paire${s_(k / 2)} rouge${s_(k / 2)}, soit $\dbinom{${m}}{${k / 2}} = ${mil}$ colliers.`}` : r`$${n}$ est impair : l'axe de chacune des $${n}$ réflexions passe par une seule perle, et il reste $${(n - 1) / 2}$ paires de perles symétriques. ${k % 2 ? 'La perle de l\'axe est rouge' : 'La perle de l\'axe est bleue'}, car $${k}$ est ${k % 2 ? 'impair' : 'pair'}. On choisit $${Math.floor(k / 2)}$ paire${s_(Math.floor(k / 2))} rouge${s_(Math.floor(k / 2))} : $\dbinom{${(n - 1) / 2}}{${Math.floor(k / 2)}} = ${som}$ colliers.`} Total : $${S}$.

**Conclusion.** $N = \dfrac{${R} + ${S}}{${2 * n}} = ${N}$.`
    });
  };

  const groupeP3 = () => {
    const p = pick([2, 3, 5, 7, 11, 13]), N = p * p + p - 1;
    return exo({
      title: 'Groupe non abélien d\'ordre p³', skill: 'Exploiter l\'équation aux classes',
      statement: r`Soit $G$ un groupe **non abélien** d'ordre $${p ** 3} = ${p}^3$. On admet que tout élément $x$ hors du centre a un centralisateur d'ordre $${p * p}$.

**Donner l'ordre $z$ du centre $Z(G)$, puis le nombre $c$ de classes de conjugaison de $G$.**

*Écrire le couple $(z ; c)$.*`,
      answer: rep([p, N]), placeholder: '(z ; c)',
      hint1: r`$|Z(G)|$ divise $${p ** 3}$ et n'est pas égal à $1$. Élimine ensuite les valeurs impossibles grâce au quotient $G/Z(G)$.`, hint2: r`Si $G/Z(G)$ est cyclique, $G$ est abélien. Pour les classes, chaque élément central est seul dans la sienne, et les autres classes ont $\dfrac{${p ** 3}}{${p * p}}$ éléments.`,
      solution: r`**Centre.** $G$ est un $${p}$-groupe : $|Z(G)|$ vaut $${p}$, $${p * p}$ ou $${p ** 3}$. La valeur $${p ** 3}$ est exclue, car $G$ n'est pas abélien. Si $|Z(G)| = ${p * p}$, alors $G/Z(G)$ est d'ordre $${p}$, donc cyclique, et $G$ serait abélien : exclu. Donc $z = ${p}$.

**Classes.** Les $${p}$ éléments du centre donnent $${p}$ classes à un élément. Pour les autres, la relation orbite-stabilisateur donne une classe de cardinal $\dfrac{${p ** 3}}{${p * p}} = ${p}$. Il y en a $\dfrac{${p ** 3} - ${p}}{${p}} = ${p * p - 1}$.

**Total.** $c = ${p} + ${p * p - 1} = ${N}$.${p === 2 ? ' C\'est bien ce que l\'on trouve pour $D_4$.' : ''}`
    });
  };

  /** Coloriages d'un solide à rotation près : [ce que l'on colorie, nombre d'éléments, ordre du groupe, [[nombre de rotations, nombre de cycles, description], …]] */
  const SOLIDES = [
    ['les $6$ faces d\'un cube', 6, 24, [[1, 6, 'l\'identité'], [6, 3, 'les quarts de tour autour des axes des faces'], [3, 4, 'les demi-tours autour des axes des faces'], [8, 2, 'les tiers de tour autour des diagonales'], [6, 3, 'les demi-tours autour des axes des arêtes']], [2, 3, 4, 5]],
    ['les $8$ sommets d\'un cube', 8, 24, [[1, 8, 'l\'identité'], [6, 2, 'les quarts de tour autour des axes des faces'], [3, 4, 'les demi-tours autour des axes des faces'], [8, 4, 'les tiers de tour autour des diagonales'], [6, 4, 'les demi-tours autour des axes des arêtes']], [2, 3]],
    ['les $4$ faces d\'un tétraèdre régulier', 4, 12, [[1, 4, 'l\'identité'], [8, 2, 'les tiers de tour autour des hauteurs'], [3, 2, 'les demi-tours autour des axes des arêtes']], [2, 3, 4, 5, 6]],
    ['les $6$ arêtes d\'un tétraèdre régulier', 6, 12, [[1, 6, 'l\'identité'], [8, 2, 'les tiers de tour autour des hauteurs'], [3, 4, 'les demi-tours autour des axes des arêtes']], [2, 3, 4]]
  ];
  const coloriagesSolide = () => {
    const [quoi, n, g, cls, ks] = pick(SOLIDES), k = pick(ks), S = cls.reduce((t, [m, c]) => t + m * k ** c, 0), nom = quoi.replace(/^les \$\d+\$ (\S+) .*/, '$1');
    return exo({
      title: 'Colorier un solide à rotation près', skill: 'Appliquer la formule de Burnside dans l\'espace',
      statement: r`On colorie ${quoi} avec $${k}$ couleurs au plus. Deux coloriages sont identiques si une rotation de l'espace qui conserve le solide envoie l'un sur l'autre. Le groupe de ces rotations a $${g}$ éléments.

**Combien y a-t-il de coloriages différents ?**`,
      answer: String(S / g), placeholder: 'Un entier',
      hint1: r`Range les $${g}$ rotations par type d'axe et d'angle, puis compte pour chaque type le nombre de cycles sur les ${nom}.`, hint2: r`Une rotation qui a $c$ cycles sur les ${nom} fixe $${k}^c$ coloriages.`,
      solution: r`Une rotation fixe un coloriage si les ${nom} d'un même cycle ont la même couleur : avec $c$ cycles, il y a $${k}^c$ coloriages fixes.

| rotations | nombre | cycles | coloriages fixes |
|---|---|---|---|
${cls.map(([m, c, d]) => `| ${d} | $${m}$ | $${c}$ | $${k}^{${c}} = ${k ** c}$ |`).join('\n')}

Par la formule de Burnside : $N = \dfrac{1}{${g}}(${cls.map(([m, c]) => (m > 1 ? `${m} \\times ${k ** c}` : k ** c)).join(' + ')}) = \dfrac{${S}}{${g}} = ${S / g}$.`
    });
  };
  Object.assign(G, {
    'complement_L3-GRP2'(tier) {
      return tire(tier, {
        1: [orbitesPerm, orbiteMult, reconnaitreActions, orbitesFixes],
        2: [classeCentralisateur, bande, calculDiedral, rotationsSolide],
        3: [classesDiedral, sylowDistingue, sylowSym, jugerGrp2, ordreGrp2A, erreurGrp2],
        4: [colliers, groupeP3, coloriagesSolide, ordreGrp2B]
      });
    }
  });

  // ===================================================================== L3-ANN : idéaux, irréductibilité, extensions, corps finis
  /** Polynôme écrit par degrés décroissants : poly([1, 0, -2]) donne « X^2 - 2 » */
  const poly = (c, x = 'X') => lin(c, c.map((_, i) => { const d = c.length - 1 - i; return d > 1 ? `${x}^${d}` : d ? x : ''; }));
  const val = (c, x) => c.reduce((s, k) => s * x + k, 0);
  const FF = (p) => r`\mathbb{F}_{${p}}`;
  const racinesMod = (c, p) => suite(0, p - 1).filter((x) => mod(val(c, x), p) === 0);

  const racinesFp = () => {
    const p = pick([5, 7, 11]); let c;
    do c = [1, rnd(0, p - 1), rnd(0, p - 1), rnd(1, p - 1)]; while (c.filter((x) => x).length < 3 || (racinesMod(c, p).length === 0 && Math.random() < 0.6));
    const R = racinesMod(c, p);
    return exo({
      title: 'Racines d\'un polynôme dans un corps fini', skill: 'Calculer dans Z/pZ',
      statement: r`Dans $${FF(p)} = ${ZZ(p)}$, soit $P = ${poly(c)}$.

**Combien de racines distinctes $P$ possède-t-il dans $${FF(p)}$ ?**`,
      answer: String(R.length), placeholder: 'Un entier',
      hint1: r`Le corps n'a que $${p}$ éléments : on peut les essayer tous, en réduisant modulo $${p}$ à chaque étape.`, hint2: r`Pour aller plus vite, prends des représentants petits : $${suite(-(p - 1) / 2, (p - 1) / 2).join(', ')}$. Un polynôme de degré $3$ a au plus $3$ racines dans un corps.`,
      solution: r`On calcule $P(x)$ modulo $${p}$ pour chaque $x$ de $${FF(p)}$ :

| $x$ | ${suite(0, p - 1).map((x) => `$${x}$`).join(' | ')} |
|${'---|'.repeat(p + 1)}
| $P(x)$ | ${suite(0, p - 1).map((x) => `$${mod(val(c, x), p)}$`).join(' | ')} |

${R.length ? r`La valeur $0$ apparaît pour $x = ${R.join(', ')}$ : il y a $${R.length}$ racine${s_(R.length)}. Donc $P$ n'est pas irréductible dans $${FF(p)}[X]$.` : r`La valeur $0$ n'apparaît jamais : il y a $0$ racine. Comme $P$ est de degré $3$, il est irréductible dans $${FF(p)}[X]$.`}`
    });
  };

  const cardinauxCorps = () => {
    const pp = [4, 8, 9, 16, 25, 27, 32, 49, 64, 81, 121, 125, 13, 17, 23, 29], non = [6, 10, 12, 15, 18, 20, 21, 24, 28, 33, 35, 36, 45, 50, 51, 57, 63, 72, 91, 100];
    const fac = (n) => facteurs(n).map(([p, a]) => (a > 1 ? `${p}^{${a}}` : p)).join(r` \times `);
    return juger({
      titre: 'Cardinaux possibles d\'un corps fini', competence: 'Reconnaître une puissance d\'un nombre premier', sujet: 'Les propositions justes sont celles pour lesquelles un tel corps **existe**.',
      vrai: melange(pp).slice(0, 4).map((n) => propo(r`Un corps à $${n}$ éléments.`, true, premier(n) ? r`$${n}$ est premier : c'est $${ZZ(n)}$.` : r`$${n} = ${fac(n)}$ est une puissance d'un nombre premier.`)),
      faux: melange(non).slice(0, 4).map((n) => propo(r`Un corps à $${n}$ éléments.`, false, r`$${n} = ${fac(n)}$ a deux facteurs premiers différents : ce n'est pas une puissance d'un nombre premier.`)),
      indice: 'Décompose chaque entier en facteurs premiers.', indice2: r`Il existe un corps à $q$ éléments si et seulement si $q = p^n$, avec $p$ premier et $n \ge 1$.`
    });
  };

  const calculQuotient = () => {
    let u, v, a, b, c, d;
    do { u = rnd(-3, 3); v = rnd(-5, 5); a = rnd(-4, 4); b = rnd(-3, 3); c = rnd(-4, 4); d = rnd(-3, 3); } while (!v || !a || !b || !c || !d || (b === d && a === c));
    const f = (p, q) => lin([p, q], ['', 'x']), A = a * c + b * d * v, B = a * d + b * c + b * d * u;
    return exo({
      title: 'Multiplier dans un quotient de Q[X]', skill: 'Calculer dans un anneau quotient',
      statement: r`Dans l'anneau $\mathbb{Q}[X]/(${poly([1, -u, -v])})$, on note $x$ la classe de $X$.

**Écrire le produit $(${f(a, b)})(${f(c, d)})$ sous la forme $\alpha + \beta x$, avec $\alpha, \beta \in \mathbb{Q}$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
      answer: rep([A, B]), placeholder: '(α ; β)',
      hint1: r`Développe comme d'habitude, puis remplace $x^2$. Que vaut-il dans ce quotient ?`, hint2: r`$${poly([1, -u, -v], 'x')} = 0$, donc $x^2 = ${lin([u, v], ['x', ''])}$.`,
      solution: r`Dans le quotient, la classe de $${poly([1, -u, -v])}$ est nulle : $x^2 = ${lin([u, v], ['x', ''])}$.

On développe : $(${f(a, b)})(${f(c, d)}) = ${lin([a * c, a * d + b * c, b * d], ['', 'x', 'x^2'])}$.

On remplace $x^2$ : le terme $${lin([b * d], ['x^2'])}$ devient $${lin([b * d * u, b * d * v], ['x', ''])}$.

Le produit vaut donc $${f(A, B)}$ : $(\alpha ; \beta) = ${vec([A, B])}$.`
    });
  };

  const divisionGauss = () => {
    let b1, b2, q1, q2, s1, s2, n, e, f;
    do {
      b1 = rnd(-4, 4); b2 = rnd(-4, 4); q1 = rnd(-3, 4); q2 = rnd(-3, 4); s1 = rnd(-3, 3); s2 = rnd(-3, 3); n = b1 * b1 + b2 * b2;
      e = s1 * b1 + s2 * b2; f = s2 * b1 - s1 * b2; // s/b = (e + i f)/n
    } while (!b1 || !b2 || !q1 || !q2 || (!s1 && !s2) || n < 5 || 2 * Math.abs(e) >= n || 2 * Math.abs(f) >= n);
    const a1 = b1 * q1 - b2 * q2 + s1, a2 = b1 * q2 + b2 * q1 + s2, z = (x, y) => lin([x, y], ['', 'i']), N = s1 * s1 + s2 * s2;
    if (!a1 || !a2) return divisionGauss();
    return exo({
      title: 'Division euclidienne des entiers de Gauss', skill: 'Diviser dans un anneau euclidien',
      statement: r`Dans $\mathbb{Z}[i]$, on divise $a = ${z(a1, a2)}$ par $b = ${z(b1, b2)}$. On prend pour quotient $q = u + iv$, où $u$ et $v$ sont les entiers les plus proches des parties réelle et imaginaire de $\dfrac{a}{b}$. Le reste est $s = a - bq$.

**Donner $u$, $v$ et $N(s)$, avec $N(x + iy) = x^2 + y^2$.**

*Écrire le triplet $(u ; v ; N(s))$.*`,
      answer: rep([q1, q2, N]), placeholder: '(u ; v ; N(s))',
      hint1: r`Calcule $\dfrac{a}{b}$ dans $\mathbb{C}$, en multipliant en haut et en bas par le conjugué de $b$.`, hint2: r`$\dfrac{a}{b} = \dfrac{a\,\overline{b}}{N(b)}$, avec $N(b) = ${n}$. Arrondis chaque partie à l'entier le plus proche.`,
      solution: r`**Quotient dans $\mathbb{C}$.** $\dfrac{a}{b} = \dfrac{(${z(a1, a2)})(${z(b1, -b2)})}{${n}} = \dfrac{${z(a1 * b1 + a2 * b2, a2 * b1 - a1 * b2)}}{${n}}$.

**Arrondi.** $\dfrac{${a1 * b1 + a2 * b2}}{${n}} \approx ${dec(Math.round((a1 * b1 + a2 * b2) / n * 100) / 100)}$ et $\dfrac{${a2 * b1 - a1 * b2}}{${n}} \approx ${dec(Math.round((a2 * b1 - a1 * b2) / n * 100) / 100)}$. Donc $u = ${q1}$ et $v = ${q2}$.

**Reste.** $bq = (${z(b1, b2)})(${z(q1, q2)}) = ${z(a1 - s1, a2 - s2)}$, donc $s = a - bq = ${z(s1, s2)}$ et $N(s) = ${N}$.

**Contrôle.** $N(s) = ${N} < N(b) = ${n}$ : c'est bien une division euclidienne pour le stathme $N$.`
    });
  };

  const PREMIERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
  const eisensteinOk = (c, p) => c[0] % p !== 0 && c.slice(1).every((x) => x % p === 0) && c[c.length - 1] % (p * p) !== 0;
  const eisenstein = () => {
    let p, n, c, q;
    do {
      p = pick([2, 3, 5, 7]); q = pick([2, 3, 5, 7].filter((x) => x !== p)); n = rnd(3, 5);
      c = [pick([1, 1, 2, 3]), ...suite(1, n - 1).map(() => (Math.random() < 0.4 ? 0 : p * pick([1, 2, 3, 4, -1, -2, -3]))), pick([1, -1]) * p * pick([q, q * q])];
    } while (c.filter((x) => x).length < 4 || PREMIERS.filter((x) => eisensteinOk(c, x)).length !== 1 || !eisensteinOk(c, p));
    const a0 = Math.abs(c[n]), autres = facteurs(a0).map((x) => x[0]).filter((x) => x !== p);
    const raison = (x) => (c[0] % x === 0 ? `il divise le coefficient dominant $${c[0]}$` : c.slice(1).some((y) => y % x) ? `il ne divise pas le coefficient $${c.slice(1).find((y) => y % x)}$` : `son carré divise $${a0}$`);
    return exo({
      title: 'Choisir le nombre premier du critère d\'Eisenstein', skill: 'Vérifier les trois conditions d\'un critère',
      statement: r`Soit $P = ${poly(c)}$.

**Pour quel nombre premier $p$ le critère d'Eisenstein montre-t-il que $P$ est irréductible dans $\mathbb{Q}[X]$ ?**`,
      answer: String(p), placeholder: 'Un nombre premier',
      hint1: r`$p$ doit diviser le coefficient constant, $${c[n]}$ : il n'y a que quelques candidats.`, hint2: r`Trois conditions : $p$ ne divise pas le coefficient dominant, $p$ divise tous les autres coefficients, $p^2$ ne divise pas le coefficient constant.`,
      solution: r`Les candidats sont les diviseurs premiers de $${c[n]}$ : $${facteurs(a0).map((x) => x[0]).join(', ')}$.

**$p = ${p}$ convient.** Il ne divise pas $${c[0]}$, il divise tous les autres coefficients ($${c.slice(1).filter((x) => x).join(', ')}$, et les coefficients nuls), et $${p}^2 = ${p * p}$ ne divise pas $${c[n]}$.

${autres.map((x) => `**$p = ${x}$ ne convient pas** : ${raison(x)}.`).join('\n\n')}`
    });
  };

  const racineRationnelle = () => {
    let u, v, b, c;
    do { v = rnd(2, 4); u = pick([1, -1]) * rnd(1, 5); b = rnd(-3, 3); c = rnd(-4, 5); } while (pgcd(u, v) > 1 || !c || (b * b - 4 * c >= 0 && Number.isInteger(Math.sqrt(b * b - 4 * c))));
    const P = [v, v * b - u, v * c - u * b, -u * c], D = b * b - 4 * c;
    return exo({
      title: 'Racine rationnelle d\'un polynôme à coefficients entiers', skill: 'Chercher une racine dans Q',
      statement: r`Le polynôme $P = ${poly(P)}$ possède une seule racine rationnelle.

**Laquelle ?**

*Écrire une fraction irréductible, par exemple -7/9.*`,
      answer: qa(u, v), placeholder: 'Une fraction',
      hint1: 'Il n\'y a qu\'un nombre fini de candidats : quels sont les numérateurs et les dénominateurs possibles ?', hint2: r`Si $\dfrac{a}{b}$ (irréductible) est racine, alors $a$ divise $${P[3]}$ et $b$ divise $${P[0]}$.`,
      solution: r`Si la fraction irréductible $\dfrac{a}{b}$ est racine, $a$ divise $${P[3]}$ et $b$ divise $${P[0]}$. Les candidats sont donc les fractions $\pm\dfrac{a}{b}$ avec $a \in \{${diviseurs(Math.abs(P[3])).join(', ')}\}$ et $b \in \{${diviseurs(P[0]).join(', ')}\}$.

En les essayant, on trouve $P\left(${ff(u, v)}\right) = 0$.

**Vérification.** On factorise : $P = (${poly([v, -u])})(${poly([1, b, c])})$. Le discriminant du second facteur est $${D}$, qui n'est pas le carré d'un rationnel : ce facteur n'a pas de racine rationnelle. La seule est donc $${ff(u, v)}$.

En particulier, $P$ n'est pas irréductible dans $\mathbb{Q}[X]$.`
    });
  };

  const idealDeuxGenerateurs = () => {
    let n, a, c, v, k;
    do { n = rnd(3, 11); a = rnd(-3, 4); c = [1, rnd(-4, 4), rnd(-4, 4), rnd(-6, 6)]; v = val(c, a); k = mod(-v, n); } while (!a || !k || c.filter((x) => x).length < 3);
    return exo({
      title: 'Appartenir à un idéal engendré par deux éléments', skill: 'Décrire un idéal comme un noyau',
      statement: r`Dans $\mathbb{Z}[X]$, soit $I = (${n}, \; X ${pm(-a)})$ l'idéal engendré par $${n}$ et $X ${pm(-a)}$, et $P = ${poly(c)}$.

**Quel est le plus petit entier $k \ge 0$ tel que $P + k \in I$ ?**`,
      answer: String(k), placeholder: `Un entier entre 0 et ${n - 1}`,
      hint1: r`Cherche un morphisme de $\mathbb{Z}[X]$ vers $${ZZ(n)}$ dont le noyau est $I$.`, hint2: r`$Q \in I$ si et seulement si $Q(${a})$ est un multiple de $${n}$.`,
      solution: r`**Décrire $I$.** On divise $Q$ par $X ${pm(-a)}$, ce qui est possible dans $\mathbb{Z}[X]$ car le coefficient dominant est $1$ : $Q = (X ${pm(-a)})S + Q(${a})$. Donc $Q \in I$ si et seulement si l'entier $Q(${a})$ est dans $I$, c'est-à-dire s'il est un multiple de $${n}$. Autrement dit, $I$ est le noyau de $Q \mapsto \overline{Q(${a})}$, de $\mathbb{Z}[X]$ dans $${ZZ(n)}$.

**Appliquer.** $P(${a}) = ${v}$. On cherche $k$ tel que $${n}$ divise $${v} + k$. Le plus petit entier positif est $k = ${k}$, car $${v} + ${k} = ${v + k} = ${n} \times ${par((v + k) / n)}$.`
    });
  };

  // Calculs dans F_p[X]/(P), P unitaire : éléments rangés par degrés croissants
  const mulMod = (p, P, a, b) => {
    const n = P.length - 1, c = Array(2 * n - 1).fill(0);
    a.forEach((x, i) => b.forEach((y, j) => { c[i + j] = mod(c[i + j] + x * y, p); }));
    for (let k = c.length - 1; k >= n; k--) { const t = c[k]; for (let j = 0; j <= n; j++) c[k - n + j] = mod(c[k - n + j] - t * P[n - j], p); }
    return c.slice(0, n);
  };
  const inverseCorpsFini = () => {
    const p = pick([3, 5, 7]); let u, v, a, b;
    do { u = rnd(0, p - 1); v = rnd(1, p - 1); a = rnd(1, p - 1); b = rnd(1, p - 1); } while (racinesMod([1, u, v], p).length);
    const inv = suite(0, p - 1).flatMap((x) => suite(0, p - 1).map((y) => [x, y])).find((y) => String(mulMod(p, [1, u, v], [a, b], y)) === '1,0');
    const ib = suite(1, p - 1).find((k) => mod(k * b, p) === 1), ro = mod(-a * ib, p); // P = (bX + a)Q + P(ro)
    const q1 = ib, q0 = mod((u - a * ib) * ib, p), R = mod(ro * ro + u * ro + v, p), iR = suite(1, p - 1).find((k) => mod(k * R, p) === 1);
    const el = (x, y) => lin([y, x], ['x', '']);
    return exo({
      title: 'Inverse dans un corps fini', skill: 'Inverser une classe avec une relation de Bézout',
      statement: r`$P = ${poly([1, u, v])}$ est irréductible dans $${FF(p)}[X]$. Dans le corps $K = ${FF(p)}[X]/(P)$, on note $x$ la classe de $X$.

**Écrire l'inverse de $${el(a, b)}$ sous la forme $\alpha + \beta x$, avec $\alpha$ et $\beta$ entiers entre $0$ et $${p - 1}$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
      answer: rep(inv), placeholder: '(α ; β)',
      hint1: r`Divise $P$ par $${poly([b, a])}$ dans $${FF(p)}[X]$ : le reste est une constante non nulle.`, hint2: r`Si $P = (${poly([b, a])})Q + c$, alors dans $K$ : $(${el(a, b)})Q(x) = -c$. Il reste à multiplier par l'inverse de $-c$ modulo $${p}$.`,
      solution: r`**Division.** Dans $${FF(p)}[X]$ : $${poly([1, u, v])} = (${poly([b, a])})${q0 || q1 > 1 ? `(${poly([q1, q0])})` : 'X'} + ${R}$.

**Dans $K$**, $P$ est nul : $(${el(a, b)})${q0 || q1 > 1 ? `(${el(q0, q1)})` : 'x'} = -${R} = ${p - R}$.

**Inverse.** L'inverse de $${p - R}$ modulo $${p}$ est $${mod(-iR, p)}$, car $${p - R} \times ${mod(-iR, p)} = ${(p - R) * mod(-iR, p)}$. On multiplie : l'inverse cherché est $${mod(-iR, p) === 1 ? '' : mod(-iR, p)}${mod(-iR, p) === 1 ? el(q0, q1) : q0 ? `(${el(q0, q1)}) = ${el(inv[0], inv[1])}` : q1 > 1 ? r` \times ${q1}x = ${el(inv[0], inv[1])}` : 'x'}$.

Donc $(\alpha ; \beta) = ${vec(inv)}$.

**Autre méthode.** On pose $(${el(a, b)})(\alpha + \beta x) = 1$, on remplace $x^2$, et on résout un système de deux équations dans $${FF(p)}$.`
    });
  };

  /** Degré 2 (discriminant) ou degré 3 (racines), nombre de bonnes valeurs choisi d'abord : 0, 1, 2 ou 4 en degré 3 */
  const parametreCorps = () => {
    const titre = { title: 'Paramètre pour que le quotient soit un corps', skill: 'Relier irréductibilité et corps quotient' };
    const enonce = (p, debut) => r`Pour $c \in ${FF(p)}$, soit $P_c = ${debut} + c$ dans $${FF(p)}[X]$.

**Pour combien de valeurs de $c$ l'anneau $${FF(p)}[X]/(P_c)$ est-il un corps ?**`;
    if (Math.random() < 0.45) {
      const p = pick([3, 5, 7, 11, 13]), u = rnd(0, p - 1), N = (p - 1) / 2, D = suite(0, p - 1).map((c) => mod(u * u - 4 * c, p)), carres = [...new Set(suite(0, p - 1).map((x) => (x * x) % p))].sort((x, y) => x - y), bons = suite(0, p - 1).filter((c) => !carres.includes(D[c]));
      return exo(Object.assign({}, titre, {
        statement: enonce(p, poly([1, u, 0])), answer: String(N), placeholder: 'Un entier',
        hint1: r`Le quotient est un corps si et seulement si $P_c$ est irréductible. Comment le tester en degré $2$ ?`, hint2: r`$2$ est inversible modulo $${p}$ : $P_c$ a une racine si et seulement si son discriminant $${u ? `${mod(u * u, p)} - 4c` : '-4c'}$ est un carré dans $${FF(p)}$.`,
        solution: r`$${FF(p)}[X]$ est principal : le quotient est un corps si et seulement si $P_c$ est irréductible. En degré $2$, cela revient à dire que $P_c$ n'a pas de racine dans $${FF(p)}$, donc que son discriminant n'est pas un carré.

Le discriminant est $\Delta = ${u ? `${mod(u * u, p)} - 4c` : '-4c'}$. Quand $c$ parcourt $${FF(p)}$, $\Delta$ prend chaque valeur une seule fois, car $4$ est inversible. Les carrés de $${FF(p)}$ sont $${carres.join(', ')}$. Il reste $${p} - ${carres.length} = ${N}$ valeur${s_(N)} de $\Delta$ sans racine carrée, donc $${N}$ valeur${s_(N)} de $c$ : $c ${N > 1 ? r`\in \{${bons.join(', ')}\}` : `= ${bons[0]}`}$. ${N > 1 ? 'Chaque quotient est alors' : 'Le quotient est alors'} un corps à $${p}^2 = ${p ** 2}$ éléments.`
      }));
    }
    const vise = pick([0, 1, 2, 4]), cas = [];
    [3, 5, 7].forEach((q) => suite(0, q - 1).forEach((a) => suite(0, q - 1).forEach((b) => { if (q - new Set(suite(0, q - 1).map((x) => mod(-(x ** 3 + a * x * x + b * x), q))).size === vise) cas.push([q, a, b]); })));
    const [p, w, v] = pick(cas);
    const im = suite(0, p - 1).map((x) => mod(-(x ** 3 + w * x * x + v * x), p)), S = [...new Set(im)].sort((x, y) => x - y), N = p - S.length;
    return exo(Object.assign({}, titre, {
      statement: enonce(p, poly([1, w, v, 0])), answer: String(N), placeholder: 'Un entier',
      hint1: r`Le quotient est un corps si et seulement si $P_c$ est irréductible. Comment le tester en degré $3$ ?`, hint2: r`$P_c$ a une racine si et seulement si $c$ est une valeur prise par $x \mapsto -(${poly([1, w, v, 0], 'x')})$ sur $${FF(p)}$.`,
      solution: r`$${FF(p)}[X]$ est principal : le quotient est un corps si et seulement si $P_c$ est irréductible. Comme $P_c$ est de degré $3$, cela revient à dire qu'il n'a pas de racine dans $${FF(p)}$.

$x$ est racine de $P_c$ si et seulement si $c = -(${poly([1, w, v, 0], 'x')})$. On calcule ces valeurs modulo $${p}$ :

| $x$ | ${suite(0, p - 1).map((x) => `$${x}$`).join(' | ')} |
|${'---|'.repeat(p + 1)}
| $c$ | ${im.map((x) => `$${x}$`).join(' | ')} |

${N ? r`Les valeurs $c \in \{${S.join(', ')}\}$ donnent une racine. Il reste $${N}$ valeur${s_(N)} : $c ${N > 1 ? r`\in \{${suite(0, p - 1).filter((x) => !S.includes(x)).join(', ')}\}` : `= ${suite(0, p - 1).find((x) => !S.includes(x))}`}$. ${N > 1 ? 'Chaque quotient est alors' : 'Le quotient est alors'} un corps à $${p}^3 = ${p ** 3}$ éléments.` : r`Toutes les valeurs de $${FF(p)}$ apparaissent : quel que soit $c$, $P_c$ a une racine. Le quotient n'est donc jamais un corps, et la réponse est $0$.`}`
    }));
  };

  const idealMaximal = () => {
    const p = pick([5, 7, 11, 13, 17, 19]), m = pick([6, 9, 15, 21, 25]), a = rnd(1, 5), k = pick([2, 3, 5, 6, 7]), c = rnd(2, 5), q = pick([3, 5, 7]), t = rnd(1, q - 1), t2 = rnd(1, q - 1), b = pick([2, 3, 5]);
    const carre = suite(1, q - 1).find((x) => (x * x + t) % q === 0), carre2 = suite(1, q - 1).find((x) => (x * x + t2) % q === 0);
    const V = [
      propo(r`$${p}\mathbb{Z}$ dans $\mathbb{Z}$.`, true, r`$${p}$ est premier : $${ZZ(p)}$ est un corps.`),
      propo(r`$(X^2 + ${a})$ dans $\mathbb{R}[X]$.`, true, r`$X^2 + ${a}$ n'a pas de racine réelle : il est irréductible, et le quotient est un corps (isomorphe à $\mathbb{C}$).`),
      propo(r`$(X^2 - ${k})$ dans $\mathbb{Q}[X]$.`, true, r`$\sqrt{${k}}$ est irrationnel : $X^2 - ${k}$ est irréductible dans $\mathbb{Q}[X]$, et le quotient est isomorphe à $\mathbb{Q}(\sqrt{${k}})$.`),
      propo(r`$(${b}, X)$ dans $\mathbb{Z}[X]$.`, true, r`Le quotient est isomorphe à $${ZZ(b)}$, qui est un corps.`),
      propo(r`$(X - ${c})$ dans $\mathbb{Q}[X]$.`, true, r`Par $P \mapsto P(${c})$, le quotient est isomorphe à $\mathbb{Q}$, qui est un corps.`)
    ], F = [
      propo(r`$${m}\mathbb{Z}$ dans $\mathbb{Z}$.`, false, r`$${ZZ(m)}$ n'est pas intègre, car $${m}$ n'est pas premier. L'idéal n'est même pas premier.`),
      propo(r`$(X - ${c})$ dans $\mathbb{Z}[X]$.`, false, r`Par $P \mapsto P(${c})$, le quotient est isomorphe à $\mathbb{Z}$ : intègre, mais pas un corps. L'idéal est premier sans être maximal.`),
      propo(r`$(X^2 - ${a * a})$ dans $\mathbb{Q}[X]$.`, false, r`$X^2 - ${a * a} = (X - ${a})(X + ${a})$ : le quotient n'est pas intègre.`),
      propo(r`$(X)$ dans $\mathbb{R}[X, Y]$.`, false, r`Le quotient est isomorphe à $\mathbb{R}[Y]$ : intègre, mais pas un corps. L'idéal est premier sans être maximal.`),
      propo(r`$\{0\}$ dans $\mathbb{Z}$.`, false, r`Le quotient est $\mathbb{Z}$ : intègre, mais pas un corps.`)
    ];
    (carre ? F : V).push(propo(r`$(X^2 + ${t})$ dans $${FF(q)}[X]$.`, !carre, carre ? r`$${carre}^2 + ${t} = ${carre * carre + t}$ est un multiple de $${q}$ : $${carre}$ est une racine, et le polynôme n'est pas irréductible.` : r`Aucun carré de $${FF(q)}$ ne vaut $-${t}$ : le polynôme n'a pas de racine, il est irréductible.`));
    if (t2 !== t) (carre2 ? F : V).push(propo(r`$(X^2 + ${t2})$ dans $${FF(q)}[X]$.`, !carre2, carre2 ? r`$${carre2}^2 + ${t2} = ${carre2 * carre2 + t2}$ est un multiple de $${q}$ : $${carre2}$ est une racine.` : r`Aucun carré de $${FF(q)}$ ne vaut $-${t2}$ : le polynôme est irréductible.`));
    return juger({
      titre: 'Reconnaître les idéaux maximaux', competence: 'Lire un idéal sur l\'anneau quotient', sujet: 'Les propositions justes sont celles où l\'idéal est **maximal** dans l\'anneau indiqué.', vrai: V, faux: F,
      indice: 'Cherche à quel anneau connu le quotient est isomorphe.', indice2: r`$I$ est maximal si et seulement si $A/I$ est un corps. Dans $\mathbb{K}[X]$, avec $\mathbb{K}$ un corps, $(P)$ est maximal si et seulement si $P$ est irréductible.`
    });
  };

  const degreExtension = () => {
    const [a, b, c] = melange([2, 3, 5, 7, 11]), k = rnd(2, 3), s = (x) => r`\sqrt{${x}}`, t = (x) => r`\sqrt[3]{${x}}`;
    const base = r`$[\mathbb{Q}(${s(a)}) : \mathbb{Q}] = 2$, car $X^2 - ${a}$ est irréductible dans $\mathbb{Q}[X]$.`;
    const second = r`$${s(b)} \notin \mathbb{Q}(${s(a)})$ : si $${s(b)} = u + v${s(a)}$ avec $u, v$ rationnels, en élevant au carré on trouve $uv = 0$, donc $${b}$ ou $${a * b}$ serait le carré d'un rationnel.`;
    const cube = (x, L0, d) => r`$${t(x)}$ est de degré $3$ sur $\mathbb{Q}$ (critère d'Eisenstein avec $p = ${x}$). Le degré cherché est donc un multiple de $3$ et de $${d}$, et il vaut au plus $3 \times ${d}$.`;
    const [gen, D, raisons] = pick([
      [[s(a), s(b)], 4, [base, second, r`Le degré est donc $2 \times 2 = 4$.`]],
      [[s(a), s(b), s(a * b)], 4, [base, second, r`Le troisième nombre n'apporte rien : $${s(a * b)} = ${s(a)}\,${s(b)}$ est déjà dans $\mathbb{Q}(${s(a)}, ${s(b)})$. Le degré est $4$.`]],
      [[s(a), s(a * k * k)], 2, [base, r`$${s(a * k * k)} = ${k}${s(a)}$ est déjà dans $\mathbb{Q}(${s(a)})$ : le degré reste $2$.`]],
      [[s(a), t(b)], 6, [base, cube(b, '', 2), r`Le degré est donc $6$.`]],
      [[s(a), s(b), t(c)], 12, [base, second + r` Donc $[\mathbb{Q}(${s(a)}, ${s(b)}) : \mathbb{Q}] = 4$.`, cube(c, '', 4), r`Le degré est donc $12$.`]],
      [[t(a), t(a * a)], 3, [r`$${t(a)}$ est de degré $3$ sur $\mathbb{Q}$ : $X^3 - ${a}$ est irréductible par le critère d'Eisenstein avec $p = ${a}$.`, r`$${t(a * a)} = (${t(a)})^2$ est déjà dans $\mathbb{Q}(${t(a)})$ : le degré reste $3$.`]]
    ]);
    return exo({
      title: 'Degré d\'une extension engendrée par des racines', skill: 'Utiliser la multiplicativité des degrés',
      statement: r`Soit $K = \mathbb{Q}(${gen.join(', ')})$.

**Quel est le degré $[K : \mathbb{Q}]$ ?**`,
      answer: String(D), placeholder: 'Un entier',
      hint1: 'Ajoute les nombres un par un. À chaque étape, demande-toi si le nouveau nombre était déjà dans le corps.', hint2: r`Multiplicativité des degrés : $[M : \mathbb{Q}] = [M : L] \times [L : \mathbb{Q}]$.`,
      solution: raisons.join('\n\n')
    });
  };

  const ANN_VRAI = [
    propo(r`Tout corps fini a pour cardinal une puissance d'un nombre premier.`, true, r`C'est un espace vectoriel de dimension finie sur $\mathbb{F}_p$, où $p$ est sa caractéristique.`),
    propo(r`Dans un anneau principal, tout idéal premier non nul est maximal.`, true, r`Il est engendré par un élément irréductible $p$. Un idéal $(d)$ qui contient $(p)$ vérifie $d \mid p$ : $d$ est inversible ou associé à $p$.`),
    propo(r`Un anneau intègre qui n'a qu'un nombre fini d'éléments est un corps.`, true, r`Si $a \neq 0$, l'application $x \mapsto ax$ est injective, donc surjective : il existe $x$ tel que $ax = 1$.`),
    propo(r`Un polynôme de degré $3$ de $\mathbb{Q}[X]$ sans racine rationnelle est irréductible dans $\mathbb{Q}[X]$.`, true, r`S'il était réductible, il aurait un facteur de degré $1$, donc une racine.`),
    propo(r`Un morphisme d'anneaux de source un corps, à valeurs dans un anneau non nul, est injectif.`, true, r`Son noyau est un idéal du corps. Ce n'est pas le corps entier, car $f(1) = 1 \neq 0$ : c'est donc $\{0\}$.`),
    propo(r`Le groupe multiplicatif d'un corps fini est cyclique.`, true, r`C'est un résultat du cours : il existe un élément dont les puissances donnent tous les éléments non nuls.`)
  ], ANN_FAUX = [
    propo(r`Un polynôme de $\mathbb{Q}[X]$ sans racine rationnelle est irréductible dans $\mathbb{Q}[X]$.`, false, r`$(X^2 + 1)^2$ n'a pas de racine rationnelle. L'argument des racines ne vaut qu'en degré $2$ ou $3$.`),
    propo(r`Si $A$ est principal, alors $A[X]$ est principal.`, false, r`$\mathbb{Z}$ est principal, mais $\mathbb{Z}[X]$ ne l'est pas : l'idéal $(2, X)$ n'est pas engendré par un seul élément.`),
    propo(r`Le corps $\mathbb{F}_9$ est isomorphe à $\mathbb{Z}/9\mathbb{Z}$.`, false, r`$\mathbb{Z}/9\mathbb{Z}$ n'est pas intègre : $\bar{3} \times \bar{3} = \bar{0}$.`),
    propo(r`Dans un anneau intègre, tout élément irréductible est premier.`, false, r`Dans $\mathbb{Z}[i\sqrt{5}]$, $2$ est irréductible et divise $(1 + i\sqrt{5})(1 - i\sqrt{5}) = 6$, sans diviser aucun des deux facteurs.`),
    propo(r`Si le critère d'Eisenstein ne s'applique avec aucun nombre premier, le polynôme est réductible.`, false, r`Le critère donne une condition suffisante. $X^2 + 1$ est irréductible dans $\mathbb{Q}[X]$, alors qu'aucun $p$ ne convient.`),
    propo(r`Tout sous-anneau d'un corps est un corps.`, false, r`$\mathbb{Z}$ est un sous-anneau de $\mathbb{Q}$.`)
  ];
  const jugerAnn = () => juger({
    titre: 'Anneaux et corps : juger des affirmations', competence: 'Distinguer les propriétés d\'un anneau', sujet: 'Les anneaux sont commutatifs et unitaires.', vrai: ANN_VRAI, faux: ANN_FAUX,
    indice: r`Garde sous la main quelques exemples : $\mathbb{Z}$, $\mathbb{Z}[X]$, $\mathbb{Z}/9\mathbb{Z}$, $\mathbb{Z}[i\sqrt{5}]$.`, indice2: r`Euclidien $\Rightarrow$ principal $\Rightarrow$ factoriel $\Rightarrow$ intègre, et aucune réciproque n'est vraie.`
  });

  const ordreAnnA = () => pick([
    () => preuve('un anneau intègre fini est un corps', r`Soit $A$ un anneau intègre qui a un nombre fini d'éléments. On veut démontrer que $A$ est un corps.`, [
      r`Soit $a \in A$, avec $a \neq 0$. On considère l'application $m : x \mapsto ax$, de $A$ dans $A$.`,
      r`On étudie l'injectivité de $m$ : si $ax = ay$, alors $a(x - y) = 0$. Comme $A$ est intègre et $a \neq 0$, on a $x = y$.`,
      r`Cette application injective va d'un ensemble fini dans lui-même : elle est donc surjective.`,
      r`En particulier, $1$ est atteint : il existe $b \in A$ tel que $ab = 1$. Donc $a$ est inversible.`
    ], r`« Fini » sert à passer de l'injectivité à la surjectivité. Pour $\mathbb{Z}$, qui est infini, $x \mapsto 2x$ est injective mais pas surjective.`),
    () => preuve('un élément premier est irréductible', r`Soit $A$ un anneau intègre et $p \in A$ un élément premier. On veut démontrer que $p$ est irréductible.`, [
      r`On suppose que $p = ab$ avec $a, b \in A$. En particulier, $p$ divise le produit $ab$.`,
      r`Comme $p$ est premier, il divise l'un de ces deux facteurs. Quitte à échanger leurs noms, $p \mid a$.`,
      r`On écrit donc $a = pc$ avec $c \in A$, et l'on remplace dans l'égalité de départ : $p = pcb$.`,
      r`On obtient $p(1 - cb) = 0$. Comme $A$ est intègre et $p \neq 0$, on a $cb = 1$.`,
      r`Donc $b$ est inversible : dans toute écriture $p = ab$, l'un des facteurs est inversible.`
    ], r`La réciproque est fausse en général, mais vraie dans un anneau factoriel.`),
    () => preuve('un anneau euclidien est principal', r`Soit $A$ un anneau euclidien de stathme $v$, et $I$ un idéal non nul de $A$. On veut démontrer que $I$ est engendré par un seul élément.`, [
      r`Les stathmes des éléments non nuls de $I$ sont des entiers naturels : on choisit $b \in I$, non nul, de stathme minimal.`,
      r`Soit $a \in I$ quelconque. On effectue la division euclidienne par cet élément : $a = bq + s$, avec $s = 0$ ou $v(s) < v(b)$.`,
      r`Le reste $s = a - bq$ est dans $I$, car $a$ et $b$ y sont.`,
      r`Si ce reste n'était pas nul, on aurait un élément non nul de $I$ de stathme plus petit que $v(b)$ : c'est impossible.`,
      r`Donc $s = 0$ et $a \in (b)$. Ainsi $I \subset (b)$, et l'inclusion contraire est évidente.`
    ], r`C'est la même preuve que pour les sous-groupes de $\mathbb{Z}$.`)
  ])();

  const ordreAnnB = () => pick([
    () => preuve('critère d\'Eisenstein', r`Soit $P = a_nX^n + \dots + a_0 \in \mathbb{Z}[X]$, avec $n \ge 1$, et $p$ un nombre premier qui divise $a_0, \dots, a_{n-1}$, mais pas $a_n$. On suppose que $p^2$ ne divise pas $a_0$. On veut démontrer que $P$ est irréductible dans $\mathbb{Q}[X]$.`, [
      r`On suppose le contraire : $P = QR$ avec $Q$ et $R$ de degrés $k, l \ge 1$. D'après le lemme de Gauss, on peut les choisir dans $\mathbb{Z}[X]$.`,
      r`On réduit cette égalité modulo $p$ : $\bar{Q}\,\bar{R} = \bar{a}_nX^n$ dans $\mathbb{F}_p[X]$, avec $\bar{a}_n \neq \bar{0}$.`,
      r`Les seuls diviseurs d'un tel monôme sont des monômes. Donc $\bar{Q} = \bar{c}X^k$ et $\bar{R} = \bar{d}X^l$.`,
      r`Comme $k, l \ge 1$, ces deux polynômes réduits s'annulent en $0$ : $p$ divise les coefficients constants $Q(0)$ et $R(0)$.`,
      r`Alors $p^2$ divise leur produit $Q(0)R(0) = a_0$ : c'est la contradiction cherchée.`
    ], r`Chaque hypothèse sert une fois : $p \nmid a_n$ à la réduction, $p \mid a_i$ pour obtenir un monôme, $p^2 \nmid a_0$ à la fin.`),
    () => preuve('le quotient par un irréductible est un corps', r`Soit $A$ un anneau principal et $p \in A$ un élément irréductible. On veut démontrer que $A/(p)$ est un corps.`, [
      r`$p$ n'est pas inversible, donc $A/(p)$ n'est pas réduit à $\{\bar{0}\}$. Soit $\bar{a}$ un élément non nul de $A/(p)$ : $p$ ne divise pas $a$.`,
      r`On considère l'idéal $(a) + (p)$. Comme $A$ est principal, il s'écrit $(d)$, et $d$ divise à la fois $a$ et $p$.`,
      r`$p$ est irréductible et $d \mid p$ : $d$ est inversible ou associé à $p$. Le second cas est exclu, car $p$ diviserait alors $a$.`,
      r`Donc $d$ est inversible, et $(a) + (p) = A$. Il existe ainsi $u, w \in A$ tels que $au + pw = 1$.`,
      r`On passe cette relation dans le quotient : $\bar{a}\,\bar{u} = \bar{1}$. Donc $\bar{a}$ est inversible.`
    ], r`C'est ce théorème qui donne les corps finis $\mathbb{F}_p[X]/(P)$. La preuve fournit aussi le calcul de l'inverse.`),
    () => preuve('racine carrée de 2 et racine cubique de 2', r`Soit $\alpha = \sqrt[3]{2}$. On veut démontrer que $\sqrt{2}$ n'appartient pas à $\mathbb{Q}(\alpha)$.`, [
      r`$X^3 - 2$ est irréductible dans $\mathbb{Q}[X]$, par le critère d'Eisenstein avec $p = 2$.`,
      r`C'est donc le polynôme minimal de $\alpha$ : $[\mathbb{Q}(\alpha) : \mathbb{Q}] = 3$.`,
      r`Ce degré étant connu, on suppose par l'absurde que $\sqrt{2} \in \mathbb{Q}(\alpha)$. Alors $\mathbb{Q} \subset \mathbb{Q}(\sqrt{2}) \subset \mathbb{Q}(\alpha)$.`,
      r`La multiplicativité des degrés, appliquée à ces trois corps, montre que $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$ divise $3$.`,
      r`C'est faux : $\sqrt{2} \notin \mathbb{Q}(\alpha)$.`
    ], r`Comparer des degrés évite tout calcul avec des racines.`)
  ])();

  const ANN_ERREURS = [
    { intro: r`Un étudiant étudie $P = X^4 + X^2 + 1$ dans $\mathbb{Q}[X]$.`,
      l: [r`Une racine rationnelle de $P$ ne peut être que $1$ ou $-1$.`, r`$P(1) = P(-1) = 3$, donc $P$ n'a pas de racine rationnelle.`, r`Comme il n'a pas de racine dans $\mathbb{Q}$, $P$ est irréductible dans $\mathbb{Q}[X]$.`, r`Donc $\mathbb{Q}[X]/(P)$ est un corps.`],
      f: 3, p: r`L'argument des racines ne vaut que pour les degrés $2$ et $3$. En degré $4$, le polynôme peut être un produit de deux facteurs de degré $2$.`, c: r`$P = (X^2 + 1)^2 - X^2 = (X^2 + X + 1)(X^2 - X + 1)$ : $P$ est réductible, et le quotient n'est pas intègre.`,
      i: r`Quels sont les degrés possibles des facteurs d'un polynôme de degré $4$ ?`, i2: r`Écris $X^4 + X^2 + 1 = (X^2 + 1)^2 - X^2$.` },
    { intro: r`Un étudiant étudie $P = X^3 + 2X^2 + 4X + 8$ dans $\mathbb{Q}[X]$.`,
      l: [r`$2$ divise les coefficients $2$, $4$ et $8$, mais pas le coefficient dominant $1$.`, r`Le critère d'Eisenstein s'applique donc avec $p = 2$.`, r`Donc $P$ est irréductible dans $\mathbb{Q}[X]$.`, r`En particulier, $P$ n'a pas de racine rationnelle.`],
      f: 2, p: r`Le critère a une troisième condition : $p^2$ ne doit pas diviser le coefficient constant. Or $4$ divise $8$.`, c: r`$P = X^2(X + 2) + 4(X + 2) = (X + 2)(X^2 + 4)$ : $P$ est réductible, et $-2$ est racine.`,
      i: r`Récite les trois conditions du critère d'Eisenstein.`, i2: r`Regarde de près le coefficient constant.` },
    { intro: r`Un étudiant étudie $P = 2X^3 + 3X^2 + 3X + 1$ dans $\mathbb{Q}[X]$, en réduisant modulo $2$.`,
      l: [r`Modulo $2$, on obtient $\bar{P} = X^2 + X + 1$.`, r`$\bar{P}(0) = \bar{P}(1) = 1$, donc $\bar{P}$ est irréductible dans $\mathbb{F}_2[X]$.`, r`Par réduction modulo $2$, $P$ est donc irréductible dans $\mathbb{Q}[X]$.`],
      f: 3, p: r`Pour appliquer la réduction modulo $p$, il faut que $p$ ne divise pas le coefficient dominant. Ici, $2$ divise $2$, et le degré a baissé.`, c: r`$-\dfrac{1}{2}$ est racine : $P = (2X + 1)(X^2 + X + 1)$ est réductible.`,
      i: r`Compare le degré de $P$ et celui de $\bar{P}$.`, i2: r`Quelle condition porte sur le coefficient dominant dans le critère de réduction ?` },
    { intro: r`Un étudiant calcule le degré de $K = \mathbb{Q}(\sqrt{2}, \sqrt{8})$ sur $\mathbb{Q}$.`,
      l: [r`$X^2 - 2$ est irréductible dans $\mathbb{Q}[X]$, donc $[\mathbb{Q}(\sqrt{2}) : \mathbb{Q}] = 2$.`, r`$X^2 - 8$ est irréductible dans $\mathbb{Q}[X]$, donc $[\mathbb{Q}(\sqrt{8}) : \mathbb{Q}] = 2$.`, r`$X^2 - 8$ est donc aussi le polynôme minimal de $\sqrt{8}$ sur $\mathbb{Q}(\sqrt{2})$ : $[K : \mathbb{Q}(\sqrt{2})] = 2$.`, r`Par multiplicativité des degrés, $[K : \mathbb{Q}] = 2 \times 2 = 4$.`],
      f: 3, p: r`Un polynôme irréductible sur $\mathbb{Q}$ peut avoir une racine dans un corps plus grand. Ici, $\sqrt{8} = 2\sqrt{2}$ est déjà dans $\mathbb{Q}(\sqrt{2})$.`, c: r`$K = \mathbb{Q}(\sqrt{2})$ et $[K : \mathbb{Q}] = 2$.`,
      i: r`« Irréductible » dépend du corps des coefficients.`, i2: r`Simplifie $\sqrt{8}$.` },
    { intro: r`Un étudiant décrit un corps à $9$ éléments.`,
      l: [r`$9 = 3^2$ est une puissance d'un nombre premier : il existe un corps à $9$ éléments.`, r`Ce corps est $\mathbb{Z}/9\mathbb{Z}$.`, r`Ses éléments non nuls forment un groupe d'ordre $8$ pour la multiplication.`, r`Ce groupe est cyclique.`],
      f: 2, p: r`Dans $\mathbb{Z}/9\mathbb{Z}$, $\bar{3} \times \bar{3} = \bar{0}$ : cet anneau n'est même pas intègre.`, c: r`On prend un polynôme irréductible de degré $2$ sur $\mathbb{F}_3$, par exemple $X^2 + 1$ : $\mathbb{F}_3[X]/(X^2 + 1)$ est un corps à $9$ éléments.`,
      i: r`Que vaut $\bar{3} \times \bar{3}$ dans $\mathbb{Z}/9\mathbb{Z}$ ?`, i2: r`$\mathbb{Z}/n\mathbb{Z}$ est un corps si et seulement si $n$ est premier.` },
    { intro: r`Un étudiant étudie l'idéal $I = (X)$ de $\mathbb{Z}[X]$.`,
      l: [r`L'application $P \mapsto P(0)$ est un morphisme surjectif de $\mathbb{Z}[X]$ sur $\mathbb{Z}$, de noyau $I$.`, r`Donc $\mathbb{Z}[X]/I \simeq \mathbb{Z}$, qui est intègre : $I$ est premier.`, r`$I$ est premier et non nul, donc il est maximal.`, r`Le quotient $\mathbb{Z}[X]/I$ est donc un corps.`],
      f: 3, p: r`« Premier non nul entraîne maximal » est vrai dans un anneau principal. Or $\mathbb{Z}[X]$ n'est pas principal.`, c: r`$\mathbb{Z}$ n'est pas un corps, donc $I$ n'est pas maximal. On a d'ailleurs $(X) \subsetneq (2, X) \subsetneq \mathbb{Z}[X]$.`,
      i: r`$\mathbb{Z}$ est-il un corps ?`, i2: r`Dans quel type d'anneau un idéal premier non nul est-il toujours maximal ?` }
  ];
  const erreurAnn = () => erreur('irréductibilité et quotients', 'Vérifier les hypothèses d\'un critère', pick(ANN_ERREURS));

  const ordreCorpsFini = () => {
    const [p, P] = pick([[3, [1, 0, 1]], [3, [1, 1, 2]], [3, [1, 2, 2]], [5, [1, 0, 2]], [5, [1, 1, 1]], [5, [1, 0, 3]], [5, [1, 1, 2]], [2, [1, 0, 0, 1, 1]], [2, [1, 1, 1, 1, 1]], [2, [1, 1, 0, 0, 1]]]), n = P.length - 1, q = p ** n;
    let e; do e = suite(1, n).map(() => rnd(0, p - 1)); while (e.slice(1).every((x) => !x));
    const un = [1, ...Array(n - 1).fill(0)], D = diviseurs(q - 1), el = (l) => lin(l.slice().reverse(), l.map((_, i) => { const d = l.length - 1 - i; return d > 1 ? `x^${d}` : d ? 'x' : ''; }));
    const pow = []; let t = un; for (let k = 1; k < q; k++) { t = mulMod(p, P, t, e); pow[k] = t; }
    const o = D.find((d) => String(pow[d]) === String(un)), av = D.filter((d) => d < o && d > 1);
    return exo({
      title: 'Ordre d\'un élément dans un corps fini', skill: 'Calculer un ordre dans le groupe multiplicatif',
      statement: r`$P = ${poly(P)}$ est irréductible dans $${FF(p)}[X]$. Dans le corps $K = ${FF(p)}[X]/(P)$, on note $x$ la classe de $X$.

**Quel est l'ordre de $g = ${el(e)}$ dans le groupe multiplicatif $K^{\times}$ ?**`,
      answer: String(o), placeholder: 'Un entier',
      hint1: r`Quel est le cardinal de $K^{\times}$ ? L'ordre de $g$ divise ce nombre.`, hint2: r`$|K^{\times}| = ${p}^${n} - 1 = ${q - 1}$. Calcule $g^d$ pour les diviseurs $d$ de $${q - 1}$, dans l'ordre croissant, avec $${poly(P, 'x')} = 0$.`,
      solution: r`$K$ a $${p}^${n} = ${q}$ éléments, donc $|K^{\times}| = ${q - 1}$. L'ordre de $g$ est l'un des diviseurs de $${q - 1}$ : $${D.join(', ')}$.

On calcule en remplaçant $x^${n}$ par $${el(P.slice(1).reverse().map((c) => mod(-c, p)))}$, et en réduisant modulo $${p}$. On a $g \neq 1$, puis :

${av.map((d) => `$g^{${d}} = ${el(pow[d])}$`).concat(`$g^{${o}} = 1$`).join(', ')}.

L'ordre de $g$ est donc $${o}$. ${o === q - 1 ? r`C'est l'ordre du groupe : $g$ engendre $K^{\times}$.` : r`L'élément $g$ n'engendre pas $K^{\times}$.`}`
    });
  };

  const polynomeMinimal = () => {
    let a, b; const sq = (n) => Number.isInteger(Math.sqrt(n));
    do { a = rnd(2, 13); b = rnd(2, 13); } while (a >= b || sq(a) || sq(b) || sq(a * b));
    const m = pick([1, -1]), sg = m > 0 ? '+' : '-', R = [-2 * (a + b), (a - b) ** 2];
    return exo({
      title: 'Polynôme minimal d\'une somme de racines carrées', skill: 'Trouver un polynôme minimal et son degré',
      statement: r`Le polynôme minimal sur $\mathbb{Q}$ de $\alpha = \sqrt{${b}} ${sg} \sqrt{${a}}$ s'écrit $X^4 + pX^2 + q$.

**Donner $p$ et $q$.**

*Écrire le couple $(p ; q)$.*`,
      answer: rep(R), placeholder: '(p ; q)',
      hint1: r`Calcule $\alpha^2$, isole le terme qui contient une racine carrée, puis élève encore au carré.`, hint2: r`$\alpha^2 = ${a + b} ${sg} 2\sqrt{${a * b}}$, donc $(\alpha^2 - ${a + b})^2 = 4 \times ${a * b}$.`,
      solution: r`**Une équation.** $\alpha^2 = ${b} + ${a} ${sg} 2\sqrt{${a * b}}$, donc $\alpha^2 - ${a + b} = ${m > 0 ? '' : '-'}2\sqrt{${a * b}}$. On élève au carré : $(\alpha^2 - ${a + b})^2 = ${4 * a * b}$.

En développant, $\alpha$ est racine de $${poly([1, 0, R[0], 0, R[1]])}$, car $${a + b}^2 - ${4 * a * b} = ${R[1]}$.

**C'est le polynôme minimal.** Il faut voir que $\alpha$ est de degré $4$. $\mathbb{Q}(\sqrt{${a}}, \sqrt{${b}})$ est de degré $4$, car $${a}$, $${b}$ et $${a * b}$ ne sont pas des carrés. Or $\alpha \times (\sqrt{${b}} ${m > 0 ? '-' : '+'} \sqrt{${a}}) = ${b - a}$ : ce second nombre est donc dans $\mathbb{Q}(\alpha)$. Par somme et différence, $\sqrt{${a}}$ et $\sqrt{${b}}$ y sont aussi, et $\mathbb{Q}(\alpha) = \mathbb{Q}(\sqrt{${a}}, \sqrt{${b}})$.

Donc $(p ; q) = ${vec(R)}$.`
    });
  };

  const chinoisPolynomes = () => {
    let a, m, k, u, v;
    do { a = rnd(-3, 3); m = rnd(1, 4); k = rnd(-3, 3); u = rnd(-4, 4); v = rnd(-5, 5); } while (!a || !k || !u || !v || !(v + k * m));
    const n = a * a + m, R = u * a + v + k * n, P = [k, u, v + k * m];
    return exo({
      title: 'Restes chinois pour des polynômes', skill: 'Reconstruire un polynôme à partir de deux restes',
      statement: r`Soit $P \in \mathbb{Q}[X]$ l'unique polynôme de degré au plus $2$ dont le reste dans la division par $X ${pm(-a)}$ est $${R}$, et dont le reste dans la division par $X^2 + ${m}$ est $${poly([u, v])}$.

**Donner les coefficients de $P = \alpha X^2 + \beta X + \gamma$.**

*Écrire le triplet $(\alpha ; \beta ; \gamma)$.*`,
      answer: rep(P), placeholder: '(α ; β ; γ)',
      hint1: r`Traduis d'abord la seconde condition : que vaut $P - (${poly([u, v])})$ ?`, hint2: r`$P = ${poly([u, v])} + k(X^2 + ${m})$ avec $k$ constant, pour respecter le degré. L'autre condition s'écrit $P(${a}) = ${R}$.`,
      solution: r`$X^2 + ${m}$ et $X ${pm(-a)}$ sont premiers entre eux : le théorème des restes chinois donne l'existence et l'unicité.

**Seconde condition.** $P = ${poly([u, v])} + k(X^2 + ${m})$, où $k$ est une constante car $P$ est de degré au plus $2$.

**Première condition.** Le reste dans la division par $X ${pm(-a)}$ est $P(${a})$. Donc $${lin([n, u * a + v], ['k', ''])} = ${R}$, d'où $k = ${k}$.

**Conclusion.** $P = ${poly([u, v])} ${k < 0 ? '-' : '+'} ${Math.abs(k) === 1 ? '' : Math.abs(k)}(X^2 + ${m}) = ${poly(P)}$.

**Contrôle.** $P(${a}) = ${val(P, a)}$.`
    });
  };

  const quotientGauss = () => {
    let a, b, N, k;
    do { a = rnd(1, 7); b = rnd(1, 7) * pick([1, -1]); N = a * a + b * b; } while (pgcd(a, Math.abs(b)) > 1 || Math.abs(b) < 2);
    k = suite(0, N - 1).find((x) => mod(a + b * x, N) === 0);
    const sb = Math.abs(b) === 1 ? '' : Math.abs(b), P = premier(N), inv = suite(1, N).find((x) => mod(b * x, N) === 1);
    return exo({
      title: 'Quotient de l\'anneau des entiers de Gauss', skill: 'Identifier un anneau quotient',
      statement: r`Soit $z = ${lin([a, b], ['', 'i'])}$. On admet que $\mathbb{Z}[i]/(z)$ est isomorphe à $${ZZ('N')}$, avec $N = |z|^2$.

**Donner $N$, puis l'entier $k$, avec $0 \le k < N$, tel que la classe de $i$ corresponde à $\bar{k}$.**

*Écrire le couple $(N ; k)$.*`,
      answer: rep([N, k]), placeholder: '(N ; k)',
      hint1: r`Dans le quotient, la classe de $z$ est nulle. Quelle équation $\bar{k}$ doit-il vérifier ?`, hint2: r`$${a} ${b < 0 ? '-' : '+'} ${sb}k \equiv 0 \pmod{N}$. Cherche l'inverse de $${b}$ modulo $N$.`,
      solution: r`$N = ${a}^2 + ${par(b)}^2 = ${N}$.

Dans le quotient, $z = 0$, donc $${a} ${b < 0 ? '-' : '+'} ${sb}k \equiv 0 \pmod{${N}}$, c'est-à-dire $${b === 1 ? '' : b === -1 ? '-' : b}k \equiv ${-a} \pmod{${N}}$.

L'inverse de $${b}$ modulo $${N}$ est $${inv}$, car $${par(b)} \times ${inv} = ${b * inv} = ${N} \times ${par((b * inv - 1) / N)} + 1$. Donc $k \equiv ${-a} \times ${inv} = ${-a * inv} \equiv ${k} \pmod{${N}}$.

**Contrôle.** $i^2 = -1$ impose $k^2 \equiv -1$ : on a bien $${k}^2 + 1 = ${k * k + 1} = ${N} \times ${(k * k + 1) / N}$.

${P ? r`$${N}$ est premier : le quotient est un corps, et $z$ est irréductible dans $\mathbb{Z}[i]$.` : r`$${N}$ n'est pas premier : le quotient n'est pas un corps, et $z$ n'est pas irréductible dans $\mathbb{Z}[i]$.`}`
    });
  };
  Object.assign(G, {
    'complement_L3-ANN'(tier) {
      return tire(tier, {
        1: [racinesFp, cardinauxCorps, calculQuotient],
        2: [divisionGauss, eisenstein, racineRationnelle, idealDeuxGenerateurs],
        3: [inverseCorpsFini, parametreCorps, idealMaximal, degreExtension, jugerAnn, ordreAnnA, erreurAnn],
        4: [ordreCorpsFini, polynomeMinimal, chinoisPolynomes, quotientGauss, ordreAnnB]
      });
    }
  });

  // ===================================================================== L3-MET : normes, ouverts, fermés, suites de Cauchy, comparaison de normes
  const NN = (x, i) => r`\|${x}\|_${i === 'inf' ? r`\infty` : i}`;
  const intervalle = (a, b, ga, gb) => r`${ga ? '[' : ']'}${a} ; ${b}${gb ? ']' : '['}`;

  const reconnaitreNorme = () => {
    const a = rnd(2, 5), b = rnd(2, 5), c = rnd(1, 3), d = rnd(1, 4), v = (k, x) => lin([k], [x]);
    const V = [
      propo(r`$N(x ; y) = ${v(a, '|x|')} + ${v(b, '|y|')}$`, true, r`C'est la norme $\|\cdot\|_1$ du vecteur $(${a}x ; ${b}y)$, et cette application linéaire est injective.`),
      propo(r`$N(x ; y) = \max(${v(a, '|x|')}, |y|)$`, true, r`C'est la norme $\|\cdot\|_\infty$ du vecteur $(${a}x ; y)$.`),
      propo(r`$N(x ; y) = \sqrt{x^2 + ${a}y^2}$`, true, r`C'est la norme associée au produit scalaire $xx' + ${a}yy'$.`),
      propo(r`$N(x ; y) = |x + ${v(c, 'y')}| + |x - ${v(d, 'y')}|$`, true, r`Si $N(x ; y) = 0$, alors $x + ${v(c, 'y')} = 0$ et $x - ${v(d, 'y')} = 0$, donc $x = y = 0$. Les deux autres axiomes viennent de la valeur absolue.`),
      propo(r`$N(x ; y) = \max(|x|, |x + ${v(b, 'y')}|)$`, true, r`Si $N(x ; y) = 0$, alors $x = 0$, puis $y = 0$. Les deux autres axiomes viennent de la valeur absolue.`)
    ], F = [
      propo(r`$N(x ; y) = |x - ${v(b, 'y')}|$`, false, r`$N(${b} ; 1) = 0$, alors que $(${b} ; 1)$ n'est pas le vecteur nul.`),
      propo(r`$N(x ; y) = ${v(a, 'x^2')} + y^2$`, false, r`En doublant le vecteur, on multiplie $N$ par $4$ au lieu de $2$.`),
      propo(r`$N(x ; y) = \sqrt{|x|} + \sqrt{|y|}$`, false, r`En multipliant le vecteur par $4$, on multiplie $N$ par $2$ au lieu de $4$.`),
      propo(r`$N(x ; y) = \min(|x|, ${v(b, '|y|')})$`, false, r`$N(1 ; 0) = 0$, alors que $(1 ; 0)$ n'est pas le vecteur nul.`),
      propo(r`$N(x ; y) = |x + ${v(b, 'y')}| + |${v(a, 'x')} + ${v(a * b, 'y')}|$`, false, r`Les deux termes s'annulent ensemble : $N(${b} ; -1) = 0$.`),
      propo(r`$N(x ; y) = |x| + ${v(a, '|y|')} + 1$`, false, r`$N(0 ; 0) = 1$, alors que la norme du vecteur nul doit être $0$.`),
      propo(r`$N(x ; y) = \left(\sqrt{|x|} + \sqrt{|y|}\right)^2$`, false, r`L'inégalité triangulaire est fausse : $N(1 ; 0) + N(0 ; 1) = 2$, mais $N(1 ; 1) = 4$.`)
    ];
    return juger({
      titre: 'Reconnaître une norme sur le plan', competence: 'Vérifier les trois axiomes d\'une norme', sujet: r`Les propositions justes sont celles qui définissent une **norme** sur $\mathbb{R}^2$.`, vrai: V, faux: F,
      indice: r`Teste les axiomes dans l'ordre : $N(v) = 0$ seulement pour $v = 0$, puis $N(\lambda v) = |\lambda|N(v)$, puis l'inégalité triangulaire.`, indice2: r`Pour réfuter, un seul vecteur suffit : essaie $(1 ; 0)$, $(0 ; 1)$, et un vecteur qui annule l'expression.`
    });
  };

  const rayonBoule = () => {
    let b;
    do { b = [rnd(-9, -3)]; while (b.length < 6) b.push(b[b.length - 1] + rnd(b.length % 2 ? 3 : 0, b.length % 2 ? 7 : 2)); } while (b[1] === b[2] && b[3] === b[4]);
    const i = pick([0, 2, 4]), x = rnd(b[i] + 1, b[i + 1] - 1), ro = Math.min(x - b[i], b[i + 1] - x), U = [0, 2, 4].map((j) => intervalle(b[j], b[j + 1])).join(r` \cup `);
    return exo({
      title: 'Rayon de la plus grande boule contenue dans un ouvert', skill: 'Appliquer la définition d\'un ouvert',
      statement: r`Dans $\mathbb{R}$ muni de la distance usuelle, soit $U = ${U}$.

**Quel est le plus grand réel $\rho$ tel que la boule ouverte $B(${x}, \rho)$ soit contenue dans $U$ ?**`,
      answer: String(ro), placeholder: 'Un nombre',
      hint1: r`Dans $\mathbb{R}$, la boule ouverte $B(x, \rho)$ est un intervalle. Lequel ?`, hint2: r`$B(x, \rho) = {]x - \rho ; x + \rho[}$. Cherche les deux bornes de $U$ les plus proches de $${x}$, une de chaque côté.`,
      solution: r`$B(${x}, \rho) = \left]${x} - \rho ; ${x} + \rho\right[$ est un intervalle qui contient $${x}$. Pour rester dans $U$, il doit rester dans $${intervalle(b[i], b[i + 1])}$.

Les distances de $${x}$ aux deux bornes sont $${x - b[i]}$ et $${b[i + 1] - x}$. La plus petite donne le rayon : $\rho = ${ro}$.

**Contrôle.** $B(${x}, ${ro}) = ${intervalle(x - ro, x + ro)}$ est bien contenue dans $U$, et une boule plus grande contiendrait $${x - b[i] === ro ? b[i] : b[i + 1]}$, qui n'est pas dans $U$.`
    });
  };

  const normeInfTrinome = () => {
    let a, s, c, m, M, f, V;
    do { a = pick([1, -1, 2, -2]); s = rnd(-1, 3); c = rnd(-9, 9); m = rnd(-3, 0); M = rnd(2, 5); f = (t) => a * (t - s) ** 2 + c; V = [f(m), f(s), f(M)]; } while (s <= m || s >= M || Math.abs(c) === Math.max(...V.map(Math.abs)) || !c || !(a * s * s + c) || Math.max(...V) > 30 || Math.min(...V) < -30 || (Math.min(...V) >= 0 && Math.random() < 0.8));
    if (Math.random() < 0.5) { do { c = -a * rnd(4, 20); V = [f(m), f(s), f(M)]; } while (!(a * s * s + c)); }
    const N = Math.max(...V.map(Math.abs));
    return exo({
      title: 'Norme uniforme d\'un trinôme sur un segment', skill: 'Calculer une borne supérieure de |f|',
      statement: r`Sur $E = \mathcal{C}([${m} ; ${M}], \mathbb{R})$, on prend la norme $\|f\|_\infty = \sup |f|$. Soit $f(t) = ${poly([a, -2 * a * s, a * s * s + c], 't')}$.

**Calculer $\|f\|_\infty$.**`,
      answer: String(N), placeholder: 'Un nombre',
      hint1: r`Étudie les variations de $f$ sur $[${m} ; ${M}]$ : ses valeurs extrêmes sont atteintes aux bornes ou là où $f'$ s'annule.`, hint2: r`$\|f\|_\infty$ est le plus grand des nombres $|\max f|$ et $|\min f|$ : n'oublie pas la valeur absolue.`,
      solution: r`$f'(t) = ${poly([2 * a, -2 * a * s], 't')}$ s'annule en $t = ${s}$, qui est dans $[${m} ; ${M}]$.

$f(${m}) = ${f(m)}$, $f(${s}) = ${f(s)}$ et $f(${M}) = ${f(M)}$. Le minimum de $f$ est donc $${Math.min(...V)}$ et son maximum $${Math.max(...V)}$.

$\|f\|_\infty = \max(|${Math.min(...V)}|, |${Math.max(...V)}|) = ${N}$.`
    });
  };

  /** [ensemble, ouvert, fermé, raison] */
  const PARTIES = () => {
    const R = rnd(1, 9), a = rnd(1, 5);
    return [
      [r`\{(x ; y) \mid x^2 + y^2 < ${R}\}`, 1, 0, r`Image réciproque de l'ouvert $]-\infty ; ${R}[$ par une fonction continue. Son complémentaire n'est pas ouvert : le point $(\sqrt{${R}} ; 0)$ est limite de points de l'ensemble.`],
      [r`\{(x ; y) \mid xy > ${a}\}`, 1, 0, r`Image réciproque de l'ouvert $]${a} ; +\infty[$ par la fonction continue $(x ; y) \mapsto xy$. Il n'est pas fermé : $(1 ; ${a})$ est limite de points de l'ensemble.`],
      [r`\{(x ; y) \mid y > x^2\}`, 1, 0, r`Image réciproque de l'ouvert $]0 ; +\infty[$ par $(x ; y) \mapsto y - x^2$, continue. Il n'est pas fermé : $(0 ; 0)$ est limite des points $\left(0 ; \frac{1}{n}\right)$.`],
      [r`\{(x ; y) \mid x \neq ${a}\}`, 1, 0, r`C'est le complémentaire de la droite d'équation $x = ${a}$, qui est fermée. Il n'est pas fermé : $(${a} ; 0)$ est limite des points $\left(${a} + \frac{1}{n} ; 0\right)$.`],
      [r`\{(x ; y) \mid xy = ${a}\}`, 0, 1, r`Image réciproque du fermé $\{${a}\}$ par une fonction continue. Aucune boule n'est contenue dans cette courbe : l'ensemble n'est pas ouvert.`],
      [r`\{(x ; y) \mid |x| + |y| \le ${R}\}`, 0, 1, r`C'est une boule fermée pour la norme $\|\cdot\|_1$. Aucune boule centrée en $(${R} ; 0)$ n'y est contenue.`],
      [r`\{(x ; y) \mid y \ge x^2\}`, 0, 1, r`Image réciproque du fermé $[0 ; +\infty[$ par $(x ; y) \mapsto y - x^2$. Toute boule centrée en $(0 ; 0)$ en sort.`],
      [r`\mathbb{Z} \times \mathbb{Z}`, 0, 1, r`Une suite convergente de points à coordonnées entières est constante à partir d'un certain rang : sa limite est dans l'ensemble. Aucune boule n'y est contenue.`],
      [r`\mathbb{R} \times \{0\}`, 0, 1, r`Image réciproque du fermé $\{0\}$ par $(x ; y) \mapsto y$. Aucune boule n'est contenue dans cette droite.`],
      [r`{]0 ; ${a}]} \times {]0 ; ${a}]}`, 0, 0, r`Toute boule centrée en $(${a} ; ${a})$ en sort, donc il n'est pas ouvert. $\left(\frac{1}{n} ; ${a}\right)$ tend vers $(0 ; ${a})$, qui n'y est pas : il n'est pas fermé.`],
      [r`\{(x ; y) \mid x > 0 \text{ et } y \ge 0\}`, 0, 0, r`Toute boule centrée en $(1 ; 0)$ en sort, donc il n'est pas ouvert. $\left(\frac{1}{n} ; 0\right)$ tend vers $(0 ; 0)$, qui n'y est pas : il n'est pas fermé.`],
      [r`\left\{\left(\tfrac{1}{n} ; 0\right) \mid n \ge 1\right\}`, 0, 0, r`La suite de ses points tend vers $(0 ; 0)$, qui n'y est pas : il n'est pas fermé. Aucune boule n'y est contenue : il n'est pas ouvert.`],
      [r`\mathbb{Q} \times \mathbb{Q}`, 0, 0, r`Toute boule contient un point à coordonnées rationnelles et un point à coordonnées irrationnelles : il n'est ni ouvert ni fermé.`]
    ];
  };
  const ouvertsFermes = () => {
    const o = Math.random() < 0.5, mot = o ? 'ouvertes' : 'fermées', l = PARTIES().map(([e, x, y, p]) => propo(`$${e}$`, !!(o ? x : y), p));
    return juger({
      titre: 'Reconnaître des ouverts et des fermés du plan', competence: 'Justifier qu\'une partie est ouverte ou fermée', sujet: r`On travaille dans $\mathbb{R}^2$ avec une norme quelconque. Les propositions justes sont les parties **${mot}** de $\mathbb{R}^2$.`,
      vrai: l.filter((x) => x.v), faux: l.filter((x) => !x.v),
      indice: r`Peux-tu écrire la partie comme image réciproque d'un ouvert ou d'un fermé de $\mathbb{R}$ par une fonction continue ?`, indice2: o ? 'Pour réfuter, trouve un point dont toute boule sort de la partie. Attention : une partie peut n\'être ni ouverte ni fermée.' : 'Pour réfuter, trouve une suite de points de la partie dont la limite n\'est pas dans la partie. Attention : une partie peut n\'être ni ouverte ni fermée.'
    });
  };

  const frontierePoints = () => {
    const a = rnd(-8, -4), b = a + rnd(2, 4), colle = Math.random() < 0.5, c = colle ? b : b + rnd(1, 2), d = c + rnd(2, 4), P = [], g = [0, 1, 2, 3].map(() => Math.random() < 0.5);
    if (colle) { g[1] = false; g[2] = false; }
    let x = d; suite(1, rnd(1, 3)).forEach(() => { x += rnd(1, 3); P.push(x); });
    const F = [...new Set([a, b, c, d, ...P])];
    return exo({
      title: 'Compter les points de la frontière', skill: 'Déterminer intérieur, adhérence et points isolés',
      statement: r`Dans $\mathbb{R}$, soit $A = ${intervalle(a, b, g[0], g[1])} \cup ${intervalle(c, d, g[2], g[3])} \cup \{${P.join(' ; ')}\}$.

**Donner le nombre $f$ de points de la frontière $\partial A$, puis le nombre $i$ de points isolés de $A$.**

*Écrire le couple $(f ; i)$.*`,
      answer: rep([F.length, P.length]), placeholder: '(f ; i)',
      hint1: r`Détermine $\overline{A}$ et $\mathring{A}$, puis enlève le second du premier.`, hint2: r`$\partial A = \overline{A} \setminus \mathring{A}$ : un point est dans la frontière si toute boule centrée en ce point rencontre à la fois $A$ et son complémentaire.`,
      solution: r`**Intérieur.** $\mathring{A} = ${intervalle(a, b)} \cup ${intervalle(c, d)}$ : autour d'une borne ou d'un point seul, toute boule sort de $A$.

**Adhérence.** $\overline{A} = ${colle ? intervalle(a, d, 1, 1) : r`${intervalle(a, b, 1, 1)} \cup ${intervalle(c, d, 1, 1)}`} \cup \{${P.join(' ; ')}\}$.

**Frontière.** $\partial A = \{${F.join(' ; ')}\}$, donc $f = ${F.length}$.${colle ? ` Le point $${b}$ compte une seule fois. Il n'est pas dans $A$, mais il est limite de points de $A$ des deux côtés.` : ''}

**Points isolés.** Ce sont les points de $A$ qui ont une boule où ils sont seuls : $${P.join(', ')}$. Donc $i = ${P.length}$. Les bornes des intervalles ne sont pas isolées.`
    });
  };

  const parametreNonNorme = () => {
    let a, b, c; do { a = rnd(-4, 4); b = rnd(2, 5); c = pick([1, 1, 2]); } while (!a || pgcd(b, c) > 1 || (c > 1 && a % c === 0));
    const f = pick([(u, v) => r`|${u}| + |${v}|`, (u, v) => r`\max(|${u}|, |${v}|)`, (u, v) => r`\sqrt{(${u})^2 + (${v})^2}`]), u = lin([c, a], ['x', 'y']); // cx + ay et bx + ty
    return exo({
      title: 'Paramètre pour lequel on n\'a pas une norme', skill: 'Exploiter l\'axiome de séparation',
      statement: r`Pour $t \in \mathbb{R}$, on pose $N_t(x ; y) = ${f(u, `${b}x + ty`)}$ sur $\mathbb{R}^2$.

**Pour quelle valeur de $t$ l'application $N_t$ n'est-elle pas une norme ?**`,
      answer: qa(a * b, c), placeholder: 'Un nombre',
      hint1: r`L'homogénéité et l'inégalité triangulaire sont toujours vraies. Il reste à savoir quand $N_t(x ; y) = 0$ entraîne $x = y = 0$.`, hint2: r`$N_t(x ; y) = 0$ équivaut à un système de deux équations linéaires. Quand a-t-il une solution non nulle ?`,
      solution: r`$N_t(x ; y)$ est une norme usuelle du vecteur $(${u} ; ${b}x + ty)$ : l'homogénéité et l'inégalité triangulaire sont vraies pour tout $t$.

**Séparation.** $N_t(x ; y) = 0$ équivaut à $${u} = 0$ et $${b}x + ty = 0$. Ce système a une solution non nulle si et seulement si son déterminant est nul : $${c === 1 ? '' : c}t - ${a < 0 ? `(${a * b})` : a * b} = 0$.

Donc $t = ${ff(a * b, c)}$. Pour cette valeur, $N_t(${-a} ; ${c}) = 0$, alors que ce vecteur n'est pas nul. Pour toute autre valeur de $t$, $N_t$ est une norme.`
    });
  };

  const normeForme = () => {
    let a, b, c; do { a = rnd(-5, 5); b = rnd(-5, 5); c = rnd(-6, 6); } while (!a || !b || !c || (a > 0) === (b > 0) && (b > 0) === (c > 0));
    const N = Math.abs(a) + Math.abs(b) + Math.abs(c), sg = [a, b, c].map((x) => (x > 0 ? 1 : -1));
    return exo({
      title: 'Norme d\'une forme linéaire sur les fonctions continues', skill: 'Majorer, puis montrer que la constante est la meilleure',
      statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $\displaystyle\varphi(f) = ${lin([a, b, c], ['f(0)', 'f(1)', r`\int_0^{\,1} f(t)\,dt`])}$.

**Calculer la norme $\|\varphi\| = \sup\limits_{\|f\|_\infty \le 1} |\varphi(f)|$.**`,
      answer: String(N), placeholder: 'Un nombre',
      hint1: r`Commence par majorer $|\varphi(f)|$ quand $\|f\|_\infty \le 1$, avec l'inégalité triangulaire.`, hint2: r`Pour s'approcher du majorant, choisis une fonction continue qui vaut $1$ ou $-1$ selon le signe de chaque coefficient, sauf sur de tout petits intervalles.`,
      solution: r`**Majoration.** Si $\|f\|_\infty \le 1$, alors $|f(0)| \le 1$, $|f(1)| \le 1$ et $\left|\displaystyle\int_0^{\,1} f(t)\,dt\right| \le 1$. Donc $|\varphi(f)| \le ${Math.abs(a)} + ${Math.abs(b)} + ${Math.abs(c)} = ${N}$.

**La constante est la meilleure.** Soit $f_n$ la fonction continue, affine par morceaux, qui vaut $${sg[0]}$ en $0$, $${sg[2]}$ sur $\left[\frac{1}{n} ; 1 - \frac{1}{n}\right]$ et $${sg[1]}$ en $1$. Alors $\|f_n\|_\infty = 1$, et $\displaystyle\int_0^{\,1} f_n(t)\,dt$ tend vers $${sg[2]}$, car on ne perd qu'une aire inférieure ou égale à $\dfrac{2}{n}$. Donc $\varphi(f_n) \to ${N}$.

Ainsi $\|\varphi\| = ${N}$.${` Cette borne n'est pas atteinte : il faudrait que $f$ vaille $${sg[2]}$ partout sur $]0 ; 1[$ et une autre valeur à une borne, ce qui est impossible pour une fonction continue.`}`
    });
  };

  const normeIntegrale = () => {
    let al, be; do { al = rnd(-6, 6); be = rnd(-5, 5); } while (!al || !be || -be / al <= 0 || -be / al >= 1);
    const n = be * be + (al + be) ** 2, d = 2 * Math.abs(al);
    return exo({
      title: 'Norme d\'une forme linéaire donnée par une intégrale', skill: 'Reconnaître une norme subordonnée comme une intégrale',
      statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $\displaystyle\varphi(f) = \int_0^{\,1} (${lin([al, be], ['t', ''])})f(t)\,dt$.

**Calculer la norme $\|\varphi\| = \sup\limits_{\|f\|_\infty \le 1} |\varphi(f)|$.**

*Écrire une fraction irréductible ou un entier.*`,
      answer: qa(n, d), placeholder: 'Une fraction',
      hint1: r`Pour rendre $\varphi(f)$ le plus grand possible, quel signe $f(t)$ doit-elle avoir en chaque point ?`, hint2: r`$\|\varphi\| = \displaystyle\int_0^{\,1} |${lin([al, be], ['t', ''])}|\,dt$. La fonction change de signe en $t = ${ff(-be, al)}$.`,
      solution: r`**Majoration.** Si $\|f\|_\infty \le 1$, alors $|\varphi(f)| \le \displaystyle\int_0^{\,1} |${lin([al, be], ['t', ''])}|\,dt$.

**Meilleure constante.** On approche la fonction « signe de $${lin([al, be], ['t', ''])}$ » par des fonctions continues $f_n$ à valeurs dans $[-1 ; 1]$, égales à ce signe sauf sur un intervalle de longueur $\dfrac{1}{n}$. Alors $\varphi(f_n)$ tend vers cette intégrale, donc $\|\varphi\|$ lui est égale.

**Calcul.** $${lin([al, be], ['t', ''])}$ s'annule en $t = ${ff(-be, al)}$. L'intégrale est la somme des aires de deux triangles rectangles, de hauteurs $|${be}|$ et $|${al + be}|$ :

$\dfrac{1}{2} \times ${ff(-be, al)} \times ${Math.abs(be)} + \dfrac{1}{2} \times ${ff(al + be, al)} \times ${Math.abs(al + be)} = ${ff(n, d)}$.

Calculer $\left|\displaystyle\int_0^{\,1} (${lin([al, be], ['t', ''])})\,dt\right| = ${ff(Math.abs(al + 2 * be), 2)}$ donnerait une valeur trop petite : c'est seulement $|\varphi(1)|$.`
    });
  };

  const constantesMax = () => {
    let a, b; do { a = rnd(1, 9); b = rnd(1, 9); } while (a === b);
    const M = Math.max(a, b), v = (k, x) => (k === 1 ? `|${x}|` : `${k}|${x}|`);
    return exo({
      title: 'Meilleures constantes entre deux normes', skill: 'Encadrer une norme par une autre',
      statement: r`Sur $\mathbb{R}^2$, on pose $N(x ; y) = \max(${v(a, 'x')}, ${v(b, 'y')})$ et $\|(x ; y)\|_1 = |x| + |y|$.

**Donner le plus grand réel $\alpha$ et le plus petit réel $\beta$ tels que $\alpha\|v\|_1 \le N(v) \le \beta\|v\|_1$ pour tout $v \in \mathbb{R}^2$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
      answer: `(${qa(a * b, a + b)};${M})`, placeholder: '(α ; β)',
      hint1: r`Par homogénéité, il suffit d'étudier $N$ sur les vecteurs tels que $|x| + |y| = 1$.`, hint2: r`Pose $|x| = s$ et $|y| = 1 - s$. $N$ est le maximum de deux fonctions affines de $s$, l'une croissante, l'autre décroissante : où est-il minimal ?`,
      solution: r`Par homogénéité, on prend $|x| = s$ et $|y| = 1 - s$ avec $s \in [0 ; 1]$. Alors $N = \max(${a === 1 ? '' : a}s, ${b === 1 ? '1 - s' : `${b}(1 - s)`})$.

**Maximum.** Il est atteint à une extrémité : $N = ${b}$ pour $s = 0$ et $N = ${a}$ pour $s = 1$. Donc $\beta = ${M}$, atteint pour $v = ${a > b ? '(1 ; 0)' : '(0 ; 1)'}$.

**Minimum.** La première fonction croît, la seconde décroît : le maximum des deux est minimal quand elles sont égales. $${a === 1 ? '' : a}s = ${b === 1 ? '1 - s' : `${b}(1 - s)`}$ donne $s = ${ff(b, a + b)}$, et $N = ${ff(a * b, a + b)}$. Donc $\alpha = ${ff(a * b, a + b)}$, atteint pour $v$ proportionnel à $(${b} ; ${a})$.

**Contrôle.** $N(${b} ; ${a}) = ${a * b}$ et $\|(${b} ; ${a})\|_1 = ${a + b}$.`
    });
  };

  const bosses = () => {
    let a, b; do { a = pick([-2, 1, 2, 3, 4, 6]); b = rnd(1, 4); } while (a > 2 * b); // hauteur n^(a/2), largeur 1/n^b
    const ht = { '-2': r`\dfrac{1}{n}`, 1: r`\sqrt{n}`, 2: 'n', 3: r`n\sqrt{n}`, 4: 'n^2', 6: 'n^3' }[a], w = b === 1 ? r`\dfrac{1}{n}` : r`\dfrac{1}{n^${b}}`;
    const pw = (e) => (e === 0 ? '1' : e % 2 ? r`n^{${e}/2}` : e === 2 ? 'n' : `n^{${e / 2}}`), lim = (e) => (e < 0 ? 'tend vers $0$' : e === 0 ? 'est constant' : r`tend vers $+\infty$`);
    const fig = svg(300, 150, 'Courbe en forme de triangle isocèle de base [0 ; w] et de hauteur h, nulle ensuite', L(20, 120, 290, 120) + L(30, 140, 30, 10) + L(30, 120, 75, 30, { c: BLUE, w: 3 }) + L(75, 30, 120, 120, { c: BLUE, w: 3 }) + L(120, 120, 285, 120, { c: BLUE, w: 3 }) + L(30, 30, 75, 30, { c: SOFT, d: '4 4', w: 1.2 }) + T(18, 35, 'h') + T(120, 138, 'w') + T(18, 137, '0', { w: 500 }));
    const e1 = a - 2 * b, e2 = 2 * a - 2 * b; // doubles des exposants de ||f||_1 et ||f||_2^2
    return G._multiQuestion({
      titre: 'Une suite de bosses et plusieurs normes', competence: 'Comparer des convergences pour plusieurs normes',
      sujet: r`Sur $[0 ; 1]$, $f_n$ est la fonction continue dont la courbe est un triangle isocèle de base $[0 ; w_n]$ et de hauteur $h_n$, et qui est nulle ensuite, avec $h_n = ${ht}$ et $w_n = ${w}$.${fig}On admet que $\|f_n\|_2^2 = \dfrac{h_n^2\,w_n}{3}$.`,
      propositions: [
        propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_1$.`, e1 < 0, r`$\|f_n\|_1$ est l'aire du triangle : $\dfrac{h_nw_n}{2} = \dfrac{1}{2} \times ${pw(e1)}$, qui ${lim(e1)}.`),
        propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_2$.`, e2 < 0, r`$\|f_n\|_2^2 = \dfrac{1}{3} \times ${pw(e2)}$, qui ${lim(e2)}.`),
        propo(r`$(f_n)$ tend vers la fonction nulle pour $\|\cdot\|_\infty$.`, a < 0, r`$\|f_n\|_\infty = h_n = ${ht}$, qui ${lim(a)}.`),
        propo(r`La suite $(\|f_n\|_2)$ est bornée.`, e2 <= 0, r`$\|f_n\|_2^2 = \dfrac{1}{3} \times ${pw(e2)}$, qui ${lim(e2)}.`),
        propo(r`Pour tout $t \in [0 ; 1]$, $f_n(t)$ tend vers $0$.`, true, r`$f_n(0) = 0$, et si $t > 0$, alors $w_n < t$ à partir d'un certain rang, donc $f_n(t) = 0$.`)
      ],
      indice: r`Écris $\|f_n\|_\infty$, $\|f_n\|_1$ et $\|f_n\|_2$ en fonction de $h_n$ et $w_n$ avant de juger.`, indice2: r`$\|f_n\|_\infty = h_n$, et $\|f_n\|_1$ est l'aire du triangle, c'est-à-dire $\dfrac{h_nw_n}{2}$.`
    });
  };

  const MET_VRAI = [
    propo(r`Une partie complète d'un espace métrique est toujours fermée.`, true, r`Si une suite de la partie converge, elle est de Cauchy. Elle a donc une limite dans la partie, et la limite est unique.`),
    propo(r`Toute suite de Cauchy est bornée.`, true, r`À partir d'un rang $N$, tous les termes sont à distance au plus $1$ de $x_N$. Les premiers termes sont en nombre fini.`),
    propo(r`Dans $E$, $\varnothing$ et $E$ sont à la fois ouverts et fermés.`, true, r`Ils sont tous les deux ouverts, et chacun est le complémentaire de l'autre.`),
    propo(r`Une application linéaire de source $\mathbb{R}^n$ est toujours continue.`, true, r`Les normes sur $\mathbb{R}^n$ sont équivalentes. Avec $\|\cdot\|_1$, on a $\|u(x)\| \le \max_i \|u(e_i)\| \times \|x\|_1$.`),
    propo(r`Si $f : E \to F$ est continue, l'image réciproque d'un fermé de $F$ est un fermé de $E$.`, true, r`C'est l'une des caractérisations de la continuité.`),
    propo(r`Une réunion quelconque d'ouverts est un ouvert.`, true, r`Tout point de la réunion est dans l'un des ouverts, qui contient une boule centrée en ce point.`)
  ], MET_FAUX = [
    propo(r`Une partie qui n'est pas ouverte est fermée.`, false, r`$[0 ; 1[$, dans $\mathbb{R}$, n'est ni ouvert ni fermé.`),
    propo(r`Si $d(x_n, x_{n+1}) \to 0$, alors $(x_n)$ est de Cauchy.`, false, r`$x_n = \sqrt{n}$ : $x_{n+1} - x_n \to 0$, mais la suite n'est pas bornée.`),
    propo(r`Une réunion quelconque de fermés est un fermé.`, false, r`La réunion des $\left[\frac{1}{n} ; 1\right]$, pour $n \ge 1$, est $]0 ; 1]$.`),
    propo(r`L'image d'un fermé par une fonction continue est un fermé.`, false, r`L'image de $\mathbb{R}$ par la fonction $\arctan$ est $\left]-\frac{\pi}{2} ; \frac{\pi}{2}\right[$.`),
    propo(r`Deux normes sur un même espace vectoriel sont toujours équivalentes.`, false, r`C'est vrai en dimension finie. Sur $\mathcal{C}([0 ; 1])$, $t \mapsto t^n$ a pour norme $1$ pour $\|\cdot\|_\infty$ et $\frac{1}{n + 1}$ pour $\|\cdot\|_1$.`),
    propo(r`Si $F$ est complet et si $f : E \to F$ est un homéomorphisme, alors $E$ est complet.`, false, r`$\mathbb{R}$ est complet et homéomorphe à $]-1 ; 1[$, qui ne l'est pas.`)
  ];
  const jugerMet = () => juger({
    titre: 'Espaces métriques : juger des affirmations', competence: 'Trouver un contre-exemple topologique', sujet: r`$E$ et $F$ sont des espaces métriques, ou des espaces normés quand on parle de normes.`, vrai: MET_VRAI, faux: MET_FAUX,
    indice: r`Teste chaque affirmation sur $\mathbb{R}$, sur $[0 ; 1[$ et sur $\mathcal{C}([0 ; 1])$.`, indice2: 'Vérifie les mots « finie », « quelconque », « réciproque » et « directe » : ce sont eux qui font la différence.'
  });

  const MET_MANQUE = [
    { s: r`$A$ est une partie fermée d'un espace métrique $E$.`, c: r`$A$ est complète.`, h: [r`$E$ est complet.`, r`$E$ est borné.`, r`$A$ est bornée.`, r`$A$ n'est pas ouverte.`],
      f: [
        r`$E = {]0 ; 1]}$ est borné et fermé dans lui-même, mais la suite $\left(\frac{1}{n}\right)$ y est de Cauchy sans limite.`,
        r`Dans $E = {]0 ; 1]}$, l'ensemble des $\frac{1}{n}$ est fermé et borné, mais la suite de Cauchy $\left(\frac{1}{n}\right)$ n'y a pas de limite.`,
        r`Ne pas être ouverte ne donne aucune limite : dans $E = {]0 ; 1]}$, l'ensemble des $\frac{1}{n}$ est fermé, non ouvert et non complet.`
      ],
      p: r`Une suite de Cauchy de $A$ converge alors dans $E$, et sa limite est dans $A$ car $A$ est fermée. Sans cette hypothèse, c'est faux : dans l'espace $E = {]0 ; 1]}$, $A = \left\{\frac{1}{n} \mid n \ge 1\right\}$ est fermée, bornée et n'est pas ouverte, mais la suite de Cauchy $\left(\frac{1}{n}\right)$ n'a pas de limite dans $A$.` },
    { s: r`$(x_n)$ est une suite de Cauchy de $E$.`, c: r`$(x_n)$ converge dans $E$.`, h: [r`$(x_n)$ a une suite extraite qui converge dans $E$.`, r`$(x_n)$ est bornée.`, r`$d(x_n, x_{n+1}) \to 0$.`, r`$E$ est borné.`],
      f: [
        r`Une suite de Cauchy est toujours bornée : cela n'apporte rien. Pense à $\left(\frac{1}{n}\right)$ dans $]0 ; 1]$.`,
        r`C'est une conséquence de la définition d'une suite de Cauchy : cela n'apporte rien.`,
        r`$]0 ; 1]$ est borné, et $\left(\frac{1}{n}\right)$ y est de Cauchy sans limite. D'où pourrait venir la limite ?`
      ],
      p: r`Une suite de Cauchy qui a une valeur d'adhérence converge vers elle. Les trois autres propriétés sont insuffisantes : elles sont vraies pour $\left(\frac{1}{n}\right)$ dans $]0 ; 1]$, qui ne converge pas dans cet espace.` },
    { s: r`$u : E \to F$ est linéaire, entre deux espaces normés.`, c: r`$u$ est continue.`, h: [r`$E$ est de dimension finie.`, r`$F$ est de dimension finie.`, r`$F$ est complet.`, r`$u$ est surjective.`],
      f: [
        r`Sur $\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, $u(f) = f(0)$ est à valeurs dans $\mathbb{R}$, mais n'est pas continue. Regarde l'autre espace.`,
        r`$\mathbb{R}$ est complet, mais $u(f) = f(0)$, sur $\mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, n'est pas continue.`,
        r`$u(f) = f(0)$ est surjective de $\mathcal{C}([0 ; 1])$ sur $\mathbb{R}$, mais n'est pas continue pour $\|\cdot\|_1$.`
      ],
      p: r`C'est la dimension de l'espace de départ qui compte. Sur $E = \mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_1$, $u(f) = f(0)$ est linéaire, surjective, à valeurs dans $\mathbb{R}$ qui est complet et de dimension $1$, mais elle n'est pas continue.` },
    { s: r`$f, g : E \to F$ sont continues, et $f(x) = g(x)$ pour tout $x$ dans une partie $A$ de $E$.`, c: r`$f = g$ sur $E$.`, h: [r`$A$ est dense dans $E$.`, r`$A$ est infinie.`, r`$A$ est fermée dans $E$.`, r`$A$ est ouverte et non vide.`],
      f: [
        r`Une partie infinie peut laisser de côté toute une région : $0$ et $\max(0, x)$ sont égales sur $]-\infty ; 0]$, mais pas sur $\mathbb{R}$.`,
        r`$]-\infty ; 0]$ est fermée, et $0$ et $\max(0, x)$ y sont égales sans l'être sur $\mathbb{R}$. Il faut pouvoir approcher tout point de $E$.`,
        r`$]-\infty ; 0[$ est ouverte, et $0$ et $\max(0, x)$ y sont égales sans l'être sur $\mathbb{R}$. Il faut pouvoir approcher tout point de $E$.`
      ],
      p: r`Tout $x \in E$ est alors limite d'une suite $(a_n)$ de $A$, et $f(x) = \lim f(a_n) = \lim g(a_n) = g(x)$. Avec $f(x) = 0$ et $g(x) = \max(0, x)$, l'égalité est vraie sur $]-\infty ; 0]$ et sur $]-\infty ; 0[$, mais pas sur $\mathbb{R}$.` },
    { s: r`$(U_i)_{i \in I}$ est une famille d'ouverts de $E$.`, c: r`$\displaystyle\bigcap_{i \in I} U_i$ est un ouvert.`, h: [r`$I$ est un ensemble fini.`, r`$I$ est un ensemble dénombrable.`, r`Chaque $U_i$ est borné.`, r`L'intersection n'est pas vide.`],
      f: [
        r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ forment une famille dénombrable, d'intersection $\{0\}$, qui n'est pas ouverte.`,
        r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ sont bornés, et leur intersection est $\{0\}$, qui n'est pas ouverte.`,
        r`L'intersection des $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ est $\{0\}$ : elle n'est pas vide, et elle n'est pas ouverte.`
      ],
      p: r`Avec un nombre fini d'ouverts, on prend le plus petit des rayons, qui reste strictement positif. Les ouverts bornés $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ ont pour intersection $\{0\}$, qui n'est ni vide ni ouverte.` },
    { s: r`$N_1$ et $N_2$ sont deux normes sur un même espace vectoriel $E$.`, c: r`$N_1$ et $N_2$ sont équivalentes.`, h: [r`$E$ est de dimension finie.`, r`$N_1(x) \le N_2(x)$ pour tout $x \in E$.`, r`$E$ est un espace de fonctions continues.`, r`$E$ est complet pour $N_1$.`],
      f: [
        r`C'est une seule des deux inégalités : $\|f\|_1 \le \|f\|_\infty$ sur $\mathcal{C}([0 ; 1])$, mais ces normes ne sont pas équivalentes.`,
        r`C'est justement dans un tel espace que l'on trouve deux normes non équivalentes, comme $\|\cdot\|_1$ et $\|\cdot\|_\infty$ sur $\mathcal{C}([0 ; 1])$.`,
        r`$\mathcal{C}([0 ; 1])$ est complet pour $\|\cdot\|_\infty$, et cette norme n'est pas équivalente à $\|\cdot\|_1$.`
      ],
      p: r`C'est un théorème en dimension finie. Sur $\mathcal{C}([0 ; 1])$, $\|f\|_1 \le \|f\|_\infty$, l'espace est complet pour $\|\cdot\|_\infty$, et pourtant ces deux normes ne sont pas équivalentes.` },
    { s: r`$A$ est une partie non vide de $E$, $x \in E$ et $d(x, A) = 0$.`, c: r`$x \in A$.`, h: [r`$A$ est fermée.`, r`$A$ est ouverte.`, r`$A$ est bornée.`, r`$E$ est complet.`],
      f: [
        r`Avec $A = {]0 ; 1[}$, ouverte, et $x = 0$, $d(x, A) = 0$, mais $x \notin A$.`,
        r`Avec $A = {]0 ; 1[}$, bornée, et $x = 0$, $d(x, A) = 0$, mais $x \notin A$.`,
        r`$\mathbb{R}$ est complet, mais avec $A = {]0 ; 1[}$ et $x = 0$, $d(x, A) = 0$ et $x \notin A$. La condition doit porter sur $A$.`
      ],
      p: r`$d(x, A) = 0$ signifie $x \in \overline{A}$. Si $A$ est fermée, $\overline{A} = A$. Avec $A = {]0 ; 1[}$ et $x = 0$ dans $\mathbb{R}$, les trois autres hypothèses sont vraies, mais $x \notin A$.` },
    { s: r`$f : E \to F$ est continue et $(x_n)$ est une suite de Cauchy de $E$.`, c: r`$(f(x_n))$ est une suite de Cauchy de $F$.`, h: [r`$f$ est uniformément continue.`, r`$f$ est bijective.`, r`$F$ est complet.`, r`$(x_n)$ est bornée.`],
      f: [
        r`$x \mapsto \frac{1}{x}$ est bijective de $]0 ; +\infty[$ sur lui-même, mais l'image de $\left(\frac{1}{n}\right)$ est $(n)$.`,
        r`Avec $f(x) = \frac{1}{x}$ de $]0 ; +\infty[$ dans $\mathbb{R}$, complet, l'image de la suite de Cauchy $\left(\frac{1}{n}\right)$ est $(n)$.`,
        r`Une suite de Cauchy est toujours bornée : cela n'apporte rien. Teste $f(x) = \frac{1}{x}$ sur $\left(\frac{1}{n}\right)$.`
      ],
      p: r`Le même $\eta$ sert alors pour tous les points. Avec $f(x) = \dfrac{1}{x}$ de $]0 ; +\infty[$ dans $]0 ; +\infty[$, bijective, la suite $\left(\frac{1}{n}\right)$ est de Cauchy et bornée, mais son image $(n)$ n'est pas de Cauchy. C'est encore vrai si l'on prend pour espace d'arrivée $\mathbb{R}$, qui est complet.` }
  ];
  const manqueMet = () => manque(MET_MANQUE, 'Cherche dans quelle démonstration du cours cette conclusion apparaît, et ce qui la rend possible.', r`Essaie chaque hypothèse sur un exemple simple : $]0 ; 1]$, $\mathbb{R}$, ou $\mathcal{C}([0 ; 1])$ avec $\|\cdot\|_1$.`);

  const ordreMetA = () => pick([
    () => preuve('un fermé contient les limites de ses suites', r`Soit $F$ un fermé de $E$ et $(x_n)$ une suite d'éléments de $F$ qui converge vers $\ell \in E$. On veut démontrer que $\ell \in F$.`, [
      r`On raisonne par l'absurde : on suppose que $\ell$ appartient au complémentaire $U = E \setminus F$.`,
      r`Comme $F$ est fermé, cet ensemble $U$ est ouvert : il existe $\rho > 0$ tel que $B(\ell, \rho) \subset U$.`,
      r`Comme $x_n \to \ell$, il existe un rang à partir duquel $x_n$ est dans cette boule.`,
      r`Pour ces indices, $x_n \in U$, donc $x_n \notin F$ : c'est impossible.`
    ], r`La réciproque est vraie aussi : c'est la caractérisation des fermés par les suites.`),
    () => preuve('une suite de Cauchy qui a une valeur d\'adhérence converge', r`Soit $(x_n)$ une suite de Cauchy et $(x_{\varphi(n)})$ une suite extraite de limite $\ell$. On veut démontrer que $x_n \to \ell$. Soit $\varepsilon > 0$.`, [
      r`La suite est de Cauchy : il existe $N$ tel que $d(x_p, x_q) < \dfrac{\varepsilon}{2}$ pour tous $p, q \ge N$.`,
      r`On fixe ensuite $n \ge N$ assez grand pour que $d(x_{\varphi(n)}, \ell) < \dfrac{\varepsilon}{2}$, ce qui est possible car $x_{\varphi(n)} \to \ell$.`,
      r`L'indice $\varphi(n)$ ainsi choisi vérifie $\varphi(n) \ge n \ge N$. On peut donc l'utiliser comme indice $q$ : $d(x_p, x_{\varphi(n)}) < \dfrac{\varepsilon}{2}$ pour tout $p \ge N$.`,
      r`On ajoute ces deux majorations grâce à l'inégalité triangulaire : $d(x_p, \ell) < \varepsilon$ pour tout $p \ge N$.`
    ], r`C'est l'argument qui montre qu'un espace compact est complet.`),
    () => preuve('une partie complète est fermée', r`Soit $A$ une partie complète d'un espace métrique $E$. On veut démontrer que $A$ est fermée.`, [
      r`Soit $(a_n)$ une suite d'éléments de $A$ qui converge vers un point $x \in E$.`,
      r`Cette suite converge dans $E$ : elle est donc de Cauchy.`,
      r`Puisqu'elle est de Cauchy et que $A$ est complète, elle a une limite $a$ dans $A$.`,
      r`La suite a donc deux limites dans $E$, $x$ et $a$. Par unicité, $x = a \in A$.`
    ], r`Aucune hypothèse sur $E$ n'est nécessaire. Pour l'autre sens (fermé donne complet), il faut que $E$ soit complet.`)
  ])();
  const ordreMetB = () => pick([
    () => preuve('une application linéaire continue en 0 est lipschitzienne', r`Soit $u : E \to F$ linéaire entre espaces normés, continue en $0$. On veut démontrer que $u$ est lipschitzienne.`, [
      r`La continuité en $0$, avec $\varepsilon = 1$, donne $\eta > 0$ tel que $\|x\| \le \eta$ entraîne $\|u(x)\| \le 1$.`,
      r`Soit $x \neq 0$ quelconque. Le vecteur $y = \dfrac{\eta}{\|x\|}x$ est de norme $\eta$ : la propriété précédente donne $\|u(y)\| \le 1$.`,
      r`Par linéarité, $u(y) = \dfrac{\eta}{\|x\|}u(x)$. On obtient $\|u(x)\| \le \dfrac{1}{\eta}\|x\|$.`,
      r`On applique cette majoration à la différence de deux vecteurs : $\|u(x) - u(x')\| = \|u(x - x')\| \le \dfrac{1}{\eta}\|x - x'\|$.`
    ], r`Pour une application linéaire, « continue en $0$ », « continue » et « lipschitzienne » veulent dire la même chose.`),
    () => preuve('un sous-espace vectoriel ouvert est l\'espace entier', r`Soit $V$ un sous-espace vectoriel d'un espace normé $E$. On suppose que $V$ est ouvert, et l'on veut démontrer que $V = E$.`, [
      r`Le vecteur nul est dans $V$. Comme $V$ est ouvert, il existe $\rho > 0$ tel que $B(0, \rho) \subset V$.`,
      r`Soit $x \in E$ non nul. On pose $y = \dfrac{\rho}{2\|x\|}x$, qui est de norme $\dfrac{\rho}{2}$.`,
      r`Ce vecteur $y$ est dans la boule $B(0, \rho)$, donc dans $V$.`,
      r`Or $x = \dfrac{2\|x\|}{\rho}y$ est un multiple de $y$. Comme $V$ est un sous-espace, $x \in V$.`
    ], r`Un sous-espace vectoriel différent de $E$ est donc toujours d'intérieur vide.`),
    () => preuve('image réciproque d\'un ouvert et continuité', r`Soit $f : E \to F$ telle que l'image réciproque de tout ouvert soit ouverte. On veut démontrer que $f$ est continue en $a \in E$. Soit $\varepsilon > 0$.`, [
      r`La boule $B(f(a), \varepsilon)$ est un ouvert de $F$.`,
      r`Par hypothèse, son image réciproque $U$ est un ouvert de $E$.`,
      r`Cet ouvert $U$ contient $a$, car $f(a)$ est le centre de la boule. Il existe donc $\eta > 0$ tel que $B(a, \eta) \subset U$.`,
      r`Pour $x$ dans cette nouvelle boule, c'est-à-dire $d(x, a) < \eta$, on a $x \in U$, donc $d(f(x), f(a)) < \varepsilon$.`
    ], r`La continuité se lit donc sur les seuls ouverts, sans parler de distance.`),
    () => preuve('l\'espace des fonctions continues n\'est pas complet pour la norme 1', r`On munit $\mathcal{C}([0 ; 1])$ de $\|f\|_1 = \displaystyle\int_0^{\,1} |f|$. Soit $f_n$ la fonction continue nulle sur $\left[0 ; \frac{1}{2}\right]$, égale à $1$ sur $\left[\frac{1}{2} + \frac{1}{n} ; 1\right]$ et affine entre les deux ($n \ge 3$). On veut démontrer que $(f_n)$ est de Cauchy sans converger.`, [
      r`Pour $p \ge q$, $f_p - f_q$ est nulle hors d'un intervalle de longueur $\dfrac{1}{q}$, et $|f_p - f_q| \le 1$. Donc $\|f_p - f_q\|_1 \le \dfrac{1}{q}$.`,
      r`Cette majoration montre que $(f_n)$ est de Cauchy. On suppose maintenant qu'elle converge vers une fonction continue $f$.`,
      r`Sur $\left[0 ; \frac{1}{2}\right]$, $\displaystyle\int_0^{1/2} |f| \le \|f - f_n\|_1 \to 0$ : cette limite $f$ y est nulle, car elle est continue.`,
      r`Le même argument sur $[c ; 1]$, pour tout $c > \dfrac{1}{2}$, montre que $f = 1$ sur $\left]\frac{1}{2} ; 1\right]$.`,
      r`Ces deux égalités sont incompatibles avec la continuité de $f$ en $\dfrac{1}{2}$ : la suite ne converge pas.`
    ], r`Pour $\|\cdot\|_\infty$, ce même espace est complet : la complétude dépend de la norme.`)
  ])();

  const MET_ERREURS = [
    { intro: r`Un étudiant étudie $A = [0 ; 1[$ dans $\mathbb{R}$.`,
      l: [r`Toute boule centrée en $0$ contient des nombres négatifs.`, r`Donc $A$ n'est pas ouverte dans $\mathbb{R}$.`, r`Comme $A$ n'est pas ouverte, $A$ est fermée.`, r`$A$ est fermée dans $\mathbb{R}$, qui est complet : $A$ est complète.`],
      f: 3, p: r`« Fermé » veut dire « de complémentaire ouvert », et non « pas ouvert ».`, c: r`$1 - \dfrac{1}{n}$ est une suite de $A$ qui tend vers $1 \notin A$ : $A$ n'est ni ouverte ni fermée, et elle n'est pas complète.`,
      i: r`Relis la définition d'un fermé : elle ne porte pas sur $A$, mais sur un autre ensemble.`, i2: r`La suite $1 - \dfrac{1}{n}$ a-t-elle sa limite dans $A$ ?` },
    { intro: r`Un étudiant étudie l'intersection $I$ des intervalles $U_n = \left]-\dfrac{1}{n} ; 1 + \dfrac{1}{n}\right[$, pour $n \ge 1$.`,
      l: [r`Chaque $U_n$ est un ouvert de $\mathbb{R}$.`, r`Une intersection d'ouverts est un ouvert, donc $I$ est un ouvert.`, r`$x \in I$ équivaut à $0 \le x \le 1$.`, r`Donc $[0 ; 1]$ est un ouvert de $\mathbb{R}$.`],
      f: 2, p: r`Seule une intersection **finie** d'ouverts est toujours ouverte. Ici, il y en a une infinité.`, c: r`$I = [0 ; 1]$, qui n'est pas ouvert : toute boule centrée en $0$ en sort.`,
      i: r`Combien y a-t-il d'ouverts dans cette intersection ?`, i2: r`Récite la propriété sur les réunions et les intersections d'ouverts, sans oublier l'adjectif.` },
    { intro: r`Un étudiant étudie la suite de réels $x_n = \sqrt{n}$.`,
      l: [r`$x_{n+1} - x_n = \dfrac{1}{\sqrt{n + 1} + \sqrt{n}}$.`, r`Donc $|x_{n+1} - x_n| \to 0$.`, r`Les termes se rapprochent les uns des autres : $(x_n)$ est une suite de Cauchy.`, r`$\mathbb{R}$ est complet, donc $(x_n)$ converge.`],
      f: 3, p: r`Une suite de Cauchy demande que $|x_p - x_q|$ soit petit pour **tous** les $p, q$ assez grands, pas seulement pour deux indices consécutifs.`, c: r`$x_{4n} - x_n = 2\sqrt{n} - \sqrt{n} = \sqrt{n}$, qui tend vers $+\infty$ : la suite n'est pas de Cauchy.`,
      i: r`Calcule $x_{4n} - x_n$.`, i2: r`Dans la définition d'une suite de Cauchy, quels sont les indices $p$ et $q$ autorisés ?` },
    { intro: r`Sur $E = \mathcal{C}([0 ; 1])$, un étudiant étudie $f_n(t) = t^n$.`,
      l: [r`$\|f_n\|_1 = \displaystyle\int_0^{\,1} t^n\,dt = \dfrac{1}{n + 1}$.`, r`Les normes de $E$ sont équivalentes : il existe $C > 0$ tel que $\|f\|_\infty \le C\|f\|_1$ pour toute $f \in E$.`, r`Donc $\|f_n\|_\infty \le \dfrac{C}{n + 1}$.`, r`Donc $(f_n)$ tend vers $0$ pour $\|\cdot\|_\infty$.`],
      f: 2, p: r`L'équivalence des normes est un théorème en dimension **finie**. $E$ est de dimension infinie.`, c: r`$\|f_n\|_\infty = f_n(1) = 1$ : la suite ne tend pas vers $0$ pour cette norme. Le rapport $\dfrac{\|f_n\|_\infty}{\|f_n\|_1} = n + 1$ n'est pas borné.`,
      i: r`Calcule directement $\|f_n\|_\infty$.`, i2: r`Dans quels espaces toutes les normes sont-elles équivalentes ?` },
    { intro: r`Sur $E = \mathcal{C}([0 ; 1])$, un étudiant étudie la forme linéaire $\varphi(f) = f(0)$.`,
      l: [r`Pour toute $f \in E$, $|\varphi(f)| \le \|f\|_\infty$.`, r`Donc $\varphi$ est continue sur $E$ muni de $\|\cdot\|_\infty$.`, r`Une application linéaire continue le reste pour toute autre norme : $\varphi$ est continue pour $\|\cdot\|_1$.`, r`Il existe donc $C > 0$ tel que $|f(0)| \le C\displaystyle\int_0^{\,1} |f(t)|\,dt$ pour toute $f \in E$.`],
      f: 3, p: r`La continuité dépend de la norme choisie, sauf si les deux normes sont équivalentes. Ce n'est pas le cas ici.`, c: r`Soit $f_n(t) = \max(0, 1 - nt)$. Alors $f_n(0) = 1$ et $\|f_n\|_1 = \dfrac{1}{2n} \to 0$ : aucune constante $C$ ne convient, et $\varphi$ n'est pas continue pour $\|\cdot\|_1$.`,
      i: r`Cherche des fonctions qui valent $1$ en $0$ et dont l'intégrale est très petite.`, i2: r`À quelle condition peut-on changer de norme sans changer la continuité ?` }
  ];
  const erreurMet = () => erreur('topologie et normes', 'Repérer l\'argument faux dans une preuve de topologie', pick(MET_ERREURS));

  const distanceConstantes = () => {
    let a, s, c, m, M, f, V;
    do { a = pick([1, -1, 2, -2]); s = rnd(-1, 3); c = rnd(-6, 6); m = rnd(-3, 0); M = rnd(1, 5); f = (t) => a * (t - s) ** 2 + c; V = [f(m), f(s), f(M)]; } while (s <= m || s >= M || !(a * s * s + c));
    const hi = Math.max(...V), lo = Math.min(...V);
    return exo({
      title: 'Distance d\'une fonction aux fonctions constantes', skill: 'Calculer une distance à un sous-espace pour la norme uniforme',
      statement: r`Sur $E = \mathcal{C}([${m} ; ${M}], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $D$ le sous-espace des fonctions constantes et $f(t) = ${poly([a, -2 * a * s, a * s * s + c], 't')}$.

**Calculer $d(f, D) = \inf\limits_{k \in \mathbb{R}} \|f - k\|_\infty$.**`,
      answer: qa(hi - lo, 2), placeholder: 'Un nombre',
      hint1: r`Pour une constante $k$, exprime $\|f - k\|_\infty$ à l'aide du maximum et du minimum de $f$.`, hint2: r`$\|f - k\|_\infty = \max(\max f - k, \; k - \min f)$. Quelle valeur de $k$ équilibre ces deux nombres ?`,
      solution: r`**Extrêmes de $f$.** $f'(t) = ${poly([2 * a, -2 * a * s], 't')}$ s'annule en $${s}$. On compare $f(${m}) = ${f(m)}$, $f(${s}) = ${f(s)}$ et $f(${M}) = ${f(M)}$ : $\min f = ${lo}$ et $\max f = ${hi}$.

**Minoration.** Pour tout $k$, $\max f - \min f = (\max f - k) + (k - \min f) \le 2\|f - k\|_\infty$. Donc $\|f - k\|_\infty \ge \dfrac{${hi} - ${par(lo)}}{2} = ${ff(hi - lo, 2)}$.

**Égalité.** Pour $k = \dfrac{\max f + \min f}{2} = ${ff(hi + lo, 2)}$, les deux écarts sont égaux et $\|f - k\|_\infty = ${ff(hi - lo, 2)}$.

Donc $d(f, D) = ${ff(hi - lo, 2)}$, et cette distance est atteinte.`
    });
  };

  const normeInfVers1 = () => {
    const S = [[1, 1, 1], [1, 1, -1], [1, -1, 1], [1, -1, -1]], abs = (l) => l.reduce((t, x) => t + Math.abs(x), 0);
    let A; do A = [0, 1].map(() => [0, 1, 2].map(() => rnd(-4, 4))); while (A.flat().filter((x) => !x).length > 1 || S.some((s) => abs(A.map((l) => l.reduce((t, x, j) => t + x * s[j], 0))) === abs(A.flat())));
    const im = S.map((s) => A.map((l) => l.reduce((t, x, j) => t + x * s[j], 0))), N = im.map((v) => Math.abs(v[0]) + Math.abs(v[1])), M = Math.max(...N), i = N.indexOf(M);
    return exo({
      title: 'Norme subordonnée entre deux normes différentes', skill: 'Trouver où une norme subordonnée est atteinte',
      statement: r`Soit $u : \mathbb{R}^3 \to \mathbb{R}^2$ l'application linéaire de matrice $A = ${mat(A)}$. On munit $\mathbb{R}^3$ de $\|\cdot\|_\infty$ et $\mathbb{R}^2$ de $\|\cdot\|_1$.

**Calculer $\|u\| = \sup\limits_{\|x\|_\infty \le 1} \|u(x)\|_1$.**`,
      answer: String(M), placeholder: 'Un entier',
      hint1: r`La boule unité de $\|\cdot\|_\infty$ est un cube, et $x \mapsto \|u(x)\|_1$ est convexe : en quels points du cube son maximum est-il atteint ?`, hint2: r`Il suffit de tester les sommets $(\pm 1 ; \pm 1 ; \pm 1)$. Deux sommets opposés donnent la même valeur : il en reste quatre à étudier.`,
      solution: r`$x \mapsto \|u(x)\|_1$ est convexe. Quand on fixe deux coordonnées, elle est convexe en la troisième, donc maximale à une extrémité de $[-1 ; 1]$. Le maximum sur le cube est ainsi atteint en un sommet. Comme $\|u(-x)\|_1 = \|u(x)\|_1$, quatre sommets suffisent :

| $x$ | $u(x)$ | norme $1$ de $u(x)$ |
|---|---|---|
${S.map((s, k) => `| $${vec(s)}$ | $${vec(im[k])}$ | $${N[k]}$ |`).join('\n')}

Le plus grand résultat est $\|u\| = ${M}$, atteint en $${vec(S[i])}$.

La somme des valeurs absolues des coefficients, $${abs(A.flat())}$, est un majorant, mais il n'est pas atteint.`
    });
  };

  const parametreEuclidien = () => {
    const a = rnd(1, 6), c = rnd(2, 12), n = Math.ceil(Math.sqrt(a * c)) - 1, carre = Number.isInteger(Math.sqrt(a * c));
    return exo({
      title: 'Valeurs du paramètre qui donnent une norme euclidienne', skill: 'Reconnaître un produit scalaire',
      statement: r`Pour $t \in \mathbb{R}$, on pose $q_t(x ; y) = ${lin([a, 1, c], ['x^2', '2txy', 'y^2'])}$ sur $\mathbb{R}^2$.

**Pour combien d'entiers $t$ l'application $v \mapsto \sqrt{q_t(v)}$ est-elle une norme sur $\mathbb{R}^2$ ?**`,
      answer: String(2 * n + 1), placeholder: 'Un entier',
      hint1: r`Il faut d'abord que $q_t(v) > 0$ pour tout $v \neq 0$. Mets $q_t$ sous forme canonique.`, hint2: r`Si $q_t$ est définie positive, $\sqrt{q_t}$ est la norme associée à un produit scalaire. La condition porte sur $${a * c} - t^2$.`,
      solution: r`**Condition nécessaire.** Si $\sqrt{q_t}$ est une norme, alors $q_t(v) > 0$ pour tout $v \neq 0$. On écrit

$q_t(x ; y) = ${a === 1 ? r`(x + ty)^2 + (${c} - t^2)y^2` : r`${a}\left(x + \dfrac{t}{${a}}y\right)^2 + \dfrac{${a * c} - t^2}{${a}}y^2`}$.

En annulant la première parenthèse avec $y \neq 0$, on voit qu'il faut $${a * c} - t^2 > 0$.

**Condition suffisante.** Si $t^2 < ${a * c}$, cette écriture montre que $q_t(v) > 0$ pour $v \neq 0$. Alors $q_t(v) = \langle v, v \rangle$ pour le produit scalaire $${a === 1 ? '' : a}xx' + t(xy' + x'y) + ${c}yy'$, et $\sqrt{q_t}$ est la norme associée.

**Compter.** Les entiers tels que $t^2 < ${a * c}$ sont ceux de $${-n}$ à $${n}$ : il y en a $${2 * n + 1}$.${carre ? ` Les valeurs $t = \\pm ${n + 1}$ sont exclues : $q_t$ s'annule alors sur une droite.` : ''}`
    });
  };
  Object.assign(G, {
    'complement_L3-MET'(tier) {
      return tire(tier, {
        1: [reconnaitreNorme, rayonBoule, normeInfTrinome],
        2: [ouvertsFermes, frontierePoints, parametreNonNorme, normeForme],
        3: [normeIntegrale, constantesMax, bosses, jugerMet, manqueMet, ordreMetA, erreurMet],
        4: [distanceConstantes, normeInfVers1, parametreEuclidien, ordreMetB]
      });
    }
  });

  // ===================================================================== L3-BAN : espaces complets, point fixe, projection, Baire
  const I01 = r`\displaystyle\int_0^{\,1}`;
  /** Réponse d'un n-uplet de fractions [[numérateur, dénominateur], …] */
  const repF = (l) => `(${l.map(([n, d]) => qa(n, d)).join(';')})`;

  const projectionConvexe = () => {
    if (Math.random() < 0.5) {
      let a, b, c, d, x, y; do { a = rnd(-5, 1); b = a + rnd(2, 5); c = rnd(-5, 1); d = c + rnd(2, 5); x = rnd(-9, 9); y = rnd(-9, 9); } while (x >= a && x <= b && y >= c && y <= d);
      const p = [Math.min(b, Math.max(a, x)), Math.min(d, Math.max(c, y))];
      return exo({
        title: 'Projeter un point sur un convexe fermé', skill: 'Déterminer et contrôler une projection',
        statement: r`Dans $\mathbb{R}^2$ euclidien, soit $C = [${a} ; ${b}] \times [${c} ; ${d}]$ et $x = ${vec([x, y])}$.

**Donner les coordonnées du projeté $p(x)$ de $x$ sur le convexe fermé $C$.**`,
        answer: rep(p), placeholder: '(… ; …)',
        hint1: r`On cherche le point de $C$ le plus proche de $x$. Que peut-on dire de chaque coordonnée séparément ?`, hint2: r`$\|x - y\|^2$ est la somme de deux carrés, et les deux coordonnées de $y \in C$ se choisissent indépendamment.`,
        solution: r`Pour $y = (y_1 ; y_2) \in C$, $\|x - y\|^2 = (${x} - y_1)^2 + (${y} - y_2)^2$. On rend chaque carré minimal séparément.

Le nombre de $[${a} ; ${b}]$ le plus proche de $${x}$ est $${p[0]}$. Le nombre de $[${c} ; ${d}]$ le plus proche de $${y}$ est $${p[1]}$. Donc $p(x) = ${vec(p)}$.

**Contrôle.** $x - p(x) = ${vec([x - p[0], y - p[1]])}$. Pour tout $y \in C$, $\langle x - p(x), y - p(x) \rangle \le 0$ : c'est la caractérisation du projeté.`
      });
    }
    const [u, v, w] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17]]), s = pick([1, -1]), t = pick([1, -1]), cx = rnd(-3, 3), cy = rnd(-3, 3), R = rnd(1, 4), P = [[cx * w + R * s * u, w], [cy * w + R * t * v, w]];
    return exo({
      title: 'Projeter un point sur un convexe fermé', skill: 'Déterminer et contrôler une projection',
      statement: r`Dans $\mathbb{R}^2$ euclidien, soit $C$ le disque fermé de centre $\Omega${vec([cx, cy])}$ et de rayon $${R}$, et $x = ${vec([cx + s * u, cy + t * v])}$.

**Donner les coordonnées du projeté $p(x)$ de $x$ sur le convexe fermé $C$.**

*Écrire des fractions irréductibles, par exemple (7/5 ; -9/5).*`,
      answer: repF(P), placeholder: '(… ; …)',
      hint1: r`Le projeté est sur le segment qui joint $\Omega$ à $x$. À quelle distance de $\Omega$ ?`, hint2: r`$p(x) = \Omega + ${R === 1 ? '' : R}\,\dfrac{x - \Omega}{\|x - \Omega\|}$.`,
      solution: r`$x - \Omega = ${vec([s * u, t * v])}$, de norme $\sqrt{${u * u} + ${v * v}} = ${w}$. Comme $${w} > ${R}$, $x$ est hors du disque.

Le point du disque le plus proche de $x$ est sur le segment $[\Omega x]$, à distance $${R}$ de $\Omega$ :

$p(x) = ${vec([cx, cy])} + \dfrac{${R}}{${w}}${vec([s * u, t * v])} = \left(${ff(...P[0])} ; ${ff(...P[1])}\right)$.

**Contrôle.** $\|x - p(x)\| = ${w} - ${R} = ${w - R}$. L'inégalité triangulaire montre qu'aucun point du disque n'est plus proche.`
    });
  };

  const parallelogramme = () => {
    let x, y; const n2 = (v) => v.reduce((s, a) => s + a * a, 0);
    do { x = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]; y = [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]; } while (!n2(x) || !n2(y) || n2(x) === n2(y) || !x.reduce((s, a, i) => s + a * y[i], 0) || !n2(x.map((a, i) => a + y[i])) || !n2(x.map((a, i) => a - y[i])));
    const A = n2(x), B = n2(y), S = n2(x.map((a, i) => a + y[i])), D = 2 * (A + B) - S;
    return exo({
      title: 'Identité du parallélogramme', skill: 'Calculer avec une norme associée à un produit scalaire',
      statement: r`Dans un espace de Hilbert réel, deux vecteurs $x$ et $y$ vérifient $\|x\|^2 = ${A}$, $\|y\|^2 = ${B}$ et $\|x + y\|^2 = ${S}$.

**Calculer $\|x - y\|^2$.**`,
      answer: String(D), placeholder: 'Un entier',
      hint1: r`Développe $\|x + y\|^2$ et $\|x - y\|^2$ : quel terme disparaît quand on les additionne ?`, hint2: r`$\|x + y\|^2 + \|x - y\|^2 = 2\left(\|x\|^2 + \|y\|^2\right)$.`,
      solution: r`L'identité du parallélogramme donne $\|x - y\|^2 = 2(${A} + ${B}) - ${S} = ${D}$.

**Autre méthode.** $\|x + y\|^2 = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$, donc $\langle x, y \rangle = \dfrac{${S} - ${A} - ${B}}{2} = ${ff(S - A - B, 2)}$. Alors $\|x - y\|^2 = ${A} + ${B} - 2 \times ${S - A - B < 0 ? `\\left(${ff(S - A - B, 2)}\\right)` : ff(S - A - B, 2)} = ${D}$.`
    });
  };

  const rieszSuite = () => {
    const [p, q] = pick([[1, 2], [1, 3], [-1, 2], [2, 3], [-1, 3], [1, 4], [3, 5], [-2, 3], [3, 4]]), c = rnd(1, 5), N = [c * c * q * q, q * q - p * p], qn = p < 0 ? r`\left(${ff(p, q)}\right)^n` : p === 1 ? r`\dfrac{1}{${q}^n}` : r`\left(${ff(p, q)}\right)^n`;
    return exo({
      title: 'Norme d\'une forme linéaire sur l\'espace des suites de carré sommable', skill: 'Appliquer le théorème de représentation de Riesz',
      statement: r`Sur l'espace de Hilbert $\ell^2$ des suites réelles $(x_n)_{n \ge 0}$ de carré sommable, soit $\varphi(x) = \displaystyle\sum_{n=0}^{+\infty} ${c === 1 ? '' : c}${c > 1 && p === 1 ? r` \times ` : ''}${qn}\,x_n$.

**Calculer $\|\varphi\|^2$.**`,
      answer: qa(...N), placeholder: 'Une fraction',
      hint1: r`Écris $\varphi(x) = \langle x, y \rangle$ : quelle est la suite $y$ ?`, hint2: r`$\|\varphi\| = \|y\|$, et $\|y\|^2$ est la somme d'une série géométrique de raison $\left(${ff(p, q)}\right)^2$.`,
      solution: r`$\varphi(x) = \langle x, y \rangle$ avec $y_n = ${c === 1 ? '' : c}${c > 1 && p === 1 ? r` \times ` : ''}${qn}$. Cette suite est dans $\ell^2$, car $\sum y_n^2$ est une série géométrique de raison $${ff(p * p, q * q)} < 1$.

D'après le théorème de Riesz, $\|\varphi\| = \|y\|$. Donc

$\|\varphi\|^2 = \displaystyle\sum_{n=0}^{+\infty} y_n^2 = \dfrac{${c * c}}{1 - ${ff(p * p, q * q)}} = ${ff(...N)}$.

La borne est atteinte : pour $x = \dfrac{y}{\|y\|}$, de norme $1$, on a $\varphi(x) = \|y\|$.`
    });
  };

  const projectionConstantes = () => {
    const carre = Math.random() < 0.5; let a = rnd(1, 6) * pick([1, -1]), b = rnd(-5, 5); if (!b) b = 2;
    const f = carre ? poly([a, 0, b], 't') : poly([a, b], 't'), m = carre ? [a + 3 * b, 3] : [a + 2 * b, 2], D = carre ? [4 * a * a, 45] : [a * a, 12];
    return exo({
      title: 'Projeter une fonction sur les constantes', skill: 'Calculer une projection et une distance dans un espace de fonctions',
      statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $f(t) = ${f}$ et $D$ la droite des fonctions constantes.

**Donner la valeur $m$ de la constante $p_D(f)$, puis $\delta = d(f, D)^2$.**

*Écrire le couple $(m ; \delta)$.*`,
      answer: repF([m, D]), placeholder: '(m ; δ)',
      hint1: r`La fonction constante $e = 1$ est de norme $1$ dans $H$. Quelle est la formule du projeté sur la droite qu'elle engendre ?`, hint2: r`$m = \langle f, e \rangle = ${I01} f(t)\,dt$. Pour la distance, Pythagore donne $\|f\|^2 = m^2 + d(f, D)^2$.`,
      solution: r`**Projeté.** $e = 1$ est de norme $1$, donc $p_D(f) = \langle f, e \rangle\,e$ : $m = ${I01} (${f})\,dt = ${carre ? ff(a, 3) : ff(a, 2)} ${pm(b)} = ${ff(...m)}$. C'est la valeur moyenne de $f$.

**Distance.** $f - m = ${carre ? r`${a === 1 ? '' : a === -1 ? '-' : a}\left(t^2 - \dfrac{1}{3}\right)` : r`${a === 1 ? '' : a === -1 ? '-' : a}\left(t - \dfrac{1}{2}\right)`}$, donc

$\delta = ${a * a === 1 ? '' : a * a + r` \times `}${carre ? r`${I01} \left(t^2 - \dfrac{1}{3}\right)^2 dt = ${a * a === 1 ? '' : a * a + r` \times `}\left(\dfrac{1}{5} - \dfrac{2}{9} + \dfrac{1}{9}\right)` : r`${I01} \left(t - \dfrac{1}{2}\right)^2 dt = ${a * a === 1 ? '' : a * a + r` \times `}\dfrac{1}{12}`} = ${ff(...D)}$.

**Contrôle.** $f - m$ est d'intégrale nulle : elle est bien orthogonale aux constantes.`
    });
  };

  const contractionNorme = () => {
    let A, d, c, l;
    do { d = pick([4, 5, 6, 8, 10]); A = [0, 1].map(() => [0, 1].map(() => rnd(-6, 6))); c = [0, 1].map((j) => Math.abs(A[0][j]) + Math.abs(A[1][j])); l = A.map((r0) => Math.abs(r0[0]) + Math.abs(r0[1])); } while (A.flat().filter((x) => !x).length > 1 || (Math.max(...c) < d) === (Math.max(...l) < d));
    const k1 = Math.max(...c), ki = Math.max(...l), b = [rnd(-5, 5), rnd(1, 5)];
    return exo({
      title: 'Une contraction pour une norme, pas pour l\'autre', skill: 'Choisir la norme pour appliquer le point fixe',
      statement: r`Sur $\mathbb{R}^2$, soit $f(v) = Av + b$ avec $A = \dfrac{1}{${d}}${mat(A)}$ et $b = ${mat([[b[0]], [b[1]]])}$.

**Donner les plus petites constantes $k_1$ et $k_\infty$ telles que $f$ soit $k_1$-lipschitzienne pour $\|\cdot\|_1$ et $k_\infty$-lipschitzienne pour $\|\cdot\|_\infty$.**

*Écrire le couple $(k_1 ; k_\infty)$.*`,
      answer: repF([[k1, d], [ki, d]]), placeholder: '(k₁ ; k∞)',
      hint1: r`$f(v) - f(w) = A(v - w)$ : la meilleure constante est la norme subordonnée de $A$.`, hint2: r`Pour $\|\cdot\|_1$, c'est la plus grande somme des valeurs absolues sur une **colonne** ; pour $\|\cdot\|_\infty$, la plus grande somme sur une **ligne**.`,
      solution: r`$f(v) - f(w) = A(v - w)$, donc la meilleure constante est la norme subordonnée de $A$. Le vecteur $b$ ne joue aucun rôle.

**Norme $1$ : colonnes.** $\dfrac{${c[0]}}{${d}}$ et $\dfrac{${c[1]}}{${d}}$ : $k_1 = ${ff(k1, d)}$.

**Norme infinie : lignes.** $\dfrac{${l[0]}}{${d}}$ et $\dfrac{${l[1]}}{${d}}$ : $k_\infty = ${ff(ki, d)}$.

**Conséquence.** $f$ est contractante pour $${k1 < d ? r`\|\cdot\|_1` : r`\|\cdot\|_\infty`}$, mais pas pour $${k1 < d ? r`\|\cdot\|_\infty` : r`\|\cdot\|_1`}$. Une seule norme suffit : $\mathbb{R}^2$ est complet pour les deux, donc $f$ a un unique point fixe, et la suite des itérées converge vers lui pour les deux normes, qui sont équivalentes.`
    });
  };

  const PICARD_VRAI = () => { const k = rnd(2, 5), b = rnd(1, 6); return [
    propo(r`$f(x) = \dfrac{x}{${k}} + ${b}$ sur $X = \mathbb{R}$`, true, r`$\mathbb{R}$ est complet et $f$ est contractante de rapport $\dfrac{1}{${k}}$.`),
    propo(r`$f(x) = \dfrac{\cos(x)}{${k}}$ sur $X = \mathbb{R}$`, true, r`$|f'(x)| \le \dfrac{1}{${k}}$, donc $f$ est contractante, et $\mathbb{R}$ est complet.`),
    propo(r`$f(x) = \sqrt{x + ${b + 1}}$ sur $X = [0 ; +\infty[$`, true, r`$X$ est fermé dans $\mathbb{R}$, donc complet, et $f(X) \subset X$. De plus, $0 < f'(x) \le \dfrac{1}{2\sqrt{${b + 1}}} < 1$.`),
    propo(r`$f(x) = \cos(x)$ sur $X = [0 ; 1]$`, true, r`$\cos$ envoie $[0 ; 1]$ dans $[\cos 1 ; 1] \subset [0 ; 1]$, et $|\cos'(x)| \le \sin 1 < 1$ sur ce segment.`),
    propo(r`$f(x) = \dfrac{x}{2} + \dfrac{1}{x}$ sur $X = [1 ; 2]$`, true, r`$f'(x) = \dfrac{1}{2} - \dfrac{1}{x^2}$ est comprise entre $-\dfrac{1}{2}$ et $\dfrac{1}{4}$, et $f(X) \subset \left[1 ; \dfrac{3}{2}\right] \subset X$.`)
  ]; }, PICARD_FAUX = () => { const k = rnd(2, 5); return [
    propo(r`$f(x) = \dfrac{x}{${k}}$ sur $X = ]0 ; 1]$`, false, r`$f$ est contractante, mais $]0 ; 1]$ n'est pas complet. Il n'y a d'ailleurs pas de point fixe.`),
    propo(r`$f(x) = x + \dfrac{1}{x}$ sur $X = [1 ; +\infty[$`, false, r`$f'(x) = 1 - \dfrac{1}{x^2}$ tend vers $1$ : aucune constante $k < 1$ ne convient. Il n'y a pas de point fixe, car $f(x) > x$.`),
    propo(r`$f(x) = \sin(x)$ sur $X = \mathbb{R}$`, false, r`$f'(0) = 1$ : la meilleure constante de Lipschitz est $1$. Le point fixe $0$ existe, mais ce théorème ne le donne pas.`),
    propo(r`$f(x) = \dfrac{x^2}{4} + 1$ sur $X = [0 ; 1]$`, false, r`$f(1) = \dfrac{5}{4} \notin X$ : $f$ n'envoie pas $X$ dans $X$.`),
    propo(r`$f(x) = ${k}x + 1$ sur $X = \mathbb{R}$`, false, r`$f$ est lipschitzienne de rapport $${k} > 1$. Elle a un point fixe, mais ce théorème ne s'applique pas.`),
    propo(r`$f(x) = \dfrac{x}{2} + 1$ sur $X = [0 ; 1]$`, false, r`$f(1) = \dfrac{3}{2} \notin X$ : $f$ n'envoie pas $X$ dans $X$.`)
  ]; };
  const hypothesesPicard = () => juger({
    titre: 'Vérifier les hypothèses du théorème du point fixe', competence: 'Contrôler les trois hypothèses de Picard',
    sujet: r`Les propositions justes sont celles où le théorème du point fixe de Picard **s'applique directement** à $f$ sur $X$.`, vrai: PICARD_VRAI(), faux: PICARD_FAUX(),
    indice: r`Trois points à contrôler : $X$ est complet, $f$ envoie $X$ dans $X$, $f$ est contractante.`, indice2: r`Pour la contraction, il faut un même $k < 1$ tel que $|f'(x)| \le k$ sur tout l'intervalle.`
  });

  const serieNeumann = () => {
    let M, d, s, v;
    do {
      d = pick([3, 4, 5, 6]); M = [0, 1].map(() => [0, 1].map(() => rnd(-3, 3))); s = [rnd(-6, 6), rnd(-6, 6)];
      v = M.map((l, i) => s[i] - (l[0] * s[0] + l[1] * s[1]) / d);
    } while (M.flat().filter((x) => !x).length > 1 || M.some((l) => Math.abs(l[0]) + Math.abs(l[1]) >= d) || v.some((x) => !Number.isInteger(x)) || !s[0] || !s[1] || (!v[0] && !v[1]));
    const I = [[d - M[0][0], -M[0][1]], [-M[1][0], d - M[1][1]]], D = I[0][0] * I[1][1] - I[0][1] * I[1][0];
    return exo({
      title: 'Somme d\'une série de Neumann', skill: 'Sommer une série absolument convergente de matrices',
      statement: r`Soit $A = \dfrac{1}{${d}}${mat(M)}$ et $v = ${mat([[v[0]], [v[1]]])}$.

**Calculer le vecteur $s = \displaystyle\sum_{n=0}^{+\infty} A^nv$.**

*Écrire ses deux coordonnées sous la forme $(s_1 ; s_2)$.*`,
      answer: rep(s), placeholder: '(s₁ ; s₂)',
      hint1: r`Montre que la série converge avec la norme subordonnée à $\|\cdot\|_\infty$, puis cherche une équation vérifiée par $s$.`, hint2: r`$s = v + As$, c'est-à-dire $(I - A)s = v$.`,
      solution: r`**Convergence.** Pour la norme subordonnée à $\|\cdot\|_\infty$ (somme maximale sur une ligne), $\|A\| = ${ff(Math.max(...M.map((l) => Math.abs(l[0]) + Math.abs(l[1]))), d)} < 1$. Comme $\|A^nv\| \le \|A\|^n\,\|v\|$, la série est absolument convergente, et $\mathbb{R}^2$ est complet : elle converge.

**Somme.** On isole le premier terme : $s = v + A\displaystyle\sum_{n=0}^{+\infty} A^nv = v + As$. Donc $(I - A)s = v$. En multipliant par $${d}$ :

$${mat(I)}s = ${mat([[d * v[0]], [d * v[1]]])}$.

Le déterminant est $${D}$, et la résolution donne $s = ${vec(s)}$.

**Contrôle.** $As = ${vec([s[0] - v[0], s[1] - v[1]])}$ et $v + As = ${vec(s)}$.`
    });
  };

  const parametreOperateur = () => {
    const a = rnd(1, 6), m = rnd(1, 2), n = rnd(1, 3), b = rnd(0, 4), K = [a + b * (n + 1), n + 1]; // sup en x = 1
    const pw = (x, e) => (e === 1 ? x : `${x}^${e}`), noyau = `${a === 1 ? '' : a}${pw('x', m)}${pw('t', n)}${b ? ` + ${b}` : ''}`;
    return exo({
      title: 'Paramètre rendant un opérateur intégral contractant', skill: 'Majorer un opérateur intégral',
      statement: r`Sur $E = \mathcal{C}([0 ; 1], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit, pour $\lambda \in \mathbb{R}$ :

$T_\lambda(f)(x) = \sin(x) + \lambda${I01} ${b ? `(${noyau})` : noyau}f(t)\,dt$.

**Quel est le plus grand réel $\Lambda$ tel que $T_\lambda$ soit contractante dès que $|\lambda| < \Lambda$ ?**`,
      answer: qa(K[1], K[0]), placeholder: 'Une fraction',
      hint1: r`Majore $|T_\lambda(f)(x) - T_\lambda(g)(x)|$ pour $x$ fixé, puis prends la borne supérieure sur $x$.`, hint2: r`La meilleure constante est $|\lambda| \sup\limits_{x} ${I01} ${b ? `(${noyau})` : noyau}\,dt$, car le noyau est positif.`,
      solution: r`Pour $x \in [0 ; 1]$, le noyau est positif, donc

$|T_\lambda(f)(x) - T_\lambda(g)(x)| \le |\lambda|\,\|f - g\|_\infty ${I01} ${b ? `(${noyau})` : noyau}\,dt = |\lambda|\,\|f - g\|_\infty\left(${n + 1 === 1 ? '' : a === 1 && n + 1 > 1 ? r`\dfrac{${pw('x', m)}}{${n + 1}}` : a % (n + 1) === 0 ? `${a / (n + 1) === 1 ? '' : a / (n + 1)}${pw('x', m)}` : r`\dfrac{${a}${pw('x', m)}}{${n + 1}}`}${b ? ` + ${b}` : ''}\right)$.

Cette parenthèse est maximale pour $x = 1$ : elle vaut alors $${ff(...K)}$. La constante $|\lambda| \times ${ff(...K)}$ est la meilleure, car elle est atteinte avec $f - g = 1$.

$T_\lambda$ est contractante si et seulement si $|\lambda| \times ${ff(...K)} < 1$, donc $\Lambda = ${ff(K[1], K[0])}$.

Pour ces valeurs, $E$ étant complet, l'équation $T_\lambda(f) = f$ a une unique solution continue.`
    });
  };

  const projectionAffine = () => {
    const cube = Math.random() < 0.4; let a, b, c; do { a = rnd(-3, 3) * (cube ? 10 : pick([1, 2, 3, 6])); b = rnd(-5, 5); c = rnd(-5, 5); } while (!a || Math.abs(a) > 30);
    const u = cube ? [9 * a, 10] : [a, 1], w = cube ? [-a, 5] : [-a, 6], P = [[u[0] + b * u[1], u[1]], [w[0] + c * w[1], w[1]]], e = cube ? 3 : 2, f = poly(cube ? [a, 0, b, c] : [a, b, c], 't');
    const m0 = [1, e + 1], m1 = [1, e + 2];
    return exo({
      title: 'Projeter un polynôme sur les fonctions affines', skill: 'Écrire et résoudre les conditions d\'orthogonalité',
      statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $f(t) = ${f}$ et $F = \text{Vect}(1, t)$.

**Donner les nombres $p$ et $q$ tels que le projeté de $f$ sur $F$ soit $pt + q$.**

*Écrire le couple $(p ; q)$.*`,
      answer: repF(P), placeholder: '(p ; q)',
      hint1: r`La partie affine de $f$ est déjà dans $F$ : il suffit de projeter $t^${e}$, puis d'utiliser la linéarité.`, hint2: r`On cherche $\alpha, \beta$ tels que $t^${e} - \alpha t - \beta$ soit orthogonal à $1$ et à $t$. Attention : sur $[0 ; 1]$, $1$ et $t$ ne sont pas orthogonaux.`,
      solution: r`La projection $p_F$ est linéaire, et $${poly([b, c], 't')}$ est déjà dans $F$. Il suffit de projeter $t^${e}$ sur $F$.

On cherche $\alpha t + \beta$ tel que $t^${e} - \alpha t - \beta$ soit orthogonal à $1$ et à $t$ :

• avec $1$ : $${ff(...m0)} - \dfrac{\alpha}{2} - \beta = 0$ ;

• avec $t$ : $${ff(...m1)} - \dfrac{\alpha}{3} - \dfrac{\beta}{2} = 0$.

On retire la moitié de la première égalité à la seconde : $${ff(...m1)} - ${ff(1, 2 * (e + 1))} = \dfrac{\alpha}{12}$, donc $\alpha = ${cube ? ff(9, 10) : 1}$, puis $\beta = ${cube ? ff(-1, 5) : ff(-1, 6)}$.

**Conclusion.** $p_F(f) = ${a} \times \left(${cube ? r`\dfrac{9}{10}t - \dfrac{1}{5}` : r`t - \dfrac{1}{6}`}\right)${b || c ? ` ${b < 0 || (!b && c < 0) ? '-' : '+'} ${poly([Math.abs(b), b < 0 || (!b && c < 0) ? -c : c], 't').startsWith('-') || (b && c) ? `(${poly([Math.abs(b), b < 0 ? -c : c], 't')})` : poly([Math.abs(b), Math.abs(c)], 't')}` : ''}$ : $p = ${ff(...P[0])}$ et $q = ${ff(...P[1])}$.`
    });
  };

  const TH = {
    pic: 'Le théorème du point fixe de Picard', bai: 'Le théorème de Baire', bs: 'Le théorème de Banach-Steinhaus', ao: 'Le théorème de l\'application ouverte', rie: 'Le théorème de représentation de Riesz',
    pro: 'Le théorème de prolongement des applications uniformément continues', hil: 'Le théorème de projection sur un convexe fermé', ser: 'Le critère des séries absolument convergentes', cl: 'Le théorème de Cauchy-Lipschitz'
  };
  /** Pourquoi un théorème ne convient pas : ce qu'il donne, et la question à se poser */
  const TH_MESS = {
    pic: r`Ce théorème donne l'existence et l'unicité d'un point fixe pour une application contractante. Y a-t-il ici une contraction ?`,
    bai: r`Ce théorème dit qu'un espace complet n'est pas une réunion dénombrable de fermés d'intérieur vide. Quels fermés prendrais-tu ici ?`,
    bs: r`Ce théorème part d'une famille d'applications linéaires continues, bornée en chaque point, et donne une borne sur les normes. Est-ce ce que l'on cherche ?`,
    ao: r`Ce théorème dit qu'une application linéaire continue et surjective entre deux espaces de Banach est ouverte. Est-ce utile pour ce que l'on cherche ici ?`,
    rie: r`Ce théorème écrit une forme linéaire continue sur un espace de Hilbert comme un produit scalaire. Est-ce ce que l'on cherche ici ?`,
    pro: r`Ce théorème étend une application uniformément continue, définie sur une partie dense. Qu'y aurait-il à prolonger ici ?`,
    hil: r`Ce théorème donne le point d'un convexe fermé le plus proche d'un point donné. Cherche-t-on ici une distance minimale ?`,
    ser: r`Ce critère prouve la convergence d'une série dans un espace complet. Y a-t-il ici une série dont on étudie la convergence ?`,
    cl: r`Ce théorème concerne les équations différentielles $y' = F(t, y)$. L'inconnue vérifie-t-elle ici une équation de ce type ?`
  };
  const CHOIX_TH = [
    [r`$E$ est complet pour deux normes $N_1$ et $N_2$, et $N_2 \le 5N_1$. On veut montrer qu'il existe $C$ tel que $N_1 \le CN_2$.`, 'ao', ['bs', 'bai', 'pro'], r`L'application $x \mapsto x$ de $(E, N_1)$ dans $(E, N_2)$ est linéaire, continue et bijective entre deux espaces de Banach. Sa réciproque est donc continue.`],
    [r`$(T_n)$ est une suite d'applications linéaires continues sur un espace de Banach, et $(T_n(x))$ converge pour chaque $x$. On veut montrer que la suite $(\|T_n\|)$ est bornée.`, 'bs', ['ao', 'ser', 'pic'], r`Pour chaque $x$, la suite convergente $(T_n(x))$ est bornée. Le théorème passe d'une borne en chaque point à une borne sur les normes.`],
    [r`On veut montrer qu'un espace de Banach de dimension infinie n'a pas de base algébrique dénombrable.`, 'bai', ['bs', 'ser', 'hil'], r`Si $(e_n)$ était une telle base, l'espace serait la réunion des $\text{Vect}(e_0, \dots, e_n)$. Ce sont des fermés d'intérieur vide : le théorème l'interdit.`],
    [r`$K$ est une fonction continue sur $[0 ; 1]^2$ avec $|K| \le \dfrac{1}{3}$. On veut montrer que l'équation $f(x) = e^x + ${I01} K(x, t)f(t)\,dt$ a une unique solution continue sur $[0 ; 1]$.`, 'pic', ['cl', 'rie', 'ser'], r`Le membre de droite définit une application contractante de rapport $\dfrac{1}{3}$ sur $\mathcal{C}([0 ; 1])$, complet pour $\|\cdot\|_\infty$.`],
    [r`On sait calculer l'intégrale des fonctions en escalier sur $[0 ; 1]$, et elle vérifie $\left|${I01} f\right| \le \|f\|_\infty$. On veut définir l'intégrale des fonctions continues.`, 'pro', ['rie', 'pic', 'bs'], r`L'intégrale est lipschitzienne, donc uniformément continue, sur une partie dense, et elle est à valeurs dans $\mathbb{R}$, qui est complet.`],
    [r`$\varphi$ est une forme linéaire continue sur $L^2([0 ; 1])$. On veut montrer qu'il existe $g \in L^2([0 ; 1])$ telle que $\varphi(f) = ${I01} f(t)g(t)\,dt$ pour toute $f$.`, 'rie', ['hil', 'pro', 'ao'], r`$L^2([0 ; 1])$ est un espace de Hilbert et $\varphi$ est continue : elle s'écrit $f \mapsto \langle f, g \rangle$.`],
    [r`$C$ est l'ensemble des fonctions positives de $L^2([0 ; 1])$ et $f \in L^2([0 ; 1])$. On veut montrer qu'il existe une unique $g \in C$ qui minimise $\|f - g\|$ sur $C$.`, 'hil', ['rie', 'bai', 'pic'], r`$C$ est convexe, fermé et non vide dans un espace de Hilbert.`],
    [r`$A$ est une matrice carrée quelconque. On veut montrer que $\displaystyle\sum_{n \ge 0} \dfrac{A^n}{n!}$ converge.`, 'ser', ['pic', 'bai', 'bs'], r`Pour une norme subordonnée, $\left\|\dfrac{A^n}{n!}\right\| \le \dfrac{\|A\|^n}{n!}$, et l'espace des matrices est complet, car il est de dimension finie.`],
    [r`$f$ est une fonction dérivable sur $\mathbb{R}$. On veut montrer que $f'$, limite simple d'une suite de fonctions continues, est continue sur une partie dense de $\mathbb{R}$.`, 'bai', ['pro', 'bs', 'pic'], r`On écrit l'ensemble des points de continuité comme une intersection dénombrable d'ouverts denses de $\mathbb{R}$, qui est complet.`],
    [r`$y$ et $z$ sont deux solutions de $y' = t^2 + \sin(y)$ sur $\mathbb{R}$, égales en un point. On veut montrer qu'elles sont égales partout.`, 'cl', ['pro', 'ao', 'ser'], r`$(t, y) \mapsto t^2 + \sin(y)$ est continue et $1$-lipschitzienne en $y$ : il y a une unique solution pour chaque condition initiale.`]
  ];
  const choisirTheoreme = () => {
    const [s, b, f, p] = pick(CHOIX_TH);
    return qcm({
      title: 'Choisir le théorème à utiliser', skill: 'Reconnaître la situation où un grand théorème s\'applique',
      statement: s + '\n\n**Quel théorème donne le résultat le plus directement ?**', options: [b, ...f].map((k) => TH[k]), explanations: ['', ...f.map((k) => TH_MESS[k])],
      hint1: 'Repère ce que l\'on cherche à prouver : une existence, une unicité, une borne, une continuité, ou qu\'un ensemble est assez gros.', hint2: 'Repère ensuite les hypothèses données : espace complet, espace de Hilbert, partie dense, contraction, famille d\'applications linéaires.',
      solution: `**${TH[b]}** convient. ${p}`
    });
  };

  const BAN_VRAI = [
    propo(r`Tout sous-espace vectoriel de dimension finie d'un espace normé est fermé.`, true, r`Il est complet, car il est de dimension finie, et une partie complète est toujours fermée.`),
    propo(r`Si $X$ est complet, non vide, et si $f \circ f$ est contractante sur $X$, alors $f$ a un unique point fixe.`, true, r`Si $a$ est l'unique point fixe de $f \circ f$, $f(a)$ en est un aussi, donc $f(a) = a$. Et un point fixe de $f$ est fixe par $f \circ f$.`),
    propo(r`Le dual topologique d'un espace normé est toujours un espace de Banach.`, true, r`$\mathcal{L}_c(E, F)$ est complet dès que $F$ l'est, et ici $F = \mathbb{K}$.`),
    propo(r`Si $F$ est un sous-espace fermé d'un espace de Hilbert, alors $(F^\perp)^\perp = F$.`, true, r`On a $H = F \oplus F^\perp$. Si $x = a + b$ est orthogonal à $F^\perp$, alors $0 = \langle x, b \rangle = \|b\|^2$, donc $x \in F$.`),
    propo(r`Si $\sum \|x_n\|$ converge dans un espace de Banach, alors $\sum x_n$ converge.`, true, r`Les sommes partielles forment une suite de Cauchy, et l'espace est complet.`),
    propo(r`$\mathbb{R}$ n'est pas la réunion d'une suite de fermés d'intérieur vide.`, true, r`C'est le théorème de Baire, car $\mathbb{R}$ est complet.`)
  ], BAN_FAUX = [
    propo(r`Tout sous-espace vectoriel d'un espace de Banach est un espace de Banach.`, false, r`Les fonctions polynomiales forment un sous-espace non fermé de $\mathcal{C}([0 ; 1])$ : la fonction exponentielle est limite uniforme de polynômes.`),
    propo(r`Si $X$ est complet et si $|f(x) - f(y)| < |x - y|$ pour $x \neq y$, alors $f : X \to X$ a un point fixe.`, false, r`$f(x) = x + \dfrac{1}{x}$ sur $[1 ; +\infty[$ n'en a pas. Il faut un même $k < 1$ pour tous les couples.`),
    propo(r`$\mathcal{C}([0 ; 1])$ est complet pour $\|f\|_1 = ${I01} |f|$.`, false, r`Des fonctions continues qui approchent un saut en $\dfrac{1}{2}$ forment une suite de Cauchy sans limite continue.`),
    propo(r`Pour tout sous-espace $F$ d'un espace de Hilbert $H$, on a $H = F \oplus F^\perp$.`, false, r`Il faut que $F$ soit fermé. Dans $\ell^2$, les suites à support fini forment un sous-espace dense $F \neq \ell^2$, avec $F^\perp = \{0\}$.`),
    propo(r`La norme $\|\cdot\|_\infty$ de $\mathcal{C}([0 ; 1])$ provient d'un produit scalaire.`, false, r`Avec $f = 1$ et $g(t) = t$ : $\|f + g\|^2 + \|f - g\|^2 = 4 + 1 = 5$, alors que $2(\|f\|^2 + \|g\|^2) = 4$.`),
    propo(r`Une réunion dénombrable de fermés d'intérieur vide est toujours fermée.`, false, r`$\mathbb{Q}$ est la réunion dénombrable des singletons $\{q\}$, et il n'est pas fermé dans $\mathbb{R}$. Le théorème de Baire dit seulement que la réunion est d'intérieur vide.`)
  ];
  const jugerBan = () => juger({
    titre: 'Espaces complets : juger des affirmations', competence: 'Vérifier les hypothèses des grands théorèmes', sujet: r`$\mathbb{K}$ désigne $\mathbb{R}$ ou $\mathbb{C}$.`, vrai: BAN_VRAI, faux: BAN_FAUX,
    indice: r`Teste chaque affirmation sur $\mathbb{R}$, sur $\mathcal{C}([0 ; 1])$ et sur les suites à support fini de $\ell^2$.`, indice2: 'Pour chaque affirmation, cherche l\'hypothèse oubliée : complet, fermé, ou une même constante pour tous les points.'
  });

  const BAN_MANQUE = [
    { s: r`$f : X \to X$ est contractante, et $X$ est un espace métrique non vide.`, c: r`$f$ a un point fixe.`, h: [r`$X$ est complet.`, r`$X$ est borné.`, r`$X$ est connexe.`, r`$f$ est injective.`],
      f: [
        r`$x \mapsto \frac{x}{2}$ est contractante sur $]0 ; 1]$, qui est borné, mais n'y a pas de point fixe.`,
        r`$x \mapsto \frac{x}{2}$ est contractante sur $]0 ; 1]$, qui est connexe, mais n'y a pas de point fixe.`,
        r`$x \mapsto \frac{x}{2}$ est contractante et injective sur $]0 ; 1]$, mais n'y a pas de point fixe.`
      ],
      p: r`La suite des itérées est toujours de Cauchy : il faut qu'elle converge dans $X$. Sur $]0 ; 1]$, borné et connexe, $f(x) = \dfrac{x}{2}$ est contractante et injective, sans point fixe.` },
    { s: r`$A$ est une partie dense de $E$, $f : A \to F$ est continue et $F$ est complet.`, c: r`$f$ se prolonge en une application continue sur $E$.`, h: [r`$f$ est uniformément continue.`, r`$f$ est bornée.`, r`$A$ est ouverte dans $E$.`, r`$E$ est complet.`],
      f: [
        r`$\sin\left(\frac{1}{x}\right)$ est continue et bornée sur $]0 ; 1]$, mais n'a pas de limite en $0$.`,
        r`$]0 ; 1]$ est ouvert dans $[0 ; 1]$, et $\sin\left(\frac{1}{x}\right)$ n'a pas de limite en $0$. La condition doit porter sur $f$.`,
        r`$[0 ; 1]$ est complet, mais $\sin\left(\frac{1}{x}\right)$, continue sur $]0 ; 1]$, n'a pas de limite en $0$.`
      ],
      p: r`La continuité uniforme transforme les suites de Cauchy en suites de Cauchy. Sur $A = {]0 ; 1]}$, ouvert dans $E = [0 ; 1]$ qui est complet, $f(x) = \sin\left(\frac{1}{x}\right)$ est bornée, mais n'a pas de limite en $0$.` },
    { s: r`$F$ est un sous-espace vectoriel d'un espace de Hilbert $H$.`, c: r`$H = F \oplus F^\perp$.`, h: [r`$F$ est fermé.`, r`$F$ est dense dans $H$.`, r`$F$ est de dimension infinie.`, r`$F$ n'est pas réduit à $\{0\}$.`],
      f: [
        r`Si $F$ est dense, $F^\perp = \{0\}$ : la somme se réduit à $F$, qui peut être différent de $H$.`,
        r`Dans $\ell^2$, les suites à support fini forment un sous-espace de dimension infinie, d'orthogonal nul, différent de $\ell^2$.`,
        r`Dans $\ell^2$, les suites à support fini forment un sous-espace non nul, d'orthogonal nul, différent de $\ell^2$.`
      ],
      p: r`On peut alors projeter tout vecteur de $H$ sur $F$. Dans $\ell^2$, les suites à support fini forment un sous-espace dense, de dimension infinie, avec $F^\perp = \{0\}$, mais $F \neq \ell^2$.` },
    { s: r`$C$ est une partie fermée non vide d'un espace de Hilbert $H$, et $x \in H$.`, c: r`Il existe un unique point de $C$ à distance minimale de $x$.`, h: [r`$C$ est convexe.`, r`$C$ est bornée.`, r`$C$ est connexe.`, r`$x \notin C$.`],
      f: [
        r`Le cercle unité est borné et fermé, mais tous ses points sont à la même distance du centre : où est l'unicité ?`,
        r`Le cercle unité est connexe et fermé, mais tous ses points sont à la même distance du centre : où est l'unicité ?`,
        r`Le centre du cercle unité n'est pas sur le cercle, et tous les points du cercle en sont à distance $1$ : où est l'unicité ?`
      ],
      p: r`La convexité permet d'utiliser le milieu de deux points de $C$. Dans $\mathbb{R}^2$, le cercle unité est fermé, borné et connexe, et son centre n'y est pas : pourtant, tous les points du cercle sont à distance $1$ du centre.` },
    { s: r`$E$ et $F$ sont deux espaces normés non réduits à $\{0\}$.`, c: r`$\mathcal{L}_c(E, F)$ est un espace de Banach.`, h: [r`$F$ est complet.`, r`$E$ est complet.`, r`$E$ est de dimension finie.`, r`$F$ est de dimension infinie.`],
      f: [
        r`Avec $E = \mathbb{R}$, complet, $\mathcal{L}_c(E, F)$ s'identifie à $F$, qui n'est pas toujours complet.`,
        r`Avec $E = \mathbb{R}$, de dimension $1$, $\mathcal{L}_c(E, F)$ s'identifie à $F$, qui n'est pas toujours complet.`,
        r`La dimension de $F$ ne donne pas de limite aux suites de Cauchy : avec $E = \mathbb{R}$, $\mathcal{L}_c(E, F)$ s'identifie à $F$.`
      ],
      p: r`On construit la limite en chaque point $x$, dans $F$. Avec $E = \mathbb{R}$, complet et de dimension $1$, $\mathcal{L}_c(E, F)$ est isomorphe à $F$ : il n'est complet que si $F$ l'est.` },
    { s: r`$(u_n)$ est une suite d'applications linéaires continues de $E$ dans $F$, et $\sup_n \|u_n(x)\| < +\infty$ pour chaque $x \in E$.`, c: r`$\sup_n \|u_n\| < +\infty$.`, h: [r`$E$ est complet.`, r`$F$ est complet.`, r`$E$ est de dimension infinie.`, r`Chaque $u_n$ est surjective.`],
      f: [
        r`$\mathbb{R}$ est complet, mais sur les suites à support fini, $u_n(x) = nx_n$ est bornée en chaque $x$ avec $\|u_n\| = n$. Regarde l'autre espace.`,
        r`L'espace des suites à support fini est de dimension infinie, et $u_n(x) = nx_n$ y est bornée en chaque $x$ avec $\|u_n\| = n$.`,
        r`Sur les suites à support fini, $u_n(x) = nx_n$ est surjective sur $\mathbb{R}$ et bornée en chaque $x$, mais $\|u_n\| = n$.`
      ],
      p: r`C'est le théorème de Banach-Steinhaus, qui repose sur le théorème de Baire dans $E$. Sur l'espace $E$ des suites à support fini, muni de $\|\cdot\|_\infty$, $u_n(x) = nx_n$ (avec $n \ge 1$) est surjective sur $\mathbb{R}$. La suite $(u_n(x))$ est bornée pour chaque $x$, mais $\|u_n\| = n$.` },
    { s: r`$E$ est un espace métrique non vide, réunion d'une suite de fermés $(F_n)$.`, c: r`L'un des $F_n$ est d'intérieur non vide.`, h: [r`$E$ est complet.`, r`$E$ est borné.`, r`Les $F_n$ sont deux à deux disjoints.`, r`Les $F_n$ ne sont pas vides.`],
      f: [
        r`$\mathbb{Q} \cap [0 ; 1]$ est borné, et c'est la réunion dénombrable de ses points, tous d'intérieur vide.`,
        r`Les singletons de $\mathbb{Q} \cap [0 ; 1]$ sont fermés et disjoints, et tous d'intérieur vide.`,
        r`Les singletons de $\mathbb{Q} \cap [0 ; 1]$ sont fermés et non vides, et tous d'intérieur vide.`
      ],
      p: r`C'est une conséquence du théorème de Baire. L'espace $E = \mathbb{Q} \cap [0 ; 1]$ est borné, et c'est la réunion dénombrable de ses singletons, fermés, non vides, disjoints et d'intérieur vide.` },
    { s: r`$\varphi$ est une forme linéaire sur un espace de Hilbert $H$.`, c: r`Il existe $y \in H$ tel que $\varphi(x) = \langle x, y \rangle$ pour tout $x \in H$.`, h: [r`$\varphi$ est continue.`, r`$\varphi$ est surjective.`, r`$\text{Ker}\,\varphi$ est dense dans $H$.`, r`$H$ est de dimension infinie.`],
      f: [
        r`Toute forme linéaire non nulle est surjective sur le corps des scalaires : cela n'apporte presque rien.`,
        r`Un noyau dense, pour une forme non nulle, empêche au contraire la représentation : $x \mapsto \langle x, y \rangle$ a un noyau fermé.`,
        r`En dimension finie, le résultat est toujours vrai : c'est en dimension infinie qu'une condition sur $\varphi$ devient nécessaire.`
      ],
      p: r`C'est nécessaire : d'après l'inégalité de Cauchy-Schwarz, $x \mapsto \langle x, y \rangle$ est continue. C'est aussi suffisant : c'est le théorème de Riesz. Une forme linéaire non nulle dont le noyau est dense n'est jamais continue.` }
  ];
  const manqueBan = () => manque(BAN_MANQUE, 'Cherche quel grand théorème donne cette conclusion, et récite toutes ses hypothèses.', r`Où la démonstration a-t-elle besoin d'une limite, d'un milieu ou d'une projection ? C'est là que l'hypothèse sert.`);

  const ordreBanA = () => pick([
    () => preuve('théorème du point fixe de Picard', r`Soit $X$ un espace complet non vide, et $f : X \to X$ contractante de rapport $k < 1$. On veut démontrer que $f$ a un point fixe. Soit $x_0 \in X$ et $x_{n+1} = f(x_n)$.`, [
      r`Par récurrence, la contraction donne $d(x_n, x_{n+1}) \le k^n\,d(x_0, x_1)$.`,
      r`On additionne ces majorations de $n$ à $n + p - 1$ : $d(x_n, x_{n+p}) \le \dfrac{k^n}{1 - k}\,d(x_0, x_1)$.`,
      r`Ce majorant tend vers $0$ et ne dépend pas de $p$ : la suite $(x_n)$ est de Cauchy.`,
      r`Comme $X$ est complet, elle converge vers un point $a \in X$.`,
      r`$f$ est continue, car elle est lipschitzienne : en passant à la limite dans $x_{n+1} = f(x_n)$, on obtient $a = f(a)$.`
    ], r`La complétude sert une seule fois, pour passer de « de Cauchy » à « convergente ».`),
    () => preuve('point fixe quand une itérée est contractante', r`Soit $X$ un espace complet non vide et $f : X \to X$ telle que $g = f \circ f$ soit contractante. On veut démontrer que $f$ a un unique point fixe.`, [
      r`Le théorème de Picard s'applique à $g$ : elle a un unique point fixe $a$.`,
      r`On calcule $g(f(a)) = f(f(f(a))) = f(g(a)) = f(a)$, puisque ce point $a$ est fixe par $g$.`,
      r`Ainsi $f(a)$ est aussi un point fixe de $g$. Par unicité, $f(a) = a$ : on a trouvé un point fixe de $f$.`,
      r`Il reste à voir que c'est le seul : si $f(b) = b$, alors $g(b) = f(f(b)) = b$.`,
      r`Donc $b$ est, lui aussi, un point fixe de $g$ : $b = a$.`
    ], r`Le même argument vaut pour $f^p$. Il sert pour les équations intégrales de Volterra.`),
    () => preuve('un sous-espace fermé d\'un espace de Banach est complet', r`Soit $F$ un sous-espace vectoriel fermé d'un espace de Banach $E$. On veut démontrer que $F$ est complet.`, [
      r`Soit $(x_n)$ une suite de Cauchy d'éléments de $F$.`,
      r`C'est aussi une suite de Cauchy de $E$, car la norme est la même.`,
      r`$E$ est complet : cette suite converge donc vers un vecteur $x \in E$.`,
      r`Cette limite $x$ est limite d'éléments de $F$, qui est fermé. Donc $x \in F$, et la suite converge dans $F$.`
    ], r`La réciproque est vraie : un sous-espace complet est fermé.`)
  ])();
  const ordreBanB = () => pick([
    () => preuve('les fonctions continues sur un segment forment un espace complet', r`Soit $(f_n)$ une suite de Cauchy de $\mathcal{C}([a ; b])$ pour $\|\cdot\|_\infty$. On veut démontrer qu'elle converge dans cet espace.`, [
      r`Pour chaque $t$, $|f_p(t) - f_q(t)| \le \|f_p - f_q\|_\infty$ : la suite de nombres $(f_n(t))_n$ est de Cauchy.`,
      r`Elle converge donc dans $\mathbb{K}$, qui est complet. On note $f(t)$ sa limite.`,
      r`Soit $\varepsilon > 0$ et $N$ tel que $\|f_p - f_q\|_\infty \le \varepsilon$ pour $p, q \ge N$. On fixe $t$ et $p$, et l'on fait tendre $q$ vers $+\infty$ : $|f_p(t) - f(t)| \le \varepsilon$.`,
      r`Le rang $N$ ne dépend pas de $t$ : cette inégalité donne $\|f_p - f\|_\infty \le \varepsilon$ pour $p \ge N$. La convergence est uniforme.`,
      r`Une limite uniforme de fonctions continues est continue : $f$ est dans l'espace, et $f_n \to f$.`
    ], r`Trois temps : un candidat, la convergence pour la norme, l'appartenance à l'espace.`),
    () => preuve('existence du projeté sur un convexe fermé', r`Soit $C$ une partie convexe, fermée et non vide d'un espace de Hilbert, et $x$ un vecteur. On pose $\delta = d(x, C)$. On veut démontrer qu'il existe $p \in C$ tel que $\|x - p\| = \delta$.`, [
      r`Par définition de $\delta$, il existe une suite $(c_n)$ de $C$ telle que $\|x - c_n\| \to \delta$.`,
      r`On applique l'identité du parallélogramme aux vecteurs $x - c_n$ et $x - c_m$ : $\|c_n - c_m\|^2 = 2\|x - c_n\|^2 + 2\|x - c_m\|^2 - 4\left\|x - \dfrac{c_n + c_m}{2}\right\|^2$.`,
      r`Dans cette égalité, le milieu $\dfrac{c_n + c_m}{2}$ est dans $C$ par convexité : le dernier carré est supérieur ou égal à $\delta^2$.`,
      r`Donc $\|c_n - c_m\|^2 \le 2\|x - c_n\|^2 + 2\|x - c_m\|^2 - 4\delta^2$, qui tend vers $0$ quand $n$ et $m$ tendent vers $+\infty$ : $(c_n)$ est de Cauchy.`,
      r`L'espace est complet et $C$ est fermé : la suite converge vers un $p \in C$, et $\|x - p\| = \lim \|x - c_n\| = \delta$.`
    ], r`Chaque hypothèse a sa place : convexe pour le milieu, complet et fermé pour la limite.`),
    () => preuve('une série absolument convergente converge', r`Soit $E$ un espace de Banach et $(x_n)$ une suite de $E$ telle que $\sum \|x_n\|$ converge. On veut démontrer que $\sum x_n$ converge. On note $S_n = x_0 + \dots + x_n$.`, [
      r`Soit $p < q$. Par l'inégalité triangulaire, $\|S_q - S_p\| \le \displaystyle\sum_{k=p+1}^{q} \|x_k\|$.`,
      r`Cette somme est majorée par le reste $R_p = \displaystyle\sum_{k > p} \|x_k\|$ de la série convergente $\sum \|x_n\|$.`,
      r`Ce reste $R_p$ tend vers $0$ quand $p$ tend vers $+\infty$ : la suite $(S_n)$ est de Cauchy.`,
      r`Puisque $(S_n)$ est de Cauchy et que $E$ est complet, elle converge : c'est la convergence de $\sum x_n$.`
    ], r`La réciproque est vraie aussi : si toute série absolument convergente converge, l'espace est complet.`),
    () => preuve('théorème de représentation de Riesz', r`Soit $H$ un espace de Hilbert réel et $\varphi \neq 0$ une forme linéaire continue. On veut trouver $y \in H$ tel que $\varphi(x) = \langle x, y \rangle$ pour tout $x$.`, [
      r`$N = \text{Ker}\,\varphi$ est un sous-espace fermé, car $\varphi$ est continue. Il est différent de $H$, car $\varphi \neq 0$.`,
      r`On a donc $H = N \oplus N^\perp$ avec $N^\perp \neq \{0\}$ : on choisit $z \in N^\perp$ de norme $1$. Alors $\varphi(z) \neq 0$.`,
      r`Pour $x \in H$, le vecteur $w = x - \dfrac{\varphi(x)}{\varphi(z)}z$ vérifie $\varphi(w) = 0$ : il est dans $N$.`,
      r`Ce vecteur $w$ est donc orthogonal à $z$ : $\langle x, z \rangle - \dfrac{\varphi(x)}{\varphi(z)} = 0$.`,
      r`On obtient $\varphi(x) = \varphi(z)\langle x, z \rangle = \langle x, y \rangle$ avec $y = \varphi(z)z$.`
    ], r`La continuité de $\varphi$ sert à la première étape : elle rend le noyau fermé, ce qui permet de projeter.`)
  ])();

  const BAN_ERREURS = [
    { intro: r`Un étudiant étudie $f(x) = x + \dfrac{1}{x}$ sur $X = [1 ; +\infty[$, à valeurs dans $X$.`,
      l: [r`Pour $x \neq y$ dans $X$, $|f(x) - f(y)| = |x - y|\left(1 - \dfrac{1}{xy}\right)$.`, r`Donc $|f(x) - f(y)| < |x - y|$ dès que $x \neq y$.`, r`$f$ est donc contractante sur $X$, qui est complet.`, r`Par le théorème de Picard, $f$ a un unique point fixe.`],
      f: 3, p: r`« Contractante » demande une constante $k < 1$ valable pour tous les couples. Ici, le facteur $1 - \dfrac{1}{xy}$ est aussi proche de $1$ que l'on veut.`, c: r`$f(x) = x$ donnerait $\dfrac{1}{x} = 0$ : $f$ n'a aucun point fixe.`,
      i: r`Résous directement l'équation $f(x) = x$.`, i2: r`Quelle est la borne supérieure de $1 - \dfrac{1}{xy}$ sur $X$ ?` },
    { intro: r`Un étudiant étudie $f(x) = \dfrac{x}{2}$ sur $X = {]0 ; 1]}$, à valeurs dans $X$.`,
      l: [r`$|f(x) - f(y)| = \dfrac{1}{2}|x - y|$, donc $f$ est contractante.`, r`$X$ est une partie bornée de $\mathbb{R}$, donc $X$ est complet.`, r`Par le théorème de Picard, $f$ a un unique point fixe dans $X$.`],
      f: 2, p: r`Une partie de $\mathbb{R}$ est complète si et seulement si elle est **fermée**. $]0 ; 1]$ ne l'est pas : $\left(\dfrac{1}{n}\right)$ y est de Cauchy sans y converger.`, c: r`La seule solution réelle de $\dfrac{x}{2} = x$ est $0$, qui n'est pas dans $X$ : $f$ n'a pas de point fixe dans $X$.`,
      i: r`Résous l'équation $f(x) = x$.`, i2: r`Quelles sont les parties complètes de $\mathbb{R}$ ?` },
    { intro: r`Un étudiant étudie le sous-espace $P$ des fonctions polynomiales de $E = \mathcal{C}([0 ; 1])$, muni de $\|\cdot\|_\infty$.`,
      l: [r`$E$ est complet pour $\|\cdot\|_\infty$.`, r`$P$ est un sous-espace vectoriel de $E$.`, r`Un sous-espace d'un espace complet est complet, donc $P$ est complet.`, r`La suite de Cauchy $p_n(t) = \displaystyle\sum_{k=0}^n \dfrac{t^k}{k!}$ a donc sa limite dans $P$.`],
      f: 3, p: r`Il manque une hypothèse : un sous-espace d'un espace de Banach est complet si et seulement s'il est **fermé**.`, c: r`$(p_n)$ converge uniformément vers la fonction exponentielle, qui n'est pas polynomiale. Donc $P$ n'est pas fermé dans $E$, et il n'est pas complet.`,
      i: r`Vers quelle fonction la suite $(p_n)$ converge-t-elle ?`, i2: r`À quelle condition un sous-espace d'un espace complet est-il complet ?` },
    { intro: r`Dans $\mathbb{R}^2$ euclidien, un étudiant cherche le point du cercle unité $C$ le plus proche de l'origine $O$.`,
      l: [r`$C$ est une partie fermée et non vide de $\mathbb{R}^2$, qui est un espace de Hilbert.`, r`D'après le théorème de projection, il existe un unique point $p$ de $C$ à distance minimale de $O$.`, r`Comme $p \in C$, cette distance minimale est $1$.`, r`$p$ est donc le seul point de $C$ à distance $1$ de $O$.`],
      f: 2, p: r`Le théorème de projection demande que $C$ soit **convexe**. Un cercle ne l'est pas : le milieu de deux points du cercle est à l'intérieur.`, c: r`Tous les points du cercle sont à distance $1$ de $O$. Le minimum existe, mais il est atteint partout.`,
      i: r`Quels sont les points de $C$ à distance $1$ de $O$ ?`, i2: r`Récite les trois adjectifs du théorème de projection.` },
    { intro: r`Un étudiant étudie l'espace métrique $E = \mathbb{Q}$, avec la distance usuelle.`,
      l: [r`$\mathbb{Q}$ est dénombrable : c'est la réunion d'une suite de singletons.`, r`Chaque singleton est un fermé d'intérieur vide de $\mathbb{Q}$.`, r`D'après le théorème de Baire, leur réunion est d'intérieur vide dans $\mathbb{Q}$.`, r`$\mathbb{Q}$ est donc d'intérieur vide dans lui-même.`],
      f: 3, p: r`Le théorème de Baire suppose que l'espace est **complet**. $\mathbb{Q}$ ne l'est pas.`, c: r`$\mathbb{Q}$ est ouvert dans lui-même : son intérieur est $\mathbb{Q}$. Le raisonnement montre plutôt, par l'absurde, que $\mathbb{Q}$ n'est pas complet.`,
      i: r`Un espace est toujours ouvert dans lui-même : la conclusion est absurde.`, i2: r`Quelle est l'hypothèse sur l'espace dans le théorème de Baire ?` },
    { intro: r`Dans $\ell^2$, un étudiant étudie le sous-espace $F$ des suites qui n'ont qu'un nombre fini de termes non nuls.`,
      l: [r`Pour tout $n$, la suite $e_n$, qui vaut $1$ au rang $n$ et $0$ ailleurs, est dans $F$.`, r`Si $x \in F^\perp$, alors $x_n = \langle x, e_n \rangle = 0$ pour tout $n$. Donc $F^\perp = \{0\}$.`, r`$\ell^2$ est un espace de Hilbert, donc $\ell^2 = F \oplus F^\perp$.`, r`On en déduit $F = \ell^2$.`],
      f: 3, p: r`Cette décomposition demande que $F$ soit **fermé**. Ici, $F$ est dense et différent de $\ell^2$ : il n'est pas fermé.`, c: r`La suite $\left(\dfrac{1}{n + 1}\right)$ est dans $\ell^2$, mais pas dans $F$. De $F^\perp = \{0\}$, on déduit seulement que $F$ est dense.`,
      i: r`La suite $\left(\dfrac{1}{n + 1}\right)$ est-elle dans $\ell^2$ ? dans $F$ ?`, i2: r`Quelle hypothèse sur $F$ faut-il pour projeter tout vecteur sur $F$ ?` }
  ];
  const erreurBan = () => erreur('complétude et point fixe', 'Repérer une hypothèse non vérifiée', pick(BAN_ERREURS));

  const equationIntegrale = () => {
    let p, q; const c = rnd(1, 6) * pick([1, 1, -1]); do { p = rnd(-5, 5); q = rnd(1, 4); } while (!p || pgcd(p, q) > 1 || Math.abs(p) >= 2 * q);
    const S = [3 * p * c, 2 * (3 * q - p)], l = ff(p, q); // s = 3 lambda c / (2(3 - lambda))
    return exo({
      title: 'Résoudre une équation intégrale à noyau produit', skill: 'Combiner point fixe et calcul explicite',
      statement: r`On cherche les fonctions continues $f$ sur $[0 ; 1]$ telles que, pour tout $x \in [0 ; 1]$ :

$f(x) = ${c} ${p < 0 ? '-' : '+'} ${Math.abs(p) === q ? '' : ff(Math.abs(p), q)}${I01} x\,t\,f(t)\,dt$.

**L'unique solution est de la forme $f(x) = ${c} + sx$. Quelle est la valeur de $s$ ?**`,
      answer: qa(...S), placeholder: 'Une fraction',
      hint1: r`Sors $x$ de l'intégrale : il reste une constante. Quelle équation $s$ doit-il vérifier ?`, hint2: r`$s = ${l === '1' ? '' : l === '-1' ? '-' : l}${I01} t(${c} + st)\,dt$ : c'est une équation du premier degré en $s$.`,
      solution: r`**Existence et unicité.** Le second membre définit une application $T$ de $\mathcal{C}([0 ; 1])$ dans lui-même, avec $\|T(f) - T(g)\|_\infty \le ${ff(Math.abs(p), q)} \times ${I01} t\,dt \times \|f - g\|_\infty = ${ff(Math.abs(p), 2 * q)}\,\|f - g\|_\infty$. Elle est contractante et l'espace est complet : il y a une seule solution.

**Forme.** On sort $x$ de l'intégrale : $f(x) = ${c} + sx$ avec $s = ${l === '1' ? '' : l === '-1' ? '-' : l}${I01} t\,f(t)\,dt$.

**Équation.** $${I01} t(${c} + st)\,dt = ${ff(c, 2)} + \dfrac{s}{3}$. Donc $s = ${l === '1' ? '' : l === '-1' ? '-' : l}\left(${ff(c, 2)} + \dfrac{s}{3}\right)$.

On isole $s$ : $s\left(1 ${p < 0 ? '+' : '-'} ${ff(Math.abs(p), 3 * q)}\right) = ${ff(p * c, 2 * q)}$, d'où $s = ${ff(...S)}$.`
    });
  };

  const distanceNoyau = () => {
    let a, b, u, v, F, N; do { a = rnd(-3, 3); b = rnd(-3, 3); u = rnd(-4, 4); v = rnd(-4, 4); F = 2 * a * u + 3 * (a * v + b * u) + 6 * b * v; N = a * a + 3 * a * b + 3 * b * b; } while (!a || !F || !u); // phi(g) = F/6 ; ||y||^2 = N/3
    const R = [F * F, 12 * N], y = poly([a, b], 't'), g = poly([u, v], 't'), co = !/ /.test(y);
    return exo({
      title: 'Distance au noyau d\'une forme linéaire', skill: 'Calculer une distance avec le vecteur orthogonal',
      statement: r`Dans $H = L^2([0 ; 1])$ réel, avec $\langle f, g \rangle = ${I01} f(t)g(t)\,dt$, soit $\varphi(f) = ${I01} ${co ? y : `(${y})`}f(t)\,dt$ et $g(t) = ${g}$.

**Calculer $d(g, \text{Ker}\,\varphi)^2$.**`,
      answer: qa(...R), placeholder: 'Une fraction',
      hint1: r`$\varphi(f) = \langle f, y \rangle$ avec $y(t) = ${y}$. Que représente $y$ par rapport à $\text{Ker}\,\varphi$ ?`, hint2: r`$\text{Ker}\,\varphi$ est l'orthogonal de la droite engendrée par $y$. La distance est la longueur du projeté de $g$ sur cette droite : $\dfrac{|\langle g, y \rangle|}{\|y\|}$.`,
      solution: r`$\varphi(f) = \langle f, y \rangle$ avec $y(t) = ${y}$, donc $\text{Ker}\,\varphi = y^\perp$, sous-espace fermé. La partie de $g$ orthogonale à $\text{Ker}\,\varphi$ est son projeté sur la droite engendrée par $y$ :

$d(g, \text{Ker}\,\varphi)^2 = \dfrac{\langle g, y \rangle^2}{\|y\|^2}$.

**Produit scalaire.** $\langle g, y \rangle = ${I01} (${poly([a * u, a * v + b * u, b * v], 't')})\,dt = ${ff(F, 6)}$.

**Norme.** $\|y\|^2 = ${I01} (${poly([a * a, 2 * a * b, b * b], 't')})\,dt = ${ff(N, 3)}$.

**Résultat.** $d(g, \text{Ker}\,\varphi)^2 = ${ff(F * F, 36)} \div ${ff(N, 3)} = ${ff(...R)}$.`
    });
  };

  const itereeContractante = () => {
    let L, a; do { L = rnd(1, 6); a = rnd(1, 4); } while (L * a < 2 || L * a > 7);
    const M = L * a; let p = 1, v = M; while (v >= 1) { p++; v = v * M / p; }
    const kl = L === 1 ? '' : L;
    return exo({
      title: 'Première itérée contractante d\'un opérateur de Volterra', skill: 'Appliquer le point fixe à une itérée',
      statement: r`Sur $E = \mathcal{C}([0 ; ${a}], \mathbb{R})$ muni de $\|\cdot\|_\infty$, soit $T(f)(x) = 1 + ${kl}\displaystyle\int_0^x f(t)\,dt$.

On montre par récurrence que, pour tous $f, g \in E$ et tout $x \in [0 ; ${a}]$ : $|T^p(f)(x) - T^p(g)(x)| \le \dfrac{${L === 1 ? 'x' : `(${L}x)`}^p}{p!}\,\|f - g\|_\infty$, et cette majoration est la meilleure possible.

**Quel est le plus petit entier $p \ge 1$ tel que $T^p$ soit contractante ?**`,
      answer: String(p), placeholder: 'Un entier',
      hint1: r`Prends la borne supérieure sur $x$ : quelle est la meilleure constante de Lipschitz de $T^p$ ?`, hint2: r`On cherche le premier $p$ tel que $\dfrac{${M}^p}{p!} < 1$, c'est-à-dire $${M}^p < p!$.`,
      solution: r`Le majorant est maximal pour $x = ${a}$ : la meilleure constante de Lipschitz de $T^p$ est $\dfrac{${M}^p}{p!}$.

On compare $${M}^p$ et $p!$ :

${suite(Math.max(1, p - 2), p).map((k) => `• $p = ${k}$ : $${M}^${k > 9 ? `{${k}}` : k} = ${String(M ** k).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`)}$ et $${k}! = ${String(fact(k)).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`)}$ ${k < p ? ';' : '.'}`).join('\n\n')}

Pour les $p$ plus petits, la constante est aussi supérieure à $1$ : elle ne diminue pas tant que $p \le ${M}$, puis elle diminue. Le premier entier qui convient est $p = ${p}$.

**Conséquence.** $E$ est complet et $T^{${p}}$ est contractante : $T$ a un unique point fixe, bien qu'elle ne soit pas contractante. C'est la solution de $f' = ${kl}f$, $f(0) = 1$, c'est-à-dire $f(x) = e^{${kl}x}$.`
    });
  };
  Object.assign(G, {
    'complement_L3-BAN'(tier) {
      return tire(tier, {
        1: [projectionConvexe, parallelogramme, rieszSuite],
        2: [projectionConstantes, contractionNorme, hypothesesPicard, serieNeumann],
        3: [parametreOperateur, projectionAffine, choisirTheoreme, jugerBan, manqueBan, ordreBanA, erreurBan],
        4: [equationIntegrale, distanceNoyau, itereeContractante, ordreBanB]
      });
    }
  });

  // ===================================================================== L3-CMP : compacité, connexité, théorème de Heine
  const valeursAdherence = () => {
    const cas = rnd(1, 3), a = rnd(2, 6), c = rnd(1, 5); let u, n, expl, m;
    if (cas === 1) { m = rnd(3, 9); u = r`u_n = ${a}\cos\left(\dfrac{n\pi}{${m}}\right) + \dfrac{${c}}{n + 1}`; n = m + 1; expl = r`$\cos\left(\dfrac{n\pi}{${m}}\right)$ est périodique, de période $${2 * m}$. Elle prend $${m + 1}$ valeurs distinctes pour $n = 0, 1, \dots, ${m}$, car $\cos$ est strictement décroissante sur $[0 ; \pi]$. Les rangs suivants redonnent les mêmes valeurs, puisque $\cos(2\pi - x) = \cos(x)$.`; }
    else if (cas === 2) { m = rnd(5, 13); n = Math.floor(m / 2) + 1; u = r`u_n = ${a}\cos\left(\dfrac{2n\pi}{${m}}\right) - \dfrac{${c}}{n + 1}`; expl = r`$\cos\left(\dfrac{2n\pi}{${m}}\right)$ est périodique, de période $${m}$. Les rangs $n$ et $${m} - n$ donnent la même valeur. Il reste $n = 0, 1, \dots, ${Math.floor(m / 2)}$, qui donnent $${n}$ valeurs distinctes, car $\cos$ est strictement décroissante sur $[0 ; \pi]$.`; }
    else { let p; do { m = rnd(4, 15); p = rnd(2, m - 1); } while (pgcd(p, m) === 1 && Math.random() < 0.7); const d = pgcd(p, m); n = m / d; u = r`u_n = ${a}e^{\frac{${2 * p}ni\pi}{${m}}} + \dfrac{${c}}{n + 1}`; expl = r`Le terme périodique ne dépend que de $${p}n$ modulo $${m}$. ${d === 1 ? r`Comme $${p}$ et $${m}$ sont premiers entre eux, $${p}n$ prend toutes les valeurs modulo $${m}$` : r`Le pgcd de $${p}$ et $${m}$ est $${d}$ : $${p}n$ prend $\dfrac{${m}}{${d}} = ${n}$ valeurs modulo $${m}$`}. On obtient $${n}$ valeurs distinctes.`; }
    return exo({
      title: 'Compter les valeurs d\'adhérence d\'une suite', skill: 'Déterminer les limites des suites extraites',
      statement: r`Soit, pour $n \in \mathbb{N}$, $${u}$.

**Combien la suite $(u_n)$ a-t-elle de valeurs d'adhérence ?**

*Une valeur d'adhérence est la limite d'une suite extraite.*`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Sépare un terme périodique et un terme qui tend vers $0$.`, hint2: 'Les valeurs d\'adhérence sont les valeurs distinctes du terme périodique : compte-les sur une période.',
      solution: r`$\dfrac{${c}}{n + 1} \to 0$ : ce terme ne change pas les limites des suites extraites. Les valeurs d'adhérence sont celles du terme périodique, dont chaque valeur est prise une infinité de fois.

${expl}

La suite est à valeurs dans un compact. Elle a **${n}** valeurs d'adhérence ; comme il y en a plus d'une, elle diverge.`
    });
  };

  const imageSegment = () => {
    let a, h, k, p, q; do { a = pick([-3, -2, -1, 1, 2, 3]); h = rnd(-3, 3); k = rnd(-6, 6); p = h - rnd(-1, 4); q = p + rnd(2, 5); } while (h - p === q - h);
    const f = (x) => a * (x - h) ** 2 + k, dedans = p < h && h < q, v = [f(p), f(q)].concat(dedans ? [k] : []), M = [Math.min(...v), Math.max(...v)], P = poly([a, -2 * a * h, a * h * h + k], 'x');
    return exo({
      title: 'Image d\'un segment par une fonction continue', skill: 'Combiner compacité et connexité',
      statement: r`Soit $f(x) = ${P}$ et $K = [${p} ; ${q}]$.

**L'image $f(K)$ est un segment $[m ; M]$. Lequel ?**

*Écrire le couple $(m ; M)$.*`,
      answer: rep(M), placeholder: '(m ; M)',
      hint1: r`Le minimum et le maximum sont atteints. En quels points de $K$ peuvent-ils l'être ?`, hint2: r`Compare $f(${p})$, $f(${q})$ et la valeur au point où $f'$ s'annule, si ce point est dans $K$.`,
      solution: r`$K$ est compact et connexe, et $f$ est continue : $f(K)$ est compact et connexe dans $\mathbb{R}$. C'est donc un segment $[m ; M]$, où $m$ et $M$ sont le minimum et le maximum de $f$ sur $K$.

$f'(x) = ${poly([2 * a, -2 * a * h], 'x')}$ s'annule en $${h}$, qui ${dedans ? 'est' : 'n\'est pas'} à l'intérieur de $K$.${dedans ? '' : r` La fonction $f$ est donc monotone sur $K$.`}

Valeurs à comparer : $f(${p}) = ${f(p)}$, $f(${q}) = ${f(q)}$${dedans ? r` et $f(${h}) = ${k}$` : ''}.

Donc $f(K) = [${M[0]} ; ${M[1]}]$.${dedans ? r` L'image n'est pas le segment d'extrémités $f(${p})$ et $f(${q})$ : $f$ n'est pas monotone sur $K$.` : ''}`
    });
  };

  const sousRecouvrement = () => {
    let N, I, G0;
    const glouton = () => { let c = 0; const out = []; while (c <= N) { const l = I.filter(([a, b]) => a < c && c < b).sort((x, y) => y[1] - x[1])[0]; if (!l) return null; out.push(l); c = l[1]; } return out; };
    do { N = rnd(6, 9); I = suite(1, 7).map(() => { const a = rnd(-2, N - 1); return [a, a + rnd(2, 4)]; }); G0 = glouton(); } while (!G0 || G0.length < 3 || new Set(I.map(String)).size < 7);
    const nom = (l) => r`U_${I.indexOf(l) + 1}`;
    return exo({
      title: 'Extraire un sous-recouvrement fini le plus petit possible', skill: 'Appliquer la propriété de Borel-Lebesgue',
      statement: r`Le segment $K = [0 ; ${N}]$ est recouvert par les intervalles ouverts :

${I.map(([a, b], i) => r`$U_${i + 1} = ]${a} ; ${b}[$`).join(', ')}.

**Quel est le plus petit nombre de ces intervalles qui suffisent à recouvrir $K$ ?**`,
      answer: String(G0.length), placeholder: 'Un entier',
      hint1: r`Pars de $0$ : parmi les intervalles qui contiennent $0$, lequel va le plus loin ?`, hint2: r`L'extrémité droite d'un intervalle ouvert ne lui appartient pas : il faut un autre intervalle qui la contient. Recommence à partir d'elle.`,
      solution: r`On avance de gauche à droite. À chaque étape, on prend l'intervalle qui contient le premier point non recouvert et qui va le plus loin.

${G0.map((l, i) => r`• Premier point à recouvrir : $${i ? G0[i - 1][1] : 0}$. On prend $${nom(l)} = ]${l[0]} ; ${l[1]}[$.`).join('\n\n')}

Comme $${G0[G0.length - 1][1]} > ${N}$, tout $K$ est recouvert par $${G0.length}$ intervalles.

**On ne peut pas faire mieux.** À chaque étape, aucun autre choix ne va plus loin : avec moins d'intervalles, on ne dépasse pas $${G0[G0.length - 2][1]}$.`
    });
  };

  const complementCercles = () => {
    let C, V, comp0;
    const ecart = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
    const secants = (a, b) => { const d = ecart(a, b); return d < a[2] + b[2] && d > Math.abs(a[2] - b[2]); };
    const points = (a, b) => { const d = ecart(a, b), t = (a[2] ** 2 - b[2] ** 2 + d * d) / (2 * d), h = Math.sqrt(a[2] ** 2 - t * t), ux = (b[0] - a[0]) / d, uy = (b[1] - a[1]) / d; return [1, -1].map((s) => [a[0] + t * ux - s * h * uy, a[1] + t * uy + s * h * ux]); };
    const ok = () => { for (let i = 0; i < C.length; i++) for (let j = 0; j < i; j++) { const d = ecart(C[i], C[j]); if (d < 0.5 && C[i][2] === C[j][2]) return false; if (Math.abs(d - C[i][2] - C[j][2]) < 0.45 || Math.abs(d - Math.abs(C[i][2] - C[j][2])) < 0.45) return false; if (secants(C[i], C[j])) for (const p of points(C[i], C[j])) for (let k = 0; k < C.length; k++) if (k !== i && k !== j && Math.abs(ecart(p, C[k]) - C[k][2]) < 0.4) return false; } return true; };
    do { C = suite(1, rnd(3, 4)).map(() => { const R = rnd(1, 3); return [rnd(-6 + R, 6 - R), rnd(-4 + R, 4 - R), R]; }); } while (!ok() || !C.some((a, i) => C.some((b, j) => j < i && secants(a, b))));
    V = 0; const pere = C.map((_, i) => i), rac = (i) => (pere[i] === i ? i : rac(pere[i])); C.forEach((a, i) => C.forEach((b, j) => { if (j < i && secants(a, b)) { V += 2; pere[rac(i)] = rac(j); } }));
    comp0 = C.filter((_, i) => rac(i) === i).length; const F = V + comp0 + 1, p = plan(-7, 7, -5, 5, 24);
    const label = `${C.length} cercles dans un repère : ${C.map(([x, y, R], i) => `C${i + 1} de centre (${x} ; ${y}) et de rayon ${R}`).join(', ')}.`;
    return exo({
      title: 'Composantes connexes du plan privé de cercles', skill: 'Compter des composantes connexes sur une figure',
      statement: r`Soit $A$ le plan $\mathbb{R}^2$ privé des $${C.length}$ cercles de la figure.${svg(p.w, p.h, label, p.body + C.map(([x, y, R], i) => cercle(p.X(x), p.Y(y), 24 * R, { c: i % 2 ? RED : BLUE })).join(''))}**Combien $A$ a-t-il de composantes connexes ?**`,
      answer: String(F), placeholder: 'Un entier',
      hint1: r`Les composantes connexes de $A$ sont les régions du plan délimitées par les cercles. N'oublie pas la région non bornée.`, hint2: 'Parcours la figure région par région, y compris les petites. Deux cercles sécants délimitent quatre régions.',
      solution: r`$A$ est ouvert, donc ses composantes connexes sont connexes par arcs : deux points sont dans la même composante si un chemin les joint sans couper de cercle. Ce sont les régions de la figure.

**Comptage.** Les cercles se coupent en $${V}$ point${s_(V)}, et leur réunion est formée de $${comp0}$ morceau${comp0 > 1 ? 'x' : ''} d'un seul tenant. On trouve $${F}$ régions, dont une seule est non bornée.

**Contrôle par la formule d'Euler.** Le nombre de régions est (points d'intersection) + (morceaux de la réunion) + $1$, soit $${V} + ${comp0} + 1 = ${F}$.${comp0 > 1 ? '\n\nUn cercle qui n\'en coupe aucun autre ajoute une seule région : il sépare son intérieur de la région qui le contient.' : ''}`
    });
  };

  const retirerPoint = () => {
    const longs = melange([[5, 0], [4, 3], [3, 4], [0, 5], [-3, 4], [-4, 3], [-5, 0], [-4, -3], [-3, -4], [0, -5], [3, -4], [4, -3]]), dir = [], ang = (a, b) => { const d = Math.abs(Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); return Math.min(d, 2 * Math.PI - d); };
    const nl = rnd(1, 3), nc = rnd(1, 4); for (const v of longs) { if (dir.length === nl + nc) break; if (dir.every((w) => ang(v, w) > 0.6)) dir.push(v); }
    const L0 = dir.slice(0, nl), S = dir.slice(nl).map(([x, y]) => (x % 5 === 0 && y % 5 === 0 ? [x * 3 / 5, y * 3 / 5] : [x / 2, y / 2])), n = 1 + S.length, p = plan(-6, 6, -6, 6, 22);
    const nb = (v) => String(v).replace('.', ',').replace('-', '−'), pt = ([x, y]) => `(${nb(x)} ; ${nb(y)})`;
    const label = `Cercle de centre O(0 ; 0) et de rayon 5. Segments d'extrémité O : ${dir.length} segments, vers les points ${L0.concat(S).map(pt).join(', ')}.`;
    return exo({
      title: 'Retirer un point pour distinguer des espaces', skill: 'Compter les composantes connexes après avoir retiré un point',
      statement: r`$E$ est la réunion d'un cercle de centre $O$ et de rayon $5$, et de $${dir.length}$ segments d'extrémité $O$. Certains rejoignent le cercle, d'autres s'arrêtent avant.${svg(p.w, p.h, label, p.body + cercle(p.X(0), p.Y(0), 110) + dir.map((_, i) => { const e = i < nl ? L0[i] : S[i - nl]; return L(p.X(0), p.Y(0), p.X(e[0]), p.Y(e[1]), { c: BLUE, w: 3 }); }).join('') + `<circle cx="${p.X(0)}" cy="${p.Y(0)}" r="4.5" fill="${RED}"/>` + T(p.X(0) - 13, p.Y(0) + 17, 'O', { c: RED }))}**Combien $E \setminus \{O\}$ a-t-il de composantes connexes ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Une fois $O$ retiré, quels segments restent reliés entre eux ? Par où passe-t-on ?`, hint2: 'Tous les segments qui atteignent le cercle sont dans la même composante que lui. Chacun des autres est isolé.',
      solution: r`On retire $O$. Chaque segment devient un intervalle semi-ouvert, connexe.

• ${nl > 1 ? r`Les $${nl}$ segments qui atteignent le cercle sont reliés` : r`Le segment qui atteint le cercle est relié`} à ce cercle : ils forment avec lui **une** composante.

• ${S.length > 1 ? r`Les $${S.length}$ segments qui s'arrêtent avant le cercle ne touchent plus rien : ils donnent $${S.length}$ composantes.` : r`Le segment qui s'arrête avant le cercle ne touche plus rien : il donne $1$ composante.`}

Le total est $1 + ${S.length} = ${n}$.

**Conséquence.** Un cercle privé d'un point reste connexe. Donc $E$, qui se coupe en $${n}$ morceaux quand on retire $O$, n'est pas homéomorphe à un cercle.`
    });
  };

  const CPT_VRAI = () => { const a = rnd(2, 6), b = rnd(2, 5); return [
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 + ${b}y^2 \le ${a}\}$`, true, r`Fermé, et borné car $x^2 \le ${a}$ et $y^2 \le ${ff(a, b)}$.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid |x| + |y| = ${a}\}$`, true, r`C'est la sphère de rayon $${a}$ pour $\|\cdot\|_1$ : fermée et bornée.`),
    propo(r`$\left\{\dfrac{${a}}{n} \mid n \ge 1\right\} \cup \{0\}$`, true, r`Borné, et fermé : on a ajouté la seule limite qui manquait.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x \ge 0,\ y \ge 0,\ ${b}x + y \le ${a}\}$`, true, r`C'est un triangle, avec ses côtés : fermé et borné.`),
    propo(r`$\{x \in \mathbb{Z} \mid x^2 \le ${a * 10}\}$`, true, r`C'est un ensemble fini, donc compact.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^4 + y^4 = ${a}\}$`, true, r`Fermé, comme image réciproque de $\{${a}\}$ par une fonction continue, et borné, car $x^4 \le ${a}$ et $y^4 \le ${a}$.`)
  ]; }, CPT_FAUX = () => { const a = rnd(2, 6), b = rnd(2, 5); return [
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid xy = ${a}\}$`, false, r`Fermé, mais non borné : il contient $\left(n ; \dfrac{${a}}{n}\right)$ pour tout $n \ge 1$.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 + y^2 < ${a}\}$`, false, r`Borné, mais non fermé : il ne contient pas les points du cercle, qui sont des limites de points du disque.`),
    propo(r`$\left\{\dfrac{${a}}{n} \mid n \ge 1\right\}$`, false, r`Non fermé : la limite $0$ n'y est pas.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x \ge 0,\ ${b}x + y \le ${a}\}$`, false, r`Non borné : il contient $(0 ; -n)$ pour tout $n \in \mathbb{N}$.`),
    propo(r`$\{x \in \mathbb{Q} \mid 0 \le x \le ${a}\}$`, false, r`Non fermé dans $\mathbb{R}$ : une suite de rationnels peut tendre vers $\sqrt{2}$, qui est dans $[0 ; ${a}]$ mais pas dans $\mathbb{Q}$.`),
    propo(r`$\{(x ; y) \in \mathbb{R}^2 \mid x^2 - y^2 = ${a}\}$`, false, r`Fermé, mais non borné : il contient $\left(\sqrt{n^2 + ${a}} ; n\right)$ pour tout $n$.`)
  ]; };
  const compactsParmi = () => juger({
    titre: 'Reconnaître les parties compactes', competence: 'Utiliser le critère « fermé et borné »', sujet: r`Les propositions justes sont les parties **compactes** de $\mathbb{R}$ ou de $\mathbb{R}^2$.`, vrai: CPT_VRAI(), faux: CPT_FAUX(),
    indice: 'En dimension finie, deux points à vérifier. Lesquels ?', indice2: 'Pour « fermé », cherche une suite de la partie dont la limite sort de la partie. Pour « borné », cherche des points de plus en plus loin.'
  });

  const UC_VRAI = () => { const k = rnd(2, 6); return [
    propo(r`$f(x) = \sqrt{x}$ sur $[0 ; +\infty[$`, true, r`$|\sqrt{x} - \sqrt{y}| \le \sqrt{|x - y|}$. Elle n'est pourtant pas lipschitzienne.`),
    propo(r`$f(x) = \sin(${k}x)$ sur $\mathbb{R}$`, true, r`$|f'| \le ${k}$ : $f$ est $${k}$-lipschitzienne.`),
    propo(r`$f(x) = \dfrac{${k}}{x}$ sur $[1 ; +\infty[$`, true, r`$|f'(x)| = \dfrac{${k}}{x^2} \le ${k}$ : $f$ est lipschitzienne sur cet intervalle.`),
    propo(r`$f(x) = \ln(x)$ sur $[1 ; +\infty[$`, true, r`$0 < f'(x) \le 1$ : $f$ est $1$-lipschitzienne.`),
    propo(r`$f(x) = x\ln(x)$ sur $]0 ; 1]$`, true, r`$f(x) \to 0$ quand $x \to 0$ : $f$ se prolonge en une fonction continue sur le compact $[0 ; 1]$, et Heine s'applique.`),
    propo(r`$f(x) = \dfrac{1}{1 + x^2}$ sur $\mathbb{R}$`, true, r`Elle est continue et a des limites finies en $\pm\infty$. On peut aussi borner sa dérivée.`)
  ]; }, UC_FAUX = () => { const k = rnd(2, 6); return [
    propo(r`$f(x) = ${k}x^2$ sur $\mathbb{R}$`, false, r`Avec $x_n = n$ et $y_n = n + \dfrac{1}{n}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = ${2 * k} + \dfrac{${k}}{n^2} \to ${2 * k}$.`),
    propo(r`$f(x) = \cos(x^2)$ sur $\mathbb{R}$`, false, r`Avec $x_n = \sqrt{2n\pi}$ et $y_n = \sqrt{2n\pi + \pi}$, l'écart tend vers $0$, mais $f(x_n) - f(y_n) = 2$.`),
    propo(r`$f(x) = \dfrac{${k}}{x}$ sur $]0 ; 1]$`, false, r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{n + 1}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = ${k}$.`),
    propo(r`$f(x) = \ln(x)$ sur $]0 ; 1]$`, false, r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{2n}$, l'écart tend vers $0$, mais $f(x_n) - f(y_n) = \ln(2)$.`),
    propo(r`$f(x) = \sin\left(\dfrac{1}{x}\right)$ sur $]0 ; 1]$`, false, r`Si elle était uniformément continue, elle aurait une limite finie en $0$. Or elle prend les valeurs $1$ et $-1$ aussi près de $0$ que l'on veut.`),
    propo(r`$f(x) = x\sin(x)$ sur $\mathbb{R}$`, false, r`Avec $x_n = 2n\pi$ et $y_n = 2n\pi + \dfrac{1}{n}$, l'écart tend vers $0$, mais $f(y_n) - f(x_n) = \left(2n\pi + \dfrac{1}{n}\right)\sin\left(\dfrac{1}{n}\right) \to 2\pi$.`)
  ]; };
  const uniformementContinue = () => juger({
    titre: 'Uniformément continue ou non', competence: 'Démontrer ou réfuter une continuité uniforme', sujet: r`Les propositions justes sont celles où $f$ est **uniformément continue** sur l'intervalle indiqué.`, vrai: UC_VRAI(), faux: UC_FAUX(),
    indice: 'Trois outils pour dire oui : une dérivée bornée, le théorème de Heine sur un compact, ou des limites finies aux bords.', indice2: r`Pour dire non, cherche $x_n$ et $y_n$ avec $x_n - y_n \to 0$, et $f(x_n) - f(y_n)$ qui ne tend pas vers $0$.`
  });

  const MATC_VRAI = [
    propo(r`$\text{O}_n(\mathbb{R}) = \{A \mid {}^tAA = I_n\}$`, true, r`Fermé, et borné car les colonnes de $A$ sont de norme $1$.`),
    propo(r`L'ensemble des matrices à coefficients positifs dont chaque ligne a pour somme $1$.`, true, r`Ces conditions sont fermées, et tous les coefficients sont dans $[0 ; 1]$.`),
    propo(r`$\{A \mid \text{tr}({}^tAA) \le 1 \text{ et } \det(A) = 0\}$`, true, r`$\text{tr}({}^tAA)$ est la somme des carrés des coefficients : l'ensemble est borné. Il est fermé, car la trace et le déterminant sont continus.`),
    propo(r`L'ensemble des matrices de projections orthogonales.`, true, r`Elles vérifient ${''}$A^2 = A$ et ${''}${'$'}{}^tA = A$, conditions fermées, et leur norme subordonnée à la norme euclidienne est au plus $1$.`),
    propo(r`L'ensemble des matrices symétriques dont les valeurs propres sont dans $[0 ; 1]$.`, true, r`Ce sont les matrices symétriques avec $0 \le {}^tXAX \le {}^tXX$ pour tout $X$ : conditions fermées, et la norme est au plus $1$.`)
  ], MATC_FAUX = [
    propo(r`$\text{SL}_n(\mathbb{R}) = \{A \mid \det(A) = 1\}$`, false, r`Fermé, mais non borné : penser à $I_n$ où l'on place un coefficient $k$ quelconque hors de la diagonale.`),
    propo(r`$\text{GL}_n(\mathbb{R})$`, false, r`Non fermé, car $\dfrac{1}{k}I_n \to 0$, et non borné.`),
    propo(r`L'ensemble des matrices nilpotentes.`, false, r`Fermé ($A^n = 0$), mais non borné : si $A$ est nilpotente et non nulle, tous ses multiples $kA$ sont nilpotents.`),
    propo(r`$\{A \mid A^2 = I_n\}$`, false, r`Non borné : en dimension $2$, $${mat([['1', 'k'], ['0', '-1']])}$ convient pour tout $k$. En dimension plus grande, on complète avec des $1$ sur la diagonale.`),
    propo(r`$\{A \mid \text{tr}({}^tAA) \le 1 \text{ et } A \neq 0\}$`, false, r`Non fermé : si $A$ est dans l'ensemble, $\dfrac{1}{k}A$ aussi, et cette suite tend vers $0$.`)
  ];
  const compactsMatrices = () => juger({
    titre: 'Compacts dans un espace de matrices', competence: 'Étudier la compacité dans un espace de matrices', sujet: r`$n \ge 2$ et toutes les matrices sont dans $\mathcal{M}_n(\mathbb{R})$, muni d'une norme quelconque. Les propositions justes sont les parties **compactes**.`, vrai: MATC_VRAI, faux: MATC_FAUX,
    indice: r`$\mathcal{M}_n(\mathbb{R})$ est de dimension finie : quel critère peut-on utiliser ?`, indice2: 'La partie est-elle définie par des égalités ou des inégalités larges entre fonctions continues ? Les coefficients sont-ils bornés ?'
  });

  const CMP_VRAI = [
    propo(r`Une réunion finie de compacts est compacte.`, true, r`Une suite de la réunion a une infinité de termes dans l'un des compacts : on extrait dans celui-là.`),
    propo(r`Une partie fermée d'un compact est compacte.`, true, r`Une suite du fermé a une suite extraite qui converge dans le compact, et la limite reste dans le fermé.`),
    propo(r`Si $K$ est compact et $f : K \to F$ est continue et bijective, alors $f^{-1}$ est continue.`, true, r`$f$ envoie un fermé de $K$, qui est compact, sur un compact, donc sur un fermé.`),
    propo(r`Si $K$ est compact et $f : K \to ]0 ; +\infty[$ est continue, alors il existe $m > 0$ tel que $f \ge m$ sur $K$.`, true, r`$f$ atteint son minimum en un point de $K$, et sa valeur y est strictement positive.`),
    propo(r`Une fonction continue sur un connexe et à valeurs dans $\mathbb{Z}$ est constante.`, true, r`Son image est un intervalle contenu dans $\mathbb{Z}$ : elle est réduite à un point.`),
    propo(r`$\mathbb{R}^2$ privé d'une partie finie est connexe.`, true, r`Entre deux points, une infinité de chemins ne se rencontrent qu'aux extrémités : l'un d'eux évite la partie finie.`)
  ], CMP_FAUX = [
    propo(r`Toute partie fermée et bornée d'un espace métrique complet est compacte.`, false, r`La boule unité fermée de $\ell^2$ ne l'est pas : la suite $(e_n)$ des vecteurs de base vérifie $\|e_p - e_q\| = \sqrt{2}$ pour $p \neq q$.`),
    propo(r`L'image réciproque d'un compact par une fonction continue est compacte.`, false, r`Avec $f(x) = \sin(x)$ sur $\mathbb{R}$, $f^{-1}([-1 ; 1]) = \mathbb{R}$.`),
    propo(r`L'intersection de deux connexes de $\mathbb{R}^2$ est connexe.`, false, r`Un cercle et une droite sécante ont deux points communs isolés.`),
    propo(r`Tout espace connexe est connexe par arcs.`, false, r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est un contre-exemple.`),
    propo(r`L'image d'un fermé de $\mathbb{R}$ par une fonction continue est fermée.`, false, r`$\exp(\mathbb{R}) = ]0 ; +\infty[$. C'est vrai si le fermé est aussi borné, donc compact.`),
    propo(r`Si $A$ et $B$ sont deux fermés disjoints non vides de $\mathbb{R}^2$, alors $d(A, B) > 0$.`, false, r`L'axe des abscisses et la courbe de l'exponentielle sont fermés et disjoints, à distance $0$. C'est vrai si l'un des deux est compact.`)
  ];
  const jugerCmp = () => juger({
    titre: 'Compact, connexe : juger des affirmations', competence: 'Manier la compacité et la connexité', sujet: 'Les espaces sont métriques et les compacts considérés ne sont pas vides.', vrai: CMP_VRAI, faux: CMP_FAUX,
    indice: r`Teste chaque affirmation dans $\mathbb{R}$, avec $\sin$, $\exp$ et des intervalles, puis dans $\ell^2$.`, indice2: 'L\'image d\'un compact est compacte, l\'image d\'un connexe est connexe. Pour les images réciproques et les intersections, méfie-toi.'
  });

  const CMP_MANQUE = [
    { s: r`$f : E \to \mathbb{R}$ est continue sur l'espace métrique non vide $E$.`, c: r`$f$ atteint son maximum.`, h: [r`$E$ est compact.`, r`$E$ est complet.`, r`$E$ est connexe.`, r`$f$ est bornée.`],
      f: [
        r`$\mathbb{R}$ est complet, et $\arctan$ y est continue sans atteindre $\frac{\pi}{2}$.`,
        r`$\mathbb{R}$ est connexe, et $\arctan$ y est continue sans atteindre $\frac{\pi}{2}$.`,
        r`$\arctan$ est bornée sur $\mathbb{R}$ : sa borne supérieure $\frac{\pi}{2}$ existe, mais elle n'est pas atteinte.`
      ],
      p: r`C'est le théorème des bornes atteintes. Sur $E = \mathbb{R}$, complet et connexe, $f(x) = \arctan(x)$ est bornée, mais n'atteint pas la borne $\dfrac{\pi}{2}$.` },
    { s: r`$f : E \to F$ est continue entre deux espaces métriques.`, c: r`$f$ est uniformément continue.`, h: [r`$E$ est compact.`, r`$f$ est bornée.`, r`$F$ est compact.`, r`$E$ est complet.`],
      f: [
        r`$x \mapsto \sin(x^2)$ est bornée sur $\mathbb{R}$, mais elle oscille de plus en plus vite.`,
        r`$x \mapsto \sin(x^2)$ va de $\mathbb{R}$ dans le compact $[-1 ; 1]$, mais elle oscille de plus en plus vite. Regarde l'autre espace.`,
        r`$\mathbb{R}$ est complet, et $x \mapsto \sin(x^2)$ y oscille de plus en plus vite : elle n'est pas uniformément continue.`
      ],
      p: r`C'est le théorème de Heine. $f(x) = \sin(x^2)$ de $\mathbb{R}$, complet, dans le compact $[-1 ; 1]$ est bornée, mais n'est pas uniformément continue.` },
    { s: r`$f : E \to \mathbb{R}$ est continue et prend une valeur négative et une valeur positive.`, c: r`$f$ s'annule sur $E$.`, h: [r`$E$ est connexe.`, r`$E$ est compact.`, r`$f$ est bornée.`, r`$E$ est complet.`],
      f: [
        r`$[-2 ; -1] \cup [1 ; 2]$ est compact, et $f(x) = x$ n'y prend jamais la valeur $0$.`,
        r`$f(x) = x$ est bornée sur $[-2 ; -1] \cup [1 ; 2]$ et n'y prend jamais la valeur $0$.`,
        r`$[-2 ; -1] \cup [1 ; 2]$ est complet, et $f(x) = x$ n'y prend jamais la valeur $0$.`
      ],
      p: r`L'image d'un connexe est un intervalle. Sur $E = [-2 ; -1] \cup [1 ; 2]$, compact, donc complet, $f(x) = x$ est bornée et ne s'annule pas.` },
    { s: r`$F$ est une partie fermée et bornée d'un espace normé $E$.`, c: r`$F$ est compacte.`, h: [r`$E$ est de dimension finie.`, r`$E$ est complet.`, r`$F$ est convexe.`, r`$F$ est connexe.`],
      f: [
        r`$\ell^2$ est complet, mais sa boule unité fermée n'est pas compacte : les vecteurs $e_n$ restent à distance $\sqrt{2}$ les uns des autres.`,
        r`La boule unité fermée de $\ell^2$ est convexe, mais les vecteurs $e_n$ y restent à distance $\sqrt{2}$ les uns des autres.`,
        r`La boule unité fermée de $\ell^2$ est connexe, mais les vecteurs $e_n$ y restent à distance $\sqrt{2}$ les uns des autres.`
      ],
      p: r`Dans $\ell^2$, espace complet, la boule unité fermée est fermée, bornée, convexe et connexe, mais elle n'est pas compacte.` },
    { s: r`$f : E \to F$ est continue et bijective entre deux espaces métriques.`, c: r`$f$ est un homéomorphisme.`, h: [r`$E$ est compact.`, r`$F$ est compact.`, r`$F$ est complet.`, r`$E$ est connexe.`],
      f: [
        r`Le cercle est compact, et $t \mapsto (\cos(t) ; \sin(t))$ de $[0 ; 2\pi[$ dans le cercle est bijective, mais sa réciproque a un saut. Regarde l'autre espace.`,
        r`Le cercle est complet, et $t \mapsto (\cos(t) ; \sin(t))$ de $[0 ; 2\pi[$ dans le cercle est bijective, mais sa réciproque a un saut.`,
        r`$[0 ; 2\pi[$ est connexe, et $t \mapsto (\cos(t) ; \sin(t))$ est une bijection sur le cercle dont la réciproque a un saut.`
      ],
      p: r`$f(t) = (\cos(t) ; \sin(t))$ va de $[0 ; 2\pi[$, connexe, dans le cercle, compact et complet. Elle est continue et bijective, mais $f^{-1}$ n'est pas continue en $(1 ; 0)$.` },
    { s: r`$A$ est une partie connexe d'un espace normé $E$.`, c: r`$A$ est connexe par arcs.`, h: [r`$A$ est ouverte.`, r`$A$ est fermée.`, r`$A$ est bornée.`, r`$E$ est de dimension finie.`],
      f: [
        r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe et fermée, mais pas connexe par arcs.`,
        r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe et bornée, mais pas connexe par arcs.`,
        r`Même dans $\mathbb{R}^2$, une partie connexe peut ne pas être connexe par arcs : pense au graphe de $\sin\left(\frac{1}{x}\right)$ et à son adhérence.`
      ],
      p: r`L'adhérence du graphe de $\sin\left(\frac{1}{x}\right)$ sur $]0 ; 1]$ est connexe, fermée et bornée dans $\mathbb{R}^2$. Elle n'est pas connexe par arcs.` },
    { s: r`$(K_n)$ est une suite décroissante de parties fermées et non vides d'un espace métrique $E$.`, c: r`$\bigcap_n K_n$ n'est pas vide.`, h: [r`$K_0$ est compacte.`, r`$K_0$ est bornée.`, r`Les $K_n$ sont connexes.`, r`$E$ est complet.`],
      f: [
        r`Dans $E = {]0 ; 1]}$, les ensembles $\left]0 ; \frac{1}{n + 1}\right]$ sont fermés et bornés, et leur intersection est vide.`,
        r`Les intervalles $[n ; +\infty[$ sont fermés et connexes, et leur intersection est vide.`,
        r`$\mathbb{R}$ est complet, mais les fermés $[n ; +\infty[$ ont une intersection vide : ils s'échappent à l'infini.`
      ],
      p: r`On choisit $x_n \in K_n$ et l'on extrait une suite qui converge. Dans $\mathbb{R}$, complet, $K_n = [n ; +\infty[$ donne une intersection vide, avec des connexes. Dans $E = ]0 ; 1]$, borné, $K_n = \left]0 ; \frac{1}{n + 1}\right]$ aussi.` }
  ];
  const manqueCmp = () => manque(CMP_MANQUE, 'Quel grand théorème donne cette conclusion ? Récite ses hypothèses.', r`Pour éliminer une hypothèse, cherche un contre-exemple simple qui la vérifie : $\mathbb{R}$, un intervalle, une réunion de deux intervalles, la boule unité de $\ell^2$.`);

  const ordreCmpA = () => pick([
    () => preuve('l\'image continue d\'un compact est compacte', r`Soit $K$ compact et $f : K \to F$ continue. On veut démontrer que $f(K)$ est compact.`, [
      r`Soit $(y_n)$ une suite de $f(K)$. Pour chaque $n$, on choisit $x_n \in K$ tel que $f(x_n) = y_n$.`,
      r`Cette suite $(x_n)$ est dans le compact $K$ : elle a une suite extraite $(x_{\varphi(n)})$ qui converge vers un $x \in K$.`,
      r`$f$ est continue en ce point $x$, donc $f(x_{\varphi(n)}) \to f(x)$.`,
      r`Cela s'écrit $y_{\varphi(n)} \to f(x)$, avec $f(x) \in f(K)$ : toute suite de $f(K)$ a une suite extraite convergente dans $f(K)$.`
    ], r`On remonte la suite dans $K$, on extrait, puis on redescend par $f$.`),
    () => preuve('l\'image continue d\'un connexe est connexe', r`Soit $E$ connexe et $f : E \to F$ continue. On veut démontrer que $f(E)$ est connexe.`, [
      r`Soit $g : f(E) \to \{0, 1\}$ une fonction continue. Il s'agit de montrer qu'elle est constante.`,
      r`On la compose avec $f$ : $g \circ f$ est continue de $E$ dans $\{0, 1\}$.`,
      r`$E$ est connexe, donc cette fonction composée est constante, égale à un nombre $c$.`,
      r`Tout $y \in f(E)$ s'écrit $f(x)$, donc $g(y) = (g \circ f)(x) = c$ : $g$ est constante.`
    ], r`Tester la connexité avec des fonctions à valeurs dans $\{0, 1\}$ donne les preuves les plus courtes.`),
    () => preuve('une fonction continue sur un compact atteint son maximum', r`Soit $K$ un compact non vide et $f : K \to \mathbb{R}$ continue. On veut démontrer que $f$ atteint son maximum. On note $M \in \mathbb{R} \cup \{+\infty\}$ la borne supérieure de $f$ sur $K$.`, [
      r`Par définition de $M$, il existe une suite $(x_n)$ de $K$ telle que $f(x_n) \to M$.`,
      r`On extrait de $(x_n)$ une suite $(x_{\varphi(n)})$ qui converge vers un point $a \in K$.`,
      r`Par continuité en ce point $a$, $f(x_{\varphi(n)}) \to f(a)$.`,
      r`Cette même suite $(f(x_{\varphi(n)}))$ tend aussi vers $M$, comme suite extraite de $(f(x_n))$.`,
      r`Par unicité de la limite, $M = f(a)$ : la borne supérieure est finie et elle est atteinte.`
    ], r`La compacité fournit le point $a$, la continuité donne sa valeur.`),
    () => preuve('connexe par arcs entraîne connexe', r`Soit $E$ un espace connexe par arcs. On veut démontrer que $E$ est connexe.`, [
      r`Soit $f : E \to \{0, 1\}$ continue, et $x, y$ deux points quelconques de $E$.`,
      r`Il existe un chemin continu $\gamma : [0 ; 1] \to E$ qui joint ces deux points : $\gamma(0) = x$ et $\gamma(1) = y$.`,
      r`La fonction $f \circ \gamma$ est continue sur $[0 ; 1]$, qui est connexe, et à valeurs dans $\{0, 1\}$ : elle est constante.`,
      r`On compare ses valeurs en $0$ et en $1$ : $f(x) = f(y)$. Donc $f$ est constante, et $E$ est connexe.`
    ], r`La réciproque est fausse en général, mais vraie pour les ouverts d'un espace normé.`)
  ])();
  const ordreCmpB = () => pick([
    () => preuve('théorème de Heine', r`Soit $K$ compact et $f : K \to F$ continue. On veut démontrer que $f$ est uniformément continue.`, [
      r`On suppose que non : il existe $\varepsilon > 0$ et deux suites $(x_n)$, $(y_n)$ de $K$ telles que $d(x_n, y_n) \to 0$ et $d(f(x_n), f(y_n)) \ge \varepsilon$ pour tout $n$.`,
      r`$K$ est compact : on extrait de la première suite une suite $(x_{\varphi(n)})$ qui converge vers un $a \in K$.`,
      r`Comme $d(x_{\varphi(n)}, y_{\varphi(n)}) \to 0$, la suite $(y_{\varphi(n)})$ converge vers le même point $a$.`,
      r`$f$ est continue en $a$ : les deux suites $(f(x_{\varphi(n)}))$ et $(f(y_{\varphi(n)}))$ tendent vers $f(a)$.`,
      r`Leur distance tend donc vers $0$, alors qu'elle est toujours supérieure ou égale à $\varepsilon$ : contradiction.`
    ], r`La compacité remplace deux suites qui se rapprochent par deux suites de même limite.`),
    () => preuve('l\'adhérence d\'un connexe est connexe', r`Soit $A$ une partie connexe de $E$. On veut démontrer que $\overline{A}$ est connexe.`, [
      r`Soit $f : \overline{A} \to \{0, 1\}$ une fonction continue.`,
      r`Restreinte à $A$, elle est encore continue. Comme $A$ est connexe, elle y est constante, égale à $c$.`,
      r`Soit maintenant $b \in \overline{A}$ : il existe une suite $(a_n)$ de $A$ qui tend vers $b$.`,
      r`Pour tout $n$, $f(a_n) = c$, et $f(a_n) \to f(b)$ par continuité en $b$. Donc $f(b) = c$.`,
      r`Cela vaut pour tout $b \in \overline{A}$ : $f$ est constante, donc $\overline{A}$ est connexe.`
    ], r`Une fonction continue est déterminée par ses valeurs sur une partie dense.`),
    () => preuve('existence d\'un minimum sans compacité', r`Soit $f : \mathbb{R}^n \to \mathbb{R}$ continue telle que $f(x) \to +\infty$ quand $\|x\| \to +\infty$. On veut démontrer que $f$ atteint son minimum.`, [
      r`Par hypothèse, il existe $R > 0$ tel que $f(x) > f(0)$ dès que $\|x\| > R$.`,
      r`Pour ce $R$, la boule fermée $B$ de centre $0$ et de rayon $R$ est fermée et bornée dans $\mathbb{R}^n$ : elle est compacte.`,
      r`$f$ est continue sur ce compact non vide : elle y atteint un minimum en un point $x_0$. En particulier, $f(x_0) \le f(0)$, car $0 \in B$.`,
      r`Hors de $B$, on a donc $f(x) > f(0) \ge f(x_0)$.`,
      r`Dans $B$ comme en dehors, $f(x) \ge f(x_0)$ : c'est le minimum de $f$ sur $\mathbb{R}^n$.`
    ], r`On se ramène à un compact en écartant les points lointains, qui donnent de trop grandes valeurs.`),
    () => preuve('compacts emboîtés', r`Soit $(K_n)$ une suite décroissante de compacts non vides. On veut démontrer que leur intersection n'est pas vide.`, [
      r`Pour chaque $n$, on choisit $x_n \in K_n$. Par décroissance, toute la suite $(x_n)$ est dans $K_0$.`,
      r`$K_0$ est compact : il existe une suite extraite $(x_{\varphi(n)})$ qui converge vers un $a \in K_0$.`,
      r`On fixe un entier $p$. Dès que $\varphi(n) \ge p$, le terme $x_{\varphi(n)}$ de cette suite extraite est dans $K_{\varphi(n)} \subset K_p$.`,
      r`$K_p$ est fermé, donc la limite $a$ est dans $K_p$.`,
      r`Comme $p$ est quelconque, $a$ est dans tous les $K_p$ : l'intersection contient $a$.`
    ], r`Le résultat est faux pour des fermés seulement : $[n ; +\infty[$ donne une intersection vide.`)
  ])();

  const CMP_ERREURS = [
    { intro: r`Dans $E = \mathcal{C}([0 ; 1])$ muni de $\|\cdot\|_\infty$, un étudiant étudie la boule unité fermée $B$ et les fonctions $f_n(x) = x^n$.`,
      l: [r`$B$ est une partie fermée et bornée de $E$.`, r`$B$ est donc une partie compacte de $E$.`, r`Une suite extraite de $(f_n)$ converge donc uniformément vers une fonction de $B$.`],
      f: 2, p: r`« Fermé et borné entraîne compact » est vrai en dimension **finie**. $E$ est de dimension infinie.`, c: r`La limite simple de $(f_n)$ n'est pas continue en $1$ : aucune suite extraite ne converge uniformément. $B$ n'est pas compacte.`,
      i: r`Quelle est la limite simple de $(f_n)$ ?`, i2: r`Dans quels espaces normés les parties compactes sont-elles les parties fermées et bornées ?` },
    { intro: r`Un étudiant étudie $f(x) = \dfrac{1}{x}$ sur $I = {]0 ; 1]}$.`,
      l: [r`$f$ est continue sur $I$.`, r`$I$ est un intervalle borné, donc $f$ est uniformément continue sur $I$ d'après le théorème de Heine.`, r`Il existe donc $\delta > 0$ tel que $|f(x) - f(y)| \le \dfrac{1}{2}$ dès que $|x - y| \le \delta$.`],
      f: 2, p: r`Le théorème de Heine demande que $I$ soit **compact**. $]0 ; 1]$ est borné, mais il n'est pas fermé.`, c: r`Avec $x_n = \dfrac{1}{n}$ et $y_n = \dfrac{1}{n + 1}$, l'écart $x_n - y_n$ tend vers $0$, alors que $f(y_n) - f(x_n) = 1$.`,
      i: r`Calcule $f\left(\dfrac{1}{n + 1}\right) - f\left(\dfrac{1}{n}\right)$.`, i2: r`Quelle est l'hypothèse sur l'ensemble de départ dans le théorème de Heine ?` },
    { intro: r`Dans $\mathbb{R}^2$, un étudiant étudie $A = \{(x ; 0) \mid x \in \mathbb{R}\}$ et $B = \left\{\left(x ; \dfrac{1}{x}\right) \mid x > 0\right\}$.`,
      l: [r`$A$ et $B$ sont deux parties fermées de $\mathbb{R}^2$.`, r`Elles sont disjointes, car $\dfrac{1}{x} \neq 0$.`, r`Il existe donc $a \in A$ et $b \in B$ tels que $\|a - b\| = d(A, B)$.`, r`Comme $a \neq b$, on en déduit $d(A, B) > 0$.`],
      f: 3, p: r`La distance entre deux fermés n'est atteinte à coup sûr que si l'un des deux est **compact**. Ici, aucun n'est borné.`, c: r`$\left\|(n ; 0) - \left(n ; \dfrac{1}{n}\right)\right\| = \dfrac{1}{n} \to 0$, donc $d(A, B) = 0$, et cette distance n'est pas atteinte.`,
      i: r`Calcule la distance entre $(n ; 0)$ et $\left(n ; \dfrac{1}{n}\right)$.`, i2: r`Pour obtenir un minimum, quelle propriété topologique utilise-t-on ?` },
    { intro: r`Un étudiant étudie $f(x) = e^x$ sur $\mathbb{R}$ et $K = [0 ; 1]$.`,
      l: [r`$K$ est compact et $f$ est continue.`, r`$f^{-1}(K)$ est fermé, comme image réciproque d'un fermé par une fonction continue.`, r`$f^{-1}(K)$ est compact, comme image réciproque d'un compact par une fonction continue.`, r`En particulier, $f^{-1}(K)$ est borné.`],
      f: 3, p: r`La continuité conserve la compacité pour les images **directes**, pas pour les images réciproques.`, c: r`$f^{-1}([0 ; 1]) = ]-\infty ; 0]$ : c'est un fermé, mais il n'est pas borné.`,
      i: r`Résous $0 \le e^x \le 1$.`, i2: r`La continuité donne deux résultats différents : un sur les images de compacts, un sur les images réciproques de fermés.` },
    { intro: r`Un étudiant étudie $f(x) = x - \dfrac{3}{2}$ sur $E = [0 ; 1] \cup [2 ; 3]$.`,
      l: [r`$f$ est continue sur $E$, qui est compact.`, r`$f$ est donc bornée et atteint ses bornes sur $E$.`, r`$f(0) < 0$ et $f(3) > 0$.`, r`D'après le théorème des valeurs intermédiaires, $f$ s'annule sur $E$.`],
      f: 4, p: r`Le théorème des valeurs intermédiaires demande que $E$ soit **connexe**. Ici, $E$ a deux composantes connexes.`, c: r`$f$ ne s'annule qu'en $\dfrac{3}{2}$, qui n'est pas dans $E$.`,
      i: r`Résous $f(x) = 0$.`, i2: r`Quelle propriété de $E$ oblige l'image $f(E)$ à être un intervalle ?` },
    { intro: r`Un étudiant veut démontrer que $E = {]0 ; 1[}$ est compact.`,
      l: [r`L'intervalle ouvert $]-1 ; 2[$ recouvre $E$ à lui seul.`, r`On a donc trouvé un recouvrement de $E$ par un nombre fini d'ouverts.`, r`D'après la propriété de Borel-Lebesgue, $E$ est compact.`],
      f: 3, p: r`La propriété porte sur **tout** recouvrement ouvert : de chacun, on doit pouvoir extraire un recouvrement fini. Trouver un recouvrement fini ne prouve rien.`, c: r`Les ouverts $\left]\dfrac{1}{n} ; 1\right[$, pour $n \ge 2$, recouvrent $E$, et aucun nombre fini d'entre eux ne suffit. $E$ n'est pas compact.`,
      i: r`Avec cet argument, $\mathbb{R}$ serait compact aussi.`, i2: r`Relis la définition : « de tout recouvrement ouvert, on peut… ».` }
  ];
  const erreurCmp = () => erreur('compacité et connexité', 'Repérer une hypothèse topologique non vérifiée', pick(CMP_ERREURS));

  const HOMEO_VRAI = [
    propo(r`$]0 ; 1[$ et $\mathbb{R}$`, true, r`$x \mapsto \tan\left(\pi x - \dfrac{\pi}{2}\right)$ est un homéomorphisme.`),
    propo(r`$[0 ; 1[$ et $[0 ; +\infty[$`, true, r`$x \mapsto \dfrac{x}{1 - x}$ est un homéomorphisme.`),
    propo(r`Un cercle privé d'un point et $\mathbb{R}$`, true, r`La projection stéréographique est un homéomorphisme.`),
    propo(r`Un cercle et le bord d'un carré`, true, r`On place le centre du cercle au centre du carré, et l'on projette le long des rayons.`),
    propo(r`Le disque ouvert $\{\|x\| < 1\}$ de $\mathbb{R}^2$ et $\mathbb{R}^2$`, true, r`$x \mapsto \dfrac{x}{1 - \|x\|}$ est un homéomorphisme.`),
    propo(r`$\mathbb{R}^2 \setminus \{(0 ; 0)\}$ et la couronne $\{1 < \|x\| < 2\}$ de $\mathbb{R}^2$`, true, r`On garde la direction, et l'on envoie la longueur $\rho \in ]0 ; +\infty[$ sur $1 + \dfrac{\rho}{1 + \rho} \in ]1 ; 2[$.`)
  ], HOMEO_FAUX = [
    propo(r`$]0 ; 1[$ et $[0 ; 1]$`, false, r`Le second est compact, pas le premier.`),
    propo(r`Un cercle et $[0 ; 1]$`, false, r`Privé de $\dfrac{1}{2}$, le segment n'est plus connexe. Le cercle privé d'un point le reste toujours.`),
    propo(r`$\mathbb{R}$ et $\mathbb{R}^2$`, false, r`$\mathbb{R}$ privé d'un point n'est pas connexe, alors que $\mathbb{R}^2$ privé d'un point l'est.`),
    propo(r`$[0 ; 1[$ et $]0 ; 1[$`, false, r`On peut retirer $0$ au premier et garder un connexe. Retirer un point quelconque au second donne toujours deux morceaux.`),
    propo(r`$\mathbb{R} \setminus \{0\}$ et $\mathbb{R}$`, false, r`Le premier a deux composantes connexes, le second une seule.`),
    propo(r`Un cercle et la réunion de deux cercles tangents extérieurement`, false, r`Privée du point de contact, la réunion a deux composantes connexes. Un cercle privé d'un point est connexe.`)
  ];
  const homeomorphes = () => juger({
    titre: 'Espaces homéomorphes ou non', competence: 'Construire un homéomorphisme ou trouver un invariant', sujet: r`Les propositions justes sont les couples d'espaces **homéomorphes**.`, vrai: HOMEO_VRAI, faux: HOMEO_FAUX,
    indice: 'Compare d\'abord la compacité, la connexité et le nombre de composantes connexes.', indice2: 'Si tout est pareil, retire un point bien choisi et recompte les composantes. Pour prouver un homéomorphisme, donne une bijection continue de réciproque continue.'
  });

  const constantesNorme = () => {
    let a, b, c, d; do { a = rnd(-4, 4); b = rnd(-4, 4); c = rnd(-4, 4); d = rnd(-4, 4); } while ([a, b, c, d].filter((x) => !x).length > 1 || a * d === b * c || (!a && !b) || (!c && !d));
    const N = (x, y) => Math.abs(a * x + b * y) + Math.abs(c * x + d * y);
    // Points à examiner sur les côtés du carré : sommets et zéros des deux formes, en fractions [num, den]
    const P = [[[1, 1], [1, 1]], [[1, 1], [-1, 1]]]; [[a, b], [c, d]].forEach(([u, v]) => { if (Math.abs(v) >= Math.abs(u)) P.push([[1, 1], [-u, v]]); else P.push([[-v, u], [1, 1]]); });
    const val = P.map(([x, y]) => { const D = x[1] * y[1], n = Math.abs(a * x[0] * y[1] + b * y[0] * x[1]) + Math.abs(c * x[0] * y[1] + d * y[0] * x[1]); return [n, Math.abs(D)]; }), tri = val.slice().sort((u, v) => u[0] * v[1] - v[0] * u[1]), lo = tri[0], hi = tri[tri.length - 1];
    const vu = new Set(), lignes = P.map((p, i) => [`(${ff(...p[0])} ; ${ff(...p[1])})`, ff(...val[i])]).filter(([k]) => !vu.has(k) && vu.add(k));
    return exo({
      title: 'Meilleures constantes d\'une équivalence de normes', skill: 'Chercher des extrema sur une sphère compacte',
      statement: r`Sur $\mathbb{R}^2$, soit $N(x ; y) = |${lin([a, b], ['x', 'y'])}| + |${lin([c, d], ['x', 'y'])}|$.

**Donner la plus grande constante $\alpha$ et la plus petite constante $\beta$ telles que $\alpha\|v\|_\infty \le N(v) \le \beta\|v\|_\infty$ pour tout $v \in \mathbb{R}^2$.**

*Écrire le couple $(\alpha ; \beta)$.*`,
      answer: repF([lo, hi]), placeholder: '(α ; β)',
      hint1: r`Par homogénéité, $\alpha$ et $\beta$ sont le minimum et le maximum de $N$ sur la sphère unité de $\|\cdot\|_\infty$ : quelle est sa forme ?`, hint2: r`Sur chaque côté du carré, $N$ est convexe et affine par morceaux. Ses extrema sont aux sommets ou aux points où l'une des deux valeurs absolues s'annule.`,
      solution: r`$N$ est une norme, car les deux formes linéaires sont indépendantes. La sphère $S = \{\|v\|_\infty = 1\}$ est le bord d'un carré : c'est un compact, et $N$ est continue. Le minimum $\alpha$ et le maximum $\beta$ de $N$ sur $S$ sont donc atteints.

Sur chaque côté, $N$ est affine par morceaux : on compare ses valeurs aux sommets et aux points où l'une des deux valeurs absolues s'annule. Comme $N(-v) = N(v)$, il suffit d'un point sur deux.

${lignes.map(([k, v]) => r`• $N${k} = ${v}$`).join('\n\n')}

Donc $\alpha = ${ff(...lo)}$ et $\beta = ${ff(...hi)}$. Ces constantes sont les meilleures, puisqu'elles sont atteintes.`
    });
  };

  const distanceParabole = () => {
    const c = rnd(1, 4), a = rnd(1, 9), R = [4 * a * c - 1, 4 * c * c], cc = c === 1 ? '' : c, u0 = [2 * a * c - 1, 2 * c * c];
    return exo({
      title: 'Distance d\'un point à une parabole', skill: 'Justifier l\'existence d\'un minimum et le calculer',
      statement: r`Dans $\mathbb{R}^2$ euclidien, soit $P$ la parabole d'équation $y = ${cc}x^2$ et $A = (0 ; ${a})$.

**Calculer $d(A, P)^2$.**`,
      answer: qa(...R), placeholder: 'Une fraction',
      hint1: r`$P$ n'est pas compacte. Pourquoi la distance est-elle quand même atteinte ? Exprime ensuite le carré de la distance avec $u = x^2$.`, hint2: r`On cherche le minimum de $g(u) = u + (${cc}u - ${a})^2$ pour $u \ge 0$.`,
      solution: r`**Existence.** $P$ est fermée dans $\mathbb{R}^2$. On la coupe par une boule fermée de centre $A$ assez grande pour la rencontrer : l'intersection est un compact non vide, et la distance y est atteinte.

**Calcul.** Pour $M = (x ; ${cc}x^2)$ et $u = x^2 \ge 0$ : $AM^2 = g(u) = u + (${cc}u - ${a})^2$.

$g'(u) = 1 + ${2 * c === 1 ? '' : 2 * c}(${cc}u - ${a})$ s'annule pour $u_0 = ${ff(...u0)}$, qui est positif : c'est donc le minimum, car $g$ est un trinôme de coefficient dominant positif.

En ce point, $${cc}u_0 - ${a} = ${ff(-1, 2 * c)}$, donc $d(A, P)^2 = ${ff(...u0)} + ${ff(1, 4 * c * c)} = ${ff(...R)}$.

**Contrôle.** Le sommet $(0 ; 0)$ est à distance $${a}$ de $A$, et $${a}^2 = ${a * a}$ est bien ${R[0] === a * a * R[1] ? 'égal' : 'supérieur'} à $${ff(...R)}$. La distance est atteinte en deux points, $x = \pm\sqrt{u_0}$ : $P$ n'est pas convexe, et le point le plus proche n'est pas unique.`
    });
  };

  Object.assign(G, {
    'complement_L3-CMP'(tier) {
      return tire(tier, {
        1: [valeursAdherence, imageSegment, sousRecouvrement],
        2: [complementCercles, retirerPoint, compactsParmi],
        3: [uniformementContinue, compactsMatrices, jugerCmp, manqueCmp, ordreCmpA, erreurCmp],
        4: [homeomorphes, constantesNorme, distanceParabole, ordreCmpB]
      });
    }
  });

  // ===================================================================== L3-GDF : sous-variétés, formes différentielles, courbures
  /** Monôme x^m y^n en LaTeX */
  const mono = (m, n) => (m ? (m > 1 ? `x^${m}` : 'x') : '') + (n ? (n > 1 ? `y^${n}` : 'y') : '');
  const scal = (u, v) => u.reduce((s, x, i) => s + x * v[i], 0);

  const formeFermee = () => {
    const m = rnd(1, 3), n = rnd(1, 4), a = rnd(-6, 6, [0, 1, -1]), b = rnd(1, 5), d = rnd(-5, 5, [0]), R = [a * n, m + 1], M1 = mono(m, n), M2 = mono(m + 1, n - 1);
    return exo({
      title: 'Paramètre rendant une forme différentielle fermée', skill: 'Calculer une dérivée extérieure',
      statement: r`Sur $\mathbb{R}^2$, soit $\omega = (${lin([a, b], [M1, 'x'])})\,dx + (\alpha ${M2} ${pm(d).replace(/ 1$/, ' ')}y)\,dy$.

**Pour quelle valeur de $\alpha$ la forme $\omega$ est-elle fermée ?**`,
      answer: qa(...R), placeholder: 'Un nombre',
      hint1: r`Traduis $d\omega = 0$ avec les dérivées partielles des deux coefficients.`, hint2: r`$d(P\,dx + Q\,dy) = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx \wedge dy$.`,
      solution: r`$\dfrac{\partial Q}{\partial x} = ${m + 1}\alpha ${mono(m, n - 1)}$ et $\dfrac{\partial P}{\partial y} = ${lin([a * n], [mono(m, n - 1)])}$.

$\omega$ est fermée si et seulement si ces deux fonctions sont égales : $${m + 1}\alpha = ${a * n}$, donc $\alpha = ${ff(...R)}$.

Les termes $${lin([b], ['x'])}$ et $${lin([d], ['y'])}$ ne jouent aucun rôle : leurs dérivées croisées sont nulles.

**Remarque.** $\mathbb{R}^2$ est étoilé. D'après le lemme de Poincaré, $\omega$ est alors exacte.`
    });
  };

  const vecteursTangents = () => {
    let A, p, g, V; const produit3 = (u) => [[0, u[2], -u[1]], [-u[2], 0, u[0]], [u[1], -u[0], 0]];
    do {
      A = [rnd(1, 3), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; p = [rnd(-3, 3, [0]), rnd(-3, 3, [0]), rnd(-3, 3, [0])]; const h = A.map((x, i) => x * p[i]), dv = pgcd(pgcd(h[0], h[1]), h[2]); g = h.map((x) => x / dv);
      const T0 = produit3(g), k = rnd(1, 3); V = suite(1, k).map(() => { const a = rnd(-2, 2), b = rnd(-2, 2), c = rnd(-2, 2); return [0, 1, 2].map((i) => a * T0[0][i] + b * T0[1][i] + c * T0[2][i]); });
      V = V.map((v) => { const e = pgcd(pgcd(v[0], v[1]), v[2]) || 1; return v.map((x) => x / e); });
      while (V.length < 4) V.push(V.length === 3 ? g.slice() : [rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)]);
    } while (new Set(V.map(String)).size < 4 || V.some((v) => v.every((x) => !x) || v.some((x) => Math.abs(x) > 9)) || !V.some((v) => scal(v, g) !== 0));
    const c = scal(A, p.map((x) => x * x)), grad = A.map((x, i) => 2 * x * p[i]);
    return G._multiQuestion({
      titre: 'Vecteurs tangents à une surface de niveau', competence: 'Reconnaître un espace tangent',
      sujet: r`Soit $S$ la surface de $\mathbb{R}^3$ d'équation $${lin(A, ['x^2', 'y^2', 'z^2'])} = ${c}$ et $p = ${vec(p)} \in S$. Les propositions justes sont les vecteurs **tangents** à $S$ en $p$.`,
      propositions: melange(V).map((v) => propo(`$v = ${vec(v)}$`, scal(v, grad) === 0, r`$\langle \nabla f(p), v \rangle = ${grad.map((x, i) => `${i ? (x < 0 ? '- ' : '+ ') + Math.abs(x) : x} \\times ${par(v[i])}`).join(' ')} = ${scal(v, grad)}$.${scal(v, grad) && v.every((x, i) => x === g[i]) ? ' Ce vecteur est normal à la surface.' : ''}`)),
      indice: r`$S$ est une surface de niveau de $f(x, y, z) = ${lin(A, ['x^2', 'y^2', 'z^2'])}$. Quel est son espace tangent en $p$ ?`, indice2: r`$T_pS = \text{Ker}\,df(p)$ : ce sont les vecteurs orthogonaux à $\nabla f(p) = ${vec(grad)}$.`
    });
  };

  const longueurHelice = () => {
    const [a, b, c] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17]]), k = rnd(2, 8), kt = rnd(1, 2);
    return exo({
      title: 'Longueur d\'une hélice', skill: 'Calculer une longueur avec la première forme fondamentale',
      statement: r`Sur le cylindre $X(\theta, z) = (${a}\cos\theta ; ${a}\sin\theta ; z)$, on parcourt l'hélice $\theta = ${kt === 1 ? '' : kt}t$, $z = ${b * kt}t$, pour $t \in [0 ; ${k}\pi]$.

**Sa longueur s'écrit $\ell = m\pi$. Quelle est la valeur de $m$ ?**`,
      answer: String(c * k * kt), placeholder: 'Un entier',
      hint1: r`Calcule d'abord la première forme fondamentale $E\,d\theta^2 + 2F\,d\theta\,dz + G\,dz^2$ du cylindre.`, hint2: r`$\ell = \displaystyle\int_0^{${k}\pi} \sqrt{E\theta'^2 + 2F\theta'z' + Gz'^2}\,dt$, avec $\theta' = ${kt}$ et $z' = ${b * kt}$.`,
      solution: r`$X_\theta = (-${a}\sin\theta ; ${a}\cos\theta ; 0)$ et $X_z = (0 ; 0 ; 1)$, donc $E = ${a * a}$, $F = 0$ et $G = 1$.

$\ell = \displaystyle\int_0^{${k}\pi} \sqrt{${a * a} \times ${kt * kt} + ${b * b * kt * kt}}\,dt = \int_0^{${k}\pi} ${c * kt}\,dt = ${c * k * kt}\pi$.

**Contrôle.** On déroule le cylindre : l'hélice devient un segment. Ses côtés sont $${a} \times ${kt * k}\pi$ et $${b * kt * k}\pi$. Par Pythagore, sa longueur est $${kt * k}\pi\sqrt{${a * a} + ${b * b}} = ${c * k * kt}\pi$.`
    });
  };

  const droiteIntersection = () => {
    let A, B, p, g1, g2, c; do { A = [rnd(1, 3), rnd(1, 3), rnd(-2, 3, [0])]; B = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; p = [rnd(-3, 3), rnd(-3, 3), rnd(-3, 3)]; g1 = A.map((x, i) => 2 * x * p[i]); g2 = B; c = [g1[1] * g2[2] - g1[2] * g2[1], g1[2] * g2[0] - g1[0] * g2[2], g1[0] * g2[1] - g1[1] * g2[0]]; } while (!c[0] || (!c[1] && !c[2]) || B.filter((x) => x).length < 2 || Math.abs(c[0] / pgcd(pgcd(c[0], c[1]), c[2])) > 6);
    return exo({
      title: 'Droite tangente à l\'intersection de deux surfaces', skill: 'Calculer l\'espace tangent d\'une courbe donnée par deux équations',
      statement: r`Soit $C$ la courbe de $\mathbb{R}^3$ d'équations $${lin(A, ['x^2', 'y^2', 'z^2'])} = ${scal(A, p.map((x) => x * x))}$ et $${lin(B, ['x', 'y', 'z'])} = ${scal(B, p)}$, et $p = ${vec(p)} \in C$.

**La tangente à $C$ en $p$ est dirigée par un vecteur $(1 ; \beta ; \gamma)$. Donner le couple $(\beta ; \gamma)$.**`,
      answer: repF([[c[1], c[0]], [c[2], c[0]]]), placeholder: '(β ; γ)',
      hint1: r`Un vecteur tangent à $C$ est tangent aux deux surfaces à la fois.`, hint2: r`Il est orthogonal aux deux gradients en $p$ : on peut calculer leur produit vectoriel, puis le diviser par sa première coordonnée.`,
      solution: r`Les gradients en $p$ sont $g_1 = ${vec(g1)}$ et $g_2 = ${vec(g2)}$. Ils ne sont pas colinéaires : $C$ est une sous-variété de dimension $3 - 2 = 1$ au voisinage de $p$.

$T_pC$ est l'ensemble des vecteurs orthogonaux à $g_1$ et à $g_2$ : c'est la droite dirigée par $g_1 \wedge g_2 = ${vec(c)}$.

On divise par $${c[0]}$ : la direction est $\left(1 ; ${ff(c[1], c[0])} ; ${ff(c[2], c[0])}\right)$.

**Contrôle.** $\langle g_1, g_1 \wedge g_2 \rangle = ${g1.map((x, i) => [x, c[i]]).filter(([x, y]) => x && y).map(([x, y]) => `${par(x)} \\times ${par(y)}`).join(' + ') || '0'} = 0$, et de même avec $g_2$.`
    });
  };

  const integraleExacte = () => {
    let a, b, c, x, y, f, A, B; do {
      a = rnd(-3, 3, [0]); b = rnd(-3, 3, [0]); c = rnd(-4, 4); x = [rnd(-2, 2), rnd(-2, 2), rnd(-2, 2)]; y = [rnd(-2, 2), rnd(-3, 3), rnd(-2, 2)];
      f = ([u, v]) => a * u * u * v + b * v * v + c * u; A = [x[0], y[0]]; B = [x[0] + x[1] + x[2], y[0] + y[1] + y[2]];
    } while (!x[2] || !y[2] || String(A) === String(B) || f(B) === f(A) || Math.abs(f(B) - f(A)) > 99);
    return exo({
      title: 'Intégrer une forme exacte sur un chemin', skill: 'Reconnaître une forme exacte pour éviter un long calcul',
      statement: r`Soit $\omega = (${lin([2 * a, c], ['xy', ''])})\,dx + (${lin([a, 2 * b], ['x^2', 'y'])})\,dy$ et $\gamma(t) = \left(${lin([x[2], x[1], x[0]], ['t^2', 't', ''])} ; ${lin([y[2], y[1], y[0]], ['t^3', 't', ''])}\right)$ pour $t \in [0 ; 1]$.

**Calculer $\displaystyle\int_\gamma \omega$.**`,
      answer: String(f(B) - f(A)), placeholder: 'Un entier',
      hint1: r`$\omega$ est-elle fermée ? Sur $\mathbb{R}^2$, que peut-on en déduire ?`, hint2: r`Cherche $f$ telle que $\dfrac{\partial f}{\partial x} = ${lin([2 * a, c], ['xy', ''])}$ et $\dfrac{\partial f}{\partial y} = ${lin([a, 2 * b], ['x^2', 'y'])}$. Alors $\displaystyle\int_\gamma \omega = f(\gamma(1)) - f(\gamma(0))$.`,
      solution: r`**Fermée.** Les dérivées croisées sont toutes deux égales à $${lin([2 * a], ['x'])}$. Comme $\mathbb{R}^2$ est étoilé, $\omega$ est exacte.

**Primitive.** On intègre $${lin([2 * a, c], ['xy', ''])}$ par rapport à $x$ : $f(x, y) = ${lin([a, c], ['x^2y', 'x'])} + g(y)$. En dérivant par rapport à $y$, on trouve $g'(y) = ${lin([2 * b], ['y'])}$. Donc $f(x, y) = ${lin([a, b, c], ['x^2y', 'y^2', 'x'])}$ convient.

**Extrémités.** $\gamma(0) = ${vec(A)}$ et $\gamma(1) = ${vec(B)}$.

$\displaystyle\int_\gamma \omega = f${vec(B)} - f${vec(A)} = ${f(B)} - ${par(f(A))} = ${f(B) - f(A)}$.

Le résultat ne dépend pas du chemin, mais seulement de ses extrémités.`
    });
  };

  const courburesKH = () => {
    let E, F, Gc, L1, M, N, D; do { E = rnd(1, 6); F = rnd(-3, 3); Gc = rnd(1, 6); L1 = rnd(-5, 5); M = rnd(-4, 4); N = rnd(-5, 5); D = E * Gc - F * F; } while (D < 2 || D > 20 || (!F && !M) || (!L1 && !N) || !(E * N - 2 * F * M + Gc * L1));
    const K = [L1 * N - M * M, D], H = [E * N - 2 * F * M + Gc * L1, 2 * D];
    return exo({
      title: 'Courbure de Gauss et courbure moyenne', skill: 'Utiliser les deux formes fondamentales',
      statement: r`En un point d'une surface, les formes fondamentales ont pour coefficients $(E ; F ; G) = ${vec([E, F, Gc])}$ et $(L ; M ; N) = ${vec([L1, M, N])}$.

**Calculer la courbure de Gauss $K$ et la courbure moyenne $H$ en ce point.**

*Écrire le couple $(K ; H)$.*`,
      answer: repF([K, H]), placeholder: '(K ; H)',
      hint1: r`Commence par $EG - F^2$, qui doit être strictement positif.`, hint2: r`$K = \dfrac{LN - M^2}{EG - F^2}$ et $H = \dfrac{EN - 2FM + GL}{2(EG - F^2)}$.`,
      solution: r`$EG - F^2 = ${E} \times ${Gc} - ${par(F)}^2 = ${D}$.

$LN - M^2 = ${par(L1)} \times ${par(N)} - ${par(M)}^2 = ${K[0]}$, donc $K = ${ff(...K)}$.

$EN - 2FM + GL = ${E} \times ${par(N)} - 2 \times ${par(F)} \times ${par(M)} + ${Gc} \times ${par(L1)} = ${H[0]}$, donc $H = ${ff(...H)}$.

**Contrôle.** Les courbures principales sont réelles, donc $H^2 \ge K$ : ici, $H^2 - K = ${ff(H[0] ** 2 - 4 * K[0] * D, 4 * D * D)} \ge 0$.

Le point est ${K[0] > 0 ? 'elliptique, car $K > 0$' : K[0] < 0 ? 'hyperbolique, car $K < 0$' : 'parabolique, car $K = 0$ et $H \\neq 0$'}.`
    });
  };

  const bordPolygone = () => {
    let P, S2, P1, Q1, k; const n = rnd(3, 4);
    const croix = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    do { P = suite(1, n).map(() => [rnd(-3, 4), rnd(-2, 4)]); const s = P.map((p, i) => croix(p, P[(i + 1) % n], P[(i + 2) % n])); S2 = P.reduce((t, p, i) => t + p[0] * P[(i + 1) % n][1] - p[1] * P[(i + 1) % n][0], 0); if (Math.abs(S2) < 8 || !(s.every((x) => x > 2) || s.every((x) => x < -2))) S2 = 0; } while (!S2);
    do { P1 = [rnd(-4, 4), rnd(-5, 5, [0])]; Q1 = [rnd(-5, 5, [0]), rnd(-4, 4)]; k = Q1[0] - P1[1]; } while (!k);
    const nom = ['A', 'B', 'C', 'D'].slice(0, n), pl = plan(-4, 5, -3, 5, 30), cx = P.reduce((s, p) => s + p[0], 0) / n, cy = P.reduce((s, p) => s + p[1], 0) / n;
    const label = `Polygone parcouru dans l'ordre ${nom.join(', ')}, puis ${nom[0]} : ${P.map((p, i) => `${nom[i]}(${p[0]} ; ${p[1]})`).join(', ')}. Une flèche sur chaque côté indique le sens.`;
    const corps = P.map((p, i) => { const q = P[(i + 1) % n], a = [pl.X(p[0]), pl.Y(p[1])], b = [pl.X(q[0]), pl.Y(q[1])], m = [a[0] + 0.6 * (b[0] - a[0]), a[1] + 0.6 * (b[1] - a[1])]; return L(...a, ...b, { c: BLUE, w: 2.6 }) + fleche(...a, ...m, BLUE); }).join('') + P.map((p, i) => { const d = Math.hypot(p[0] - cx, p[1] - cy) || 1; return `<circle cx="${pl.X(p[0])}" cy="${pl.Y(p[1])}" r="3.5" fill="${RED}"/>` + T(pl.X(p[0] + 0.5 * (p[0] - cx) / d), pl.Y(p[1] + 0.5 * (p[1] - cy) / d) + 5, nom[i], { c: RED }); }).join('');
    const aire = Math.abs(S2), dir = S2 > 0;
    return exo({
      title: 'Intégrer sur le bord d\'un polygone orienté', skill: 'Appliquer la formule de Stokes dans le plan',
      statement: r`Soit $\gamma$ le bord du polygone de la figure, parcouru dans le sens des flèches.${svg(pl.w, pl.h, label, pl.body + corps)}Soit $\omega = (${lin(P1, ['x', 'y'])})\,dx + (${lin(Q1, ['x', 'y'])})\,dy$. **Calculer $\displaystyle\int_\gamma \omega$.**`,
      answer: qa(k * S2, 2), placeholder: 'Un nombre',
      hint1: r`Calcule $d\omega$ : c'est une constante multipliée par $dx \wedge dy$. Il reste une aire et un signe.`, hint2: r`La formule de Green-Riemann vaut quand on parcourt le bord en gardant le domaine à gauche. Dans l'autre sens, le signe change.`,
      solution: r`$d\omega = (${Q1[0]} - ${par(P1[1])})\,dx \wedge dy = ${lin([k], ['\\,dx \\wedge dy']).replace(/^1/, '')}$.

**Aire.** Avec les coordonnées des sommets dans l'ordre, $\dfrac{1}{2}\left|\sum (x_iy_{i+1} - x_{i+1}y_i)\right| = ${ff(aire, 2)}$.

**Sens.** En suivant les flèches, le domaine est ${dir ? 'à gauche : c\'est le sens direct' : 'à droite : c\'est le sens indirect, et l\'on change le signe'}.

$\displaystyle\int_\gamma \omega = ${dir ? '' : '-'}${k < 0 && !dir ? `(${k})` : k} \times ${ff(aire, 2)} = ${ff(k * S2, 2)}$.`
    });
  };

  const genreTriangulation = () => {
    const g = rnd(0, 5), s = rnd(12, 34), f = 2 * (s - 2 + 2 * g);
    return exo({
      title: 'Genre d\'une surface triangulée', skill: 'Calculer une caractéristique d\'Euler',
      statement: r`Une surface compacte, connexe, orientable et sans bord est découpée en $${f}$ triangles. Cette triangulation a $${s}$ sommets.

**Quel est le genre $g$ de la surface ?**`,
      answer: String(g), placeholder: 'Un entier',
      hint1: r`Le nombre d'arêtes n'est pas donné. Combien de triangles contiennent une arête donnée ?`, hint2: r`Chaque arête est commune à deux triangles : $3f = 2a$. Ensuite, $s - a + f = 2 - 2g$.`,
      solution: r`**Arêtes.** Chaque triangle a $3$ arêtes, et chaque arête est commune à $2$ triangles, car la surface n'a pas de bord. Donc $a = \dfrac{3 \times ${f}}{2} = ${3 * f / 2}$.

**Caractéristique d'Euler.** $\chi = ${s} - ${3 * f / 2} + ${f} = ${s - f / 2}$.

**Genre.** $2 - 2g = ${s - f / 2}$, donc $g = ${g}$. ${g === 0 ? 'La surface est homéomorphe à une sphère.' : g === 1 ? 'La surface est homéomorphe à un tore.' : `La surface a $${g}$ anses.`}

**Conséquence.** D'après le théorème de Gauss-Bonnet, sa courbure totale est $2\pi\chi = ${s - f / 2 ? `${2 * (s - f / 2)}\\pi` : '0'}$, quelle que soit sa forme.`
    });
  };

  const valeursCritiques = () => {
    const a = rnd(1, 3), b = rnd(1, 5) * pick([1, -1]), d = rnd(-9, 9), C = [d - 2 * a ** 3, d + 2 * a ** 3], F = lin([1, -3 * a * a, b, d], ['x^3', 'x', 'y^2', '']);
    return exo({
      title: 'Niveaux qui ne sont pas des sous-variétés', skill: 'Appliquer le critère des valeurs régulières',
      statement: r`Soit $f(x, y) = ${F}$. L'ensemble $M_c = \{(x ; y) \in \mathbb{R}^2 \mid f(x, y) = c\}$ est une sous-variété de dimension $1$ de $\mathbb{R}^2$ pour tout réel $c$, sauf deux.

**Donner ces deux valeurs, de la plus petite à la plus grande.**

*Écrire le couple $(c_1 ; c_2)$.*`,
      answer: rep(C), placeholder: '(c₁ ; c₂)',
      hint1: r`En quels points $df$ n'est-elle pas surjective ?`, hint2: r`Une forme linéaire est surjective dès qu'elle n'est pas nulle. Cherche les points où $\nabla f = 0$, puis la valeur de $f$ en ces points.`,
      solution: r`$\nabla f(x, y) = (3x^2 - ${3 * a * a} ; ${2 * b}y)$. Il s'annule si $x = \pm ${a}$ et $y = 0$.

$f(${a}, 0) = ${a ** 3} - ${3 * a ** 3} ${d ? pm(d) + ' ' : ''}= ${C[0]}$ et $f(-${a}, 0) = -${a ** 3} + ${3 * a ** 3} ${d ? pm(d) + ' ' : ''}= ${C[1]}$.

**Autres valeurs.** Si $c$ n'est ni $${C[0]}$ ni $${C[1]}$, $df$ est surjective en tout point de $M_c$. Ce niveau est une sous-variété de dimension $2 - 1 = 1$ : il n'est pas vide, car $f$ prend toutes les valeurs réelles.

**Ces deux valeurs.** La matrice hessienne en $(\pm ${a} ; 0)$ est diagonale, de coefficients $\pm ${6 * a}$ et $${2 * b}$. En $(${b > 0 ? a : -a} ; 0)$, les signes sont les mêmes : c'est un point isolé de son niveau. En $(${b > 0 ? -a : a} ; 0)$, ils sont contraires : deux branches de courbe s'y croisent. Dans les deux cas, le niveau n'est pas une courbe régulière près de ce point.`
    });
  };

  const extremaQuadratique = () => {
    let l1, l2, a, b, c; do { a = rnd(-5, 6); c = rnd(-5, 6); b = rnd(-6, 6, [0]); const D = Math.sqrt((a - c) ** 2 + 4 * b * b); l1 = (a + c - D) / 2; l2 = (a + c + D) / 2; } while (!Number.isInteger(l1) || !Number.isInteger(l2) || a === c);
    const R = rnd(1, 4), F = lin([a, 2 * b, c], ['x^2', 'xy', 'y^2']);
    return exo({
      title: 'Extrema d\'une forme quadratique sur un cercle', skill: 'Relier multiplicateurs de Lagrange et valeurs propres',
      statement: r`Soit $F(x, y) = ${F}$ et $C$ le cercle d'équation $x^2 + y^2 = ${R}$.

**Donner le minimum $m$ et le maximum $M$ de $F$ sur $C$.**

*Écrire le couple $(m ; M)$.*`,
      answer: rep([l1 * R, l2 * R]), placeholder: '(m ; M)',
      hint1: r`Écris $F(X) = \langle AX, X \rangle$ avec $A$ symétrique. Que devient la condition de Lagrange ?`, hint2: r`$\nabla F = \lambda\nabla g$ s'écrit $AX = \lambda X$ : les candidats sont des vecteurs propres, et alors $F(X) = \lambda\|X\|^2$.`,
      solution: r`$F(X) = \langle AX, X \rangle$ avec $A = ${mat([[a, b], [b, c]])}$ : le coefficient de $xy$ se partage en deux.

**Existence.** $C$ est compact et $F$ est continue : le minimum et le maximum sont atteints.

**Lagrange.** Avec $g(X) = \|X\|^2 - ${R}$, $\nabla g = 2X \neq 0$ sur $C$. Un extremum vérifie $2AX = 2\lambda X$ : $X$ est un vecteur propre, et $F(X) = \lambda\|X\|^2 = ${R === 1 ? '' : R}\lambda$.

**Valeurs propres.** La trace est $${a + c}$ et le déterminant est $${a} \times ${par(c)} - ${par(b)}^2 = ${a * c - b * b}$. Le polynôme caractéristique $${poly([1, -(a + c), a * c - b * b], 'X')}$ a pour racines $${l1}$ et $${l2}$.

Donc $m = ${l1 * R}$ et $M = ${l2 * R}$.`
    });
  };

  const signeCourbure = () => {
    let a, b, c, P, K; do {
      a = rnd(1, 2) * pick([1, -1]); b = rnd(-3, 3); c = rnd(1, 3) * pick([1, -1]); K = ([x]) => 6 * a * x * 2 * c - b * b;
      P = [[rnd(1, 4), rnd(-4, 4)], [-rnd(1, 4), rnd(-4, 4)], [rnd(-4, 4), rnd(-4, 4)], [0, rnd(-4, 4)]];
    } while (!b || new Set(P.map(String)).size < 4 || P.some((p) => !K(p)) || P.every((p) => K(p) < 0) || new Set(P.map((p) => p[0])).size < 4);
    return G._multiQuestion({
      titre: 'Trouver les points en selle de cheval', competence: 'Déterminer le signe de la courbure de Gauss',
      sujet: r`Soit $S$ la surface $z = ${lin([a, b, c], ['x^3', 'xy', 'y^2'])}$. Les propositions justes sont les points $(x ; y)$ au-dessus desquels $S$ ressemble à une **selle de cheval** ($K < 0$).`,
      propositions: melange(P).map((p) => propo(`$${vec(p)}$`, K(p) < 0, r`$f_{xx}f_{yy} - f_{xy}^2 = ${par(6 * a * p[0])} \times ${par(2 * c)} - ${par(b)}^2 = ${K(p)}$ : ${K(p) < 0 ? 'point hyperbolique' : 'point elliptique, la surface ressemble à un bol'}.`)),
      indice: 'Pour un graphe, le signe de la courbure de Gauss est celui d\'un déterminant. Lequel ?', indice2: r`$K$ a le signe de $f_{xx}f_{yy} - f_{xy}^2$, avec ici $f_{xx} = ${lin([6 * a], ['x'])}$, $f_{xy} = ${b}$ et $f_{yy} = ${2 * c}$.`
    });
  };

  const courburesPrincipales = () => {
    let a, b, c, l; do { a = rnd(-6, 6); c = rnd(-6, 6); b = rnd(-6, 6, [0]); const D = Math.sqrt((a - c) ** 2 + 4 * b * b); l = [(a + c - D) / 2, (a + c + D) / 2]; } while (!l.every(Number.isInteger) || (!a && !c));
    const demi = (n) => (n % 2 ? r`\dfrac{${Math.abs(n)}}{2}` : Math.abs(n / 2) === 1 ? '' : String(Math.abs(n / 2))), t = (n, x) => (n ? [(n < 0 ? '-' : '+'), `${demi(n)}${x}`] : null);
    const termes = [t(a, 'x^2'), t(2 * b, 'xy'), t(c, 'y^2')].filter(Boolean), Z = termes.map(([s, x], i) => (i ? ` ${s} ` : s === '-' ? '-' : '') + x).join('');
    return exo({
      title: 'Courbures principales à l\'origine', skill: 'Diagonaliser l\'application de Weingarten',
      statement: r`Soit $S$ la surface $z = ${Z}$, avec la normale unitaire orientée vers les $z$ croissants.

**Donner ses courbures principales à l'origine, $k_1 \le k_2$.**

*Écrire le couple $(k_1 ; k_2)$.*`,
      answer: rep(l), placeholder: '(k₁ ; k₂)',
      hint1: r`À l'origine, les deux dérivées premières de $f$ sont nulles. Que vaut la première forme fondamentale ?`, hint2: r`En un point critique, la première forme est $dx^2 + dy^2$, et la matrice de Weingarten est la matrice hessienne de $f$. Les courbures principales sont ses valeurs propres.`,
      solution: r`À l'origine, $f_x = f_y = 0$ : $E = G = 1$, $F = 0$ et $n = (0 ; 0 ; 1)$. Donc $W = \begin{pmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{pmatrix} = ${mat([[a, b], [b, c]])}$.

La trace est $${a + c}$ et le déterminant est $${a * c - b * b}$. Les valeurs propres sont les racines de $${poly([1, -(a + c), a * c - b * b], 'X')}$ : $k_1 = ${l[0]}$ et $k_2 = ${l[1]}$.

**Lecture.** $K = k_1k_2 = ${l[0] * l[1]}$ ${l[0] * l[1] > 0 ? ': la surface ressemble à un bol' : l[0] * l[1] < 0 ? ': la surface ressemble à une selle de cheval' : ': la surface ressemble à une gouttière'}. La courbure moyenne est $H = ${ff(a + c, 2)}$${a + c ? '' : ' : à l\'origine, les deux courbures se compensent'}.`
    });
  };

  const GDF_VRAI = [
    propo(r`Deux surfaces localement isométriques ont la même courbure de Gauss aux points qui se correspondent.`, true, r`C'est le Theorema Egregium : $K$ ne dépend que de la première forme fondamentale.`),
    propo(r`Une $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un disque ouvert est exacte.`, true, r`Un disque est étoilé : c'est le lemme de Poincaré.`),
    propo(r`Si une fonction $F$ de classe $\mathcal{C}^{{1}}$ a un extremum en $x_0$ sur la sphère $\|x\| = 1$, alors $\nabla F(x_0)$ est colinéaire à $x_0$.`, true, r`C'est la condition de Lagrange avec $g(x) = \|x\|^2 - 1$, dont le gradient est $2x_0 \neq 0$.`),
    propo(r`Une surface compacte, connexe, orientable, sans bord, avec $K > 0$ partout, est de genre $0$.`, true, r`D'après Gauss-Bonnet, $2\pi(2 - 2g) = \displaystyle\iint_S K\,dA > 0$, donc $g < 1$.`),
    propo(r`L'intégrale d'une forme exacte sur un chemin fermé est nulle.`, true, r`Si $\omega = df$, elle vaut $f(B) - f(A)$ avec $A = B$.`),
    propo(r`Quand on remplace la normale $n$ par $-n$, la courbure de Gauss ne change pas.`, true, r`Les deux courbures principales changent de signe, et leur produit reste le même.`)
  ], GDF_FAUX = [
    propo(r`Toute $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un ouvert de $\mathbb{R}^2$ est exacte.`, false, r`$\dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ est fermée sur $\mathbb{R}^2 \setminus \{0\}$, mais son intégrale sur le cercle unité est $2\pi \neq 0$.`),
    propo(r`Deux surfaces localement isométriques ont la même courbure moyenne, au signe près.`, false, r`Le plan et le cylindre sont localement isométriques, mais $H = 0$ pour le plan et $|H| = \dfrac{1}{2R}$ pour le cylindre.`),
    propo(r`Si $f(p) = 0$ et $\nabla f(p) = 0$, alors $\{f = 0\}$ n'est pas une sous-variété près de $p$.`, false, r`Avec $f(x, y) = x^2$, le niveau $0$ est la droite $x = 0$, et pourtant $\nabla f$ y est nul. Le critère est suffisant, pas nécessaire.`),
    propo(r`Tout point qui vérifie la condition de Lagrange est un extremum local de $F$ sur la contrainte.`, false, r`Pour $F(x, y) = x^3$ sur le cercle unité, $(0 ; 1)$ convient avec $\lambda = 0$, mais $x^3$ change de signe près de ce point.`),
    propo(r`Une surface dont la courbure de Gauss est nulle partout est contenue dans un plan.`, false, r`Un cylindre a une courbure de Gauss nulle partout.`),
    propo(r`Il existe une carte plane d'un petit morceau de sphère qui conserve toutes les distances.`, false, r`Elle conserverait $K$. Or $K = 0$ pour le plan et $K = \dfrac{1}{R^2}$ pour la sphère.`)
  ];
  const jugerGdf = () => juger({
    titre: 'Surfaces et formes : juger des affirmations', competence: 'Distinguer ce que chaque théorème affirme', sujet: r`Les fonctions, les formes et les surfaces sont de classe $\mathcal{C}^\infty$, sauf mention contraire.`, vrai: GDF_VRAI, faux: GDF_FAUX,
    indice: 'Teste les affirmations sur les surfaces que tu connais bien : plan, cylindre, sphère, tore.', indice2: 'Quel théorème est cité, et quelles sont ses hypothèses ? Est-ce une condition nécessaire ou suffisante ?'
  });

  const GDF_MANQUE = [
    { s: r`$f : U \subset \mathbb{R}^n \to \mathbb{R}^k$ est de classe $\mathcal{C}^{{1}}$, avec $k \ge 2$, et $M = f^{-1}(\{0\})$ n'est pas vide.`, c: r`$M$ est une sous-variété de dimension $n - k$.`, h: [r`$df(x)$ est surjective en tout point $x$ de $M$.`, r`$df(x)$ n'est nulle en aucun point $x$ de $M$.`, r`$f$ est de classe $\mathcal{C}^\infty$.`, r`$M$ est connexe.`],
      f: [
        r`Pour $k \ge 2$, « non nulle » ne donne qu'un rang au moins égal à $1$. Quel rang faut-il pour arriver dans $\mathbb{R}^k$ tout entier ?`,
        r`$f(x, y, z) = (x ; x + y^2 - z^2)$ est de classe $\mathcal{C}^\infty$, mais $f^{-1}(\{0\})$ est formé de deux droites sécantes.`,
        r`Deux droites sécantes forment un ensemble connexe, mais ce n'est pas une sous-variété à leur point commun.`
      ],
      p: r`Pour $k \ge 2$, « non nulle » ne suffit pas. $f(x, y, z) = (x ; x + y^2 - z^2)$ est de classe $\mathcal{C}^\infty$ et $df$ n'est jamais nulle, mais $f^{-1}(\{0\})$ est formé de deux droites sécantes du plan $x = 0$ : c'est connexe, et ce n'est pas une sous-variété.` },
    { s: r`$\omega$ est une $1$-forme fermée de classe $\mathcal{C}^{{1}}$ sur un ouvert $U$ de $\mathbb{R}^2$.`, c: r`$\omega$ est exacte sur $U$.`, h: [r`$U$ est étoilé.`, r`$U$ est connexe.`, r`$U$ est borné.`, r`$\omega$ ne s'annule pas sur $U$.`],
      f: [
        r`La couronne $1 < x^2 + y^2 < 4$ est connexe, et la forme $\frac{-y\,dx + x\,dy}{x^2 + y^2}$ y est fermée sans être exacte.`,
        r`La couronne $1 < x^2 + y^2 < 4$ est bornée, et la forme $\frac{-y\,dx + x\,dy}{x^2 + y^2}$ y est fermée sans être exacte.`,
        r`$\frac{-y\,dx + x\,dy}{x^2 + y^2}$ ne s'annule pas sur la couronne $1 < x^2 + y^2 < 4$, mais son intégrale sur un cercle centré en $0$ vaut $2\pi$.`
      ],
      p: r`C'est le lemme de Poincaré. Sur la couronne $1 < x^2 + y^2 < 4$, connexe et bornée, $\dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ est fermée et ne s'annule pas, mais son intégrale sur un cercle de centre $0$ est $2\pi$ : elle n'est pas exacte.` },
    { s: r`$F$ et $g$ sont de classe $\mathcal{C}^{{1}}$ sur $\mathbb{R}^2$, et $F$ a un minimum en $x_0$ sur la courbe $g = 0$.`, c: r`Il existe $\lambda$ tel que $\nabla F(x_0) = \lambda\nabla g(x_0)$.`, h: [r`$\nabla g(x_0) \neq 0$.`, r`$\nabla F(x_0) \neq 0$.`, r`$F$ est linéaire.`, r`$g$ est un polynôme.`],
      f: [
        r`Un gradient de $F$ non nul ne garantit rien : avec $F = x$ et $g = y^2 - x^3$ en $(0 ; 0)$, l'autre gradient est nul.`,
        r`$F(x, y) = x$ est linéaire, mais avec $g = y^2 - x^3$, le minimum est en $(0 ; 0)$, où aucun $\lambda$ ne convient.`,
        r`$g = y^2 - x^3$ est un polynôme, mais la courbe a un point de rebroussement en $(0 ; 0)$, où $\nabla g = 0$.`
      ],
      p: r`C'est la qualification de la contrainte. Avec $F(x, y) = x$ et $g(x, y) = y^2 - x^3$, le minimum est en $(0 ; 0)$, où $\nabla F = (1 ; 0)$ et $\nabla g = (0 ; 0)$ : aucun $\lambda$ ne convient.` },
    { s: r`$f : \mathbb{R}^2 \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ et $a \in \mathbb{R}^2$.`, c: r`$f$ est un difféomorphisme d'un voisinage de $a$ sur un voisinage de $f(a)$.`, h: [r`$df(a)$ est inversible.`, r`$df(a)$ n'est pas nulle.`, r`$f$ est bijective.`, r`$f$ est de classe $\mathcal{C}^\infty$.`],
      f: [
        r`Non nulle ne veut pas dire inversible : la différentielle de $(x ; y^3)$ en $(0 ; 0)$ est de rang $1$.`,
        r`$(x ; y^3)$ est bijective, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.`,
        r`$(x ; y^3)$ est de classe $\mathcal{C}^\infty$, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.`
      ],
      p: r`C'est le théorème d'inversion locale. $f(x, y) = (x ; y^3)$ est bijective, de classe $\mathcal{C}^\infty$ et $df(0, 0) \neq 0$, mais sa réciproque $(x ; \sqrt[3]{y})$ n'est pas dérivable en $(0 ; 0)$.` },
    { s: r`$f : U \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ sur un ouvert $U$ de $\mathbb{R}^2$, et $df(x)$ est inversible pour tout $x \in U$.`, c: r`$f$ est un difféomorphisme de $U$ sur $f(U)$.`, h: [r`$f$ est injective.`, r`$U$ est convexe.`, r`$U$ est borné.`, r`$f$ est de classe $\mathcal{C}^\infty$.`],
      f: [
        r`$(e^x\cos y ; e^x\sin y)$ sur le carré convexe $]-9 ; 9[^2$ prend la même valeur en $y$ et en $y + 2\pi$.`,
        r`$(e^x\cos y ; e^x\sin y)$ sur le carré borné $]-9 ; 9[^2$ prend la même valeur en $y$ et en $y + 2\pi$.`,
        r`La régularité ne règle pas le problème global : $(e^x\cos y ; e^x\sin y)$ prend la même valeur en $y$ et en $y + 2\pi$.`
      ],
      p: r`L'inversion locale donne tout, sauf l'injectivité globale. $f(x, y) = (e^x\cos y ; e^x\sin y)$ sur $U = ]-9 ; 9[^2$, convexe et borné, a une différentielle toujours inversible. Pourtant, $f(x, y + 2\pi) = f(x, y)$.` },
    { s: r`$S$ est une surface compacte, connexe, orientable et sans bord de $\mathbb{R}^3$.`, c: r`$S$ est homéomorphe à une sphère.`, h: [r`$K > 0$ en tout point de $S$.`, r`$K > 0$ en au moins un point de $S$.`, r`L'aire de $S$ est $4\pi$.`, r`$S$ est de classe $\mathcal{C}^\infty$.`],
      f: [
        r`Un tore de $\mathbb{R}^3$ a aussi des points où $K > 0$, du côté extérieur. La formule de Gauss-Bonnet fait intervenir toute la surface.`,
        r`L'aire ne décide pas de la forme : on peut choisir les dimensions d'un tore pour que son aire soit $4\pi$.`,
        r`Un tore est aussi de classe $\mathcal{C}^\infty$ : la régularité ne dit rien du genre de la surface.`
      ],
      p: r`Gauss-Bonnet donne alors $2 - 2g > 0$, donc $g = 0$. Un tore de $\mathbb{R}^3$ a des points où $K > 0$, du côté extérieur, et l'on peut choisir ses dimensions pour que son aire soit $4\pi$.` },
    { s: r`$M$ est une surface compacte orientée, éventuellement à bord, et $\omega$ est une $1$-forme de classe $\mathcal{C}^{{1}}$ au voisinage de $M$.`, c: r`$\displaystyle\int_M d\omega = 0$.`, h: [r`$M$ est sans bord.`, r`$M$ est connexe.`, r`$\omega$ s'annule en un point de $M$.`, r`$M$ est contenue dans un plan.`],
      f: [
        r`Le disque unité fermé est connexe, mais avec $\omega = x\,dy$, l'intégrale de $d\omega$ vaut $\pi$. Que dit le théorème de Stokes ?`,
        r`$\omega = x\,dy$ s'annule au centre du disque unité, mais l'intégrale de $d\omega$ sur ce disque vaut $\pi$.`,
        r`Le disque unité est contenu dans un plan, mais avec $\omega = x\,dy$, l'intégrale de $d\omega$ vaut $\pi$.`
      ],
      p: r`D'après Stokes, l'intégrale est $\displaystyle\int_{\partial M} \omega$. Sur le disque unité fermé, plan et connexe, $\omega = x\,dy$ s'annule au centre, mais $\displaystyle\int_M dx \wedge dy = \pi$.` }
  ];
  const manqueGdf = () => manque(GDF_MANQUE, 'Quel théorème donne cette conclusion ? Récite ses hypothèses.', 'Élimine une hypothèse en cherchant un contre-exemple qui la vérifie : deux droites sécantes, une couronne, un tore.');

  const ordreGdfA = () => pick([
    () => preuve('l\'espace tangent est le noyau de la différentielle', r`Soit $M = f^{-1}(\{0\})$ avec $f : U \subset \mathbb{R}^n \to \mathbb{R}^k$ une submersion de classe $\mathcal{C}^{{1}}$, et $x \in M$. On veut démontrer que $T_xM = \text{Ker}\,df(x)$.`, [
      r`Soit $v = \gamma'(0)$ un vecteur tangent, où $\gamma$ est une courbe tracée sur $M$ avec $\gamma(0) = x$. On a $f(\gamma(t)) = 0$ pour tout $t$.`,
      r`On dérive cette égalité en $0$ : $df(x)(v) = 0$. Donc $T_xM \subset \text{Ker}\,df(x)$.`,
      r`Il reste à montrer l'inclusion contraire. Comme $df(x)$ est surjective, ce noyau est de dimension $n - k$.`,
      r`Par le théorème des fonctions implicites, $M$ est, près de $x$, le graphe d'une fonction de $n - k$ variables. Les courbes tracées sur ce graphe donnent un espace de vecteurs tangents de dimension $n - k$.`,
      r`Cet espace de vecteurs tangents est contenu dans $\text{Ker}\,df(x)$ et a la même dimension : ils sont égaux, donc $\text{Ker}\,df(x) \subset T_xM$.`
    ], r`Une inclusion par dérivation, l'autre par un calcul de dimension.`),
    () => preuve('intégrale d\'une forme exacte sur un chemin', r`Soit $\omega = df$ sur un ouvert $U$ de $\mathbb{R}^2$, avec $f$ de classe $\mathcal{C}^{{1}}$, et $\gamma = (x, y) : [0 ; 1] \to U$ un chemin de classe $\mathcal{C}^{{1}}$ de $A$ à $B$. On veut démontrer que $\int_\gamma \omega = f(B) - f(A)$.`, [
      r`On pose $\varphi(t) = f(\gamma(t))$ pour $t \in [0 ; 1]$.`,
      r`Cette fonction $\varphi$ est de classe $\mathcal{C}^{{1}}$, et la règle de la chaîne donne $\varphi'(t) = \dfrac{\partial f}{\partial x}(\gamma(t))\,x'(t) + \dfrac{\partial f}{\partial y}(\gamma(t))\,y'(t)$.`,
      r`On reconnaît dans $\varphi'(t)$ la fonction que l'on intègre pour calculer $\int_\gamma \omega$. Donc $\int_\gamma \omega = \displaystyle\int_0^{\,1} \varphi'(t)\,dt$.`,
      r`Cette dernière intégrale vaut $\varphi(1) - \varphi(0) = f(B) - f(A)$.`
    ], r`C'est la formule de Stokes en dimension $1$ : l'intégrale ne dépend que du bord.`),
    () => preuve('une forme exacte du plan est fermée', r`Soit $\omega = P\,dx + Q\,dy$ une forme exacte de classe $\mathcal{C}^{{1}}$ sur un ouvert de $\mathbb{R}^2$. On veut démontrer que $d\omega = 0$.`, [
      r`Par définition, il existe une fonction $f$ telle que $\omega = df$, c'est-à-dire $P = \dfrac{\partial f}{\partial x}$ et $Q = \dfrac{\partial f}{\partial y}$.`,
      r`Comme $P$ et $Q$ sont de classe $\mathcal{C}^{{1}}$, cette fonction $f$ est de classe $\mathcal{C}^2$.`,
      r`On peut donc lui appliquer le lemme de Schwarz : $\dfrac{\partial}{\partial x}\left(\dfrac{\partial f}{\partial y}\right) = \dfrac{\partial}{\partial y}\left(\dfrac{\partial f}{\partial x}\right)$.`,
      r`Cette égalité s'écrit $\dfrac{\partial Q}{\partial x} = \dfrac{\partial P}{\partial y}$, donc $d\omega = \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right)dx \wedge dy = 0$.`
    ], r`La réciproque demande une hypothèse sur l'ouvert : c'est le lemme de Poincaré.`),
    () => preuve('le groupe spécial linéaire est une sous-variété', r`On veut démontrer que $M = \{A \in \mathcal{M}_n(\mathbb{R}) \mid \det A = 1\}$ est une sous-variété de dimension $n^2 - 1$.`, [
      r`On pose $f(A) = \det A - 1$, polynomiale donc de classe $\mathcal{C}^\infty$ : $M = f^{-1}(\{0\})$.`,
      r`Soit $A \in M$. Pour montrer que la forme linéaire $df(A)$ est surjective, il suffit de trouver une direction où elle n'est pas nulle.`,
      r`On choisit la direction $A$ elle-même : $f(A + tA) = (1 + t)^n\det A - 1 = (1 + t)^n - 1$.`,
      r`On dérive cette expression en $t = 0$ : $df(A)(A) = n \neq 0$.`,
      r`Donc $df(A)$ est surjective en tout point de $M$, défini par une seule équation dans un espace de dimension $n^2$ : la dimension de $M$ est $n^2 - 1$.`
    ], r`Pour une seule équation, « submersion » veut dire « différentielle non nulle ». Une direction bien choisie suffit.`)
  ])();
  const ordreGdfB = () => pick([
    () => preuve('multiplicateurs de Lagrange', r`Soit $M = \{g = 0\}$ avec $g : \mathbb{R}^n \to \mathbb{R}$ de classe $\mathcal{C}^{{1}}$, et $x_0 \in M$ un extremum local de $F$ sur $M$, avec $\nabla g(x_0) \neq 0$. On veut démontrer que $\nabla F(x_0) = \lambda\nabla g(x_0)$.`, [
      r`Comme $\nabla g(x_0) \neq 0$, $M$ est une sous-variété près de $x_0$, et $T_{x_0}M$ est l'hyperplan orthogonal à $\nabla g(x_0)$.`,
      r`Soit $v$ un vecteur de cet espace tangent : c'est la vitesse $\gamma'(0)$ d'une courbe $\gamma$ tracée sur $M$ avec $\gamma(0) = x_0$.`,
      r`Le long de cette courbe, la fonction $t \mapsto F(\gamma(t))$ a un extremum local en $0$ : sa dérivée y est nulle.`,
      r`On calcule cette dérivée : $\langle \nabla F(x_0), v \rangle = 0$, et cela pour tout $v \in T_{x_0}M$.`,
      r`Donc $\nabla F(x_0)$ est orthogonal à l'hyperplan $T_{x_0}M$ : il est colinéaire à $\nabla g(x_0)$.`
    ], r`L'hypothèse $\nabla g(x_0) \neq 0$ sert dès la première étape.`),
    () => preuve('une surface compacte a un point où la courbure est strictement positive', r`Soit $S$ une surface compacte sans bord de $\mathbb{R}^3$. On veut démontrer qu'il existe $p \in S$ où $K(p) > 0$.`, [
      r`$S$ est compacte : la fonction continue $x \mapsto \|x\|^2$ atteint son maximum sur $S$ en un point $p$. On note $R = \|p\| > 0$.`,
      r`Soit $\gamma$ une courbe de $S$ avec $\gamma(0) = p$ et $\|\gamma'(0)\| = 1$. La fonction $\varphi(t) = \|\gamma(t)\|^2$ est maximale en $0$, donc $\varphi'(0) = 0$ et $\varphi''(0) \le 0$.`,
      r`L'égalité $\varphi'(0) = 0$ donne $\langle p, \gamma'(0) \rangle = 0$ : $p$ est normal à la surface. On choisit la normale $n = -\dfrac{p}{R}$.`,
      r`L'inégalité $\varphi''(0) = 2 + 2\langle p, \gamma''(0) \rangle \le 0$ devient, avec cette normale $n$, $\langle \gamma''(0), n \rangle \ge \dfrac{1}{R}$.`,
      r`Ce produit scalaire est la courbure normale dans la direction $\gamma'(0)$. Les deux courbures principales sont donc supérieures ou égales à $\dfrac{1}{R}$, et $K(p) \ge \dfrac{1}{R^2} > 0$.`
    ], r`Au point le plus éloigné de l'origine, la surface est plus courbée que la sphère de rayon $R$ qui la contient.`),
    () => preuve('une matrice symétrique réelle a une valeur propre réelle', r`Soit $A \in \mathcal{M}_n(\mathbb{R})$ symétrique. On veut démontrer, sans utiliser les nombres complexes, qu'elle a une valeur propre réelle.`, [
      r`On considère $F(x) = \langle Ax, x \rangle$ sur la sphère unité $\mathbb{S}$. Comme $\mathbb{S}$ est compacte et $F$ continue, $F$ y atteint un maximum en un point $x_0$.`,
      r`La contrainte est $g(x) = \|x\|^2 - 1 = 0$, avec $\nabla g(x_0) = 2x_0 \neq 0$ : le théorème de Lagrange s'applique en ce point $x_0$.`,
      r`Il existe donc $\lambda \in \mathbb{R}$ tel que $\nabla F(x_0) = 2\lambda x_0$.`,
      r`Or $A$ est symétrique, donc $\nabla F(x_0) = 2Ax_0$. La relation précédente devient $Ax_0 = \lambda x_0$.`,
      r`Comme $x_0 \neq 0$, ce réel $\lambda$ est une valeur propre de $A$.`
    ], r`Compacité pour l'existence, Lagrange pour l'équation : c'est le départ d'une preuve du théorème spectral.`),
    () => preuve('une forme fermée qui n\'est pas exacte', r`Sur $U = \mathbb{R}^2 \setminus \{(0 ; 0)\}$, soit $\omega = \dfrac{-y\,dx + x\,dy}{x^2 + y^2}$. On sait que $\omega$ est fermée. On veut démontrer qu'elle n'est pas exacte.`, [
      r`On raisonne par l'absurde : on suppose que $\omega = df$, avec $f$ de classe $\mathcal{C}^{{1}}$ sur $U$.`,
      r`Alors l'intégrale de $\omega$ sur tout chemin fermé de $U$ est nulle, car elle vaut $f(B) - f(A)$ avec $A = B$.`,
      r`On teste cette conséquence sur le cercle unité $\gamma(t) = (\cos t ; \sin t)$, pour $t \in [0 ; 2\pi]$, qui est un chemin fermé de $U$.`,
      r`Sur ce cercle, $x^2 + y^2 = 1$, donc $\displaystyle\int_\gamma \omega = \int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi$.`,
      r`Or $2\pi \neq 0$ : c'est une contradiction, et $\omega$ n'est pas exacte.`
    ], r`Une seule intégrale non nulle sur un chemin fermé suffit pour prouver qu'une forme n'est pas exacte.`)
  ])();

  const GDF_ERREURS = [
    { intro: r`Un étudiant étudie $\omega = \dfrac{-y\,dx + x\,dy}{x^2 + y^2}$ sur $U = \mathbb{R}^2 \setminus \{(0 ; 0)\}$.`,
      l: [r`Un calcul de dérivées partielles montre que $d\omega = 0$ sur $U$.`, r`D'après le lemme de Poincaré, $\omega$ est exacte sur $U$ : $\omega = df$.`, r`L'intégrale de $\omega$ sur le cercle unité est donc nulle.`],
      f: 2, p: r`Le lemme de Poincaré demande un ouvert **étoilé**. $U$ est privé d'un point : il ne l'est pas.`, c: r`Sur le cercle unité, l'intégrale vaut $\displaystyle\int_0^{2\pi} (\sin^2 t + \cos^2 t)\,dt = 2\pi$. $\omega$ est fermée, mais pas exacte.`,
      i: r`Calcule directement l'intégrale sur $\gamma(t) = (\cos t ; \sin t)$.`, i2: r`Quelle est l'hypothèse sur l'ouvert dans le lemme de Poincaré ?` },
    { intro: r`Un étudiant étudie le cône $C$ d'équation $x^2 + y^2 - z^2 = 0$.`,
      l: [r`$C = f^{-1}(\{0\})$ avec $f(x, y, z) = x^2 + y^2 - z^2$, de classe $\mathcal{C}^\infty$.`, r`$\nabla f(x, y, z) = (2x ; 2y ; -2z)$.`, r`Ce gradient ne s'annule en aucun point de $C$, donc $f$ est une submersion en tout point de $C$.`, r`$C$ est donc une sous-variété de dimension $2$ de $\mathbb{R}^3$.`],
      f: 3, p: r`Le gradient s'annule en $(0 ; 0 ; 0)$, qui **est** un point du cône.`, c: r`$C$ privé de son sommet est une sous-variété de dimension $2$. Au sommet, les vecteurs tangents ne forment pas un espace vectoriel : $C$ n'est pas une sous-variété près de ce point.`,
      i: r`Résous $\nabla f = 0$, puis regarde si le point trouvé est sur $C$.`, i2: r`Dessine le cône près de l'origine : ressemble-t-il à un plan ?` },
    { intro: r`Un étudiant cherche les extrema de $F(x, y) = x^3$ sur le cercle unité $C$.`,
      l: [r`$C$ est compact et $F$ est continue : le minimum et le maximum existent.`, r`Avec $g(x, y) = x^2 + y^2 - 1$, la condition de Lagrange est $(3x^2 ; 0) = \lambda(2x ; 2y)$.`, r`Ses solutions sont les quatre points $(1 ; 0)$, $(-1 ; 0)$, $(0 ; 1)$ et $(0 ; -1)$.`, r`$F$ a donc un extremum local sur $C$ en chacun de ces quatre points.`],
      f: 4, p: r`La condition de Lagrange est **nécessaire**, pas suffisante. Elle donne des candidats.`, c: r`$F(1, 0) = 1$ est le maximum et $F(-1, 0) = -1$ le minimum. Près de $(0 ; 1)$, $x^3$ prend des valeurs des deux signes : ce n'est pas un extremum.`,
      i: r`Quel est le signe de $F$ sur $C$ près de $(0 ; 1)$ ?`, i2: r`Le théorème dit : « si $x_0$ est un extremum, alors… ». Que dit-il de la réciproque ?` },
    { intro: r`Un étudiant compare le plan $P$ et un cylindre $C$ de rayon $R$.`,
      l: [r`En déroulant le cylindre, on obtient une isométrie locale entre $C$ et $P$.`, r`$C$ et $P$ ont donc la même première forme fondamentale dans de bons paramètres.`, r`D'après le Theorema Egregium, $C$ et $P$ ont la même courbure de Gauss et la même courbure moyenne.`, r`Comme $H = 0$ pour le plan, $H = 0$ pour le cylindre.`],
      f: 3, p: r`Le Theorema Egregium concerne la courbure de Gauss $K$, pas la courbure moyenne $H$.`, c: r`On a bien $K = 0$ pour les deux surfaces. Mais les courbures principales du cylindre sont $0$ et $\pm\dfrac{1}{R}$, donc $|H| = \dfrac{1}{2R}$.`,
      i: r`Quelles sont les courbures principales d'un cylindre ?`, i2: r`Que conserve exactement une isométrie locale ?` },
    { intro: r`Un étudiant étudie un tore $T$ de $\mathbb{R}^3$, avec le théorème de Gauss-Bonnet.`,
      l: [r`Le genre du tore est $1$, donc $\chi(T) = 2 - 2 \times 1 = 0$.`, r`D'après Gauss-Bonnet, $\displaystyle\iint_T K\,dA = 2\pi\chi(T) = 0$.`, r`L'intégrale de $K$ est nulle, donc $K = 0$ en tout point de $T$.`],
      f: 3, p: r`Une intégrale nulle n'entraîne une fonction nulle que si la fonction, continue, est de **signe constant**.`, c: r`Sur un tore de $\mathbb{R}^3$, $K > 0$ du côté extérieur et $K < 0$ du côté intérieur. Les deux contributions se compensent.`,
      i: r`À quoi ressemble la surface d'une bouée près d'un point du trou central ?`, i2: r`Si l'intégrale d'une fonction est nulle, la fonction est-elle nulle ? Pense à $\sin$ sur $[0 ; 2\pi]$.` },
    { intro: r`Un étudiant calcule les courbures de la sphère de rayon $R$, avec la normale intérieure.`,
      l: [r`La normale intérieure en $p$ est $n(p) = -\dfrac{p}{R}$, donc $W_p = -dn_p = \dfrac{1}{R}\text{Id}$.`, r`Les deux courbures principales sont égales à $\dfrac{1}{R}$.`, r`La courbure de Gauss est leur somme : $K = \dfrac{2}{R}$.`, r`$K$ est donc constante sur la sphère.`],
      f: 3, p: r`La courbure de Gauss est le **produit** des courbures principales, c'est-à-dire le déterminant de $W_p$.`, c: r`$K = \dfrac{1}{R} \times \dfrac{1}{R} = \dfrac{1}{R^2}$. La demi-somme donne la courbure moyenne $H = \dfrac{1}{R}$.`,
      i: r`Compare le résultat avec le théorème de Gauss-Bonnet : $\displaystyle\iint K\,dA$ doit valoir $4\pi$.`, i2: r`$K$ et $H$ sont le déterminant et la demi-trace de $W_p$.` }
  ];
  const erreurGdf = () => erreur('sous-variétés, formes et courbures', 'Contrôler l\'emploi d\'un théorème de géométrie', pick(GDF_ERREURS));

  const courbureRevolution = () => {
    let c, u, g, g2; do { c = [rnd(0, 2), rnd(0, 3), rnd(-3, 5), rnd(1, 6)]; u = rnd(1, 3); g = c[0] * u ** 3 + c[1] * u * u + c[2] * u + c[3]; g2 = 6 * c[0] * u + 2 * c[1]; } while ((!c[0] && !c[1]) || g < 1 || g > 40 || [0.1, 0.5, 1, 1.5, 2, 2.5, 3, 4].some((x) => c[0] * x ** 3 + c[1] * x * x + c[2] * x + c[3] <= 0));
    const P = poly(c, 'u'), d1 = poly([3 * c[0], 2 * c[1], c[2]], 'u'), d2 = poly([6 * c[0], 2 * c[1]], 'u');
    return exo({
      title: 'Courbure calculée avec la première forme seulement', skill: 'Appliquer le Theorema Egregium',
      statement: r`Une nappe a pour première forme fondamentale $\mathrm{I} = du^2 + g(u)^2\,dv^2$, avec $g(u) = ${P}$ et $u > 0$.

**Calculer sa courbure de Gauss aux points où $u = ${u}$.**`,
      answer: qa(-g2, g), placeholder: 'Une fraction',
      hint1: r`Ici, $E = 1$, $F = 0$ et $G = g(u)^2$. La formule du cours quand $F = 0$ se simplifie beaucoup.`, hint2: r`Avec $\sqrt{EG} = g$ et $G_u = 2gg'$, montre que $K = -\dfrac{g''(u)}{g(u)}$.`,
      solution: r`$g$ est strictement positive. Avec $E = 1$, $F = 0$ et $G = g^2$, on a $D = \sqrt{EG} = g$, $E_v = 0$ et $G_u = 2gg'$. Donc

$K = -\dfrac{1}{2g}\left(\dfrac{2gg'}{g}\right)' = -\dfrac{(2g')'}{2g} = -\dfrac{g''}{g}$.

Ici, $g'(u) = ${d1}$ et $g''(u) = ${d2}$. En $u = ${u}$, $g(${u}) = ${g}$ et $g''(${u}) = ${g2}$, donc $K = ${ff(-g2, g)}$.

**Contrôle de la formule.** Avec $g(u) = u$, on trouve $K = 0$ : c'est le plan en coordonnées polaires. Avec $g(u) = \sin u$, on trouve $K = 1$ : c'est la sphère de rayon $1$.`
    });
  };

  const courbureGraphe = () => {
    let a, b, c, x, y, d, p, q, D, h; do { a = rnd(-3, 3); b = rnd(-4, 4); c = rnd(-3, 3); d = rnd(-3, 3); x = rnd(-2, 2); y = rnd(-2, 2); p = 2 * a * x + b * y + d; q = b * x + 2 * c * y; D = 1 + p * p + q * q; h = 4 * a * c - b * b; } while (!h || (!p && !q) || D > 21 || (!a && !c));
    const R = [h, D * D];
    return exo({
      title: 'Courbure de Gauss en un point non critique', skill: 'Calculer la courbure d\'un graphe',
      statement: r`Soit $S$ la surface $z = f(x, y)$ avec $f(x, y) = ${lin([a, b, c, d], ['x^2', 'xy', 'y^2', 'x'])}$.

**Calculer sa courbure de Gauss au-dessus du point $(x ; y) = ${vec([x, y])}$.**`,
      answer: qa(...R), placeholder: 'Une fraction',
      hint1: r`Calcule d'abord $f_x$ et $f_y$ au point donné : le point est-il critique ?`, hint2: r`$K = \dfrac{f_{xx}f_{yy} - f_{xy}^2}{(1 + f_x^2 + f_y^2)^2}$.`,
      solution: r`**Dérivées premières.** $f_x = ${lin([2 * a, b, d], ['x', 'y', ''])}$ et $f_y = ${lin([b, 2 * c], ['x', 'y'])}$. Au point donné, $f_x = ${p}$ et $f_y = ${q}$ : le point n'est pas critique, et le dénominateur compte.

**Dérivées secondes.** $f_{xx} = ${2 * a}$, $f_{xy} = ${b}$ et $f_{yy} = ${2 * c}$, donc $f_{xx}f_{yy} - f_{xy}^2 = ${par(2 * a)} \times ${par(2 * c)} - ${par(b)}^2 = ${h}$.

**Résultat.** $1 + f_x^2 + f_y^2 = 1 + ${[p, q].filter(Boolean).map((v) => `${par(v)}^2`).join(' + ')} = ${D}$, donc $K = \dfrac{${h}}{${D}^2} = ${ff(...R)}$.

Le signe de $K$ est celui du déterminant hessien : la surface ressemble à ${h > 0 ? 'un bol' : 'une selle de cheval'} près de ce point.`
    });
  };

  const produitMaximal = () => {
    const a = rnd(1, 4), b = rnd(1, 4), c = rnd(1, 5), k = rnd(1, 4), S = 3 * k, R = [k ** 3, a * b * c];
    return exo({
      title: 'Maximum d\'un produit sous contrainte', skill: 'Mener une recherche d\'extremum lié du début à la fin',
      statement: r`Sur l'ensemble $T$ des $(x ; y ; z)$ tels que $x \ge 0$, $y \ge 0$, $z \ge 0$ et $${lin([a, b, c], ['x', 'y', 'z'])} = ${S}$, soit $F(x, y, z) = xyz$.

**Quel est le maximum de $F$ sur $T$ ?**`,
      answer: qa(...R), placeholder: 'Un nombre',
      hint1: r`Pourquoi le maximum existe-t-il, et pourquoi n'est-il pas atteint sur le bord de $T$ ? Écris ensuite la condition de Lagrange.`, hint2: r`$(yz ; xz ; xy) = \lambda${vec([a, b, c])}$. Multiplie la première égalité par $x$, la deuxième par $y$, la troisième par $z$.`,
      solution: r`**Existence.** $T$ est un triangle fermé et borné de $\mathbb{R}^3$, donc compact. $F$ est continue : elle atteint son maximum. Il est strictement positif, donc il n'est pas atteint sur le bord de $T$, où l'une des coordonnées est nulle.

**Lagrange.** Le gradient de la contrainte est $${vec([a, b, c])} \neq 0$. Au maximum, $yz = ${a === 1 ? '' : a}\lambda$, $xz = ${b === 1 ? '' : b}\lambda$ et $xy = ${c === 1 ? '' : c}\lambda$. On multiplie par $x$, $y$ et $z$ : $xyz = \lambda \times ${lin([a], ['x'])} = \lambda \times ${lin([b], ['y'])} = \lambda \times ${lin([c], ['z'])}$.

Comme $xyz \neq 0$, $\lambda \neq 0$, et donc $${lin([a], ['x'])} = ${lin([b], ['y'])} = ${lin([c], ['z'])}$. Leur somme est $${S}$ : chacun vaut $${k}$.

**Résultat.** $x = ${ff(k, a)}$, $y = ${ff(k, b)}$, $z = ${ff(k, c)}$, et le maximum est $xyz = ${ff(...R)}$. C'est le seul candidat, et le maximum existe : c'est bien lui.`
    });
  };

  Object.assign(G, {
    'complement_L3-GDF'(tier) {
      return tire(tier, {
        1: [formeFermee, vecteursTangents, longueurHelice],
        2: [droiteIntersection, integraleExacte, courburesKH, bordPolygone, genreTriangulation],
        3: [valeursCritiques, extremaQuadratique, signeCourbure, courburesPrincipales, jugerGdf, manqueGdf, ordreGdfA, erreurGdf],
        4: [courbureRevolution, courbureGraphe, produitMaximal, ordreGdfB]
      });
    }
  });

  // ===================================================================== L3-PRF : grandes démonstrations (aucun exercice de simple calcul)
  /** Démonstrations rédigées : { t: ce que l'on démontre, l: étapes, h: [[hypothèse, rang de l'étape, raison], …] } */
  const PREUVES_ETAPES = [
    { t: r`**Convergence dominée.** Si $f_n \to f$ presque partout et s'il existe $g$ intégrable telle que $|f_n| \le g$ presque partout pour tout $n$, alors $\int |f_n - f|\,d\mu \to 0$.`,
      l: [r`À la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout.`, r`On pose $h_n = 2g - |f_n - f|$. On a $|f_n - f| \le |f_n| + |f| \le 2g$, donc $h_n \ge 0$, et $h_n \to 2g$ presque partout.`, r`Le lemme de Fatou donne $\int 2g\,d\mu \le \liminf \int h_n\,d\mu$.`, r`On soustrait $\int 2g\,d\mu$ des deux côtés, avec $\int h_n\,d\mu = \int 2g\,d\mu - \int |f_n - f|\,d\mu$ : il reste $\limsup \int |f_n - f|\,d\mu \le 0$.`],
      h: [[r`la fonction $g$ est d'intégrale finie`, 4, r`Développer $\int h_n\,d\mu$, puis soustraire $\int 2g\,d\mu$ des deux côtés, demande que ce nombre soit fini. Avec $+\infty$ des deux côtés, l'inégalité ne dirait rien.`], [r`les fonctions auxquelles on applique le lemme de Fatou sont positives`, 3, r`Le lemme de Fatou est utilisé à l'étape $3$. Sa condition de positivité a été préparée à l'étape précédente.`]] },
    { t: r`**Théorème de Baire.** Dans un espace métrique complet $E$, toute intersection d'une suite $(U_n)$ d'ouverts denses est dense. On part d'une boule ouverte $B$, et l'on cherche un point commun à $B$ et à tous les $U_n$.`,
      l: [r`$U_0 \cap B$ est un ouvert non vide : il contient une boule fermée $B_f(x_0, r_0)$ avec $0 < r_0 \le 1$.`, r`De proche en proche, $U_{n+1} \cap B(x_n, r_n)$ contient une boule fermée $B_f(x_{n+1}, r_{n+1})$ avec $0 < r_{n+1} \le 2^{-(n+1)}$.`, r`Pour $p, q \ge n$, $x_p$ et $x_q$ sont dans $B_f(x_n, r_n)$, donc $d(x_p, x_q) \le 2r_n \le 2 \times 2^{-n}$ : la suite $(x_n)$ est de Cauchy.`, r`Cette suite converge donc vers un point $x$ de $E$.`, r`Pour $n$ fixé, $x$ est limite de points de $B_f(x_n, r_n)$, donc $x \in B_f(x_n, r_n) \subset U_n$. De même, $x \in B$.`],
      h: [[r`$E$ est complet`, 4, r`L'étape $3$ montre que la suite est de Cauchy. La complétude permet d'en déduire qu'elle converge.`], [r`chaque ouvert de la suite est dense`, 1, r`Dès la première étape, la densité de $U_0$ assure que $U_0 \cap B$ n'est pas vide. Elle sert de nouveau à l'étape $2$ pour les ouverts suivants.`], [r`les boules choisies sont fermées`, 5, r`Une limite de points d'une boule fermée reste dans cette boule. Avec des boules ouvertes, $x$ pourrait être sur le bord, donc hors de $U_n$.`], [r`les rayons tendent vers $0$`, 3, r`C'est ce qui rend la suite des centres de Cauchy : $d(x_p, x_q) \le 2r_n$, qui tend vers $0$.`]] },
    { t: r`**Théorème de Banach-Steinhaus.** Soit $E$ un espace de Banach et $(T_i)$ une famille d'applications linéaires continues de $E$ dans $F$, bornée en chaque point : $\sup_i \|T_i(x)\| < +\infty$ pour tout $x$. Alors $\sup_i \|T_i\| < +\infty$.`,
      l: [r`Pour $n \ge 1$, soit $F_n = \{x \in E \mid \|T_i(x)\| \le n \text{ pour tout } i\}$. C'est une intersection d'images réciproques de fermés, donc un fermé.`, r`Tout $x \in E$ est dans l'un de ces ensembles : $E = \bigcup_n F_n$.`, r`D'après le théorème de Baire, l'un d'eux, $F_{n_0}$, contient une boule fermée $B_f(x_0, \rho)$ avec $\rho > 0$.`, r`Pour $\|u\| \le 1$ et pour tout $i$ : $\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le 2n_0$.`, r`Donc $\|T_i\| \le \dfrac{2n_0}{\rho}$ pour tout $i$.`],
      h: [[r`$E$ est complet`, 3, r`C'est l'hypothèse du théorème de Baire, que l'on applique à cette étape.`], [r`chaque $T_i$ est continue`, 1, r`Les $x \mapsto \|T_i(x)\|$ sont alors continues, et les ensembles $F_n$ sont fermés.`], [r`la famille est bornée en chaque point`, 2, r`Pour $x$ fixé, $\sup_i \|T_i(x)\|$ est fini : il est inférieur à un entier $n$, donc $x \in F_n$.`], [r`chaque $T_i$ est linéaire`, 4, r`On écrit $\rho T_i(u) = T_i(x_0 + \rho u) - T_i(x_0)$ : c'est la linéarité. Elle ramène la boule en $0$.`]] },
    { t: r`**Inversion locale, première partie.** Soit $f : U \to \mathbb{R}^n$ de classe $\mathcal{C}^{{1}}$, avec $f(0) = 0$ et $df(0) = \text{Id}$. Alors, pour $y$ assez proche de $0$, l'équation $f(x) = y$ a une unique solution $x$ dans une boule de centre $0$.`,
      l: [r`On pose $\varphi_y(x) = x - f(x) + y$ : résoudre $f(x) = y$, c'est chercher un point fixe de $\varphi_y$. On a $d\varphi_y(0) = \text{Id} - df(0) = 0$.`, r`Il existe donc $\rho > 0$ tel que $\|d\varphi_y(x)\| \le \dfrac{1}{2}$ sur toute la boule $B_f(0, \rho)$.`, r`Par l'inégalité des accroissements finis, $\|\varphi_y(x) - \varphi_y(x')\| \le \dfrac{1}{2}\|x - x'\|$ sur cette boule.`, r`On en déduit $\|\varphi_y(x)\| \le \dfrac{\rho}{2} + \|y\| < \rho$ : la boule est envoyée dans elle-même.`, r`Le théorème du point fixe de Picard donne un unique $x \in B_f(0, \rho)$ tel que $\varphi_y(x) = x$.`],
      h: [[r`$df$ est continue en $0$`, 2, r`On sait seulement que $d\varphi_y(0) = 0$. La continuité de $df$ permet de passer du point $0$ à une boule entière.`], [r`$df(0) = \text{Id}$`, 1, r`C'est ce qui donne $d\varphi_y(0) = 0$, point de départ de la contraction.`], [r`$\|y\| < \dfrac{\rho}{2}$`, 4, r`Cette condition assure que $\varphi_y$ envoie la boule dans elle-même. Sans elle, le théorème de Picard ne s'applique pas.`], [r`une boule est convexe`, 3, r`L'inégalité des accroissements finis demande que le segment $[x ; x']$ reste dans le domaine où la différentielle est majorée.`], [r`la boule fermée est complète`, 5, r`C'est une hypothèse du théorème de Picard, appliqué à cette étape.`]] },
    { t: r`**Existence d'un $p$-Sylow.** Soit $G$ un groupe d'ordre $p^\alpha m$, avec $p$ premier et $p \nmid m$. Alors $G$ a un sous-groupe d'ordre $p^\alpha$. On sait que $p$ ne divise pas $N = \binom{p^\alpha m}{p^\alpha}$.`,
      l: [r`$G$ agit par translation sur l'ensemble de ses parties à $p^\alpha$ éléments, qui a $N$ éléments.`, r`L'une des orbites, celle d'une partie $A$, a un cardinal non divisible par $p$.`, r`Soit $H$ le stabilisateur de $A$. On a $|G| = |\mathcal{O}_A| \times |H|$. Comme $p^\alpha$ est premier avec $|\mathcal{O}_A|$, il divise $|H|$.`, r`Soit $a \in A$. Pour tout $h \in H$, $ha \in A$, et l'application $h \mapsto ha$ est injective. Donc $|H| \le p^\alpha$.`, r`Finalement, $|H| = p^\alpha$ : $H$ est un $p$-Sylow.`],
      h: [[r`$p$ ne divise pas $N$`, 2, r`$N$ est la somme des cardinaux des orbites. S'ils étaient tous divisibles par $p$, $N$ le serait aussi.`], [r`on peut simplifier par $a$ dans un groupe`, 4, r`$ha = h'a$ entraîne $h = h'$ : c'est l'injectivité, qui donne $|H| \le |A|$.`], [r`$\mathcal{O}_A$ a un cardinal non divisible par $p$`, 3, r`L'étape $2$ l'établit. L'étape $3$ l'utilise : $p^\alpha$ divise $|\mathcal{O}_A| \times |H|$ et est premier avec $|\mathcal{O}_A|$, donc il divise $|H|$ (théorème de Gauss).`]] }
  ];
  const etapeHypothese = () => {
    const P = pick(PREUVES_ETAPES), [h, n, p] = pick(P.h);
    return exo({
      title: 'À quelle étape sert l\'hypothèse', skill: 'Repérer où une hypothèse intervient dans une démonstration',
      statement: `${P.t}\n\n${P.l.map((s, i) => `**Étape ${i + 1}.** ${s}`).join('\n\n')}\n\n**À quelle étape utilise-t-on pour la première fois le fait suivant : ${h} ?**\n\n*Écrire le numéro de l'étape.*`,
      answer: String(n), placeholder: 'Un numéro',
      hint1: 'Pour chaque étape, demande-toi quel théorème ou quelle propriété justifie le passage à la ligne suivante.', hint2: 'Supprime le fait en question, et relis la preuve depuis le début : quelle est la première phrase que tu ne peux plus justifier ?',
      solution: `Le fait « ${h} » sert à l'**étape ${n}**.\n\n${p}`
    });
  };

  // 4e élément : rangs des idées qui donneraient aussi une preuve du même résultat, jamais proposées comme réponses fausses
  const IDEES = [
    [r`le théorème de convergence dominée, à partir du lemme de Fatou`, r`Travailler avec les fonctions positives $2g - |f_n - f|$`, r`Le lemme de Fatou demande des fonctions positives. La domination donne $|f_n - f| \le 2g$.`],
    [r`le théorème de Baire`, r`Emboîter des boules fermées dont les rayons tendent vers $0$`, r`Les centres forment une suite de Cauchy, et la limite est dans toutes les boules.`],
    [r`le théorème de Banach-Steinhaus`, r`Appliquer le théorème de Baire aux fermés $F_n = \{x \mid \|T_i(x)\| \le n \text{ pour tout } i\}$`, r`Une boule entière où la même borne convient, puis la linéarité : on obtient une borne sur la boule unité.`, [1, 8]],
    [r`qu'une fonction $f$ de classe $\mathcal{C}^{{1}}$ avec $df(0) = \text{Id}$ est bijective près de $0$`, r`Chercher un point fixe de $x \mapsto x - f(x) + y$`, r`Cette application est contractante près de $0$, car sa différentielle y est nulle.`],
    [r`qu'un groupe d'ordre $p^\alpha m$, avec $p \nmid m$, a un sous-groupe d'ordre $p^\alpha$`, r`Faire agir $G$ par translation sur ses parties à $p^\alpha$ éléments`, r`Une orbite a un cardinal non divisible par $p$. Le stabilisateur correspondant est le sous-groupe cherché.`],
    [r`que deux $p$-Sylow $P$ et $Q$ sont conjugués`, r`Faire agir $Q$ par translation sur l'ensemble $G/P$`, r`Le nombre de classes n'est pas divisible par $p$ : il y a un point fixe $gP$, qui donne $Q = gPg^{-1}$.`, [6]],
    [r`que le nombre de $p$-Sylow est congru à $1$ modulo $p$`, r`Faire agir un $p$-Sylow $P$ par conjugaison sur l'ensemble des $p$-Sylow`, r`Le nombre de points fixes est congru au nombre de $p$-Sylow, et $P$ est le seul point fixe.`, [4, 5]],
    [r`que $p$ ne divise pas $\binom{p^\alpha m}{p^\alpha}$ quand $p \nmid m$`, r`Écrire ce nombre comme un produit de quotients et comparer les exposants de $p$`, r`Dans chaque quotient $\dfrac{p^\alpha m - j}{p^\alpha - j}$ avec $j \ge 1$, le numérateur et le dénominateur ont le même exposant de $p$.`],
    [r`qu'une limite simple d'applications linéaires continues sur un espace de Banach est continue`, r`Montrer que la suite des normes est bornée, puis passer à la limite dans $\|T_k(x)\| \le M\|x\|$`, r`La suite converge en chaque point, donc elle est bornée en chaque point : Banach-Steinhaus donne $M$.`, [1, 2]]
  ];
  const ideeDeDepart = () => {
    const b = pick(IDEES), f = melange(IDEES.filter((x, i) => x !== b && !(b[3] || []).includes(i)));
    return qcm({
      title: 'Retrouver l\'idée d\'une démonstration', skill: 'Associer un théorème à l\'idée de sa preuve',
      statement: `On veut démontrer ${b[0]}.\n\n**Quelle est l'idée de départ ?**`, options: [b[1], ...f.slice(0, 3).map((x) => x[1])],
      explanations: ['', ...f.slice(0, 3).map((x) => `Cette idée sert à démontrer ${x[0]}. Compare avec ce que l'on cherche ici.`)],
      hint1: 'De quels objets parle l\'énoncé : des fonctions, des boules, des applications linéaires, un groupe ?', hint2: 'Pour chaque idée proposée, demande-toi quel théorème elle permet d\'appliquer, et ce que l\'on obtient à la fin.',
      solution: `L'idée est la suivante. ${b[1]}.\n\n${b[2]}`
    });
  };

  const ordrePrfCourt = () => pick([
    () => preuve('corollaire du théorème de Baire', r`Soit $E$ un espace métrique complet non vide, réunion d'une suite de fermés $(F_n)$. On veut démontrer que l'un des $F_n$ contient une boule ouverte.`, [
      r`On suppose le contraire : aucun $F_n$ ne contient de boule ouverte. On pose $U_n = E \setminus F_n$.`,
      r`Chaque $U_n$ est ouvert, et toute boule ouverte le rencontre : les $U_n$ sont des ouverts denses.`,
      r`On applique le théorème de Baire à ces ouverts denses : leur intersection est dense, donc elle contient un point $x$.`,
      r`Ce point $x$ n'est dans aucun $F_n$ : cela contredit $E = \bigcup F_n$.`
    ], r`Passer au complémentaire échange « ouvert dense » et « fermé sans boule ouverte ».`),
    () => preuve('une limite simple d\'applications linéaires continues', r`Soit $E$ un espace de Banach et $(T_k)$ une suite d'applications linéaires continues telle que $T_k(x) \to T(x)$ pour tout $x \in E$. On veut démontrer que $T$ est linéaire et continue.`, [
      r`On fixe $x$. La suite $(T_k(x))$ converge, donc elle est bornée.`,
      r`Cela vaut pour chaque $x$ et $E$ est un espace de Banach : le théorème de Banach-Steinhaus donne $M = \sup_k \|T_k\| < +\infty$.`,
      r`Avec ce nombre $M$, on a $\|T_k(x)\| \le M\|x\|$ pour tout $k$ et tout $x$.`,
      r`On fait tendre $k$ vers $+\infty$ dans cette inégalité : $\|T(x)\| \le M\|x\|$.`,
      r`Comme $T$ est linéaire, par passage à la limite, cette dernière majoration signifie qu'elle est continue, avec $\|T\| \le M$.`
    ], r`Pour des fonctions quelconques, une limite simple de fonctions continues n'est pas toujours continue.`),
    () => preuve('un p-Sylow unique est distingué', r`Soit $G$ un groupe fini qui a un unique $p$-Sylow $P$. On veut démontrer que $P$ est distingué.`, [
      r`Soit $g \in G$. On considère $gPg^{-1}$.`,
      r`La conjugaison par $g$ est un automorphisme de $G$ : $gPg^{-1}$ est donc un sous-groupe de même cardinal que $P$.`,
      r`Par ce calcul de cardinal, $gPg^{-1}$ est aussi un $p$-Sylow de $G$.`,
      r`Il n'y en a qu'un, donc $gPg^{-1} = P$. Comme $g$ est quelconque, $P$ est distingué.`
    ], r`C'est l'outil principal pour montrer qu'un groupe n'est pas simple.`),
    () => preuve('la réciproque locale est lipschitzienne', r`On suppose que $\varphi(x) = x - f(x)$ est $\frac{1}{2}$-lipschitzienne sur une boule où $f$ est injective, de réciproque $g$. On veut démontrer que $g$ est $2$-lipschitzienne.`, [
      r`Pour $x$ et $x'$ dans la boule, on écrit $x - x' = \big(\varphi(x) - \varphi(x')\big) + \big(f(x) - f(x')\big)$.`,
      r`On prend les normes dans cette égalité : $\|x - x'\| \le \dfrac{1}{2}\|x - x'\| + \|f(x) - f(x')\|$.`,
      r`On retranche $\dfrac{1}{2}\|x - x'\|$ des deux côtés, puis on double : $\|x - x'\| \le 2\|f(x) - f(x')\|$.`,
      r`On choisit $x = g(y)$ et $x' = g(y')$ dans cette dernière inégalité : $\|g(y) - g(y')\| \le 2\|y - y'\|$.`
    ], r`Une application proche de l'identité ne peut pas écraser les distances : sa réciproque les contrôle.`)
  ])();

  const DOM_VRAI = [
    propo(r`$f_n(x) = \cos(nx)e^{-x}$ sur $[0 ; +\infty[$, avec $g(x) = e^{-x}$`, true, r`$|\cos| \le 1$, et $e^{-x}$ est intégrable sur $[0 ; +\infty[$. (Les $f_n$ ne convergent pas, mais la domination est correcte.)`),
    propo(r`$f_n(x) = x^n$ sur $[0 ; 1]$, avec $g(x) = 1$`, true, r`$0 \le x^n \le 1$, et une constante est intégrable sur un intervalle borné.`),
    propo(r`$f_n(x) = \dfrac{n\sin(x/n)}{1 + x^4}$ sur $[0 ; +\infty[$, avec $g(x) = \dfrac{x}{1 + x^4}$`, true, r`$|\sin(t)| \le t$ pour $t \ge 0$, donc $|n\sin(x/n)| \le x$. En $+\infty$, $g(x)$ est équivalente à $\dfrac{1}{x^3}$ : $g$ est intégrable.`),
    propo(r`$f_n(x) = \dfrac{1}{1 + nx^2}$ sur $[1 ; +\infty[$, avec $g(x) = \dfrac{1}{x^2}$`, true, r`$1 + nx^2 \ge x^2$ pour $n \ge 1$, et $\dfrac{1}{x^2}$ est intégrable sur $[1 ; +\infty[$.`),
    propo(r`$f_n(x) = \dfrac{\sin(nx)}{\sqrt{x}}$ sur $]0 ; 1]$, avec $g(x) = \dfrac{1}{\sqrt{x}}$`, true, r`$|\sin| \le 1$, et $\dfrac{1}{\sqrt{x}}$ est intégrable sur $]0 ; 1]$ : son intégrale vaut $2$.`),
    propo(r`$f_n(x) = \dfrac{e^{-x^2/n}}{1 + x^2}$ sur $\mathbb{R}$, avec $g(x) = \dfrac{1}{1 + x^2}$`, true, r`L'exponentielle est au plus $1$, et $g$ est intégrable, d'intégrale $\pi$.`)
  ], DOM_FAUX = [
    propo(r`$f_n(x) = \dfrac{\cos(nx)}{x}$ sur $[1 ; +\infty[$, avec $g(x) = \dfrac{1}{x}$`, false, r`La majoration est vraie, mais $\dfrac{1}{x}$ n'est pas intégrable sur $[1 ; +\infty[$.`),
    propo(r`$f_n(x) = nx^n$ sur $[0 ; 1]$, avec $g(x) = n$`, false, r`Cette « domination » dépend de $n$. Il faut une seule fonction $g$ pour tous les $n$.`),
    propo(r`$f_n(x) = ne^{-nx}$ sur $]0 ; 1]$, avec $g(x) = 1$`, false, r`La majoration est fausse : $f_2\left(\frac{1}{10}\right) = 2e^{-0{,}2} > 1$.`),
    propo(r`$f_n = \mathbf{1}_{[n ; n+1]}$ sur $\mathbb{R}$, avec $g(x) = 1$`, false, r`$g = 1$ n'est pas intégrable sur $\mathbb{R}$. D'ailleurs, $f_n \to 0$, mais $\int f_n = 1$.`),
    propo(r`$f_n(x) = \dfrac{\sin(nx)}{x}$ sur $]0 ; 1]$, avec $g(x) = \dfrac{1}{x}$`, false, r`$\dfrac{1}{x}$ n'est pas intégrable sur $]0 ; 1]$.`),
    propo(r`$f_n(x) = \left(1 + \dfrac{x}{n}\right)^ne^{-x}$ sur $[0 ; +\infty[$, avec $g(x) = 1$`, false, r`On a bien $0 \le f_n \le 1$, mais $1$ n'est pas intégrable sur $[0 ; +\infty[$.`)
  ];
  const domination = () => juger({
    titre: 'Reconnaître une domination correcte', competence: 'Vérifier l\'hypothèse de domination', sujet: r`Pour $n \ge 1$, les propositions justes sont celles où la fonction $g$ vérifie **l'hypothèse de domination** du théorème de convergence dominée.`, vrai: DOM_VRAI, faux: DOM_FAUX,
    indice: r`Trois points à contrôler : $|f_n| \le g$ pour tout $n$, $g$ ne dépend pas de $n$, et un troisième. Lequel ?`, indice2: r`$g$ doit être intégrable : $\dfrac{1}{x^a}$ l'est sur $[1 ; +\infty[$ si $a > 1$, et sur $]0 ; 1]$ si $a < 1$.`
  });

  const constanteInversion = () => {
    let a, b; do { b = rnd(3, 9); a = rnd(1, b - 1); } while (pgcd(a, b) > 1); const rho = rnd(1, 6), R = [[(b - a) * rho, b], [b, b - a]];
    return exo({
      title: 'Refaire la preuve de l\'inversion locale avec un autre rapport', skill: 'Suivre une constante dans une démonstration',
      statement: r`Soit $f$ de classe $\mathcal{C}^{{1}}$ avec $f(0) = 0$. On suppose que $\|\text{Id} - df(x)\| \le ${ff(a, b)}$ pour tout $x \in B_f(0, ${rho})$. On reprend la preuve du théorème d'inversion locale avec $\varphi_y(x) = x - f(x) + y$.

**Donner le plus grand rayon $s$ pour lequel la preuve montre que $f(x) = y$ a une unique solution dans $B_f(0, ${rho})$ dès que $\|y\| < s$, puis la constante de Lipschitz $C$ qu'elle donne pour la réciproque.**

*Écrire le couple $(s ; C)$.*`,
      answer: repF(R), placeholder: '(s ; C)',
      hint1: r`À quelle condition sur $\|y\|$ la boule est-elle envoyée dans elle-même par $\varphi_y$ ?`, hint2: r`$\|\varphi_y(x)\| \le k\rho + \|y\|$ avec $k = ${ff(a, b)}$ et $\rho = ${rho}$. Pour la réciproque : $\|x - x'\| \le k\|x - x'\| + \|f(x) - f(x')\|$.`,
      solution: r`On note $k = ${ff(a, b)}$ et $\rho = ${rho}$.

**Contraction.** La boule est convexe. L'inégalité des accroissements finis montre que $\varphi_y$ est $k$-lipschitzienne, et $k < 1$.

**Boule stable.** $\|\varphi_y(x)\| \le \|\varphi_y(x) - \varphi_y(0)\| + \|\varphi_y(0)\| \le k\rho + \|y\|$. C'est inférieur à $\rho$ dès que $\|y\| < (1 - k)\rho = ${ff(...R[0])}$. La boule fermée est complète : le théorème de Picard donne une unique solution. Donc $s = ${ff(...R[0])}$.

**Réciproque.** De $x - x' = \big(\varphi_y(x) - \varphi_y(x')\big) + \big(f(x) - f(x')\big)$, on tire $(1 - k)\|x - x'\| \le \|f(x) - f(x')\|$. Donc $C = \dfrac{1}{1 - k} = ${ff(...R[1])}$.

**Contrôle.** Avec $k = \dfrac{1}{2}$, on retrouve les constantes du cours : $\dfrac{\rho}{2}$ et $2$.`
    });
  };

  const borneSteinhaus = () => {
    let n0, m0, p, q; do { n0 = rnd(2, 12); m0 = rnd(1, n0 - 1); p = rnd(1, 4); q = rnd(2, 9); } while (pgcd(p, q) > 1 || p >= q);
    const R = [(n0 + m0) * q, p];
    return exo({
      title: 'Suivre la constante dans la preuve de Banach-Steinhaus', skill: 'Reproduire l\'étape de linéarité',
      statement: r`Soit $(T_i)$ une famille d'applications linéaires continues sur un espace de Banach $E$. On sait que, pour tout $i$ :

• $\|T_i(x)\| \le ${n0}$ pour tout $x$ de la boule fermée $B_f(x_0, \rho)$, avec $\rho = ${ff(p, q)}$ ;

• $\|T_i(x_0)\| \le ${m0}$.

**Quelle majoration de $\|T_i\|$ obtient-on en adaptant la fin de la preuve du théorème de Banach-Steinhaus ?**

*Écrire le nombre $C$ tel que $\|T_i\| \le C$.*`,
      answer: qa(...R), placeholder: 'Un nombre',
      hint1: r`Pour $\|u\| \le 1$, écris $\rho T_i(u)$ comme une différence de deux valeurs de $T_i$ dans la boule.`, hint2: r`$\rho T_i(u) = T_i(x_0 + \rho u) - T_i(x_0)$. Les deux termes n'ont pas la même majoration.`,
      solution: r`Soit $\|u\| \le 1$. Le point $x_0 + \rho u$ est dans la boule $B_f(x_0, \rho)$. Par linéarité,

$\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le \|T_i(x_0 + \rho u)\| + \|T_i(x_0)\| \le ${n0} + ${m0} = ${n0 + m0}$.

Donc $\|T_i(u)\| \le ${n0 + m0} \div ${ff(p, q)} = ${ff(...R)}$ pour tout $u$ de la boule unité : $C = ${ff(...R)}$.

Dans le cours, on majore aussi $\|T_i(x_0)\|$ par $n_0$, ce qui donne $\dfrac{2n_0}{\rho}$. Ici, on a une information plus précise au centre, donc une meilleure constante. L'essentiel reste que $C$ ne dépend pas de $i$.`
    });
  };

  const rangBaire = () => {
    const b = rnd(2, 5), a = rnd(1, 4), M = pick([10, 20, 50, 100, 200, 500, 1000]); let n = 0; while (2 * a * M > b ** n) n++;
    const g3 = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, r`\,`);
    return exo({
      title: 'Contrôler les boules emboîtées de la preuve de Baire', skill: 'Démontrer qu\'une suite est de Cauchy',
      statement: r`Dans la preuve du théorème de Baire, on construit des boules fermées emboîtées $B_f(x_n, r_n)$ avec, cette fois, $r_n = \dfrac{${a}}{${b}^n}$.

**Quel est le plus petit rang $n$ pour lequel la preuve garantit $d(x_p, x_q) \le \dfrac{1}{${g3(M)}}$ pour tous $p, q \ge n$ ?**`,
      answer: String(n), placeholder: 'Un entier',
      hint1: r`Si $p, q \ge n$, dans quelle boule sont les deux centres $x_p$ et $x_q$ ?`, hint2: r`Deux points de $B_f(x_n, r_n)$ sont à distance au plus $2r_n$, d'après l'inégalité triangulaire.`,
      solution: r`Les boules sont emboîtées : pour $p, q \ge n$, $x_p$ et $x_q$ sont dans $B_f(x_n, r_n)$. En passant par le centre,

$d(x_p, x_q) \le d(x_p, x_n) + d(x_n, x_q) \le 2r_n = \dfrac{${2 * a}}{${b}^n}$.

On cherche le premier $n$ tel que $\dfrac{${2 * a}}{${b}^n} \le \dfrac{1}{${g3(M)}}$, c'est-à-dire $${b}^n \ge ${g3(2 * a * M)}$.

$${b}${n > 2 ? `^{${n - 1}}` : ''} = ${g3(b ** (n - 1))}$ ne suffit pas, et $${b}^${n > 9 ? `{${n}}` : n} = ${g3(b ** n)}$ suffit : $n = ${n}$.

**Ce qui compte.** Un tel rang existe pour toute précision, car $r_n \to 0$ : la suite des centres est de Cauchy. C'est ensuite la complétude qui donne la limite.`
    });
  };

  const valuationBinomiale = () => {
    let p, al, be, m; do { p = pick([2, 2, 3, 3, 5, 7]); al = rnd(2, 5); be = rnd(1, al); m = rnd(2, 11); } while (m % p === 0 || p ** al * m > 3000 || p ** be < 3);
    const n = p ** al * m, k = p ** be;
    return exo({
      title: 'Adapter le lemme arithmétique de Sylow', skill: 'Réutiliser l\'argument d\'une démonstration',
      statement: r`On note $v_p(k)$ l'exposant de $p$ dans la décomposition de $k$ en facteurs premiers. Soit $N = \dbinom{${n}}{${k}}$, où $${n} = ${p}^${al} \times ${m}$${be > 1 ? ` et $${k} = ${p}^${be}$` : ''}.

**En adaptant la preuve du lemme arithmétique, calculer $v_{${p}}(N)$.**`,
      answer: String(al - be), placeholder: 'Un entier',
      hint1: r`Écris $N$ comme le produit des quotients $\dfrac{${n} - j}{${k} - j}$ pour $j$ de $0$ à $${k - 1}$.`, hint2: r`Pour $1 \le j < ${k}$, compare $v_{${p}}(${n} - j)$ et $v_{${p}}(${k} - j)$ avec $v_{${p}}(j)$. Il reste le quotient $j = 0$.`,
      solution: r`$N = \displaystyle\prod_{j=0}^{${k - 1}} \dfrac{${n} - j}{${k} - j}$.

**Pour $j \ge 1$.** Comme $1 \le j < ${k}$, $v_{${p}}(j) < ${be}$. Donc $v_{${p}}(${n} - j) = v_{${p}}(j)$ et $v_{${p}}(${k} - j) = v_{${p}}(j)$ : dans ces quotients, les puissances de $${p}$ se compensent.

**Pour $j = 0$.** Le quotient est $\dfrac{${n}}{${k}} = ${n / k}$${al === be ? '' : r`, avec $${n / k} = ${al - be > 1 ? `${p}^${al - be}` : p} \times ${m}$`}, d'exposant $${al - be}$.

**Conclusion.** $v_{${p}}(N) = ${al - be}$. ${al === be ? r`C'est le cas du lemme : $${p}$ ne divise pas $N$, et la preuve d'existence d'un $${p}$-Sylow peut commencer.` : r`$${p}$ divise $N$ : le début de la preuve de Sylow, qui cherche une orbite de cardinal non divisible par $${p}$, ne s'applique donc pas tel quel aux parties à $${k}$ éléments.`}`
    });
  };

  const CONTRE = [
    [r`Si $f_n \to f$ en tout point de $[0 ; 1]$, avec des fonctions intégrables, alors $\int f_n \to \int f$.`, r`$f_n$ égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs`, [r`$f_n(x) = x^n$`, r`$f_n$ égale à $1$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs`, r`$f_n(x) = \dfrac{\cos(nx)}{n}$`],
      r`$f_n \to 0$ en tout point, mais $\int f_n = 1$ : il manque la domination. Dans les autres exemples, les intégrales tendent bien vers $0$, et l'on peut dominer par $1$.`,
      [r`Les intégrales valent $\frac{1}{n + 1}$ et tendent vers $0$ : elles tendent bien vers l'intégrale de la limite.`,
        r`Les intégrales valent $\frac{1}{n}$ et tendent vers $0$, comme la suite $(f_n)$ en tout point : la conclusion est vraie.`,
        r`$|f_n| \le \frac{1}{n}$ : les intégrales tendent vers $0$, et la conclusion est vraie.`]],
    [r`Si $|f_n| \le 1$ et $f_n \to f$ en tout point de $\mathbb{R}$, avec des fonctions intégrables, alors $\int f_n \to \int f$.`, r`$f_n = \mathbf{1}_{[n ; n+1]}$`, [r`$f_n = \dfrac{1}{n^2}\mathbf{1}_{[0 ; n]}$`, r`$f_n = \mathbf{1}_{[0 ; 1/n]}$`, r`$f_n = \dfrac{1}{n}\mathbf{1}_{[0 ; 1]}$`],
      r`$f_n \to 0$ en tout point, mais $\int f_n = 1$. Une constante ne domine pas correctement sur $\mathbb{R}$ : elle n'est pas intégrable. Pour les trois autres suites, $\int f_n = \dfrac{1}{n} \to 0$.`,
      [r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie, même si le support s'étale.`,
        r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie pour cette suite.`,
        r`L'intégrale vaut $\frac{1}{n}$ et tend vers $0$ : la conclusion est vraie pour cette suite.`]],
    [r`Dans tout espace métrique, une intersection d'une suite d'ouverts denses est dense.`, r`$E = \mathbb{Q} = \{q_0, q_1, \dots\}$ et $U_n = \mathbb{Q} \setminus \{q_n\}$`, [r`$E = \mathbb{R}$ et $U_n = \mathbb{R} \setminus \{n\}$`, r`$E = ]0 ; 1[$ et $U_n = E \setminus \left\{\frac{1}{n + 2}\right\}$`, r`$E = \mathbb{Q}$ et $U_n = \mathbb{Q} \setminus \{n\}$`],
      r`L'intersection est vide : il manque la complétude. Dans les autres exemples, l'intersection reste dense, même quand $E$ n'est pas complet : le théorème donne une condition suffisante.`,
      [r`On retire de $\mathbb{R}$ les entiers naturels : ce qui reste est encore dense. La conclusion est vraie.`,
        r`On retire de $]0 ; 1[$ les points $\frac{1}{n + 2}$ : ce qui reste est encore dense. La conclusion est vraie.`,
        r`On retire de $\mathbb{Q}$ les entiers naturels : ce qui reste est encore dense dans $\mathbb{Q}$. La conclusion est vraie.`]],
    [r`Une famille d'applications linéaires continues bornée en chaque point d'un espace normé est bornée en norme.`, r`$E = \mathbb{R}[X]$ avec $\|P\| = \max |a_k|$, et $T_n(P) = na_n$`, [r`$E = \mathbb{R}[X]$ avec $\|P\| = \max |a_k|$, et $T_n(P) = a_n$`, r`$E = \ell^2$, et $T_n(x) = nx_n$`, r`$E = \ell^2$, et $T_n(x) = x_n$`],
      r`Pour $P$ fixé, $na_n = 0$ dès que $n > \deg P$, mais $\|T_n\| = n$ : il manque la complétude. Sur $\ell^2$, $T_n(x) = nx_n$ n'est pas bornée en chaque point : prendre $x_n = n^{-3/4}$ pour $n \ge 1$. Les deux autres familles sont bornées en norme par $1$.`,
      [r`Ici, $|a_n| \le \|P\|$ : la famille est bornée en norme par $1$. La conclusion est vraie.`,
        r`Cette famille n'est pas bornée en chaque point : prends $x_n = n^{-3/4}$. L'hypothèse n'est pas vérifiée.`,
        r`Ici, $|x_n| \le \|x\|$ : la famille est bornée en norme par $1$. La conclusion est vraie.`]],
    [r`Si $f : \mathbb{R}^2 \to \mathbb{R}^2$ est de classe $\mathcal{C}^{{1}}$ et si $df$ est inversible en tout point, alors $f$ est injective.`, r`$f(x, y) = (e^x\cos y ; e^x\sin y)$`, [r`$f(x, y) = (x^3 ; y)$`, r`$f(x, y) = (x + y ; x - y)$`, r`$f(x, y) = (x^2 ; y^2)$`],
      r`Son jacobien est $e^{2x} \neq 0$, mais $f(x, y + 2\pi) = f(x, y)$ : le théorème d'inversion locale est seulement local. $(x^3 ; y)$ et $(x^2 ; y^2)$ ont une différentielle non inversible en $(0 ; 0)$, et $(x + y ; x - y)$ est bijective.`,
      [r`La différentielle n'est pas inversible en $(0 ; 0)$, car $3x^2$ s'annule : l'hypothèse n'est pas vérifiée.`,
        r`C'est une application linéaire bijective : elle est injective. La conclusion est vraie.`,
        r`Cette application n'est pas injective, mais sa différentielle est nulle en $(0 ; 0)$ : l'hypothèse n'est pas vérifiée.`]],
    [r`Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et si $f'(0) \neq 0$, alors $f$ est injective sur un intervalle ouvert contenant $0$.`, r`$f(x) = \dfrac{x}{2} + x^2\sin\left(\dfrac{1}{x}\right)$, avec $f(0) = 0$`, [r`$f(x) = x^3$`, r`$f(x) = |x|$`, r`$f(x) = x + x^2$`],
      r`$f'(0) = \dfrac{1}{2}$, mais $f'$ change de signe aussi près de $0$ que l'on veut : il manque la continuité de $f'$. $x^3$ a une dérivée nulle en $0$, $|x|$ n'y est pas dérivable, et $x + x^2$ est injective près de $0$.`,
      [r`$f'(0) = 0$ : l'hypothèse n'est pas vérifiée. De plus, cette fonction est injective.`,
        r`Cette fonction n'est pas dérivable en $0$ : l'hypothèse n'est pas vérifiée.`,
        r`$f'(0) = 1$ et $f$ est strictement croissante près de $0$ : la conclusion est vraie.`]],
    [r`Si $d$ divise l'ordre d'un groupe fini $G$, alors $G$ a un sous-groupe d'ordre $d$.`, r`$G = \mathfrak{A}_4$ et $d = 6$`, [r`$G = \mathfrak{S}_3$ et $d = 2$`, r`$G = \mathbb{Z}/12\mathbb{Z}$ et $d = 6$`, r`$G = \mathfrak{A}_4$ et $d = 4$`],
      r`$\mathfrak{A}_4$ est d'ordre $12$ et n'a pas de sous-groupe d'ordre $6$. Sylow ne garantit que les puissances d'un nombre premier : $\mathfrak{A}_4$ a bien un sous-groupe d'ordre $4$.`,
      [r`Une transposition engendre un sous-groupe d'ordre $2$ : la conclusion est vraie.`,
        r`Un groupe cyclique a un sous-groupe pour chaque diviseur de son ordre : la conclusion est vraie.`,
        r`Ce groupe a un sous-groupe d'ordre $4$, formé de l'identité et des doubles transpositions : la conclusion est vraie.`]],
    [r`Dans un espace métrique complet, une intersection quelconque d'ouverts denses est dense.`, r`Les ouverts $\mathbb{R} \setminus \{x\}$, pour $x \in \mathbb{R}$`, [r`Les ouverts $\mathbb{R} \setminus \{q\}$, pour $q \in \mathbb{Q}$`, r`Les ouverts $\mathbb{R} \setminus \{n\}$, pour $n \in \mathbb{N}$`, r`Les ouverts $\left]-\frac{1}{n} ; \frac{1}{n}\right[$, pour $n \ge 1$`],
      r`L'intersection est vide : le théorème de Baire ne parle que d'intersections **dénombrables**. En retirant $\mathbb{Q}$ ou $\mathbb{N}$, l'intersection reste dense. Les intervalles $\left]-\frac{1}{n} ; \frac{1}{n}\right[$ ne sont pas denses.`,
      [r`L'intersection est l'ensemble des irrationnels, qui est dense : la conclusion est vraie.`,
        r`L'intersection est $\mathbb{R}$ privé des entiers naturels, qui est dense : la conclusion est vraie.`,
        r`Ces intervalles ne sont pas denses dans $\mathbb{R}$ : l'hypothèse n'est pas vérifiée.`]]
  ];
  const contreExemple = () => {
    const [s, b, f, p, mess] = pick(CONTRE);
    return qcm({
      title: 'Choisir le contre-exemple', skill: 'Montrer qu\'une hypothèse est indispensable',
      statement: r`L'énoncé suivant est **faux** : il manque une hypothèse.

« ${s} »

**Quel exemple le prouve ?**`, options: [b, ...f], explanations: ['', ...mess],
      hint1: 'Un contre-exemple vérifie toutes les hypothèses de l\'énoncé, mais pas sa conclusion.', hint2: 'Pour chaque exemple, vérifie d\'abord les hypothèses. S\'il en manque une, il ne prouve rien. Regarde ensuite la conclusion.',
      solution: `**${b}** convient.\n\n${p}`
    });
  };

  const VAR_VRAI = [
    propo(r`Dans la preuve de Baire, on peut imposer $r_n \le \dfrac{1}{n + 1}$ au lieu de $r_n \le 2^{-n}$.`, true, r`Il suffit que $r_n \to 0$ : la suite des centres est encore de Cauchy, car $d(x_p, x_q) \le 2r_n$ pour $p, q \ge n$.`),
    propo(r`Dans la preuve de l'inversion locale, on peut remplacer la constante $\dfrac{1}{2}$ par $\dfrac{9}{10}$.`, true, r`Toute constante $k < 1$ convient. On prend alors $\|y\| < (1 - k)\rho$, et la réciproque est $\dfrac{1}{1 - k}$-lipschitzienne.`),
    propo(r`La convergence dominée reste vraie si la domination $|f_n| \le g$ n'a lieu qu'à partir d'un certain rang.`, true, r`Les premiers termes d'une suite ne changent pas sa limite : on applique le théorème à la suite $(f_n)_{n \ge N}$.`),
    propo(r`Dans le théorème de Banach-Steinhaus, l'espace d'arrivée $F$ n'a pas besoin d'être complet.`, true, r`La complétude ne sert que dans $E$, pour appliquer le théorème de Baire.`),
    propo(r`La preuve du théorème d'inversion locale s'adapte à une fonction $f : U \to E$ de classe $\mathcal{C}^{{1}}$ sur un ouvert d'un espace de Banach $E$, si $df(a)$ est inversible de réciproque continue.`, true, r`Elle utilise le théorème du point fixe dans une boule fermée, qui est complète, et la série géométrique d'applications linéaires.`),
    propo(r`Dans la preuve du premier théorème de Sylow, le stabilisateur de toute partie à $p^\alpha$ éléments a au plus $p^\alpha$ éléments.`, true, r`L'application $h \mapsto ha$ est injective du stabilisateur dans la partie, quelle que soit cette partie.`)
  ], VAR_FAUX = [
    propo(r`La convergence dominée reste vraie si l'on a seulement $|f_n| \le g_n$, avec des $g_n$ intégrables et $\int g_n \le 1$.`, false, r`Sur $[0 ; 1]$, avec $f_n = g_n$ égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs, $f_n \to 0$ mais $\int f_n = 1$.`),
    propo(r`Le théorème de Banach-Steinhaus reste vrai si l'on suppose $F$ complet au lieu de $E$.`, false, r`Sur $\mathbb{R}[X]$, à valeurs dans $\mathbb{R}$ complet, $T_n(P) = na_n$ est un contre-exemple.`),
    propo(r`Dans la preuve du premier théorème de Sylow, le stabilisateur de n'importe quelle partie à $p^\alpha$ éléments est un $p$-Sylow.`, false, r`Il faut une partie dont l'orbite a un cardinal non divisible par $p$. Dans $\mathbb{Z}/6\mathbb{Z}$, la partie $\{\bar{0}, \bar{1}\}$ a pour stabilisateur $\{\bar{0}\}$, alors qu'un $2$-Sylow a $2$ éléments.`),
    propo(r`Dans la preuve de l'inversion locale, il est inutile de vérifier que la boule est envoyée dans elle-même, car $\varphi_y$ est contractante.`, false, r`Le théorème de Picard concerne une application d'un espace complet **dans lui-même**. Pour $f = \text{Id}$ et $\|y\| > \rho$, il n'y a pas de solution dans la boule.`),
    propo(r`Si les conditions $n_p \mid m$ et $n_p \equiv 1 \pmod p$ autorisent plusieurs valeurs, chacune est le nombre de $p$-Sylow de tout groupe de cet ordre.`, false, r`Pour $|G| = 12$ et $p = 3$, les valeurs $1$ et $4$ sont autorisées. $\mathbb{Z}/12\mathbb{Z}$ a un seul $3$-Sylow, et $\mathfrak{A}_4$ en a quatre.`),
    propo(r`Dans la preuve de Baire, on peut remplacer les boules fermées par des boules ouvertes $B(x_n, r_n) \subset U_n$ sans rien changer d'autre.`, false, r`La limite des centres peut alors se trouver sur le bord de toutes les boules, donc hors de $U_n$.`)
  ];
  const variantes = () => juger({
    titre: 'Modifier une preuve : ce qui reste vrai', competence: 'Comprendre le rôle de chaque choix dans une preuve', sujet: r`Les notations sont celles des preuves du cours : boules $B_f(x_n, r_n)$ pour Baire, $\varphi_y(x) = x - f(x) + y$ pour l'inversion locale, $|G| = p^\alpha m$ avec $p \nmid m$ pour Sylow.`, vrai: VAR_VRAI, faux: VAR_FAUX,
    indice: 'Retrouve la ligne de la preuve où intervient l\'élément modifié. Que doit-elle fournir à la ligne suivante ?', indice2: 'Si tu penses qu\'une modification est interdite, cherche un contre-exemple. Sinon, réécris la ligne avec la nouvelle hypothèse.'
  });

  const PRF_ERREURS = [
    { intro: r`Sur $]0 ; 1]$, soit $f_n$ la fonction égale à $n$ sur $\left]0 ; \frac{1}{n}\right]$ et à $0$ ailleurs.`,
      l: [r`Pour tout $x \in ]0 ; 1]$, $f_n(x) \to 0$, car $f_n(x) = 0$ dès que $n > \dfrac{1}{x}$.`, r`On pose $g_n = f_n$. On a $|f_n| \le g_n$, et chaque $g_n$ est intégrable.`, r`L'hypothèse de domination est donc vérifiée, et $\int f_n \to 0$.`],
      f: 3, p: r`Une domination est **une seule** fonction $g$ intégrable, valable pour tous les $n$. Ici, $g_n$ dépend de $n$.`, c: r`$\int f_n = n \times \dfrac{1}{n} = 1$ pour tout $n$ : les intégrales ne tendent pas vers $0$.`,
      i: r`Calcule directement $\int f_n$.`, i2: r`Relis l'hypothèse de domination : que faut-il dire de la dépendance en $n$ ?` },
    { intro: r`Un étudiant étudie $f_n = \mathbf{1}_{[n ; n+1]}$ sur $\mathbb{R}$.`,
      l: [r`Pour $x$ fixé, $f_n(x) = 0$ dès que $n > x$, donc $f_n \to 0$ en tout point.`, r`On a $|f_n| \le g$ avec $g = 1$, qui ne dépend pas de $n$.`, r`$g$ est continue et bornée, donc intégrable sur $\mathbb{R}$.`, r`Par convergence dominée, $\int f_n \to 0$.`],
      f: 3, p: r`Une fonction continue et bornée est intégrable sur un segment, mais pas toujours sur $\mathbb{R}$. Ici, $\int_{\mathbb{R}} 1 = +\infty$.`, c: r`$\int f_n = 1$ pour tout $n$. Aucune fonction intégrable ne domine toutes les $f_n$, car elle serait supérieure ou égale à $1$ sur $[1 ; +\infty[$.`,
      i: r`Quelle est la valeur de $\int f_n$ ?`, i2: r`Calcule $\int_{\mathbb{R}} g$.` },
    { intro: r`Un étudiant veut démontrer que $\mathbb{R}$ n'est pas complet.`,
      l: [r`Pour $x \in \mathbb{R}$, $\{x\}$ est un fermé qui ne contient aucune boule ouverte.`, r`$\mathbb{R}$ est la réunion de tous les singletons $\{x\}$, pour $x \in \mathbb{R}$.`, r`D'après le théorème de Baire, dans un espace complet, l'un de ces fermés contiendrait une boule ouverte.`, r`Ce n'est pas le cas, donc $\mathbb{R}$ n'est pas complet.`],
      f: 3, p: r`Le théorème de Baire concerne une réunion **dénombrable** de fermés. Les singletons $\{x\}$, pour $x \in \mathbb{R}$, sont en quantité non dénombrable.`, c: r`$\mathbb{R}$ est complet. Baire montre au contraire que $\mathbb{R}$ n'est pas dénombrable.`,
      i: r`Tu sais que $\mathbb{R}$ est complet : l'une des lignes est donc fausse.`, i2: r`Combien de fermés le théorème de Baire autorise-t-il ?` },
    { intro: r`Sur $E = \mathbb{R}[X]$ muni de $\left\|\sum a_kX^k\right\| = \max |a_k|$, soit $T_n(P) = na_n$.`,
      l: [r`Chaque $T_n$ est linéaire et continue sur $E$, avec $\|T_n\| = n$.`, r`Pour $P$ fixé, $T_n(P) = 0$ dès que $n > \deg P$ : la suite $(T_n(P))$ est bornée.`, r`D'après le théorème de Banach-Steinhaus, $\sup_n \|T_n\| < +\infty$.`],
      f: 3, p: r`Le théorème de Banach-Steinhaus demande que $E$ soit un espace de **Banach**. $\mathbb{R}[X]$ n'est pas complet pour cette norme.`, c: r`La ligne $1$ montre que $\sup_n \|T_n\| = +\infty$. Cet exemple prouve que la complétude est indispensable.`,
      i: r`Compare la conclusion avec la ligne $1$.`, i2: r`Quelle hypothèse sur $E$ n'a pas été vérifiée ?` },
    { intro: r`Un étudiant étudie un groupe $G$ d'ordre $12 = 2^2 \times 3$.`,
      l: [r`$n_3$ divise $4$ et $n_3 \equiv 1 \pmod 3$.`, r`Les diviseurs de $4$ sont $1$, $2$ et $4$, et $4 \equiv 1 \pmod 3$.`, r`On en déduit $n_3 = 4$.`, r`$G$ a donc $4 \times 2 = 8$ éléments d'ordre $3$.`],
      f: 3, p: r`Les deux conditions donnent les valeurs **possibles** : $1$ convient aussi.`, c: r`On a $n_3 \in \{1, 4\}$. Les deux cas existent : $n_3 = 1$ pour $\mathbb{Z}/12\mathbb{Z}$, et $n_3 = 4$ pour $\mathfrak{A}_4$.`,
      i: r`Combien $\mathbb{Z}/12\mathbb{Z}$ a-t-il d'éléments d'ordre $3$ ?`, i2: r`Parmi $1$, $2$ et $4$, lesquels sont congrus à $1$ modulo $3$ ?` },
    { intro: r`Un groupe $G$ d'ordre $36 = 2^2 \times 3^2$ a quatre $3$-Sylow.`,
      l: [r`Chaque $3$-Sylow est d'ordre $9$.`, r`Deux $3$-Sylow distincts n'ont que l'élément neutre en commun.`, r`Les quatre $3$-Sylow contiennent donc $4 \times 8 = 32$ éléments différents du neutre.`],
      f: 2, p: r`C'est vrai pour des sous-groupes d'ordre **premier**. Ici, l'ordre est $9$ : l'intersection peut être d'ordre $3$.`, c: r`Dans $\mathfrak{A}_4 \times \mathbb{Z}/3\mathbb{Z}$, qui a quatre $3$-Sylow, ils contiennent tous $\{\text{id}\} \times \mathbb{Z}/3\mathbb{Z}$.`,
      i: r`Quels sont les ordres possibles de l'intersection de deux sous-groupes d'ordre $9$ ?`, i2: r`Utilise le théorème de Lagrange pour l'intersection : elle est d'ordre $1$, $3$ ou $9$.` },
    { intro: r`Soit $f$ telle que $f(0) = 0$ et $\|\text{Id} - df(x)\| \le \dfrac{1}{2}$ sur $B_f(0, \rho)$. Un étudiant pose $\varphi_y(x) = x - f(x) + y$.`,
      l: [r`Sur cette boule, $\varphi_y$ est $\dfrac{1}{2}$-lipschitzienne.`, r`$B_f(0, \rho)$ est fermée dans $\mathbb{R}^n$, donc complète.`, r`Pour tout $y \in \mathbb{R}^n$, le théorème de Picard donne donc un point fixe de $\varphi_y$ dans $B_f(0, \rho)$.`, r`Ce point $x$ vérifie $f(x) = y$ : $f$ atteint donc tout $y \in \mathbb{R}^n$.`],
      f: 3, p: r`Il faut vérifier que $\varphi_y$ envoie la boule **dans elle-même**. Ce n'est assuré que si $\|y\| \le \dfrac{\rho}{2}$.`, c: r`Avec $f = \text{Id}$, $\varphi_y$ est constante, égale à $y$. Si $\|y\| > \rho$, elle n'a pas de point fixe dans la boule.`,
      i: r`Teste le raisonnement avec $f = \text{Id}$.`, i2: r`Quelles sont les trois hypothèses du théorème de Picard ?` },
    { intro: r`Dans une preuve du théorème de Baire, un étudiant choisit des boules **ouvertes** $B(x_n, r_n) \subset U_n$, avec $B(x_{n+1}, r_{n+1}) \subset B(x_n, r_n)$ et $r_n \to 0$.`,
      l: [r`Si $p, q \ge n$, alors $d(x_p, x_q) \le 2r_n$ : la suite $(x_n)$ est de Cauchy.`, r`L'espace est complet, donc $x_n \to x$.`, r`Pour $n$ fixé, $x_p \in B(x_n, r_n)$ pour tout $p \ge n$, donc $x \in B(x_n, r_n)$.`, r`Ainsi, $x \in U_n$ pour tout $n$.`],
      f: 3, p: r`Une limite de points d'une boule ouverte peut être sur son bord. On obtient seulement que $x$ est dans la boule **fermée** $B_f(x_n, r_n)$.`, c: r`Il faut choisir les boules de sorte que $B_f(x_n, r_n) \subset U_n$. Dans $\mathbb{R}$, les intervalles $\left]0 ; \frac{1}{n + 1}\right[$ sont emboîtés, et leurs centres tendent vers $0$, qui n'est dans aucun d'eux.`,
      i: r`Regarde les intervalles $\left]0 ; \frac{1}{n + 1}\right[$ : vers quoi tendent leurs centres ?`, i2: r`Quelles parties contiennent les limites de leurs suites convergentes ?` }
  ];
  /** Autres raisonnements : données variables, ligne fausse 1, 2 ou 4 */
  const PRF_ERREURS_VARIABLES = [
    () => { const [n, g, simple] = pick([[12, r`\mathfrak{A}_4`, false], [60, r`\mathfrak{A}_5`, true], [168, r`\mathrm{GL}_3(\mathbb{F}_2)`, true], [360, r`\mathfrak{A}_6`, true]]); return {
      intro: r`Un étudiant étudie un groupe $G$ de cardinal $${n}$.`,
      l: [r`$${n / 2}$ divise $${n}$ : d'après les théorèmes de Sylow, $G$ a un sous-groupe $H$ d'ordre $${n / 2}$.`, r`$H$ est alors d'indice $2$ dans $G$.`, r`Un sous-groupe d'indice $2$ est distingué, donc $H$ est distingué dans $G$.`, r`$H$ n'est ni $\{e\}$ ni $G$ : $G$ n'est donc pas simple.`],
      f: 1, p: r`Les théorèmes de Sylow ne garantissent que des sous-groupes dont l'ordre est une puissance d'un nombre premier. $${n / 2}$ n'en est pas une.`, c: r`$${g}$ est d'ordre $${n}$ et n'a pas de sous-groupe d'ordre $${n / 2}$.${simple ? ' Ce groupe est même simple.' : ' Il n\'est pas simple pour autant : il a un sous-groupe distingué d\'ordre $4$.'}`,
      i: r`Relis l'énoncé exact du théorème cité : quels ordres de sous-groupes concerne-t-il ?`, i2: r`Teste chaque ligne avec $G = ${g}$.` }; },
    () => ({
      intro: r`Soit $(U_n)$ une suite d'ouverts denses de $\mathbb{R}$. Une étudiante veut démontrer que $\bigcap U_n$ est non vide.`,
      l: [r`Le complémentaire $F_n$ d'un ouvert dense $U_n$ est fini ou dénombrable.`, r`Une réunion dénombrable d'ensembles finis ou dénombrables est finie ou dénombrable.`, r`Le complémentaire de $\bigcap U_n$ est $\bigcup F_n$ : il est donc fini ou dénombrable.`, r`$\mathbb{R}$ n'est pas dénombrable, donc $\bigcap U_n$ n'est pas vide.`],
      f: 1, p: r`Un fermé d'intérieur vide peut être non dénombrable : c'est le cas de l'ensemble triadique de Cantor.`, c: r`Le résultat est vrai, mais il vient du théorème de Baire : $\mathbb{R}$ est complet, donc $\bigcap U_n$ est dense, en particulier non vide.`,
      i: r`Le résultat annoncé est vrai. Cherche l'affirmation qui n'est pas justifiée.`, i2: r`Connais-tu un fermé d'intérieur vide « gros » au sens du cardinal ?` }),
    () => { const m = pick([3, 5, 7]), a = pick([1, 2, 3]), k = a === 1 ? '' : a; return {
      intro: r`Un étudiant étudie $f : \mathbb{R} \to \mathbb{R}$, $f(x) = ${k}x^{${m}}$. On note $g$ sa réciproque éventuelle.`,
      l: [r`$f$ est bijective et de classe $\mathcal{C}^{{1}}$, donc $g$ est de classe $\mathcal{C}^{{1}}$ sur $\mathbb{R}$.`, r`On dérive l'égalité $f(g(y)) = y$ : pour tout $y$, $f'(g(y))\,g'(y) = 1$.`, r`En $y = 0$, on a $g(0) = 0$ et $f'(0) = 0$, donc $0 \times g'(0) = 1$.`, r`C'est absurde : $f$ n'est donc pas bijective.`],
      f: 1, p: r`Le théorème d'inversion demande que $f'$ ne s'annule pas. Or $f'(0) = 0$.`, c: r`$f$ est bien bijective, et $g$ est continue, mais $g$ n'est pas dérivable en $0$. Le calcul des lignes suivantes démontre justement que $g'(0)$ n'existe pas.`,
      i: r`$x \mapsto ${k}x^{${m}}$ est strictement croissante, de limites infinies : est-elle bijective ?`, i2: r`Quelle hypothèse du théorème d'inversion porte sur la différentielle ?` }; },
    () => { const c = rnd(1, 6), k = c === 1 ? '' : c; return {
      intro: r`Sur l'espace de Hilbert $\ell^2$, soit $T_n$ la forme linéaire définie par $T_n(x) = ${k}x_n$, où $x_n$ est la coordonnée d'indice $n$ de $x$.`,
      l: [r`Pour tout $x \in \ell^2$, $x_n \to 0$, donc $T_n(x) \to 0$.`, r`$\ell^2$ est complet : d'après le théorème de Banach-Steinhaus, on en déduit $\|T_n\| \to 0$.`, r`Or $|T_n(x)| \le ${k}\|x\|$, avec égalité pour le $n$-ième vecteur de base : $\|T_n\| = ${c}$.`, r`On obtient $${c} = 0$ : $\ell^2$ n'est donc pas complet.`],
      f: 2, p: r`Le théorème de Banach-Steinhaus donne seulement que la suite $(\|T_n\|)$ est **bornée**, pas qu'elle tend vers $0$.`, c: r`$T_n(x) \to 0$ pour chaque $x$, et $\|T_n\| = ${c}$ pour tout $n$ : la suite converge simplement, mais pas en norme. Il n'y a aucune contradiction avec la complétude de $\ell^2$.`,
      i: r`Tu sais que $\ell^2$ est complet : l'une des lignes est donc fausse.`, i2: r`Écris la conclusion exacte de chaque théorème cité.` }; },
    () => { const c = rnd(1, 6), k = c === 1 ? '' : c; return {
      intro: r`Une étudiante étudie $f_n(x) = ${k}n^2xe^{-nx}$ sur $[0 ; +\infty[$, pour $n \ge 1$.`,
      l: [r`$f_n(0) = 0$ et, pour $x > 0$ fixé, $n^2e^{-nx} \to 0$ : la suite $(f_n)$ tend vers $0$ en tout point.`, r`Chaque $f_n$ est intégrable, et les $f_n$ tendent vers $0$ en tout point : cela suffit pour appliquer la convergence dominée.`, r`On en déduit $\displaystyle\int_0^{+\infty} f_n(x)\,dx \to 0$.`],
      f: 2, p: r`Que chaque $f_n$ soit intégrable ne suffit pas : il faut **une même** fonction intégrable $g$ avec $|f_n| \le g$ pour tout $n$.`, c: r`Avec $t = nx$, $\displaystyle\int_0^{+\infty} f_n(x)\,dx = ${k}\int_0^{+\infty} te^{-t}\,dt = ${c}$ pour tout $n$ : les intégrales ne tendent pas vers $0$.`,
      i: r`Calcule $\displaystyle\int_0^{+\infty} f_n$ avec le changement de variable $t = nx$.`, i2: r`Quelles sont les deux hypothèses du théorème de convergence dominée ?` }; },
    () => { const m = rnd(1, 4), u = m === 1 ? '' : m, per = ['2\\pi', '\\pi', r`\frac{2\pi}{3}`, r`\frac{\pi}{2}`][m - 1]; return {
      intro: r`Un étudiant étudie $f(x, y) = (e^x\cos(${u}y) ; e^x\sin(${u}y))$ sur $\mathbb{R}^2$.`,
      l: [r`$f$ est de classe $\mathcal{C}^{{1}}$, et son jacobien en $(x ; y)$ vaut $${u}e^{2x}$ : il n'est jamais nul.`, r`D'après le théorème d'inversion locale, $f$ est donc injective sur $\mathbb{R}^2$.`, r`Or $f(0, 0) = (1 ; 0)$ : le point $(1 ; 0)$ a donc $(0 ; 0)$ pour seul antécédent.`],
      f: 2, p: r`Le théorème d'inversion locale donne l'injectivité **au voisinage** de chaque point, pas sur $\mathbb{R}^2$ tout entier.`, c: r`$f(x, y + ${per}) = f(x, y)$. Par exemple, $\left(0 ; ${per}\right)$ est un autre antécédent de $(1 ; 0)$.`,
      i: r`Les fonctions $\cos$ et $\sin$ ont une propriété qui permet de tester la conclusion. Laquelle ?`, i2: r`Le mot « locale » est important : où l'injectivité est-elle garantie ?` }; },
    () => { const [p, q] = pick([[2, 5], [2, 7], [3, 7], [3, 13], [5, 11], [3, 19], [7, 29], [5, 31]]), n = p * q; return {
      intro: r`Une étudiante étudie un groupe $G$ d'ordre $${n} = ${p} \times ${q}$.`,
      l: [r`$n_{${q}}$ divise $${p}$ et $n_{${q}} \equiv 1 \pmod{${q}}$, donc $n_{${q}} = 1$.`, r`$G$ a donc un unique sous-groupe $Q$ d'ordre $${q}$, et $Q$ est distingué.`, r`Soit $P$ un $${p}$-Sylow : $P \cap Q = \{e\}$ et $PQ = G$, car les ordres sont premiers entre eux.`, r`Comme $Q$ est distingué, $G$ est isomorphe au produit direct $P \times Q$, donc à $\mathbb{Z}/${n}\mathbb{Z}$.`],
      f: 4, p: r`Pour obtenir un produit direct, il faut que $P$ **et** $Q$ soient distingués. Avec $Q$ seul, on n'a qu'un produit semi-direct.`, c: r`$${q} \equiv 1 \pmod{${p}}$, donc $n_{${p}} = ${q}$ est possible : il existe un groupe non commutatif d'ordre $${n}$${p === 2 ? ', le groupe diédral' : ''}.`,
      i: r`Existe-t-il des groupes non commutatifs d'ordre $${n}$ ?`, i2: r`Relis les hypothèses du théorème utilisé à chaque ligne : portent-elles sur un seul sous-groupe ou sur les deux ?` }; },
    () => { const k = pick([2, 3, 5, 6, 7, 10]); return {
      intro: r`Soit $D$ l'ensemble des réels de la forme $\dfrac{m}{${k}^j}$, avec $m \in \mathbb{Z}$ et $j \in \mathbb{N}$. Un étudiant étudie $\mathbb{R} \setminus D$.`,
      l: [r`Pour tout $d \in D$, $\mathbb{R} \setminus \{d\}$ est un ouvert dense de $\mathbb{R}$.`, r`$D$ est dénombrable et $\mathbb{R}$ est complet : d'après le théorème de Baire, l'intersection de ces ouverts est dense.`, r`Cette intersection est $\mathbb{R} \setminus D$, qui est donc dense dans $\mathbb{R}$.`, r`Comme $\mathbb{R} \setminus D$ est dense, son complémentaire $D$ ne l'est pas.`],
      f: 4, p: r`Une partie et son complémentaire peuvent être denses tous les deux, comme $\mathbb{Q}$ et $\mathbb{R} \setminus \mathbb{Q}$.`, c: r`$D$ est dense : deux éléments consécutifs de la forme $\dfrac{m}{${k}^j}$ sont à distance $\dfrac{1}{${k}^j}$, aussi petite que l'on veut.`,
      i: r`Compare $D$ à l'ensemble des nombres décimaux, ou à $\mathbb{Q}$.`, i2: r`Dans chaque ligne, remplace $D$ par $\mathbb{Q}$ : l'affirmation est-elle encore vraie ?` }; },
    () => { const c = rnd(1, 6); return {
      intro: r`Une étudiante étudie $f_n = \dfrac{${c}}{n}\mathbf{1}_{[0 ; n]}$ sur $[0 ; +\infty[$, pour $n \ge 1$.`,
      l: [r`$0 \le f_n \le \dfrac{${c}}{n}$, donc $(f_n)$ converge uniformément vers $0$ sur $[0 ; +\infty[$.`, r`$\displaystyle\int_0^{+\infty} f_n = n \times \dfrac{${c}}{n} = ${c}$ pour tout $n$.`, r`Les intégrales ne tendent pas vers $0$ : aucune fonction intégrable ne domine toutes les $f_n$.`, r`Pour la même raison, si $A > 0$ est fixé, $\displaystyle\int_0^A f_n$ ne tend pas vers $0$.`],
      f: 4, p: r`Sur $[0 ; A]$, qui est de longueur finie, la constante $${c}$ est intégrable et domine toutes les $f_n$.`, c: r`Pour $n \ge A$, $\displaystyle\int_0^A f_n = \dfrac{${c === 1 ? '' : c}A}{n} \to 0$. Sur un segment, la convergence uniforme suffit ; sur $[0 ; +\infty[$, elle ne suffit pas.`,
      i: r`Dessine $f_1$, $f_2$ et $f_3$ : comment évoluent la hauteur et la largeur ?`, i2: r`Calcule chacune des intégrales écrites.` }; },
    () => ({
      intro: r`Soit $E$ un espace de Banach et $(T_n)$ une suite d'applications linéaires continues de $E$ dans un espace normé $F$. On suppose que, pour tout $x \in E$, $T_n(x)$ converge vers une limite notée $T(x)$.`,
      l: [r`Pour chaque $x$, la suite $(T_n(x))$ converge, donc elle est bornée.`, r`D'après le théorème de Banach-Steinhaus, $M = \sup_n \|T_n\|$ est fini.`, r`$T$ est linéaire et $\|T(x)\| \le M\|x\|$ pour tout $x$ : $T$ est continue.`, r`Par conséquent, $\|T_n - T\| \to 0$.`],
      f: 4, p: r`La convergence en chaque point n'entraîne pas la convergence en norme.`, c: r`Sur $\ell^2$, $T_n(x) = x_n$ tend vers $0$ pour chaque $x$, mais $\|T_n\| = 1$ pour tout $n$. On peut seulement conclure que $T$ est linéaire et continue.`,
      i: r`Teste chaque ligne sur $E = \ell^2$ et $T_n(x) = x_n$.`, i2: r`Distingue la limite pour $x$ fixé et la limite du maximum sur la boule unité.` })
  ];
  /** Le numéro de la ligne fausse est tiré d'abord : il ne se devine pas */
  const erreurPrf = () => {
    const banque = PRF_ERREURS.concat(PRF_ERREURS_VARIABLES.map((f) => f())), k = pick([1, 2, 3, 4]);
    return erreur('grands théorèmes de L3', 'Repérer une hypothèse oubliée dans une démonstration', pick(banque.filter((b) => b.f === k)));
  };

  const ordrePrfA = () => pick([
    () => preuve('deux Sylow sont conjugués', r`Soit $|G| = p^\alpha m$ avec $p \nmid m$, et $P$, $Q$ deux $p$-Sylow de $G$. On veut démontrer qu'il existe $g$ tel que $Q = gPg^{-1}$.`, [
      r`On fait agir $Q$ par translation sur l'ensemble $G/P$, qui a $m$ éléments.`,
      r`$Q$ est un $p$-groupe : le nombre de points fixes de cette action est congru à $m$ modulo $p$.`,
      r`Comme $p \nmid m$, ce nombre n'est pas nul : il existe un point fixe $gP$.`,
      r`Pour tout $q \in Q$, on a donc $qgP = gP$, c'est-à-dire $q \in gPg^{-1}$. Ainsi $Q \subset gPg^{-1}$.`,
      r`Les deux groupes de cette inclusion ont $p^\alpha$ éléments : ils sont égaux.`
    ], r`Un point fixe d'une action bien choisie donne l'inclusion cherchée.`),
    () => preuve('le nombre de Sylow est congru à un', r`Soit $\mathcal{S}$ l'ensemble des $p$-Sylow de $G$, et $n_p$ leur nombre. On veut démontrer que $n_p \equiv 1 \pmod p$.`, [
      r`On choisit $P \in \mathcal{S}$ et on le fait agir sur $\mathcal{S}$ par conjugaison.`,
      r`$P$ est un $p$-groupe : $n_p$ est congru, modulo $p$, au nombre de points fixes de cette action. $P$ en est un ; montrons que c'est le seul.`,
      r`Soit donc $Q$ un point fixe : $gQg^{-1} = Q$ pour tout $g \in P$. Autrement dit, $P$ est contenu dans $N = \{g \in G \mid gQg^{-1} = Q\}$.`,
      r`Dans ce groupe $N$, $P$ et $Q$ sont deux $p$-Sylow : il existe $h \in N$ tel que $P = hQh^{-1}$.`,
      r`Or $h \in N$ signifie $hQh^{-1} = Q$, donc $P = Q$. Il y a un seul point fixe, et $n_p \equiv 1 \pmod p$.`
    ], r`On utilise le théorème de conjugaison dans un groupe plus petit, le normalisateur.`),
    () => preuve('lemme arithmétique de Sylow', r`Soit $p$ premier, $p \nmid m$ et $N = \dbinom{p^\alpha m}{p^\alpha}$. On veut démontrer que $p$ ne divise pas $N$. On note $v_p(k)$ l'exposant de $p$ dans $k$.`, [
      r`On écrit $N$ comme le produit des quotients $\dfrac{p^\alpha m - j}{p^\alpha - j}$, pour $j$ de $0$ à $p^\alpha - 1$.`,
      r`On met à part, dans ce produit, le quotient $j = 0$ : il vaut $m$, qui n'est pas divisible par $p$.`,
      r`Dans les quotients restants, $1 \le j < p^\alpha$, donc $v_p(j) < \alpha$.`,
      r`Cette inégalité stricte entraîne $v_p(p^\alpha m - j) = v_p(j)$ et $v_p(p^\alpha - j) = v_p(j)$.`,
      r`Dans chacun de ces quotients, les puissances de $p$ se compensent donc. Il reste $v_p(N) = v_p(m) = 0$.`
    ], r`On ne calcule pas $N$ : on suit seulement l'exposant de $p$.`),
    () => preuve('un groupe d\'ordre 30 n\'est pas simple', r`Soit $G$ un groupe d'ordre $30 = 2 \times 3 \times 5$. On veut démontrer que l'un de ses Sylow est distingué.`, [
      r`Les théorèmes de Sylow donnent $n_5 \in \{1, 6\}$ et $n_3 \in \{1, 10\}$.`,
      r`Si aucun de ces deux nombres ne vaut $1$, alors $n_5 = 6$ et $n_3 = 10$.`,
      r`Dans ce cas, comme deux Sylow distincts d'ordre premier n'ont que le neutre en commun, $G$ a $6 \times 4 = 24$ éléments d'ordre $5$ et $10 \times 2 = 20$ éléments d'ordre $3$.`,
      r`Cela fait $24 + 20 = 44$ éléments, alors que $G$ n'en a que $30$ : c'est impossible.`,
      r`Donc $n_5 = 1$ ou $n_3 = 1$ : le Sylow unique correspondant est distingué, et $G$ n'est pas simple.`
    ], r`Compter des éléments est un moyen simple d'obtenir une contradiction.`),
    () => preuve('convergence dominée, variante avec deux inégalités', r`On suppose que $f_n \to f$ presque partout et que $|f_n| \le g$ presque partout, avec $g$ intégrable. On veut démontrer que $\int f_n \to \int f$ en appliquant le lemme de Fatou à $g + f_n$, puis à $g - f_n$.`, [
      r`La domination donne $-g \le f_n \le g$ : les fonctions $g + f_n$ et $g - f_n$ sont positives.`,
      r`Le lemme de Fatou s'applique à la première de ces suites positives : $\int g + \int f \le \int g + \liminf \int f_n$.`,
      r`Comme $\int g$ est finie, on la soustrait dans cette inégalité : $\int f \le \liminf \int f_n$.`,
      r`On recommence de même avec la seconde suite, $g - f_n$ : $\limsup \int f_n \le \int f$.`,
      r`En réunissant ces deux inégalités, $\limsup \int f_n \le \int f \le \liminf \int f_n$ : la suite $\left(\int f_n\right)$ converge vers $\int f$.`
    ], r`Cette variante donne la limite des intégrales, mais pas directement $\int |f_n - f| \to 0$.`)
  ])();

  const ordrePrfB = () => pick([
    () => preuve('théorème de convergence dominée', r`On suppose que $f_n \to f$ presque partout et que $|f_n| \le g$ presque partout pour tout $n$, avec $g$ intégrable. On veut démontrer que $\int |f_n - f| \to 0$ à l'aide du lemme de Fatou.`, [
      r`En passant à la limite dans $|f_n| \le g$, on obtient $|f| \le g$ presque partout.`,
      r`On a donc $|f_n - f| \le |f_n| + |f| \le 2g$ : la fonction $h_n = 2g - |f_n - f|$ est positive.`,
      r`Comme $h_n \to 2g$ presque partout, le lemme de Fatou appliqué à $(h_n)$ donne $\int 2g \le \liminf \int h_n = \int 2g - \limsup \int |f_n - f|$.`,
      r`$\int 2g$ est finie : on la soustrait des deux côtés de cette inégalité, et il reste $\limsup \int |f_n - f| \le 0$.`,
      r`Ces intégrales sont positives, donc cette limite supérieure est nulle : $\int |f_n - f| \to 0$.`
    ], r`La domination sert deux fois : pour la positivité, et pour pouvoir soustraire une intégrale finie.`),
    () => preuve('théorème de Baire', r`Soit $E$ complet, $(U_n)$ une suite d'ouverts denses et $B$ une boule ouverte. On veut trouver un point de $B$ qui est dans tous les $U_n$.`, [
      r`$U_0$ est ouvert et dense, donc $U_0 \cap B$ contient une boule fermée $B_f(x_0, r_0)$, avec $0 < r_0 \le 1$.`,
      r`On continue à partir de cette première boule : $U_{n+1} \cap B(x_n, r_n)$ contient une boule fermée $B_f(x_{n+1}, r_{n+1})$, avec $0 < r_{n+1} \le 2^{-(n+1)}$.`,
      r`Ces boules sont emboîtées : pour $p, q \ge n$, $d(x_p, x_q) \le 2r_n$. La suite des centres est donc de Cauchy.`,
      r`$E$ est complet : cette suite de Cauchy converge vers un point $x$.`,
      r`Chaque boule fermée contient tous les centres à partir d'un certain rang, donc elle contient cette limite $x$. Ainsi $x \in B$ et $x \in U_n$ pour tout $n$.`
    ], r`La même construction donne beaucoup de résultats d'existence en analyse.`),
    () => preuve('théorème de Banach-Steinhaus', r`Soit $E$ un espace de Banach et $(T_i)$ une famille d'applications linéaires continues, telle que $\sup_i \|T_i(x)\| < +\infty$ pour chaque $x \in E$. On veut démontrer que $\sup_i \|T_i\| < +\infty$.`, [
      r`Pour $n \ge 1$, on pose $F_n = \{x \in E \mid \|T_i(x)\| \le n \text{ pour tout } i\}$ : c'est un fermé, car les $T_i$ sont continues.`,
      r`Par hypothèse, chaque $x$ est dans l'un de ces fermés : $E = \bigcup_n F_n$.`,
      r`$E$ est complet : d'après Baire, l'un des fermés de cette réunion, $F_{n_0}$, contient une boule fermée $B_f(x_0, \rho)$, avec $\rho > 0$.`,
      r`Soit $\|u\| \le 1$. Comme $x_0$ et $x_0 + \rho u$ sont dans cette boule, $\rho\,\|T_i(u)\| = \|T_i(x_0 + \rho u) - T_i(x_0)\| \le 2n_0$ pour tout $i$.`,
      r`On divise par $\rho$ et on prend la borne supérieure sur $u$ : $\|T_i\| \le \dfrac{2n_0}{\rho}$, qui ne dépend pas de $i$.`
    ], r`Baire donne une boule, la linéarité la transporte et l'agrandit.`),
    () => preuve('inversion locale, existence et unicité', r`Soit $f$ de classe $\mathcal{C}^{{1}}$ avec $f(0) = 0$ et $df(0) = \text{Id}$. On veut démontrer que, pour $y$ assez petit, $f(x) = y$ a une unique solution dans une boule fermée de centre $0$.`, [
      r`On pose $\varphi_y(x) = x - f(x) + y$ : résoudre $f(x) = y$ revient à trouver un point fixe de $\varphi_y$.`,
      r`La différentielle de cette fonction $\varphi_y$ est $\text{Id} - df(x)$, nulle en $0$. Par continuité de $df$, il existe $\rho > 0$ tel que sa norme soit au plus $\dfrac{1}{2}$ sur $B_f(0, \rho)$.`,
      r`Cette boule est convexe : l'inégalité des accroissements finis montre que $\varphi_y$ y est $\dfrac{1}{2}$-lipschitzienne.`,
      r`On en déduit $\|\varphi_y(x)\| \le \|\varphi_y(x) - \varphi_y(0)\| + \|y\| \le \dfrac{\rho}{2} + \|y\|$. Si $\|y\| < \dfrac{\rho}{2}$, la boule est donc envoyée dans elle-même.`,
      r`La boule fermée est complète et $\varphi_y$ est contractante de cette boule dans elle-même : le théorème de Picard donne un unique point fixe.`
    ], r`On vérifie les trois hypothèses de Picard avant de l'appliquer : complet, contractante, stable.`),
    () => preuve('existence d\'un p-Sylow', r`Soit $|G| = p^\alpha m$, avec $p \nmid m$. On sait que $N = \dbinom{p^\alpha m}{p^\alpha}$ n'est pas divisible par $p$. On veut trouver un sous-groupe d'ordre $p^\alpha$.`, [
      r`On fait agir $G$ par translation sur l'ensemble de ses parties à $p^\alpha$ éléments, qui a $N$ éléments.`,
      r`Les orbites de cette action forment une partition, et $p \nmid N$ : l'une d'elles, l'orbite d'une partie $A$, a un cardinal non divisible par $p$.`,
      r`Soit $H$ le stabilisateur de cette partie $A$. De $|G| = |\mathcal{O}_A| \times |H|$, on déduit que $p^\alpha$ divise $|H|$.`,
      r`D'autre part, si $a \in A$, l'application $h \mapsto ha$ est injective de ce stabilisateur $H$ dans $A$ : $|H| \le p^\alpha$.`,
      r`Des deux résultats précédents sur $|H|$, on tire $|H| = p^\alpha$.`
    ], r`On encadre $|H|$ : un argument de divisibilité donne « au moins », une injection donne « au plus ».`),
    () => preuve('différentiabilité de la réciproque locale', r`Soit $g$ la réciproque locale de $f$, avec $f$ de classe $\mathcal{C}^{{1}}$. On sait que $g$ est $2$-lipschitzienne et que $df(x)$ est inversible. On veut démontrer que $g$ est différentiable en $y = f(x)$.`, [
      r`Pour $h$ petit, on pose $k = g(y + h) - g(y)$. Alors $f(x + k) = y + h$.`,
      r`On écrit que $f$ est différentiable en $x$, avec cet accroissement $k$ : $h = f(x + k) - f(x) = df(x)k + o(\|k\|)$.`,
      r`On applique $df(x)^{-1}$ à cette égalité : $k = df(x)^{-1}h + o(\|k\|)$.`,
      r`Comme $g$ est $2$-lipschitzienne, $\|k\| \le 2\|h\|$ : dans la dernière égalité, on peut remplacer $o(\|k\|)$ par $o(\|h\|)$.`,
      r`On obtient $g(y + h) = g(y) + df(x)^{-1}h + o(\|h\|)$ : $g$ est différentiable en $y$ et $dg(y) = df(x)^{-1}$.`
    ], r`L'inégalité $\|k\| \le 2\|h\|$ est l'étape clé : elle permet de changer de variable dans le reste.`)
  ])();

  /** Ordres où deux nombres de Sylow supérieurs à 1 donnent trop d'éléments : [ordre, p, n_p, q, n_q] */
  let ORDRES = null;
  const ordresImpossibles = () => {
    if (ORDRES) return ORDRES;
    ORDRES = [];
    for (let n = 12; n <= 1000; n++) {
      const F = []; let m = n; for (let p = 2; p * p <= m; p++) if (m % p === 0) { let a = 0; while (m % p === 0) { m /= p; a++; } F.push([p, a]); } if (m > 1) F.push([m, 1]);
      const S = F.filter(([, a]) => a === 1).map(([p]) => { const d = []; for (let k = p + 1; k <= n / p; k += p) if (n / p % k === 0) d.push(k); return [p, d[0]]; }).filter(([, k]) => k);
      if (S.length < 2) continue; const [u, v] = S.map(([p, k]) => [p, k, k * (p - 1)]).sort((x, y) => y[2] - x[2]); if (u[2] + v[2] + 1 > n) ORDRES.push([n, u[0], u[1], v[0], v[1]]);
    }
    return ORDRES;
  };
  const compterElements = () => {
    const [n, p, np, q, nq] = pick(ordresImpossibles()), t = np * (p - 1) + nq * (q - 1), D = (x) => diviseurs(n / x);
    const liste = (x) => { const d = D(x); return d.length > 10 ? `${d.slice(0, 9).join(', ')}, …` : d.join(', '); };
    return exo({
      title: 'Compter les éléments pour une preuve de non-simplicité', skill: 'Obtenir une contradiction avec les théorèmes de Sylow',
      statement: r`Soit $G$ un groupe d'ordre $${n} = ${facteurs(n).map(([a, e]) => (e > 1 ? `${a}^${e}` : a)).join(r` \times `)}$. On veut démontrer qu'il n'est pas simple. On suppose, par l'absurde, que $n_{${p}} > 1$ et $n_{${q}} > 1$.

**Combien $G$ aurait-il, au minimum, d'éléments d'ordre $${p}$ ou $${q}$ ?**`,
      answer: String(t), placeholder: 'Un entier',
      hint1: r`Cherche d'abord la plus petite valeur autorisée de $n_{${p}}$, puis de $n_{${q}}$, en dehors de $1$.`, hint2: r`Deux Sylow distincts d'ordre premier $p$ n'ont que le neutre en commun : $n_p$ sous-groupes d'ordre $p$ donnent $n_p(p - 1)$ éléments d'ordre $p$.`,
      solution: r`**$${p}$-Sylow.** $n_{${p}}$ divise $${n / p}$ et $n_{${p}} \equiv 1 \pmod{${p}}$. Les diviseurs de $${n / p}$ sont $${liste(p)}$. La plus petite valeur autorisée supérieure à $1$ est $${np}$.

**$${q}$-Sylow.** De même, $n_{${q}}$ divise $${n / q}$ et $n_{${q}} \equiv 1 \pmod{${q}}$ : au moins $${nq}$.

**Éléments.** Ces Sylow sont d'ordre premier : deux d'entre eux, distincts, n'ont que $e$ en commun. Il y a donc au moins $${np} \times ${p - 1} = ${np * (p - 1)}$ éléments d'ordre $${p}$ et $${nq} \times ${q - 1} = ${nq * (q - 1)}$ éléments d'ordre $${q}$, soit $${t}$ en tout.

**Contradiction.** ${t > n ? r`$${t} > ${n}$` : r`Avec l'élément neutre, cela fait $${t + 1} > ${n}$`}. Donc $n_{${p}} = 1$ ou $n_{${q}} = 1$ : le Sylow unique correspondant est distingué, et $G$ n'est pas simple.`
    });
  };

  Object.assign(G, {
    'complement_L3-PRF'(tier) {
      return tire(tier, {
        1: [etapeHypothese, ideeDeDepart, ordrePrfCourt],
        2: [etapeHypothese, domination, constanteInversion, rangBaire, ordrePrfA],
        3: [contreExemple, borneSteinhaus, variantes, erreurPrf, ordrePrfA],
        4: [valuationBinomiale, compterElements, variantes, ordrePrfB, ordrePrfB]
      });
    }
  });
})();
