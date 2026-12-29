/**
 * Exercices générés de L3-HOL (fonctions holomorphes) : README, « Aides à l'apprentissage dans l'entraînement ». Ce chapitre n'a pas d'autre générateur.
 * 'complement_L3-HOL'(palier) renvoie un exercice ; generateForChapter (js/generatorsCore.js) l'appelle.
 * Recalcul indépendant de chaque famille : scripts/tests/sup_verify_l3c.js, lancé par test_complements_sup.js.
 * Le correcteur ne lit pas les nombres complexes : une réponse complexe se saisit par le couple (partie réelle ; partie imaginaire).
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators) return;
  const G = window.MathsGenerators;
  const r = String.raw;
  const rnd = (a, b, not = []) => G.randInt(a, b, not);
  const pick = (list) => G.randChoice(list);
  const melange = (list) => G.shuffle(list);
  const par = (n) => (n < 0 ? `(${n})` : `${n}`);
  /** Terme ajouté dans une somme : « + 3 », « - 5 » */
  const pm = (n) => (n < 0 ? `- ${-n}` : `+ ${n}`);
  /** Somme de termes avec des lettres : lin([2, -1, 0], ['z^2', 'z', '']) donne « 2z^2 - z » */
  const lin = (c, v) => {
    let s = '';
    c.forEach((k, i) => {
      if (!k) return;
      const a = Math.abs(k), t = (a === 1 && v[i] ? '' : a) + v[i];
      s += s ? (k < 0 ? ' - ' : ' + ') + t : (k < 0 ? '-' : '') + t;
    });
    return s || '0';
  };
  /** Nom de fonction en LaTeX : « \sin » */
  const fn = (t) => '\\' + t;
  const ff = (n, d = 1) => G.formatFraction(n, d);
  const qa = (n, d = 1) => G.fracAnswer(n, d);
  const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
  const fact = (n) => (n < 2 ? 1 : n * fact(n - 1));
  const exo = (o) => Object.assign({ type: 'exact' }, o);
  /** QCM : la première option est la bonne, generateForChapter les mélange */
  const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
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

  // Nombres complexes à coordonnées entières : [partie réelle, partie imaginaire]
  const cx = ([a, b]) => lin([a, b], ['', 'i']);
  const cp = (z) => { const s = cx(z); return (z[0] && z[1]) || s[0] === '-' ? `(${s})` : s; };
  /** Puissance d'un entier, sans exposant 1 */
  const puis = (a, n) => (n === 1 ? `${a}` : `${par(a)}^${n}`);
  const cadd = (u, v) => [u[0] + v[0], u[1] + v[1]];
  const cmul = (u, v) => [u[0] * v[0] - u[1] * v[1], u[0] * v[1] + u[1] * v[0]];
  const cpow = (u, n) => { let p = [1, 0]; for (let k = 0; k < n; k++) p = cmul(p, u); return p; };
  const COUPLE = '*Écrire le couple (partie réelle ; partie imaginaire).*';
  const FRAC = '*Entier, décimal exact ou fraction irréductible.*';
  /** Facteur « z - a » : « z », « z - 3 », « z + 2 » */
  const zm = (a) => (a ? `z ${pm(-a)}` : 'z');
  const zp = (a) => (a ? `(${zm(a)})` : 'z');

  // Briques SVG
  const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--fig-bleu, #2563eb)', RED = 'var(--fig-rouge, #dc2626)';
  const R1 = (v) => Math.round(v * 10) / 10;

  // ===================================================================== palier 1
  const derivee = () => {
    const a = rnd(-2, 3, [0]), b = rnd(-4, 4, [0]), c = [rnd(-3, 3), rnd(-3, 3, [0])], z = [rnd(-2, 3, [0]), rnd(-2, 2, [0])];
    const z2 = cmul(z, z), d = cadd(cadd([3 * a * z2[0], 3 * a * z2[1]], [2 * b * z[0], 2 * b * z[1]]), c);
    const cz = c[0] ? `+ ${cp(c)}z` : lin([1, c[1]], ['', 'iz']).slice(2);
    return exo({
      title: 'Nombre dérivé en un point complexe', skill: 'Dériver une fonction holomorphe',
      statement: r`Soit $f(z) = ${lin([a, b], ['z^3', 'z^2'])} ${cz}$. **Calculer $f'(${cx(z)})$.**

${COUPLE}`,
      answer: `(${d[0]};${d[1]})`, placeholder: '(… ; …)',
      hint1: r`Un polynôme en $z$ se dérive comme un polynôme de variable réelle.`, hint2: r`$f'(z) = ${lin([3 * a, 2 * b], ['z^2', 'z'])} ${c[0] ? '+ ' + cp(c) : pm(c[1]).replace(/^([+-]) 1$/, '$1 ') + 'i'}$. Calcule d'abord $${cp(z)}^2$.`,
      solution: r`$f$ est un polynôme en $z$, donc une fonction entière, et $f'(z) = ${lin([3 * a, 2 * b], ['z^2', 'z'])} + ${cp(c)}$.

$${cp(z)}^2 = ${cx(z2)}$. Donc $f'(${cx(z)})$ vaut
$$\begin{aligned} &${3 * a} \times ${cp(z2)} ${pm(2 * b)} \times ${cp(z)} + ${cp(c)} \\ &\qquad = ${cx(d)}. \end{aligned}$$

La réponse est le couple $(${d[0]} ; ${d[1]})$.`
    });
  };

  /** [cos, sin] en LaTeX (sans le facteur k), r / k en saisie et en LaTeX, angle de base p/q */
  const logarithme = () => {
    const k = rnd(1, 6), sx = pick([1, -1]), sy = pick([1, -1]), t = pick([0, 1, 1, 2, 2, 3]);
    const m = k === 1 ? '' : k;
    let z, rr, rl, p, q, mod;
    if (t === 0) { z = lin([sy * k], ['i']); rr = `${k}`; rl = rr; p = 1; q = 2; mod = `|z| = ${k}`; } else if (t === 3) { z = lin([sx * k, sy * k], ['', 'i']); rr = `${m}√2`; rl = r`${m}\sqrt{2}`; p = 1; q = 4; mod = r`|z| = \sqrt{${k * k} + ${k * k}} = ${rl}`; } else {
      const un = t === 1;
      z = un ? r`${sx < 0 ? '-' : ''}${m}\sqrt{3} ${sy < 0 ? '-' : '+'} ${m}i` : r`${sx < 0 ? '-' : ''}${k} ${sy < 0 ? '-' : '+'} ${m}i\sqrt{3}`;
      rr = `${2 * k}`; rl = rr; p = 1; q = un ? 6 : 3; mod = r`|z| = \sqrt{${un ? 3 * k * k : k * k} + ${un ? k * k : 3 * k * k}} = ${2 * k}`;
    }
    if (t && sx < 0) p = q - 1;
    const s = sy < 0 ? '-' : '', th = `${s}${p === 1 ? '' : p}π/${q}`, thl = r`${s}\dfrac{${p === 1 ? '' : p}\pi}{${q}}`;
    return exo({
      title: 'Logarithme principal : module et argument', skill: 'Calculer un logarithme complexe',
      statement: r`Soit $z = ${z}$. La détermination principale du logarithme donne $\operatorname{Log}(z) = \ln \rho + i\theta$.

**Déterminer $\rho$ et $\theta$.**

*Écrire le couple $(\rho ; \theta)$ en valeurs exactes, racine carrée simplifiée.*`,
      answer: `(${rr};${th})`, placeholder: 'Ex. : (3√2 ; -π/4)',
      hint1: r`$\rho$ est le module de $z$, et $\theta$ est son argument dans $]-\pi ; \pi[$.`, hint2: r`Place $z$ dans le plan : le signe de sa partie imaginaire donne le signe de $\theta$.`,
      solution: r`**Module.** $${mod}$. Donc $\rho = ${rl}$.

**Argument.** ${t ? r`En divisant $z$ par $\rho$, on lit $\cos\theta = ${sx < 0 ? '-' : ''}${[0, r`\dfrac{\sqrt{3}}{2}`, r`\dfrac{1}{2}`, r`\dfrac{\sqrt{2}}{2}`][t]}$ et $\sin\theta = ${s}${[0, r`\dfrac{1}{2}`, r`\dfrac{\sqrt{3}}{2}`, r`\dfrac{\sqrt{2}}{2}`][t]}$.` : r`$z$ est imaginaire pur, avec une partie imaginaire ${sy > 0 ? 'positive' : 'négative'}.`} Dans $]-\pi ; \pi[$, cela donne $\theta = ${thl}$.

$\operatorname{Log}(z) = \ln(${rl}) ${s || '+'} \dfrac{${p === 1 ? '' : p}i\pi}{${q}}${rl === '1' ? r` = ${s}\dfrac{i\pi}{2}` : ''}$.`
    });
  };

  const primitive = () => {
    const cube = Math.random() < 0.5, a = rnd(1, 3), b = rnd(-5, 5, [0]);
    let u, v; do { u = [rnd(-2, 2), rnd(-2, 2)]; v = [rnd(-2, 2), rnd(-2, 2)]; } while (String(u) === String(v) || (!u[1] && !v[1]));
    const n = cube ? 3 : 2, F = (z) => { const p = cpow(z, n); return cadd([a * p[0], a * p[1]], [b * z[0], b * z[1]]); }, Fu = F(u), Fv = F(v), w = [Fv[0] - Fu[0], Fv[1] - Fu[1]];
    return exo({
      title: 'Intégrale entre deux points avec une primitive', skill: 'Intégrer le long d\'un chemin avec une primitive',
      statement: r`Soit $\gamma$ un chemin de $\mathbb{C}$ qui va de $${cx(u)}$ à $${cx(v)}$. **Calculer $\displaystyle\int_\gamma (${lin([n * a, b], [cube ? 'z^2' : 'z', ''])})\,dz$.**

${COUPLE}`,
      answer: `(${w[0]};${w[1]})`, placeholder: '(… ; …)',
      hint1: r`La fonction à intégrer est un polynôme : elle a une primitive sur $\mathbb{C}$. Que peut-on dire de l'influence du chemin ?`, hint2: r`$F(z) = ${lin([a, b], ['z^' + n, 'z'])}$ convient. Calcule $F(${cx(v)}) - F(${cx(u)})$.`,
      solution: r`$F(z) = ${lin([a, b], ['z^' + n, 'z'])}$ est une primitive sur $\mathbb{C}$ de la fonction à intégrer. L'intégrale ne dépend que des extrémités :

• $F(${cx(v)}) = ${cx(Fv)}$ ;
• $F(${cx(u)}) = ${cx(Fu)}$.

L'intégrale vaut $${cp(Fv)} - ${cp(Fu)} = ${cx(w)}$.`
    });
  };

  const puissances = () => {
    const a = rnd(-3, 3), ray = rnd(1, 5), al = rnd(-5, 5, [0]), be = rnd(-7, 7, [0]), ga = rnd(-5, 5, [0]), ind = Math.random() < 0.4, k = ind ? -be : be;
    const p = rnd(2, 4), q = rnd(1, 3);
    const t = (c, d) => `${c < 0 ? '-' : '+'} \\dfrac{${Math.abs(c)}}{${d}}`;
    const f = r`${lin([al], [`${zp(a)}${q > 1 ? '^' + q : ''}`])} ${t(be, zm(a))} ${t(ga, `${zp(a)}^${p}`)}`;
    return exo({
      title: 'Intégrale d\'une somme de puissances sur un cercle', skill: 'Utiliser le calcul fondamental',
      statement: r`On intègre $f(z) = ${f}$ sur le cercle de centre $${a}$ et de rayon $${ray}$, parcouru une fois dans le sens **${ind ? 'indirect (sens des aiguilles d\'une montre)' : 'direct'}**. Le résultat s'écrit $2i\pi k$.

**Donner l'entier $k$.**`,
      answer: String(k), placeholder: 'Un entier',
      hint1: r`Sur un cercle de centre $a$, quelle est la seule puissance de $z - a$ dont l'intégrale n'est pas nulle ?`, hint2: r`$\displaystyle\int_{C(a, r)} \frac{dz}{z - a} = 2i\pi$ dans le sens direct, quel que soit le rayon. Regarde aussi le sens de parcours.`,
      solution: r`On intègre terme à terme. Les termes en $${q === 1 ? zm(a) : `${zp(a)}^${q}`}$ et en $\dfrac{1}{${zp(a)}^${p}}$ ont une primitive hors du point $${a}$ : leur intégrale sur le cercle est nulle.

Il reste le terme $\dfrac{${be}}{${zm(a)}}$, dont l'intégrale vaut $2i\pi \times ${par(be)}$ dans le sens direct.

${ind ? r`Le cercle est parcouru dans le sens indirect : on change le signe. Donc $k = ${k}$.` : r`Donc $k = ${k}$.`} Le rayon $${ray}$ ne joue aucun rôle.`
    });
  };

  const residuSimple = () => {
    const [a, b] = melange([-4, -3, -2, -1, 0, 1, 2, 3, 4]), al = rnd(-3, 4, [0]); let be;
    do be = rnd(-6, 6); while (!(al * a + be) || !(al * b + be));
    const N = al * a + be;
    return exo({
      title: 'Résidu en un pôle simple', skill: 'Calculer un résidu',
      statement: r`Soit $f(z) = \dfrac{${lin([al, be], ['z', ''])}}{${a === 0 ? `z${zp(b)}` : b === 0 ? `z${zp(a)}` : melange([zp(a), zp(b)]).join('')}}$. **Calculer $\operatorname{Res}(f, ${a})$.**

${FRAC}`,
      answer: qa(N, a - b), placeholder: 'Ex. : 5/4',
      hint1: r`$${a}$ annule le dénominateur une seule fois : c'est un pôle simple.`, hint2: r`$\operatorname{Res}(f, ${a}) = \lim\limits_{z \to ${a}} ${zp(a)}f(z)$. Simplifie avant de remplacer.`,
      solution: r`$${a}$ est un pôle simple, car il annule une seule fois le dénominateur et n'annule pas le numérateur.

$${zp(a)}f(z) = \dfrac{${lin([al, be], ['z', ''])}}{${zm(b)}}$, donc
$$\operatorname{Res}(f, ${a}) = \frac{${N}}{${a - b}}${ff(N, a - b) === `\\frac{${N}}{${a - b}}` ? '' : ` = ${ff(N, a - b)}`}.$$`
    });
  };

  /** Fonctions définies sur C : [écriture, holomorphe ou non, raison] ; le recalcul teste les conditions de Cauchy-Riemann numériquement */
  const HOLO = [
    [r`z^2 + 3z`, true, r`C'est un polynôme en $z$.`],
    [r`e^{2z}`, true, r`C'est la composée de deux fonctions entières.`],
    [r`\sin(iz)`, true, r`C'est la composée de deux fonctions entières.`],
    [r`x^2 - y^2 + 2ixy`, true, r`C'est $z^2$.`],
    [r`y - ix`, true, r`C'est $-iz$ : $-i(x + iy) = y - ix$.`],
    [r`e^{-y}(\cos(x) + i\sin(x))`, true, r`C'est $e^{iz}$, car $e^{iz} = e^{ix - y}$.`],
    [r`x^2 - y^2 - 2xy + i(x^2 - y^2 + 2xy)`, true, r`C'est $(1 + i)z^2$.`],
    [r`3x + 1 + 3iy`, true, r`C'est $3z + 1$.`],
    [r`\overline{z}`, false, r`Le quotient $\frac{\overline{h}}{h}$ vaut $1$ pour $h$ réel et $-1$ pour $h$ imaginaire pur.`],
    [r`z\overline{z}`, false, r`C'est $x^2 + y^2$, qui est réelle et non constante.`],
    [r`x^2 - y^2 - 2ixy`, false, r`C'est $\overline{z}^2$ : $\frac{\partial P}{\partial x} = 2x$ et $\frac{\partial Q}{\partial y} = -2x$.`],
    [r`y + ix`, false, r`$P = y$ et $Q = x$ : $\frac{\partial P}{\partial y} = 1$ et $-\frac{\partial Q}{\partial x} = -1$.`],
    [r`e^{\overline{z}}`, false, r`Les conditions de Cauchy-Riemann donneraient $e^x\cos y = -e^x\cos y$ et $e^x\sin y = -e^x\sin y$ : impossible.`],
    [r`e^{y}(\cos(x) + i\sin(x))`, false, r`$\frac{\partial P}{\partial x} = -e^y\sin x$ et $\frac{\partial Q}{\partial y} = e^y\sin x$.`],
    [r`x^2 + iy^2`, false, r`$\frac{\partial P}{\partial x} = 2x$ et $\frac{\partial Q}{\partial y} = 2y$ : égales seulement sur la droite $y = x$.`],
    [r`z + 3x`, false, r`Sinon $3x$ serait holomorphe, alors qu'elle est réelle et non constante.`]
  ];
  const reconnaitre = () => {
    const v = HOLO.map(([f, ok, p]) => propo(`$f(z) = ${f}$`, ok, p));
    return juger({
      titre: 'Reconnaître une fonction holomorphe', competence: 'Tester l\'holomorphie',
      sujet: r`On écrit $z = x + iy$, avec $x$ et $y$ réels. Les propositions justes sont celles où $f$ est **holomorphe sur $\mathbb{C}$**.`,
      vrai: v.filter((x) => x.v), faux: v.filter((x) => !x.v),
      indice: r`Essaie d'écrire $f$ avec $z$ seulement, sans $\overline{z}$, $x$ ni $y$.`, indice2: r`En cas de doute, sépare $P$ et $Q$ et compare $\frac{\partial P}{\partial x}$ à $\frac{\partial Q}{\partial y}$, puis $\frac{\partial P}{\partial y}$ à $-\frac{\partial Q}{\partial x}$. Il faut les deux égalités.`
    });
  };

  // ---------------------------------------------------------------- lacets dessinés
  /** Lacet t -> A e^{it} + B e^{i(mt + p)}, échantillonné */
  const lacet = () => {
    const m = pick([-1, 2, 2, 3, 3, -2]), sens = pick([1, 1, -1]), A = 1, B = m === -1 ? 0.35 : pick([0.75, 1.1, 1.4]), p = rnd(0, 11) * Math.PI / 6 + 0.13;
    const N = 180, pts = [];
    for (let i = 0; i <= N; i++) { const t = sens * 2 * Math.PI * (i % N) / N; pts.push([A * Math.cos(t) + B * Math.cos(m * t + p), A * Math.sin(t) + B * Math.sin(m * t + p)]); }
    const u = 125 / (A + B);
    return pts.map(([x, y]) => [R1(150 + u * x), R1(140 - u * y)]);
  };
  /** Traversées de la courbe par la demi-droite horizontale issue de (x, y) vers la droite : +1 si la courbe monte, -1 si elle descend, de gauche à droite */
  const traversees = (pts, x, y) => {
    const out = [];
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i];
      if ((y1 > y) === (y2 > y)) continue;
      const X = x1 + (y - y1) / (y2 - y1) * (x2 - x1);
      if (X > x) out.push([X, y2 < y1 ? 1 : -1]);
    }
    return out.sort((s, t) => s[0] - t[0]).map((s) => s[1]);
  };
  const distance = (pts, x, y) => {
    let d = 1e9;
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i], l = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 1, s = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / l));
      d = Math.min(d, Math.hypot(x1 + s * (x2 - x1) - x, y1 + s * (y2 - y1) - y));
    }
    return d;
  };
  const somme = (l) => l.reduce((s, x) => s + x, 0);
  /** Points nommés, loin de la courbe et les uns des autres : [{ x, y, c: traversées, i: indice }] */
  const placer = (pts, n) => {
    const out = [];
    for (let k = 0; k < 600 && out.length < n; k++) {
      const x = rnd(30, 270), y = rnd(25, 255) + 0.5;
      if (distance(pts, x, y) < 17 || distance(pts, x + 11, y - 10) < 13 || out.some((o) => Math.hypot(o.x - x, o.y - y) < 38)) continue;
      const c = traversees(pts, x, y), i = somme(c);
      if (out.length && out.every((o) => o.i === i) && k < 400) continue;
      out.push({ x, y, c, i });
    }
    return out.length === n ? out : null;
  };
  /** Place d'une flèche, près du point i : assez loin des autres brins de la courbe pour qu'on voie lequel elle oriente */
  const fleche = (pts, i) => {
    const n = pts.length - 1, places = [0, 5, -5, 10, -10, 15, 20].map((d) => i + d);
    const ecart = (j) => Math.min(...pts.map(([x, y], k) => { const e = Math.abs(k - j) % n; return Math.min(e, n - e) < 15 ? 99 : Math.hypot(x - pts[j][0], y - pts[j][1]); }));
    return places.find((j) => ecart(j) > 16) || places.sort((u, v) => ecart(v) - ecart(u))[0];
  };
  const dessin = (pts, points, noms) => {
    let body = `<path d="M${pts.map((p) => p.join(' ')).join(' L')}" fill="none" stroke="${BLUE}" stroke-width="2.4" stroke-linejoin="round"/>`;
    for (const i of [12, 60, 105, 150].map((j) => fleche(pts, j))) {
      const [x1, y1] = pts[i - 1], [x2, y2] = pts[i + 1], a = Math.atan2(y2 - y1, x2 - x1), x = pts[i][0] + 5 * Math.cos(a), y = pts[i][1] + 5 * Math.sin(a), q = (t) => `${R1(x - 13 * Math.cos(a + t))},${R1(y - 13 * Math.sin(a + t))}`;
      body += `<polygon points="${R1(x)},${R1(y)} ${q(0.45)} ${q(-0.45)}" fill="${BLUE}"/>`;
    }
    points.forEach((p, k) => { body += `<circle cx="${p.x}" cy="${p.y}" r="3.6" fill="${RED}"/><text x="${p.x + 6}" y="${p.y - 5}" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="${INK}">${noms[k]}</text>`; });
    const dit = (p, k) => `Depuis ${noms[k]}, une demi-droite horizontale vers la droite ${p.c.length ? `traverse la courbe ${p.c.length} fois ; la courbe y est orientée, dans l'ordre : ${p.c.map((s) => (s > 0 ? 'vers le haut' : 'vers le bas')).join(', ')}` : 'ne rencontre pas la courbe'}.`;
    return `\n\n<svg class="geo-svg-figure" viewBox="0 0 300 280" width="300" height="280" style="width:100%; max-width:300px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Lacet orienté par des flèches. ${points.map(dit).join(' ')}" xmlns="http://www.w3.org/2000/svg">${body}</svg>\n\n`;
  };
  const figure = (n, ok) => { let pts, P; do { pts = lacet(); P = placer(pts, n); } while (!P || !ok(P)); return [pts, P]; };
  const lireTraversees = (p, nom) => (p.c.length ? r`Depuis $${nom}$, vers la droite, la courbe est traversée $${p.c.length}$ fois : ${p.c.map((s) => (s > 0 ? 'vers le haut ($+1$)' : 'vers le bas ($-1$)')).join(', ')}. L'indice est $${p.i}$.` : r`Depuis $${nom}$, vers la droite, on ne rencontre pas la courbe : l'indice est $0$.`);

  const indiceFigure = () => {
    const min = Math.random() < 0.35 ? 2 : 1, [pts, P] = figure(2, (l) => l.some((p) => Math.abs(p.i) >= min) && l[0].i !== l[1].i); // un indice 2 ou 3 une fois sur trois
    return exo({
      title: 'Lire deux indices sur une figure', skill: 'Déterminer un indice',
      statement: r`Le lacet $\gamma$ est orienté par les flèches. Les points $A$ et $B$ ne sont pas sur la courbe.${dessin(pts, P, ['A', 'B'])}**Donner $\operatorname{Ind}_\gamma(A)$ et $\operatorname{Ind}_\gamma(B)$.**

*Écrire le couple, dans cet ordre.*`,
      answer: `(${P[0].i};${P[1].i})`, placeholder: '(… ; …)',
      hint1: r`L'indice compte les tours autour du point : positivement dans le sens direct, négativement dans l'autre.`, hint2: r`Trace une demi-droite horizontale vers la droite. Compte $+1$ chaque fois que la courbe la traverse vers le haut, et $-1$ vers le bas.`,
      solution: r`On trace depuis chaque point une demi-droite horizontale vers la droite, et on compte les traversées de la courbe.

• ${lireTraversees(P[0], 'A')}

• ${lireTraversees(P[1], 'B')}

Cette règle vient de la méthode du cours : l'indice est nul loin de la courbe, et change de $1$ à chaque traversée.`
    });
  };

  // ---------------------------------------------------------------- démonstrations à ordonner
  const ORDRE1 = [
    () => preuve('la conjugaison n\'est dérivable en aucun point', r`Soit $z_0 \in \mathbb{C}$ et $f(z) = \overline{z}$. On veut démontrer que $f$ n'est pas dérivable en $z_0$.`, [
      r`On écrit le quotient à étudier, pour $h \neq 0$ : $\dfrac{\overline{z_0 + h} - \overline{z_0}}{h}$.`,
      r`Comme $\overline{z_0 + h} = \overline{z_0} + \overline{h}$, ce quotient se simplifie en $\dfrac{\overline{h}}{h}$.`,
      r`On choisit d'abord $h$ réel dans cette dernière fraction : elle vaut $1$, donc la seule limite possible est $1$.`,
      r`On choisit ensuite $h = it$, avec $t$ réel : la fraction vaut cette fois $-1$, ce qui contredit la limite $1$. Le quotient n'a pas de limite.`
    ], r`Pour montrer qu'une limite n'existe pas dans $\mathbb{C}$, il suffit de deux directions qui donnent deux résultats.`),
    () => preuve('une fonction holomorphe à valeurs réelles est constante', r`Soit $f = P + iQ$ holomorphe sur un ouvert connexe $\Omega$, à valeurs réelles. On veut démontrer que $f$ est constante.`, [
      r`$f$ est à valeurs réelles, donc sa partie imaginaire $Q$ est nulle sur $\Omega$.`,
      r`Les dérivées partielles de $Q$ sont donc nulles elles aussi.`,
      r`On reporte ces deux zéros dans les conditions de Cauchy-Riemann : $\dfrac{\partial P}{\partial x} = \dfrac{\partial P}{\partial y} = 0$.`,
      r`Toutes les dérivées partielles sont maintenant nulles, donc $f'(z) = 0$ pour tout $z \in \Omega$.`,
      r`$\Omega$ est connexe et la dérivée y est nulle : $f$ est constante.`
    ], r`La connexité est indispensable : sur deux disques disjoints, $f$ pourrait prendre deux valeurs.`)
  ];

  // ===================================================================== palier 2
  const cauchyRiemann = () => {
    const al = rnd(-5, 5, [0]), e = rnd(-5, 5, [0]);
    const sol = [2 * e, -al, -e, 2 * al];
    return exo({
      title: 'Compléter les conditions de Cauchy-Riemann', skill: 'Appliquer les conditions de Cauchy-Riemann',
      statement: r`Soit $a, b, c, d$ des réels et $f(x + iy) = P(x, y) + iQ(x, y)$, avec
$$\begin{aligned} P(x, y) &= ${lin([al], ['x^2'])} + axy + by^2, \\ Q(x, y) &= cx^2 + dxy ${pm(e).replace(/^([+-]) 1$/, '$1 ')}y^2. \end{aligned}$$
**Déterminer $a, b, c, d$ pour que $f$ soit holomorphe sur $\mathbb{C}$.**

*Écrire $(a ; b ; c ; d)$.*`,
      answer: `(${sol.join(';')})`, placeholder: '(a ; b ; c ; d)',
      hint1: r`Écris les deux égalités de Cauchy-Riemann. Elles doivent être vraies pour tous les réels $x$ et $y$.`, hint2: r`$\frac{\partial P}{\partial x} = \frac{\partial Q}{\partial y}$ s'écrit $${2 * al}x + ay = dx ${pm(2 * e)}y$. Identifie les coefficients de $x$ et de $y$.`,
      solution: r`**Première condition**, $\dfrac{\partial P}{\partial x} = \dfrac{\partial Q}{\partial y}$ : $${2 * al}x + ay = dx ${pm(2 * e)}y$ pour tous $x, y$. Donc $d = ${2 * al}$ et $a = ${2 * e}$.

**Seconde condition**, $\dfrac{\partial P}{\partial y} = -\dfrac{\partial Q}{\partial x}$ : $ax + 2by = -2cx - dy$. Donc $a = -2c$ et $2b = -d$, d'où $c = ${-e}$ et $b = ${-al}$.

$P$ et $Q$ sont des polynômes, donc différentiables : ces conditions suffisent.

**Contrôle.** On trouve $f(z) = ${cp([al, -e])}z^2$, qui est bien entière.`
    });
  };

  const formuleCauchy = () => {
    let a, b, ray;
    do { a = rnd(-3, 3); b = rnd(-6, 6); ray = rnd(1, 5); } while (Math.abs(a) >= ray || Math.abs(b) <= ray);
    const p = rnd(-4, 4), q = rnd(-5, 5); const N = a * a + p * a + q;
    return exo({
      title: 'Formule de Cauchy : un point dedans, un point dehors', skill: 'Utiliser la formule de Cauchy',
      statement: r`On écrit $\displaystyle\int_{C(0, ${ray})} \frac{${lin([1, p, q], ['z^2', 'z', ''])}}{${melange([zp(a), zp(b)]).sort((u) => (u === 'z' ? -1 : 0)).join('')}}\,dz = 2i\pi k$, où le cercle est parcouru une fois dans le sens direct. **Calculer $k$.**

${FRAC}`,
      answer: qa(N, a - b), placeholder: 'Ex. : 5/4',
      hint1: r`Lequel des points $${a}$ et $${b}$ est à l'intérieur du cercle de centre $0$ et de rayon $${ray}$ ?`, hint2: r`Mets dans $f(z)$ tout ce qui est holomorphe sur le disque : $f(z) = \frac{${lin([1, p, q], ['z^2', 'z', ''])}}{${zm(b)}}$. L'intégrale vaut $2i\pi f(${a})$.`,
      solution: r`$|${a}| < ${ray}$ et $|${b}| > ${ray}$ : seul $${a}$ est dans le disque.

On pose $f(z) = \dfrac{${lin([1, p, q], ['z^2', 'z', ''])}}{${zm(b)}}$. Elle est holomorphe sur $D(0, ${Math.abs(b)})$, qui contient le disque fermé. La formule de Cauchy donne $2i\pi f(${a})$.

$k = f(${a}) = \dfrac{${N}}{${a - b}}${ff(N, a - b) === `\\frac{${N}}{${a - b}}` ? '' : ` = ${ff(N, a - b)}`}$.`
    });
  };

  const formuleDerivees = () => {
    const t = pick(['exp', 'sin', 'cos']), l = rnd(2, 4) * (t === 'exp' ? pick([1, -1]) : 1), lz = lin([l], ['z']);
    const n = t === 'exp' ? rnd(2, 4) : t === 'sin' ? pick([1, 3]) : pick([2, 4]);
    const s = t === 'exp' ? 1 : n % 4 === 2 || n % 4 === 3 ? -1 : 1, num = s * l ** n, f = t === 'exp' ? `e^{${lz}}` : `${fn(t)}(${lz})`;
    return exo({
      title: 'Formule de Cauchy pour les dérivées', skill: 'Utiliser la formule de Cauchy pour les dérivées',
      statement: r`On écrit $\displaystyle\int_{C(0, ${rnd(1, 4)})} \frac{${f}}{z^${n + 1}}\,dz = 2i\pi k$, où le cercle est parcouru une fois dans le sens direct. **Calculer $k$.**

${FRAC}`,
      answer: qa(num, fact(n)), placeholder: 'Ex. : 5/4',
      hint1: r`Écris l'exposant sous la forme $${n + 1} = n + 1$. Quelle dérivée intervient ?`, hint2: r`$k = \frac{f^{(${n})}(0)}{${n}!}$ : c'est aussi le coefficient de $${n === 1 ? 'z' : `z^${n}`}$ dans le développement de $${f}$.`,
      solution: r`Soit $f(z) = ${f}$, qui est entière. La formule de Cauchy pour les dérivées donne $k = \dfrac{f^{(${n})}(0)}{${n}!}$.

${t === 'exp' ? r`Dériver $${n}$ fois multiplie par $${par(l)}^${n}$ : $f^{(${n})}(0) = ${num}$.` : r`Le terme de degré $${n}$ du développement de $${fn(t)}(u)$ est $${s < 0 ? '-' : ''}${n === 1 ? 'u' : r`\dfrac{u^${n}}{${n}!}`}$. Avec $u = ${lz}$, on obtient $f^{(${n})}(0) = ${num}$.`}

Donc $k = ${n === 1 ? num : r`\dfrac{${num}}{${fact(n)}}${ff(num, fact(n)) === `\\frac{${num}}{${fact(n)}}` ? '' : ` = ${ff(num, fact(n))}`}`}$. Le rayon du cercle n'intervient pas.`
    });
  };

  const poleDouble = () => {
    let a, b, p, q, N, D;
    do {
      a = rnd(-3, 3); b = rnd(-4, 4, [a]); p = rnd(-4, 4); q = rnd(-5, 5);
      // g = (z^2 + pz + q)/(z - b), g'(a) = [(2a + p)(a - b) - (a^2 + pa + q)]/(a - b)^2
      N = (2 * a + p) * (a - b) - (a * a + p * a + q); D = (a - b) ** 2;
    } while (!N || !(a * a + p * a + q) || !(b * b + p * b + q));
    const num = lin([1, p, q], ['z^2', 'z', '']);
    return exo({
      title: 'Résidu en un pôle double', skill: 'Calculer un résidu',
      statement: r`Soit $f(z) = \dfrac{${num}}{${zp(a)}^2${zp(b)}}$. **Calculer $\operatorname{Res}(f, ${a})$.**

${FRAC}`,
      answer: qa(N, D), placeholder: 'Ex. : 5/4',
      hint1: r`Le pôle est double : la formule $\lim (z - a)f(z)$ ne convient pas.`, hint2: r`Pose $g(z) = ${zp(a)}^2f(z) = \frac{${num}}{${zm(b)}}$. Le résidu est $g'(${a})$.`,
      solution: r`$${a}$ est un pôle double. On pose $g(z) = ${zp(a)}^2f(z) = \dfrac{${num}}{${zm(b)}}$, holomorphe en $${a}$. Le résidu est $\dfrac{g'(${a})}{1!}$.

$$g'(z) = \frac{(${lin([2, p], ['z', ''])})${b ? zp(b) : ' \\times z'} - (${num})}{${zp(b)}^2}.$$

En $${a}$ : $g'(${a}) = \dfrac{${par(2 * a + p)} \times ${par(a - b)} - ${par(a * a + p * a + q)}}{${D}} = ${ff(N, D)}$.`
    });
  };

  const maximum = () => {
    const R = rnd(1, 3), n = rnd(2, 3), t = pick([0, 1]), c = rnd(-6, 6, [0]), al = t ? 1 : rnd(1, 4);
    const M = t ? R ** (n - 1) * (R + Math.abs(c)) : al * R ** n + Math.abs(c), f = t ? lin([1, c], ['z^' + n, n === 2 ? 'z' : 'z^' + (n - 1)]) : lin([al, c], ['z^' + n, '']);
    const pow = (k) => (k === 1 ? '|z|' : `|z|^${k}`);
    let ou;
    if (t || n === 3) ou = c > 0 ? R : -R; else ou = c > 0 ? R : r`${R === 1 ? '' : R}i`;
    if (t) ou = c > 0 ? R : -R;
    return exo({
      title: 'Maximum du module sur un disque fermé', skill: 'Utiliser le principe du maximum',
      statement: r`Soit $f(z) = ${f}$. **Quel est le maximum de $|f|$ sur le disque fermé $\overline{D}(0, ${R})$ ?**`,
      answer: String(M), placeholder: 'Un entier',
      hint1: r`D'après le principe du maximum, il suffit de chercher sur le cercle $|z| = ${R}$.`, hint2: r`Majore $|f(z)|$ par l'inégalité triangulaire, puis cherche un point du cercle où il y a égalité.`,
      solution: r`$f$ est un polynôme et le disque ouvert est connexe et borné : le maximum de $|f|$ est atteint sur le cercle $|z| = ${R}$.

**Majoration.** Sur ce cercle, $|f(z)| \le ${lin([al], [pow(n)])} + ${t ? lin([Math.abs(c)], [pow(n - 1)]) : Math.abs(c)} = ${M}$.

**Égalité.** On l'obtient pour $z = ${ou}$ : les deux termes ont alors le même argument. Le maximum vaut donc $${M}$.`
    });
  };

  const essentielle = () => {
    const t = pick(['exp', 'exp', 'sin', 'cos']), l = rnd(1, 3) * (t === 'exp' ? pick([1, -1]) : 1);
    let n; do n = rnd(0, 3); while ((t === 'sin' && n % 2) || (t === 'cos' && n % 2 === 0) || (t === 'exp' && !n && l === 1));
    const m = n + 1, s = t === 'exp' ? 1 : m % 4 === 2 || m % 4 === 3 ? -1 : 1, num = s * l ** m;
    const u = r`${l < 0 ? '-' : ''}\dfrac{${Math.abs(l)}}{z}`, f = (n ? (n === 1 ? 'z' : `z^${n}`) : '') + (t === 'exp' ? (l < 0 ? `e^{-${-l}/z}` : `e^{${l}/z}`) : r`${fn(t)}\left(${u}\right)`);
    return exo({
      title: 'Résidu en une singularité essentielle', skill: 'Lire un résidu dans un développement de Laurent',
      statement: r`Soit $f(z) = ${f}$. **Calculer $\operatorname{Res}(f, 0)$.**

${FRAC}`,
      answer: qa(num, fact(m)), placeholder: 'Ex. : 5/4',
      hint1: r`$0$ n'est pas un pôle : aucune formule de dérivation ne convient. Remplace la fonction par son développement en puissances de $\frac{1}{z}$.`, hint2: r`Le résidu est le coefficient de $\frac{1}{z}$ dans $f(z)$. ${n ? r`À cause du facteur $${n === 1 ? 'z' : 'z^' + n}$, cherche le terme en $\frac{1}{z^${m}}$ de l'autre facteur.` : 'Lis-le directement.'}`,
      solution: r`On utilise le développement $${t === 'exp' ? r`e^u = \displaystyle\sum_{p \ge 0} \frac{u^p}{p!}` : t === 'sin' ? r`\sin u = u - \dfrac{u^3}{3!} + \dfrac{u^5}{5!} - \cdots` : r`\cos u = 1 - \dfrac{u^2}{2!} + \dfrac{u^4}{4!} - \cdots`}$ avec $u = ${u}$.

Il y a une infinité de puissances négatives de $z$ : la singularité est essentielle.

${n ? r`Dans $f(z)$, le terme en $\dfrac{1}{z}$ vient du terme de degré $${m}$ en $u$, multiplié par $${n === 1 ? 'z' : 'z^' + n}$.` : r`Le terme en $\dfrac{1}{z}$ est celui de degré $1$ en $u$.`} Son coefficient est $${m === 1 ? ff(num) : r`${s < 0 ? '-' : ''}\dfrac{${puis(l, m)}}{${m}!} = ${ff(num, fact(m))}`}$.`
    });
  };

  const residusFigure = () => {
    const [pts, P] = figure(3, (l) => l.filter((p) => p.i).length >= 2 && new Set(l.map((p) => p.i)).size > 1);
    const c = P.map(() => rnd(-5, 5, [0])), k = somme(P.map((p, j) => p.i * c[j])), noms = ['A', 'B', 'C'];
    return exo({
      title: 'Théorème des résidus sur une figure', skill: 'Combiner indices et résidus',
      statement: r`Une fonction $f$ est holomorphe sur $\mathbb{C}$ privé des points $A$, $B$ et $C$. Ses résidus sont $\operatorname{Res}(f, A) = ${c[0]}$, $\operatorname{Res}(f, B) = ${c[1]}$ et $\operatorname{Res}(f, C) = ${c[2]}$. Le lacet $\gamma$ est orienté par les flèches.${dessin(pts, P, noms)}On écrit $\displaystyle\int_\gamma f(z)\,dz = 2i\pi k$. **Calculer $k$.**`,
      answer: String(k), placeholder: 'Un entier',
      hint1: r`Commence par lire l'indice de $\gamma$ par rapport à chacun des trois points.`, hint2: r`$k$ est la somme des produits indice $\times$ résidu. Pour lire un indice, trace une demi-droite horizontale vers la droite : $+1$ si la courbe la traverse vers le haut, $-1$ vers le bas.`,
      solution: r`**Indices.**

• ${lireTraversees(P[0], 'A')}

• ${lireTraversees(P[1], 'B')}

• ${lireTraversees(P[2], 'C')}

**Théorème des résidus.** Un point d'indice nul ne compte pas. Donc $k = ${P.map((p, j) => (p.i ? r`${par(p.i)} \times ${par(c[j])}` : '')).filter(Boolean).join(' + ')} = ${k}$.`
    });
  };

  /** Fonctions avec une singularité en 0 : [écriture selon n, ordre du pôle selon n (négatif ou nul : effaçable), développement] */
  const SING = [
    [(n) => r`\dfrac{\sin(z)}{z^${n}}`, (n) => n - 1, r`$\sin z$ a un zéro d'ordre $1$ en $0$`],
    [(n) => r`\dfrac{1 - \cos(z)}{z^${n}}`, (n) => n - 2, r`$1 - \cos z = \frac{z^2}{2} - \cdots$ a un zéro d'ordre $2$ en $0$`],
    [(n) => r`\dfrac{e^z - 1 - z}{z^${n}}`, (n) => n - 2, r`$e^z - 1 - z = \frac{z^2}{2} + \cdots$ a un zéro d'ordre $2$ en $0$`],
    [(n) => r`\dfrac{\sin(z) - z}{z^${n}}`, (n) => n - 3, r`$\sin z - z = -\frac{z^3}{6} + \cdots$ a un zéro d'ordre $3$ en $0$`],
    [(n) => r`\dfrac{\cos(z)}{z^${n}}`, (n) => n, r`$\cos 0 = 1 \neq 0$ : le numérateur ne s'annule pas en $0$`],
    [(n) => r`\dfrac{e^z - 1}{z^${n}}`, (n) => n - 1, r`$e^z - 1 = z + \cdots$ a un zéro d'ordre $1$ en $0$`]
  ];
  const singularites = () => {
    const props = [], pris = melange(SING).slice(0, 3), force = rnd(0, 2);
    pris.forEach(([f, o], j) => {
      const n = rnd(2, 5), ord = o(n), why = pris[j][2], vrai = j === force || Math.random() < 0.4;
      const suite = r`, et $z^${n}$ a un zéro d'ordre $${n}$.`;
      const texte = ord > 0 ? r`$0$ est donc un pôle d'ordre $${ord}$.` : r`La singularité est donc effaçable.`;
      let t;
      if (ord > 0) t = r`$0$ est un pôle d'ordre $${vrai ? ord : pick([ord + 1, n === ord ? ord + 2 : n])}$ de $${f(n)}$.`;
      else t = vrai ? r`$0$ est une singularité effaçable de $${f(n)}$.` : r`$0$ est un pôle d'ordre $${n}$ de $${f(n)}$.`;
      props.push(propo(t, vrai, `${why}${suite} ${texte}`));
    });
    const e = pick([[r`e^{1/z}`, r`$e^{1/z} = 1 + \frac{1}{z} + \frac{1}{2z^2} + \cdots$ a une infinité de puissances négatives.`], [r`\sin\left(\dfrac{1}{z}\right)`, r`$\sin\frac{1}{z} = \frac{1}{z} - \frac{1}{6z^3} + \cdots$ a une infinité de puissances négatives.`], [r`z^3\cos\left(\dfrac{1}{z}\right)`, r`$\cos\frac{1}{z} = 1 - \frac{1}{2z^2} + \cdots$ a une infinité de puissances négatives, même après multiplication par $z^3$.`]]);
    const v = Math.random() < 0.5;
    props.push(v ? propo(r`$0$ est une singularité essentielle de $${e[0]}$.`, true, e[1]) : propo(r`$0$ est un pôle d'ordre $${e[0][0] === 'z' ? 2 : 1}$ de $${e[0]}$.`, false, `${e[1]} La singularité est essentielle.`));
    return G._multiQuestion({
      titre: 'Nature d\'une singularité en 0', competence: 'Classer une singularité', sujet: 'Chaque proposition décrit la singularité $0$ d\'une fonction.', propositions: props,
      indice: r`Compare l'ordre du zéro du numérateur et l'ordre du zéro du dénominateur en $0$.`, indice2: r`Pôle d'ordre $q - p$ si le dénominateur a un zéro d'ordre $q$ et le numérateur un zéro d'ordre $p < q$. Effaçable si $q \le p$.`
    });
  };

  const ORDRE2 = [
    () => preuve('les inégalités de Cauchy', r`Soit $f$ holomorphe sur un ouvert qui contient $\overline{D}(a, r)$, avec $|f| \le M$ sur le cercle $C(a, r)$. On note $a_n$ les coefficients de son développement en $a$. On veut démontrer que $|a_n| \le \dfrac{M}{r^n}$.`, [
      r`La formule de Cauchy pour les dérivées donne $a_n = \dfrac{1}{2i\pi}\displaystyle\int_{C(a, r)} \frac{f(w)}{(w - a)^{n+1}}\,dw$.`,
      r`On majore la fonction qui est sous cette intégrale. Sur le cercle, $|w - a| = r$, donc son module est au plus $\dfrac{M}{r^{n+1}}$.`,
      r`On multiplie ce majorant par la longueur du cercle, $2\pi r$ : l'intégrale est de module au plus $\dfrac{2\pi M}{r^n}$.`,
      r`Il reste à diviser par $|2i\pi| = 2\pi$, le facteur placé devant l'intégrale : $|a_n| \le \dfrac{M}{r^n}$.`
    ], r`Majorer une intégrale curviligne, c'est multiplier le maximum du module par la longueur du chemin.`),
    () => preuve('une singularité où la fonction est bornée est effaçable', r`Soit $f$ holomorphe et bornée sur $D(a, r)$ privé de $a$. On veut démontrer que $f$ se prolonge en une fonction holomorphe en $a$.`, [
      r`On pose $h(z) = (z - a)^2f(z)$ pour $z \neq a$, et $h(a) = 0$.`,
      r`Cette fonction auxiliaire est dérivable en $a$ : son taux d'accroissement est $(z - a)f(z)$, qui tend vers $0$ car $f$ est bornée. Donc $h'(a) = 0$.`,
      r`Ainsi $h$ est holomorphe sur tout le disque, avec $h(a) = h'(a) = 0$. Son développement commence au degré $2$ : $h(z) = \displaystyle\sum_{n \ge 2} c_n(z - a)^n$.`,
      r`On divise ce développement par $(z - a)^2$ : $f(z) = \displaystyle\sum_{n \ge 2} c_n(z - a)^{n-2}$ pour $z \neq a$.`,
      r`Le membre de droite est une série entière en $z - a$. Sa somme est holomorphe sur tout le disque, et prolonge $f$ en $a$.`
    ], r`Multiplier par $(z - a)^2$ rend la fonction dérivable en $a$. C'est le théorème de Riemann.`)
  ];

  // ===================================================================== palier 3
  const rationnelle = () => {
    const t = pick([0, 0, 1, 1, 2, 3]); let f, k, pol, det;
    const a = rnd(1, 4), b = rnd(1, 5, [a]);
    const q = (m) => `x^2 + ${m * m}`, mi = (m) => (m === 1 ? 'i' : `${m}i`);
    if (t < 2) {
      f = r`\dfrac{${t ? 'x^2' : '1'}}{(${q(a)})(${q(b)})}`; k = t ? [1, a + b] : [1, a * b * (a + b)];
      const A = b * b - a * a;
      pol = r`Dans le demi-plan supérieur, les pôles sont $${mi(a)}$ et $${mi(b)}$. Ils sont simples.`;
      det = t ? r`• En $${mi(a)}$ : $\dfrac{${-a * a}}{${2 * a}i \times ${par(A)}} = ${ff(-a, A)} \times \dfrac{1}{2i}$.

• En $${mi(b)}$ : $\dfrac{${-b * b}}{${2 * b}i \times ${par(-A)}} = ${ff(b, A)} \times \dfrac{1}{2i}$.` : r`• En $${mi(a)}$ : $\dfrac{1}{${2 * a}i \times ${par(A)}} = ${ff(1, a * A)} \times \dfrac{1}{2i}$.

• En $${mi(b)}$ : $\dfrac{1}{${2 * b}i \times ${par(-A)}} = ${ff(-1, b * A)} \times \dfrac{1}{2i}$.`;
    } else {
      f = r`\dfrac{${t === 2 ? '1' : 'x^2'}}{(${q(a)})^2}`; k = t === 2 ? [1, 2 * a ** 3] : [1, 2 * a];
      pol = r`Dans le demi-plan supérieur, il y a un seul pôle, $${mi(a)}$. Il est **double**.`;
      det = t === 2 ? r`On pose $g(z) = \dfrac{1}{(z + ${mi(a)})^2}$. Le résidu est $g'(${mi(a)}) = \dfrac{-2}{(${2 * a}i)^3} = \dfrac{1}{${4 * a ** 3}i}$.` : r`On pose $g(z) = \dfrac{z^2}{(z + ${mi(a)})^2}$. Le résidu est $g'(${mi(a)})$, avec $g'(z) = \dfrac{${2 * a}iz}{(z + ${mi(a)})^3}$, soit $\dfrac{${-2 * a * a}}{(${2 * a}i)^3} = \dfrac{1}{${4 * a}i}$.`;
    }
    return exo({
      title: 'Intégrale d\'une fraction rationnelle sur ℝ', skill: 'Calculer une intégrale réelle avec les résidus',
      statement: r`On écrit $\displaystyle\int_{-\infty}^{+\infty} ${f}\,dx = k\pi$. **Calculer $k$.**

${FRAC}`,
      answer: qa(...k), placeholder: 'Ex. : 3/4',
      hint1: r`Vérifie la condition sur les degrés, puis garde seulement les pôles du demi-plan supérieur.`, hint2: r`L'intégrale vaut $2i\pi$ fois la somme des résidus en ces pôles. ${t < 2 ? r`Pour un pôle simple $a$, simplifie par $z - a$.` : r`Le pôle est double : il faut dériver $(z - a)^2f(z)$.`}`,
      solution: r`Il n'y a pas de pôle réel, et le degré du dénominateur dépasse d'au moins $2$ celui du numérateur : l'intégrale converge et vaut $2i\pi$ fois la somme des résidus du demi-plan supérieur.

${pol}

${det}

${t < 2 ? 'On ajoute les résidus et on multiplie' : 'On multiplie ce résidu'} par $2i\pi$ : l'intégrale vaut $${ff(...k) === '1' ? '' : ff(...k)}\pi$. Donc $k = ${ff(...k)}$.`
    });
  };

  const TRIPLETS = [[5, 3, 4], [5, 4, 3], [13, 5, 12], [13, 12, 5], [10, 6, 8], [10, 8, 6], [17, 8, 15], [17, 15, 8], [25, 7, 24], [25, 24, 7], [26, 10, 24], [15, 9, 12], [15, 12, 9], [20, 12, 16], [20, 16, 12]];
  const trigonometrique = () => {
    const [a, b0, c] = pick(TRIPLETS), b = b0 * pick([1, -1]), sin = Math.random() < 0.35, m = rnd(1, 6);
    // a + b cos t : trinôme bz^2 + 2az + b, racines (-a ± c)/b
    const s = sin ? r`\sin\theta` : r`\cos\theta`, rac = sin ? null : ff(-a + c, b);
    const den = `${a} ${pm(b)}${s}`;
    return exo({
      title: 'Intégrale d\'une fonction de cosinus ou de sinus', skill: 'Ramener une intégrale au cercle unité',
      statement: r`On écrit $\displaystyle\int_0^{2\pi} \frac{${m}}{${den}}\,d\theta = k\pi$. **Calculer $k$.**

${FRAC}`,
      answer: qa(2 * m, c), placeholder: 'Ex. : 3/4',
      hint1: r`Pose $z = e^{i\theta}$ : l'intégrale devient une intégrale sur le cercle unité, avec $d\theta = \frac{dz}{iz}$.`, hint2: sin ? r`$\sin\theta = \frac{1}{2i}\left(z - \frac{1}{z}\right)$. Le dénominateur devient $${lin([b], ['z^2'])} + ${2 * a}iz ${pm(-b)}$, dont les racines sont imaginaires pures. Une seule est dans le disque unité.` : r`Le dénominateur devient $i(${lin([b, 2 * a, b], ['z^2', 'z', ''])})$. Une seule de ses racines est dans le disque unité.`,
      solution: sin ? r`On note $I$ cette intégrale. Avec $z = e^{i\theta}$, $\sin\theta = \dfrac{1}{2i}\left(z - \dfrac{1}{z}\right)$ et $d\theta = \dfrac{dz}{iz}$ :
$$I = \int_{C(0, 1)} \frac{${2 * m}\,dz}{${lin([b], ['z^2'])} + ${2 * a}iz ${pm(-b)}}.$$

Les racines du dénominateur sont $\dfrac{i(${-a} \pm ${c})}{${b}}$, car $${a}^2 - ${b0}^2 = ${c}^2$. Leur produit vaut $-1$ : une seule est dans le disque unité, $z_0 = ${ff(-a + c, b).replace(/^(-?)(.*)$/, '$1$2')}\,i$.

Le résidu est $\dfrac{${2 * m}}{${2 * b}z_0 + ${2 * a}i} = \dfrac{${2 * m}}{${2 * c}i}$. Donc $I = 2i\pi \times \dfrac{${2 * m}}{${2 * c}i} = \dfrac{${2 * m}\pi}{${c}}$, et $k = ${ff(2 * m, c)}$.` : r`On note $I$ cette intégrale. Avec $z = e^{i\theta}$, $\cos\theta = \dfrac{1}{2}\left(z + \dfrac{1}{z}\right)$ et $d\theta = \dfrac{dz}{iz}$ :
$$I = \int_{C(0, 1)} \frac{${2 * m}\,dz}{i(${lin([b, 2 * a, b], ['z^2', 'z', ''])})}.$$

Les racines du trinôme sont $\dfrac{${-a} \pm ${c}}{${b}}$, car $${a}^2 - ${b0}^2 = ${c}^2$. Leur produit vaut $1$ : une seule est dans le disque unité, $z_0 = ${rac}$.

Le résidu est $\dfrac{${2 * m}}{i(${2 * b}z_0 + ${2 * a})} = \dfrac{${2 * m}}{${2 * c}i}$. Donc $I = 2i\pi \times \dfrac{${2 * m}}{${2 * c}i} = \dfrac{${2 * m}\pi}{${c}}$, et $k = ${ff(2 * m, c)}$.`
    });
  };

  const rayon = () => {
    let s, q, z0, f, faux, vrais, why;
    const t = pick([0, 1, 1]);
    do {
      z0 = rnd(-3, 3); q = rnd(1, 4); s = t ? 0 : rnd(-4, 4, [0, z0]); const p = rnd(-7, 7, [0, s, z0]);
      if (t) { f = r`\dfrac{e^z - 1}{z${zp(p)}(z^2 + ${q * q})}`; faux = 0; vrais = [(z0 - p) ** 2, z0 * z0 + q * q]; why = r`$e^z - 1$ a un zéro simple en $0$, donc $0$ est une singularité effaçable`; f = f.replace('zz', 'z'); f = [f, p]; } else { f = [r`\dfrac{z^2 - ${s * s}}{${zp(s)}(z^2 + ${q * q})}`, null]; faux = s; vrais = [z0 * z0 + q * q]; why = r`$z^2 - ${s * s} = (z - ${Math.abs(s)})(z + ${Math.abs(s)})$ s'annule en $${s}$, donc $${s}$ est une singularité effaçable`; }
    } while (z0 === faux || (z0 - faux) ** 2 >= Math.min(...vrais));
    const R2 = Math.min(...vrais), qi = q === 1 ? 'i' : `${q}i`;
    return exo({
      title: 'Rayon de convergence sans calculer la série', skill: 'Relier rayon de convergence et singularités',
      statement: r`Soit $f(z) = ${f[0]}$. On développe $f$ en série entière au voisinage de $${z0}$, c'est-à-dire en puissances de $${zm(z0)}$. Soit $R$ le rayon de convergence de cette série.

**Calculer $R^2$.**`,
      answer: String(R2), placeholder: 'Un entier',
      hint1: r`$R$ est la distance de $${z0}$ à la singularité la plus proche... à condition que cette singularité en soit vraiment une.`, hint2: r`Vérifie si le numérateur s'annule en l'un des zéros du dénominateur. N'oublie pas les zéros $\pm ${qi}$.`,
      solution: r`**Trier les singularités.** Le dénominateur s'annule en $${faux}$${f[1] !== null ? r`, en $${f[1]}$` : ''} et en $\pm ${qi}$. Mais ${why}. Elle ne limite pas le rayon.

**Distances au carré, depuis $${z0}$.**${f[1] !== null ? r` Jusqu'à $${f[1]}$ : $${vrais[0]}$.` : ''} Jusqu'à $\pm ${qi}$ : $${z0 * z0} + ${q * q} = ${z0 * z0 + q * q}$.

$f$ se prolonge en une fonction holomorphe sur le disque ouvert de centre $${z0}$ dont le rayon est la plus petite de ces distances, et $|f| \to +\infty$ en la singularité correspondante. Donc $R^2 = ${R2}$.`
    });
  };

  const troisPoles = () => {
    let a, b, ray, al, be, res, dedans; const tous = Math.random() < 0.2; // trois pôles intérieurs (k = 0) une fois sur cinq
    do {
      a = rnd(-6, 6, [0]); b = rnd(-6, 6, [0, a]); ray = rnd(1, 7); al = rnd(-3, 3); be = rnd(-6, 6, [0]);
      res = [[be, a * b], [al * a + be, a * (a - b)], [al * b + be, b * (b - a)]]; dedans = [true, Math.abs(a) < ray, Math.abs(b) < ray];
    } while (Math.abs(a) === ray || Math.abs(b) === ray || (!dedans[1] && !dedans[2]) || (dedans[1] && dedans[2]) !== tous || !res[1][0] || !res[2][0]);
    const D = a * a * b * b * (a - b) * (a - b); const N = res.reduce((s, [n, d], j) => s + (dedans[j] ? n * D / d : 0), 0), pts = [0, a, b];
    return exo({
      title: 'Intégrale sur un cercle avec trois pôles', skill: 'Appliquer le théorème des résidus',
      statement: r`On écrit $\displaystyle\int_{C(0, ${ray})} \frac{${lin([al, be], ['z', ''])}}{z${zp(a)}${zp(b)}}\,dz = 2i\pi k$, où le cercle est parcouru une fois dans le sens direct. **Calculer $k$.**

${FRAC}`,
      answer: qa(N, D), placeholder: 'Ex. : 5/4',
      hint1: r`Compare $|${a}|$ et $|${b}|$ au rayon $${ray}$ : quels pôles sont à l'intérieur du cercle ?`, hint2: r`Les trois pôles sont simples. Calcule le résidu en chaque pôle intérieur, puis ajoute.`,
      solution: r`Les pôles $0$, $${a}$ et $${b}$ sont simples. Le cercle a pour rayon $${ray}$ : les pôles intérieurs sont $${pts.filter((_, j) => dedans[j]).join('$, $')}$.

${res.map(([n, d], j) => (dedans[j] ? r`• $\operatorname{Res}(f, ${pts[j]}) = \dfrac{${n}}{${d}}${ff(n, d) === `\\frac{${n}}{${d}}` ? '' : ` = ${ff(n, d)}`}$` : '')).filter(Boolean).join('\n')}

Chaque indice vaut $1$. Donc $k = ${ff(N, D)}$.${dedans[1] && dedans[2] ? r` C'est toujours le cas quand **tous** les pôles sont à l'intérieur et que le degré du dénominateur dépasse d'au moins $2$ celui du numérateur : l'intégrale ne dépend pas du rayon, et tend vers $0$ quand il augmente.` : ''}`
    });
  };

  const identifier = () => {
    let al, be, ga, de;
    do { al = rnd(-3, 4, [0]); be = rnd(-4, 4, [0]); ga = rnd(2, 5); de = rnd(-2, 2, [0]); } while (al * de === be * ga || ga / Math.abs(de) < 2 || pgcd(ga, de) > 1);
    const D = ga * ga + de * de, X = al * ga + be * de, Y = be * ga - al * de, rho = ga >= 3 * Math.abs(de) ? pick([2, 3]) : 2;
    const co = (n) => (qa(n, D));
    return exo({
      title: 'Identifier une fonction par ses valeurs en 1/n', skill: 'Utiliser le prolongement analytique',
      statement: r`Soit $f$ une fonction holomorphe sur $D(0, ${rho})$ telle que $f\left(\dfrac{1}{n}\right) = \dfrac{${lin([al, be], ['n', ''])}}{${lin([ga, de], ['n', ''])}}$ pour tout entier $n \ge 2$. **Calculer $f(i)$.**

*Écrire le couple (partie réelle ; partie imaginaire), avec des fractions irréductibles si besoin.*`,
      answer: `(${co(X)};${co(Y)})`, placeholder: 'Ex. : (1/2 ; 3)',
      hint1: r`Exprime le membre de droite en fonction de $z = \frac{1}{n}$.`, hint2: r`En divisant par $n$, on trouve $\frac{${lin([al, be], ['', 'z'])}}{${lin([ga, de], ['', 'z'])}}$. Le prolongement analytique permet de remplacer $z$ par $i$.`,
      solution: r`On divise par $n$ et on pose $z = \dfrac{1}{n}$ : $f(z) = g(z)$, avec $g(z) = \dfrac{${lin([al, be], ['', 'z'])}}{${lin([ga, de], ['', 'z'])}}$.

$g$ est holomorphe sur $D(0, ${rho})$, car son dénominateur s'annule en $${ff(-ga, de)}$, hors de ce disque. $f$ et $g$ sont égales aux points $\dfrac{1}{n}$, qui s'accumulent en $0 \in D(0, ${rho})$. Ce disque est connexe : d'après le prolongement analytique, $f = g$.

$$f(i) = \frac{${cx([al, be])}}{${cx([ga, de])}} = \frac{${cp([al, be])}${cp([ga, -de])}}{${D}} = \frac{${cx([X, Y])}}{${D}}.$$

La réponse est le couple $\left(${ff(X, D)} ; ${ff(Y, D)}\right)$.`
    });
  };

  /** Pourquoi un résultat ne convient pas : ce qu'il donne, et la question à se poser */
  const TH_MESS = {
    'Le théorème de Liouville': r`Ce théorème concerne une fonction entière et bornée sur $\mathbb{C}$ tout entier. Les deux conditions sont-elles vérifiées ici ?`,
    'Le lemme de Jordan': r`Ce lemme concerne l'intégrale d'une fonction qui contient $e^{iaz}$, sur un grand demi-cercle. Y en a-t-il un ici ?`,
    'Le théorème de Riemann sur les singularités': r`Ce théorème prolonge une fonction bornée près d'une singularité isolée. A-t-on ici une telle singularité, et une fonction bornée autour ?`,
    'La règle de calcul des résidus en un pôle simple': r`Cette règle calcule un résidu en un pôle. La fonction a-t-elle un pôle ici ?`,
    'Le principe du maximum': r`Ce principe compare $|f|$ dans un ouvert borné avec ses valeurs sur le bord. Est-ce une telle majoration que l'on cherche ?`,
    'Le théorème des résidus': r`Ce théorème calcule une intégrale le long d'un lacet. Y a-t-il une intégrale à calculer ici ?`,
    'Le principe du prolongement analytique': r`Ce principe étend une égalité entre deux fonctions holomorphes. Quelle égalité connaît-on ici ?`,
    'Le théorème de Casorati-Weierstrass': r`Ce théorème décrit une fonction près d'une singularité essentielle. Y en a-t-il une ici ?`,
    'La majoration par la longueur du chemin fois le maximum du module': r`Fais ce calcul : la longueur du demi-cercle est $\pi R$, et le maximum du module est $\frac{1}{R}$. Le produit tend-il vers $0$ ?`,
    'La formule de Cauchy': r`Cette formule donne la valeur d'une fonction holomorphe en un point, à partir de ses valeurs sur un cercle. Est-ce ce que l'on cherche ?`,
    'Le lemme de Goursat': r`Ce lemme dit que l'intégrale d'une fonction holomorphe sur le bord d'un triangle est nulle. Ici, on veut la valeur de $f$ en un point.`
  };
  const THEOREMES = [
    { s: r`$f$ est entière et $|f(z)| \le 10$ pour tout $z \in \mathbb{C}$. On conclut que $f$ est constante.`, o: ['Le théorème de Liouville', 'Le lemme de Jordan', 'Le théorème de Riemann sur les singularités', 'La règle de calcul des résidus en un pôle simple'], p: r`Une fonction entière bornée est constante : c'est exactement son énoncé.` },
    { s: r`$\cos(2z) = 2\cos^2 z - 1$ est connu pour $z$ réel. On conclut que cette égalité est vraie pour tout $z \in \mathbb{C}$.`, o: ['Le principe du prolongement analytique', 'Le théorème de Liouville', 'Le principe du maximum', 'Le théorème des résidus'], p: r`Les deux membres sont des fonctions entières, égales sur $\mathbb{R}$, dont tout point est un point d'accumulation.` },
    { s: r`$f$ est continue sur $\overline{D}(0, 1)$, holomorphe à l'intérieur, et $|f| \le 3$ sur le cercle. On conclut que $|f| \le 3$ sur tout le disque.`, o: ['Le principe du maximum', 'Le théorème de Liouville', 'Le principe du prolongement analytique', 'Le lemme de Jordan'], p: r`Le disque ouvert est connexe et borné : le maximum de $|f|$ est atteint sur le bord.` },
    { s: r`$f$ est holomorphe et bornée sur $D(0, 1)$ privé de $0$. On conclut que $f$ se prolonge en une fonction holomorphe en $0$.`, o: ['Le théorème de Riemann sur les singularités', 'Le théorème de Liouville', 'Le théorème de Casorati-Weierstrass', 'Le principe du maximum'], p: r`Une singularité isolée près de laquelle la fonction est bornée est effaçable. Liouville demanderait une fonction entière.` },
    { s: r`On conclut que $\displaystyle\int_{C_R} \frac{e^{2iz}}{z}\,dz \to 0$ quand $R \to +\infty$, où $C_R$ est le demi-cercle supérieur de rayon $R$.`, o: ['Le lemme de Jordan', 'La majoration par la longueur du chemin fois le maximum du module', 'Le théorème de Liouville', 'La formule de Cauchy'], p: r`La majoration simple donne seulement $\pi R \times \frac{1}{R} = \pi$, qui ne tend pas vers $0$. Le lemme de Jordan tient compte de la décroissance de $|e^{2iz}|$.` },
    { s: r`$f$ est entière et on connaît $f$ sur le cercle $C(0, 1)$. On calcule $f\left(\frac{1}{2}\right)$ par une intégrale.`, o: ['La formule de Cauchy', 'Le théorème de Liouville', 'Le théorème de Casorati-Weierstrass', 'Le lemme de Goursat'], p: r`$f\left(\frac{1}{2}\right) = \frac{1}{2i\pi}\int_{C(0, 1)} \frac{f(w)}{w - \frac{1}{2}}\,dw$, car $\frac{1}{2}$ est à l'intérieur du cercle.` },
    { s: r`On conclut que $\displaystyle\int_{C(0, 1)} \frac{\sin z}{z - 4}\,dz = 0$.`, o: ['Le théorème de Cauchy sur un ouvert étoilé', 'Le théorème de Liouville', 'Le lemme de Jordan', 'Le principe du maximum'], p: r`La fonction est holomorphe sur le disque $D(0, 4)$, qui est étoilé et contient le cercle.` },
    { s: r`$f$ est holomorphe sur $\mathbb{C}^*$, avec une singularité essentielle en $0$. On conclut qu'il existe $z$ tel que $|z| < 10^{-6}$ et $|f(z) - 5| < 10^{-6}$.`, o: ['Le théorème de Casorati-Weierstrass', 'Le théorème de Riemann sur les singularités', 'Le principe du maximum', 'Le théorème de Liouville'], p: r`Près d'une singularité essentielle, la fonction s'approche autant qu'on veut de n'importe quel nombre complexe.` }
  ];
  const theoreme = () => {
    const b = pick(THEOREMES);
    return qcm({
      title: 'Quel théorème permet de conclure ?', skill: 'Choisir le bon théorème',
      statement: r`${b.s}

**Quel résultat permet de conclure directement ?**`, options: b.o, explanations: ['', ...b.o.slice(1).map((x) => TH_MESS[x])],
      hint1: r`Repère ce qui caractérise la situation : fonction entière, bord d'un ouvert borné, singularité, grand demi-cercle, valeurs sur un ensemble...`, hint2: r`Pour chaque théorème proposé, demande-toi si toutes ses hypothèses sont vérifiées ici.`,
      solution: `${b.o[0]}. ${b.p}`
    });
  };

  const ERREURS = [
    { intro: r`Un étudiant calcule $\operatorname{Log}\left((-1 + i)^2\right)$.`, f: 3, l: [r`$-1 + i = \sqrt{2}\,e^{3i\pi/4}$.`, r`Donc $\operatorname{Log}(-1 + i) = \dfrac{\ln 2}{2} + \dfrac{3i\pi}{4}$.`, r`Le logarithme d'un carré est le double du logarithme : $\operatorname{Log}\left((-1 + i)^2\right) = 2\operatorname{Log}(-1 + i)$.`, r`Donc $\operatorname{Log}\left((-1 + i)^2\right) = \ln 2 + \dfrac{3i\pi}{2}$.`],
      p: r`Cette règle n'est vraie qu'à un multiple de $2i\pi$ près pour la détermination principale.`, c: r`$(-1 + i)^2 = -2i = 2e^{-i\pi/2}$, donc $\operatorname{Log}\left((-1 + i)^2\right) = \ln 2 - \dfrac{i\pi}{2}$.`, i: r`La partie imaginaire de $\operatorname{Log}$ est toujours dans $]-\pi ; \pi[$. Est-ce le cas du résultat ?`, i2: r`Calcule directement $(-1 + i)^2$, puis son logarithme.` },
    { intro: r`Un étudiant calcule $I = \displaystyle\int_{-\infty}^{+\infty} \frac{\cos x}{x^2 + 1}\,dx$ avec un demi-cercle supérieur $C_R$.`, f: 3, l: [r`On intègre $f(z) = \dfrac{\cos z}{z^2 + 1}$, qui coïncide avec la fonction donnée sur $\mathbb{R}$.`, r`Le seul pôle dans le demi-plan supérieur est $i$, de résidu $\dfrac{\cos i}{2i}$.`, r`Comme $|\cos z| \le 1$, l'intégrale de $f$ sur $C_R$ est majorée par $\dfrac{\pi R}{R^2 - 1}$ et tend vers $0$.`, r`Donc $I = \pi\cos i$.`],
      p: r`L'inégalité $|\cos z| \le 1$ est vraie pour $z$ réel, pas pour $z$ complexe : $\cos(iy)$ tend vers $+\infty$ avec $y$.`, c: r`On remplace $\cos z$ par $e^{iz}$, de module au plus $1$ dans le demi-plan supérieur. Le résidu en $i$ est $\dfrac{e^{-1}}{2i}$, et $I = \dfrac{\pi}{e}$.`, i: r`Une des majorations utilise une propriété vraie seulement sur $\mathbb{R}$.`, i2: r`Que vaut $\cos(iy)$ quand $y$ est grand ?` },
    { intro: r`Un étudiant croit démontrer que la fonction $\sin$ est constante.`, f: 3, l: [r`La fonction $\sin$ est entière.`, r`Pour tout $x$ réel, $|\sin x| \le 1$.`, r`Donc $\sin$ est bornée sur $\mathbb{C}$.`, r`D'après le théorème de Liouville, $\sin$ est constante.`],
      p: r`L'inégalité n'a été établie que pour $x$ réel. Or $\sin(iy) = i\,\dfrac{e^y - e^{-y}}{2}$ n'est pas borné.`, c: r`$\sin$ est bornée sur $\mathbb{R}$, mais pas sur $\mathbb{C}$ : le théorème de Liouville ne s'applique pas.`, i: r`Le théorème de Liouville est correct. Vérifie comment ses hypothèses ont été obtenues.`, i2: r`Compare l'ensemble où l'inégalité est démontrée et celui où elle est utilisée.` },
    { intro: r`Un étudiant calcule $\displaystyle\int_{C(1, 1)} \frac{e^{2z}}{(z - 1)^2}\,dz$.`, f: 3, l: [r`$1$ est un pôle double de $f(z) = \dfrac{e^{2z}}{(z - 1)^2}$.`, r`On pose $g(z) = (z - 1)^2f(z) = e^{2z}$.`, r`Le résidu de $f$ en $1$ est $g(1) = e^2$.`, r`L'intégrale vaut donc $2i\pi e^2$.`],
      p: r`Pour un pôle double, le résidu est $g'(1)$, et non $g(1)$.`, c: r`$g'(z) = 2e^{2z}$, donc $\operatorname{Res}(f, 1) = 2e^2$ et l'intégrale vaut $4i\pi e^2$.`, i: r`L'ordre du pôle change la formule du résidu.`, i2: r`Développe $g$ en puissances de $z - 1$ et cherche le coefficient de $\frac{1}{z - 1}$ dans $f$.` },
    { intro: r`Un étudiant étudie $\displaystyle\int_{C(0, 1)} \frac{dz}{z}$.`, f: 3, l: [r`$\dfrac{1}{z}$ est holomorphe sur $\mathbb{C}^*$.`, r`Le cercle $C(0, 1)$ est un lacet de $\mathbb{C}^*$.`, r`D'après le théorème de Cauchy, cette intégrale est nulle.`, r`Cela vaut aussi pour tous les cercles de centre $0$.`],
      p: r`Le théorème de Cauchy demande un ouvert étoilé. $\mathbb{C}^*$ ne l'est pas : il a un trou en $0$.`, c: r`Avec $z = e^{it}$, l'intégrale vaut $\displaystyle\int_0^{2\pi} i\,dt = 2i\pi$.`, i: r`Vérifie les hypothèses du théorème utilisé, en particulier celle qui porte sur l'ouvert.`, i2: r`Calcule l'intégrale directement avec $z = e^{it}$.` },
    { intro: r`Un étudiant étudie l'intégrale de $\dfrac{e^{iz}}{z^2 + 4}$ sur le demi-cercle **inférieur** $\Gamma_R$ de rayon $R$.`, f: 2, l: [r`Pour tout $z$, $|e^{iz}| = e^{-\operatorname{Im}(z)}$.`, r`Sur $\Gamma_R$, $\operatorname{Im}(z) \le 0$, donc $|e^{iz}| \le 1$.`, r`Donc la fonction est majorée en module par $\dfrac{1}{R^2 - 4}$ sur $\Gamma_R$.`, r`L'intégrale est majorée par $\dfrac{\pi R}{R^2 - 4}$ : elle tend vers $0$.`],
      p: r`Si $\operatorname{Im}(z) \le 0$, alors $-\operatorname{Im}(z) \ge 0$ et $|e^{iz}| \ge 1$. En $z = -iR$, ce module vaut $e^R$.`, c: r`Avec $e^{iz}$, il faut fermer le contour par le demi-cercle **supérieur**. Le demi-cercle inférieur convient pour $e^{-iz}$.`, i: r`Teste chaque inégalité au point le plus bas du demi-cercle.`, i2: r`En $z = -iR$, que vaut $iz$ ?` },
    { intro: r`Un étudiant étudie $f(z) = \sin\dfrac{\pi}{z}$.`, f: 4, l: [r`$f$ est holomorphe sur $\mathbb{C}^*$, qui est connexe.`, r`$f\left(\dfrac{1}{n}\right) = \sin(n\pi) = 0$ pour tout entier $n \ge 1$.`, r`Les points $\dfrac{1}{n}$ s'accumulent en $0$.`, r`D'après le principe des zéros isolés, $f$ est nulle sur $\mathbb{C}^*$.`],
      p: r`Le point d'accumulation doit être **dans** l'ouvert. Or $0 \notin \mathbb{C}^*$.`, c: r`On ne peut rien conclure du principe des zéros isolés. D'ailleurs, $f(2) = \sin\frac{\pi}{2} = 1 \neq 0$.`, i: r`Calcule $f(2)$. Le résultat est-il compatible avec la dernière ligne ?`, i2: r`Relis l'énoncé du principe : où doit se trouver le point d'accumulation ?` },
    { intro: r`Un étudiant cherche le résidu en $0$ de $f(z) = \dfrac{1}{z(z - 2)}$.`, f: 4, l: [r`Pour $|z| > 2$, $\dfrac{1}{z - 2} = \dfrac{1}{z} \times \dfrac{1}{1 - \frac{2}{z}} = \displaystyle\sum_{n \ge 0} \frac{2^n}{z^{n+1}}$.`, r`Donc, pour $|z| > 2$, $f(z) = \displaystyle\sum_{n \ge 0} \frac{2^n}{z^{n+2}}$.`, r`Dans ce développement, le coefficient de $\dfrac{1}{z}$ est nul.`, r`Donc $\operatorname{Res}(f, 0) = 0$.`],
      p: r`Le résidu en $0$ se lit dans le développement valable **près de $0$**, pour $0 < |z| < 2$, et non pour $|z| > 2$.`, c: r`$\operatorname{Res}(f, 0) = \lim\limits_{z \to 0} zf(z) = -\dfrac{1}{2}$. Le coefficient nul trouvé est la somme des résidus en $0$ et en $2$.`, i: r`Les calculs de séries sont justes. Sur quelle couronne sont-ils valables ?`, i2: r`$0$ est un pôle simple : calcule le résidu avec une limite et compare.` },
    { intro: r`Un étudiant calcule $I = \displaystyle\int_0^{2\pi} \frac{d\theta}{2 + \cos\theta}$.`, f: 3, l: [r`On pose $z = e^{i\theta}$ : $\cos\theta = \dfrac{1}{2}\left(z + \dfrac{1}{z}\right)$ et $d\theta = \dfrac{dz}{iz}$.`, r`Donc $I = \displaystyle\int_{C(0, 1)} \frac{2\,dz}{i(z^2 + 4z + 1)}$.`, r`Les pôles $-2 + \sqrt{3}$ et $-2 - \sqrt{3}$ sont tous les deux dans le disque unité.`, r`Leurs résidus sont opposés, donc $I = 0$.`],
      p: r`$-2 - \sqrt{3} \approx -3{,}73$ est à l'extérieur du disque unité. Le produit des deux racines vaut $1$ : une seule est à l'intérieur.`, c: r`Seul $-2 + \sqrt{3}$ compte, avec le résidu $\dfrac{2}{i \times 2\sqrt{3}} = \dfrac{1}{i\sqrt{3}}$. Donc $I = \dfrac{2\pi}{\sqrt{3}}$.`, i: r`La fonction intégrée est strictement positive : le résultat est-il possible ?`, i2: r`Calcule une valeur approchée des deux racines du trinôme.` },
    { intro: r`Un étudiant calcule $\operatorname{Log}(-1 - i)$.`, f: 2, l: [r`$-1 - i = \sqrt{2}\,e^{5i\pi/4}$.`, r`Donc $\operatorname{Log}(-1 - i) = \dfrac{\ln 2}{2} + \dfrac{5i\pi}{4}$.`, r`La partie imaginaire de $\operatorname{Log}(-1 - i)$ est donc $\dfrac{5\pi}{4}$.`, r`Elle est supérieure à celle de $\operatorname{Log}(-1 + i)$.`],
      p: r`La détermination principale demande un argument dans $]-\pi ; \pi[$, et $\dfrac{5\pi}{4} > \pi$.`, c: r`$-1 - i = \sqrt{2}\,e^{-3i\pi/4}$, donc $\operatorname{Log}(-1 - i) = \dfrac{\ln 2}{2} - \dfrac{3i\pi}{4}$.`, i: r`L'écriture exponentielle est juste, mais un complexe a plusieurs arguments.`, i2: r`Dans quel intervalle doit se trouver l'argument choisi ?` },
    { intro: r`Un étudiant étudie $f(z) = |z|^2$.`, f: 4, l: [r`On écrit $f = P + iQ$ avec $P = x^2 + y^2$ et $Q = 0$.`, r`Les conditions de Cauchy-Riemann s'écrivent $2x = 0$ et $2y = 0$.`, r`$P$ et $Q$ sont différentiables, donc $f$ est dérivable en $0$, et seulement en $0$.`, r`Donc $f$ est holomorphe sur un petit disque de centre $0$.`],
      p: r`Être holomorphe sur un disque demande d'être dérivable en **tous** ses points, pas seulement au centre.`, c: r`$f$ est dérivable en $0$ seulement. Elle n'est holomorphe sur aucun ouvert non vide.`, i: r`Relis la définition d'une fonction holomorphe sur un ouvert.`, i2: r`La fonction est-elle dérivable au point $\frac{1}{10}$ ?` },
    { intro: r`Un étudiant calcule $\displaystyle\int_{C(0, 2)} \frac{e^z}{z - 1}\,dz$.`, f: 1, l: [r`$g(z) = \dfrac{e^z}{z - 1}$ est holomorphe sur le disque $D(0, 3)$, qui contient le cercle.`, r`$D(0, 3)$ est convexe, donc étoilé.`, r`D'après le théorème de Cauchy, l'intégrale de $g$ sur le cercle est nulle.`, r`Elle est donc nulle aussi sur le cercle $C\left(0, \dfrac{5}{2}\right)$.`],
      p: r`$g$ n'est pas définie en $1$, qui appartient à $D(0, 3)$.`, c: r`$1$ est à l'intérieur du cercle. La formule de Cauchy avec $f(z) = e^z$ donne $2i\pi f(1) = 2i\pi e$.`, i: r`Vérifie que la fonction est bien définie partout où on l'affirme.`, i2: r`En quel point le dénominateur s'annule-t-il ?` }
  ];
  const erreur = () => { const b = pick(ERREURS); return G._errorQuestion({ sujet: 'analyse complexe', competence: 'Vérifier les hypothèses d\'un théorème', intro: b.intro, lignes: b.l, fausse: b.f, pourquoi: b.p, correction: b.c, indice: b.i, indice2: b.i2 }); };

  const J3V = [
    propo(r`Si $f$ est holomorphe sur $\Omega$, alors $f'$ est holomorphe sur $\Omega$.`, true, r`Une fonction holomorphe est analytique, donc indéfiniment dérivable.`),
    propo(r`Si $f$ est holomorphe sur un ouvert connexe et si $|f|$ est constante, alors $f$ est constante.`, true, r`$|f|$ a alors un maximum local en tout point : le principe du maximum s'applique.`),
    propo(r`Si $f$ a une primitive holomorphe sur $\Omega$, alors $f$ est holomorphe sur $\Omega$.`, true, r`$f = F'$, et la dérivée d'une fonction holomorphe est holomorphe.`),
    propo(r`Si $f$ est entière, alors $z \mapsto \overline{f(\overline{z})}$ est entière.`, true, r`Si $f(z) = \sum a_nz^n$, cette fonction est $\sum \overline{a_n}z^n$, de rayon infini aussi.`),
    propo(r`Une fonction entière dont la partie imaginaire est bornée est constante.`, true, r`$e^{if}$ est entière et $|e^{if}| = e^{-\operatorname{Im}(f)}$ est bornée. D'après Liouville, $e^{if}$ est constante, puis $f$ aussi.`),
    propo(r`Si $f$ est entière et si $f(x) = 0$ pour tout $x \in [0 ; 1]$, alors $f = 0$.`, true, r`Tout point de $[0 ; 1]$ est un zéro non isolé, et $\mathbb{C}$ est connexe.`)
  ];
  const J3F = [
    propo(r`Si $f$ est holomorphe sur $\mathbb{C}^*$, son intégrale sur $C(0, 1)$ est nulle.`, false, r`Pour $f(z) = \frac{1}{z}$, elle vaut $2i\pi$. $\mathbb{C}^*$ n'est pas étoilé.`),
    propo(r`Une fonction entière bornée sur $\mathbb{R}$ est constante.`, false, r`$\sin$ est entière, bornée sur $\mathbb{R}$, et n'est pas constante.`),
    propo(r`Si les dérivées partielles de $P$ et $Q$ existent en $z_0$ et y vérifient les conditions de Cauchy-Riemann, alors $P + iQ$ est dérivable en $z_0$.`, false, r`Il faut aussi que $P$ et $Q$ soient différentiables. Pour $f(x + iy) = \sqrt{|xy|}$, les dérivées partielles en $0$ sont nulles, mais $f$ n'est pas dérivable en $0$ : regarder la droite $y = x$.`),
    propo(r`Si $f$ est holomorphe sur un ouvert $\Omega$ et si $f' = 0$, alors $f$ est constante sur $\Omega$.`, false, r`Il manque la connexité. Sur la réunion de deux disques disjoints, $f$ peut valoir $0$ sur l'un et $1$ sur l'autre.`),
    propo(r`$\operatorname{Log}(zz') = \operatorname{Log}(z) + \operatorname{Log}(z')$ dès que les trois logarithmes sont définis.`, false, r`Pour $z = z' = -1 + i$, les deux membres diffèrent de $2i\pi$.`),
    propo(r`Si $f$ et $g$ sont holomorphes sur $\mathbb{C}^*$ et égales en tous les points $\frac{1}{n}$, alors $f = g$.`, false, r`Le point d'accumulation $0$ n'est pas dans $\mathbb{C}^*$. Exemple : $f(z) = \sin\frac{\pi}{z}$ et $g = 0$.`)
  ];
  const juger3 = () => juger({
    titre: 'Fonctions holomorphes : juger des affirmations', competence: 'Vérifier les hypothèses d\'un théorème', sujet: r`$\Omega$ désigne un ouvert non vide de $\mathbb{C}$.`,
    vrai: J3V, faux: J3F, indice: r`Pour chaque affirmation, cherche l'hypothèse qui pourrait manquer : ouvert étoilé, connexe, fonction bornée sur $\mathbb{C}$...`, indice2: r`Teste avec $\frac{1}{z}$, $\sin z$, $\sin\frac{\pi}{z}$, ou avec un ouvert formé de deux disques disjoints.`
  });

  const ORDRE3 = [
    () => preuve('le théorème de Liouville', r`Soit $f$ une fonction entière telle que $|f| \le M$ sur $\mathbb{C}$. On veut démontrer que $f$ est constante.`, [
      r`$f$ est holomorphe sur $\mathbb{C}$, donc $f(z) = \displaystyle\sum_{n \ge 0} a_nz^n$ pour tout $z \in \mathbb{C}$.`,
      r`On majore ces coefficients avec les inégalités de Cauchy, sur le cercle de rayon $r$ : $|a_n| \le \dfrac{M}{r^n}$.`,
      r`Cette majoration est vraie pour tout $r > 0$. On fait tendre $r$ vers $+\infty$ : $a_n = 0$ pour tout $n \ge 1$.`,
      r`Dans la série, il ne reste donc que le terme $a_0$ : $f$ est constante.`
    ], r`La fonction est holomorphe sur des disques aussi grands que l'on veut : c'est ce qui force les coefficients à s'annuler.`),
    () => preuve('le théorème de d\'Alembert-Gauss', r`Soit $P$ un polynôme non constant. On veut démontrer que $P$ a une racine dans $\mathbb{C}$. On raisonne par l'absurde.`, [
      r`On suppose que $P$ ne s'annule pas. Alors la fonction $g = \dfrac{1}{P}$ est entière.`,
      r`On étudie $g$ à l'infini. Comme $|P(z)| \to +\infty$, il existe $R$ tel que $|g(z)| \le 1$ dès que $|z| \ge R$.`,
      r`Il reste le disque fermé $\overline{D}(0, R)$. Il est compact et $g$ est continue, donc $g$ y est bornée aussi.`,
      r`$g$ est ainsi bornée sur $\mathbb{C}$ tout entier. D'après le théorème de Liouville, elle est constante.`,
      r`Donc $P = \dfrac{1}{g}$ est constant, ce qui contredit l'hypothèse de départ.`
    ], r`Un théorème d'algèbre se démontre ici avec de l'analyse.`),
    () => preuve('la formule de Cauchy', r`Soit $f$ holomorphe sur un ouvert étoilé $\Omega$, $\gamma$ un lacet de $\Omega$ et $z \in \Omega$ hors de $\gamma$. On veut démontrer que $\operatorname{Ind}_\gamma(z)f(z) = \dfrac{1}{2i\pi}\displaystyle\int_\gamma \frac{f(w)}{w - z}\,dw$.`, [
      r`On pose $g(w) = \dfrac{f(w) - f(z)}{w - z}$ si $w \neq z$, et $g(z) = f'(z)$.`,
      r`Cette fonction $g$ est holomorphe sur $\Omega$ privé de $z$, et continue en $z$ par définition de $f'(z)$.`,
      r`Le théorème de Cauchy s'applique donc à $g$, malgré le point $z$ : $\displaystyle\int_\gamma g(w)\,dw = 0$.`,
      r`On remplace $g$ par son expression dans cette intégrale nulle : $\displaystyle\int_\gamma \frac{f(w)}{w - z}\,dw = f(z)\int_\gamma \frac{dw}{w - z}$.`,
      r`La dernière intégrale vaut $2i\pi\operatorname{Ind}_\gamma(z)$, par définition de l'indice. On divise par $2i\pi$.`
    ], r`Il faut la version du théorème de Cauchy qui autorise un point où la fonction est seulement continue.`)
  ];

  // ===================================================================== palier 4
  const fourier = () => {
    const a = rnd(1, 4), l = rnd(1, 4), c = rnd(1, 5), t = pick([0, 0, 1, 2]), m = l * a, lx = lin([l], ['x']), ai = a === 1 ? 'i' : `${a}i`, q = `x^2 + ${a * a}`, li = l === 1 ? 'i' : `${l}i`;
    const cc = c === 1 ? '' : c;
    const k = t === 0 ? [c, a] : t === 1 ? [c, 1] : [c * (1 + m), 2 * a ** 3];
    const f = t === 0 ? r`\frac{${cc}\cos(${lx})}{${q}}` : t === 1 ? r`\frac{${cc}x\sin(${lx})}{${q}}` : r`\frac{${cc}\cos(${lx})}{(${q})^2}`;
    const g = t === 0 ? r`\dfrac{${cc}e^{${li}z}}{z^2 + ${a * a}}` : t === 1 ? r`\dfrac{${cc}ze^{${li}z}}{z^2 + ${a * a}}` : r`\dfrac{${cc}e^{${li}z}}{(z^2 + ${a * a})^2}`;
    const res = t === 0 ? r`Le pôle $${ai}$ est simple : $\operatorname{Res}(g, ${ai}) = \dfrac{${cc}e^{-${m}}}{${2 * a}i}$.` : t === 1 ? r`Le pôle $${ai}$ est simple : $\operatorname{Res}(g, ${ai}) = \dfrac{${cc} \times ${ai}\,e^{-${m}}}{${2 * a}i} = ${ff(c, 2) === '1' ? '' : ff(c, 2)}e^{-${m}}$.`.replace(r`\dfrac{ \times `, r`\dfrac{`) : r`Le pôle $${ai}$ est double. On pose $u(z) = \dfrac{${cc}e^{${li}z}}{(z + ${ai})^2}$, et $u'(z) = ${cc}e^{${li}z}\left(\dfrac{${li}}{(z + ${ai})^2} - \dfrac{2}{(z + ${ai})^3}\right)$.

En $${ai}$ : $(${2 * a}i)^2 = ${-4 * a * a}$ et $(${2 * a}i)^3 = ${-8 * a ** 3}i$, donc la parenthèse vaut $\dfrac{${li}}{${-4 * a * a}} + \dfrac{2}{${8 * a ** 3}i} = \dfrac{${m}}{${4 * a ** 3}i} + \dfrac{1}{${4 * a ** 3}i}$, car $-i = \dfrac{1}{i}$. Ainsi $\operatorname{Res}(g, ${ai}) = \dfrac{${c * (1 + m)}\,e^{-${m}}}{${4 * a ** 3}i}$.`;
    return exo({
      title: 'Intégrale avec cos(λx) ou sin(λx)', skill: 'Utiliser le lemme de Jordan',
      statement: r`On écrit $I = \displaystyle\int_{-\infty}^{+\infty} ${f}\,dx = k\pi e^{-m}$, où $k$ est un rationnel et $m$ un entier. **Déterminer $k$ et $m$.**

*Écrire le couple $(k ; m)$, avec $k$ entier ou fraction irréductible.*`,
      answer: `(${qa(...k)};${m})`, placeholder: 'Ex. : (3/4 ; 2)',
      hint1: r`Remplace $${fn(t === 1 ? 'sin' : 'cos')}(${lx})$ par $e^{${lin([l], ['ix'])}}$, puis ferme le contour par un demi-cercle supérieur.`, hint2: r`Le seul pôle utile est $${ai}$, et $e^{${li}z}$ y vaut $e^{-${m}}$. ${t === 2 ? 'Ce pôle est double.' : 'Ce pôle est simple.'}`,
      solution: r`$I$ est la partie ${t === 1 ? 'imaginaire' : 'réelle'} de l'intégrale sur $\mathbb{R}$ de $g(z) = ${g}$.

**Arc.** Le facteur devant $e^{${li}z}$ tend vers $0$ à l'infini, et $${l} > 0$ : d'après le lemme de Jordan, l'intégrale sur le demi-cercle supérieur tend vers $0$.${t === 1 ? ' La fonction intégrée dans $I$ est paire : la limite de son intégrale sur $[-R ; R]$ suffit pour que $I$ converge.' : ''}

**Résidu.** ${res}

**Conclusion.** On multiplie par $2i\pi$${t === 1 ? ' et on prend la partie imaginaire' : ''} : $I = ${ff(...k) === '1' ? '' : ff(...k)}\pi e^{-${m}}$. Donc $k = ${ff(...k)}$ et $m = ${m}$.`
    });
  };

  const parametre = () => {
    const t = pick([0, 0, 1, 2]), a = rnd(-3, 3, [0]); let f, ans, g, dg, eq;
    if (t === 0) {
      const l = pick([-3, -2, -1, 1, 2, 3]), e = `e^{${lin([l], ['z'])}}`; ans = [-(a * l + 1), l];
      f = r`\dfrac{(z + m)${e}}{${zp(a)}^2}`; g = `(z + m)${e}`; dg = r`\left(1 ${pm(l).replace(/^([+-]) 1$/, '$1 ')}(z + m)\right)${e}`; eq = r`1 ${pm(l).replace(/^([+-]) 1$/, '$1 ')}(${a} + m) = 0`;
    } else if (t === 1) { ans = [-3 * a * a, 1]; f = r`\dfrac{z^3 + mz}{${zp(a)}^2}`; g = 'z^3 + mz'; dg = '3z^2 + m'; eq = r`3 \times ${par(a)}^2 + m = 0`; } else { const c = rnd(-5, 5, [0, -2 * a]); ans = [-(3 * a * a + 2 * c * a), 1]; f = r`\dfrac{z^3 ${pm(c).replace(/^([+-]) 1$/, '$1 ')}z^2 + mz}{${zp(a)}^2}`; g = r`z^3 ${pm(c).replace(/^([+-]) 1$/, '$1 ')}z^2 + mz`; dg = r`3z^2 ${pm(2 * c)}z + m`; eq = r`3 \times ${par(a)}^2 ${pm(2 * c)} \times ${par(a)} + m = 0`; }
    return exo({
      title: 'Un paramètre pour annuler toutes les intégrales', skill: 'Relier résidu et primitive',
      statement: r`Soit $m$ un nombre complexe et $f(z) = ${f}$. **Pour quelle valeur de $m$ l'intégrale de $f$ est-elle nulle sur tout lacet qui ne passe pas par $${a}$ ?**

${FRAC}`,
      answer: qa(...ans), placeholder: 'Ex. : -5/2',
      hint1: r`$f$ n'a qu'une singularité. Écris le théorème des résidus pour un lacet quelconque.`, hint2: r`Il faut et il suffit que $\operatorname{Res}(f, ${a}) = 0$. Ce résidu est $g'(${a})$, avec $g(z) = ${zp(a)}^2f(z) = ${g}$.`,
      solution: r`$f$ est holomorphe sur $\mathbb{C} \setminus \{${a}\}$. Pour tout lacet $\gamma$, $\displaystyle\int_\gamma f = 2i\pi\operatorname{Ind}_\gamma(${a})\operatorname{Res}(f, ${a})$. Cette intégrale est toujours nulle si et seulement si le résidu est nul.

On pose $g(z) = ${zp(a)}^2f(z) = ${g}$. Le résidu est $g'(${a})$, avec $g'(z) = ${dg}$.

Il s'annule si et seulement si $${eq}$, c'est-à-dire $m = ${ff(...ans)}$.`
    });
  };

  const secteur = () => {
    let n, j, p, s;
    do { n = pick([3, 4, 6, 6, 8, 9, 10, 12]); j = rnd(1, n - 1); s = j * 12 / n; } while (![2, 3, 4, 6, 8, 9, 10].includes(s) || (n === 4 && j === 2));
    p = j - 1;
    const t = Math.min(s, 12 - s); // angle en douzièmes de π : 2, 3, 4 ou 6
    // I = π/(n sin) : 2 -> 2π/n ; 3 -> √2π/n ; 4 -> 2√3π/(3n) ; 6 -> π/n
    const [num, den, rac] = t === 2 ? [2, n, 0] : t === 3 ? [1, n, 2] : t === 4 ? [2, 3 * n, 3] : [1, n, 0], g = pgcd(num, den), N = num / g, D = den / g;
    const ans = `${N === 1 ? '' : N}${rac ? '√' + rac : ''}π${D === 1 ? '' : '/' + D}`, tex = r`\dfrac{${N === 1 ? '' : N}${rac ? `\\sqrt{${rac}}` : ''}\pi}{${D}}`;
    // Avec la racine au dénominateur : 2π/(n√r), simplifiée ou non
    const g2 = pgcd(2, n), autres = [`2π/(${n}√${rac})`, `${2 / g2 === 1 ? '' : 2 / g2}π/(${n / g2 === 1 ? '' : n / g2}√${rac})`];
    const an = G.simplifyFraction(j, n), th = r`\dfrac{${an[0] === 1 ? '' : an[0]}\pi}{${an[1]}}`, sv = { 2: r`\dfrac{1}{2}`, 3: r`\dfrac{\sqrt{2}}{2}`, 4: r`\dfrac{\sqrt{3}}{2}`, 6: '1' }[t], xp = p ? (p === 1 ? 'x' : `x^${p}`) : '1', zpw = p ? (p === 1 ? 'z' : `z^${p}`) : '1';
    const bord = G.simplifyFraction(2, n), alpha = r`\dfrac{${bord[0] === 1 ? '' : bord[0]}\pi}{${bord[1]}}`;
    return exo({
      title: 'Choisir un secteur angulaire', skill: 'Choisir un contour',
      statement: r`**Calculer $I = \displaystyle\int_0^{+\infty} \frac{${xp}}{1 + x^{${n}}}\,dx$.**

*Donner la valeur exacte, sans racine carrée au dénominateur, par exemple 3√2π/5.*`,
      answer: ans, acceptedAnswers: rac ? autres : undefined, placeholder: 'Ex. : 3√2π/5',
      hint1: r`La fonction $z^{${n}}$ reprend les mêmes valeurs quand on tourne d'un angle $${alpha}$. Quel contour cela suggère-t-il ?`, hint2: r`Sur le secteur d'angle $${alpha}$, il y a un seul pôle, $a = e^{i\pi/${n}}$. Tu dois trouver $I = \frac{\pi}{${n}\sin\theta}$ avec $\theta = ${th}$.`,
      solution: r`On intègre $f(z) = \dfrac{${zpw}}{1 + z^{${n}}}$ sur le bord du secteur de sommet $0$, de rayon $R$ et d'angle $\alpha = ${alpha}$.

**Pôle.** Le seul pôle dans le secteur est $a = e^{i\pi/${n}}$. Comme $a^{${n}} = -1$, son résidu est $\dfrac{${zpw.replace('z', 'a')}}{${n}a^{${n - 1}}} = -\dfrac{${p ? `a^{${j}}` : 'a'}}{${n}}$.

**Bords.** Sur le bord oblique, $z = e^{i\alpha}x$ et $z^{${n}} = x^{${n}}$. En le parcourant vers $0$, on obtient $-e^{${lin([j], ['i'])}\alpha}I$ à la limite. Sur l'arc, l'intégrale tend vers $0$, car le degré du dénominateur dépasse d'au moins $2$ celui du numérateur.

**Conclusion.** On pose $\theta = \dfrac{${lin([j], ['\\alpha'])}}{2} = ${th}$. On a $e^{${lin([j], ['i'])}\alpha} = e^{2i\theta}$ et ${p ? `$a^{${j}} = e^{i\\theta}$` : '$a = e^{i\\theta}$'}. Donc $(1 - e^{2i\theta})I = -\dfrac{2i\pi}{${n}}e^{i\theta}$. Comme $1 - e^{2i\theta} = -2i\sin(\theta)e^{i\theta}$ :
$$I = \frac{\pi}{${n}\sin\theta}, \quad \text{avec} \quad \sin\theta = ${sv}.$$

$I = ${tex}$.`.replace(r`\dfrac{\pi}{1}`, r`\pi`)
    });
  };

  const croissance = () => {
    const n = rnd(1, 3), c = [rnd(-3, 3), rnd(-3, 3, [0])], z1 = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); let z2;
    do z2 = [rnd(-2, 3), rnd(-2, 2)]; while (!z2[0] || !z2[1] || (z2[0] === z1[0] && z2[1] === z1[1]));
    const w1 = cmul(c, cpow(z1, n)), w2 = cmul(c, cpow(z2, n)), C = Math.ceil(Math.hypot(...c)) + rnd(0, 3), zn = n === 1 ? 'z' : `z^${n}`, rn = n === 1 ? 'r' : `r^${n}`, p1 = cpow(z1, n), p2 = cpow(z2, n);
    return exo({
      title: 'Une fonction entière à croissance contrôlée', skill: 'Utiliser les inégalités de Cauchy',
      statement: r`Soit $f$ une fonction entière telle que $|f(z)| \le ${C}\,|z|${n === 1 ? '' : '^' + n}$ pour tout $z \in \mathbb{C}$, et $f(${cx(z1)}) = ${cx(w1)}$. **Calculer $f(${cx(z2)})$.**

${COUPLE}`,
      answer: `(${w2[0]};${w2[1]})`, placeholder: '(… ; …)',
      hint1: r`Développe $f$ en série entière en $0$ et majore ses coefficients avec les inégalités de Cauchy.`, hint2: r`$|a_k| \le \frac{${C}${rn}}{r^k}$ pour tout $r > 0$. Fais tendre $r$ vers $+\infty$ si $k > ${n}$, et vers $0$ si $k < ${n}$.`,
      solution: r`On écrit $f(z) = \displaystyle\sum_{k \ge 0} a_kz^k$ sur $\mathbb{C}$. Les inégalités de Cauchy sur le cercle de rayon $r$ donnent $|a_k| \le \dfrac{${C}${rn}}{r^k}$ pour tout $r > 0$.

• Si $k > ${n}$, on fait tendre $r$ vers $+\infty$ : $a_k = 0$.
• Si $k < ${n}$, on fait tendre $r$ vers $0$ : $a_k = 0$.

Il reste $f(z) = c${zn}$. La valeur donnée s'écrit $c \times ${cp(p1)} = ${cx(w1)}$, donc $c = ${cx(c)}$.

$f(${cx(z2)}) = ${cp(c)} \times ${cp(p2)} = ${cx(w2)}$.`
    });
  };

  const laurent = () => {
    let a, b, n; const c = rnd(1, 6);
    do { a = rnd(-3, 3, [0]); b = rnd(-5, 5, [0]); n = rnd(-4, 2, [-1]); } while (Math.abs(a) >= Math.abs(b));
    const N = n < 0 ? c * a ** (-n - 1) : c, D = n < 0 ? a - b : (a - b) * b ** (n + 1), A = Math.abs(a), B = Math.abs(b), k = -n;
    return exo({
      title: 'Coefficient de Laurent dans une couronne', skill: 'Développer en série de Laurent',
      statement: r`Soit $f(z) = \dfrac{${c}}{${melange([zp(a), zp(b)]).join('')}}$ et $\displaystyle\sum_{n \in \mathbb{Z}} a_nz^n$ son développement de Laurent sur la couronne $${A} < |z| < ${B}$. **Calculer $a_{${n}}$.**

${FRAC}`,
      answer: qa(N, D), placeholder: 'Ex. : 5/4',
      hint1: r`Décompose $f$ en éléments simples. Lequel des deux termes donne des puissances ${n < 0 ? 'négatives' : 'positives ou nulles'} de $z$ dans cette couronne ?`, hint2: r`$f(z) = ${ff(c, a - b).replace(/^(-?)1$/, '$1')}\left(\frac{1}{${zm(a)}} - \frac{1}{${zm(b)}}\right)$. ${n < 0 ? r`Comme $|z| > ${A}$, mets $z$ en facteur dans $${zm(a)}$.` : r`Comme $|z| < ${B}$, mets $${-b}$ en facteur dans $${zm(b)}$.`}`,
      solution: r`**Éléments simples.** $f(z) = ${ff(c, a - b).replace(/^(-?)1$/, '$1')}\left(\dfrac{1}{${zm(a)}} - \dfrac{1}{${zm(b)}}\right)$.

${n < 0 ? r`**Puissances négatives.** Elles viennent du premier terme, car $|z| > ${A}$ :
$$\frac{1}{${zm(a)}} = \frac{1}{z} \times \frac{1}{1 - \frac{${a}}{z}} = \sum_{k \ge 1} \frac{${a === 1 ? 1 : `${par(a)}^{k-1}`}}{z^k}.$$
Pour $k = ${k}$ : le coefficient est $${k === 2 ? a : `${puis(a, k - 1)} = ${a ** (k - 1)}`}$. Donc $a_{${n}} = ${ff(c, a - b)} \times ${par(a ** (k - 1))} = ${ff(N, D)}$.` : r`**Puissances positives ou nulles.** Elles viennent du second terme, car $|z| < ${B}$ :
$$-\frac{1}{${zm(b)}} = \frac{1}{${b}} \times \frac{1}{1 - \frac{z}{${b}}} = \sum_{k \ge 0} \frac{z^k}{${par(b)}^{k+1}}.$$
Pour $k = ${n}$ : le coefficient est $${n ? r`\dfrac{1}{${par(b)}^${n + 1}} = ` : ''}${ff(1, b ** (n + 1))}$. Donc $a_{${n}} = ${ff(c, a - b)} \times ${b ** (n + 1) < 0 ? r`\left(${ff(1, b ** (n + 1))}\right)` : ff(1, b ** (n + 1))} = ${ff(N, D)}$.`}

Sur une autre couronne, le résultat serait différent.`
    });
  };

  const J4V = [
    propo(r`Si $a$ est un pôle d'ordre $m$ de $f$, alors $a$ est un pôle d'ordre $m + 1$ de $f'$.`, true, r`Le terme $\frac{a_{-m}}{(z - a)^m}$ a pour dérivée $\frac{-m\,a_{-m}}{(z - a)^{m+1}}$, qui n'est pas nul.`),
    propo(r`Le résidu de $f'$ en $a$ est toujours nul.`, true, r`Aucune puissance de $z - a$ n'a pour dérivée $\frac{1}{z - a}$. On peut aussi dire que $f'$ a une primitive, $f$.`),
    propo(r`Si $f$ est paire et holomorphe sur $\mathbb{C}^*$, alors $\operatorname{Res}(f, 0) = 0$.`, true, r`Le développement de Laurent d'une fonction paire n'a que des puissances paires, par unicité.`),
    propo(r`Si $a$ est un zéro d'ordre $m$ de $f$, alors $\operatorname{Res}\left(\frac{f'}{f}, a\right) = m$.`, true, r`Avec $f(z) = (z - a)^mg(z)$, on trouve $\frac{f'}{f} = \frac{m}{z - a} + \frac{g'}{g}$, et $\frac{g'}{g}$ est holomorphe en $a$.`),
    propo(r`Si $f$ a une limite finie en $a$, la singularité $a$ est effaçable.`, true, r`$f$ est alors bornée près de $a$ : c'est le théorème de Riemann.`),
    propo(r`Si $a$ est un pôle simple de $f$ et si $g$ est holomorphe en $a$, alors $\operatorname{Res}(fg, a) = g(a)\operatorname{Res}(f, a)$.`, true, r`$(z - a)f(z)g(z)$ tend vers $\operatorname{Res}(f, a)\,g(a)$.`)
  ];
  const J4F = [
    propo(r`$\operatorname{Res}(fg, a) = \operatorname{Res}(f, a) \times \operatorname{Res}(g, a)$.`, false, r`Pour $f(z) = g(z) = \frac{1}{z}$ : les résidus en $0$ valent $1$, mais celui de $\frac{1}{z^2}$ vaut $0$.`),
    propo(r`Si $\operatorname{Res}(f, a) = 0$, la singularité $a$ est effaçable.`, false, r`$\frac{1}{z^2}$ a un pôle double en $0$, et un résidu nul.`),
    propo(r`Le résidu en un pôle double est toujours nul.`, false, r`$\frac{e^z}{z^2} = \frac{1}{z^2} + \frac{1}{z} + \cdots$ a pour résidu $1$ en $0$.`),
    propo(r`Si $f$ et $g$ ont un pôle double en $a$, alors $f + g$ a un pôle double en $a$.`, false, r`$\frac{1}{z^2}$ et $-\frac{1}{z^2}$ ont pour somme la fonction nulle.`),
    propo(r`Le résidu n'est défini que si $a$ est un pôle.`, false, r`Il est défini pour toute singularité isolée : $\operatorname{Res}(e^{1/z}, 0) = 1$, et $0$ est essentielle.`),
    propo(r`Si $a$ est un pôle de $f$, alors $\operatorname{Res}\left(\frac{1}{f}, a\right) = \frac{1}{\operatorname{Res}(f, a)}$.`, false, r`Pour $f(z) = \frac{1}{z}$, $\frac{1}{f(z)} = z$ est holomorphe en $0$ : son résidu est $0$, et non $1$.`)
  ];
  const juger4 = () => juger({
    titre: 'Singularités et résidus : juger des affirmations', competence: 'Raisonner sur un développement de Laurent', sujet: r`$f$ et $g$ sont holomorphes sur un disque de centre $a$ privé de $a$, et ne sont pas identiquement nulles.`,
    vrai: J4V, faux: J4F, indice: r`Écris le début d'un développement de Laurent en $a$ et regarde ce que devient le coefficient de $\frac{1}{z - a}$.`, indice2: r`Teste avec $a = 0$ et les fonctions $\frac{1}{z}$, $\frac{1}{z^2}$, $\frac{e^z}{z^2}$ et $e^{1/z}$.`
  });

  const ORDRE4 = [
    () => preuve('le théorème des résidus', r`Soit $f$ holomorphe sur un ouvert étoilé $\Omega$ privé d'un point $s$, et $\gamma$ un lacet de $\Omega$ qui ne passe pas par $s$. On veut démontrer que $\displaystyle\int_\gamma f(z)\,dz = 2i\pi\operatorname{Ind}_\gamma(s)\operatorname{Res}(f, s)$.`, [
      r`Soit $p(z) = \displaystyle\sum_{n \ge 1} \frac{c_n}{(z - s)^n}$ la partie principale de $f$ en $s$. Elle converge pour tout $z \neq s$.`,
      r`On retire cette partie principale : $h = f - p$ n'a plus qu'une singularité effaçable en $s$. Elle se prolonge en une fonction holomorphe sur $\Omega$.`,
      r`$\Omega$ est étoilé : le théorème de Cauchy s'applique à $h$, et $\displaystyle\int_\gamma h(z)\,dz = 0$. Donc $\displaystyle\int_\gamma f(z)\,dz = \int_\gamma p(z)\,dz$.`,
      r`On intègre maintenant $p$ terme à terme. Pour $n \ge 2$, $\dfrac{1}{(z - s)^n}$ a une primitive : il ne reste que le terme $n = 1$.`,
      r`Ce dernier terme donne $c_1\displaystyle\int_\gamma \frac{dz}{z - s} = c_1 \times 2i\pi\operatorname{Ind}_\gamma(s)$, et $c_1 = \operatorname{Res}(f, s)$ par définition.`
    ], r`On retire la partie singulière, puis on ne garde que le seul terme sans primitive.`),
    () => preuve('le lemme de Jordan', r`Soit $\lambda > 0$, $C_R$ le demi-cercle supérieur de rayon $R$ et $M(R)$ le maximum de $|f|$ sur $C_R$. On suppose $M(R) \to 0$. On veut démontrer que $\displaystyle\int_{C_R} f(z)e^{i\lambda z}\,dz \to 0$.`, [
      r`On paramètre par $z = Re^{i\theta}$, avec $\theta \in [0 ; \pi]$. Alors $|e^{i\lambda z}| = e^{-\lambda R\sin\theta}$.`,
      r`L'intégrale à étudier est donc de module au plus $M(R)\,R\displaystyle\int_0^\pi e^{-\lambda R\sin\theta}\,d\theta$.`,
      r`Par symétrie du sinus, cette nouvelle intégrale est le double de l'intégrale sur $\left[0 ; \dfrac{\pi}{2}\right]$.`,
      r`Sur ce demi-intervalle, $\sin\theta \ge \dfrac{2\theta}{\pi}$ par concavité. On majore donc par $2\displaystyle\int_0^{\pi/2} e^{-2\lambda R\theta/\pi}\,d\theta \le \dfrac{\pi}{\lambda R}$.`,
      r`Le facteur $R$ se simplifie avec ce $\dfrac{1}{R}$ : il reste le majorant $\dfrac{\pi}{\lambda}M(R)$, qui tend vers $0$.`
    ], r`Le gain vient de la décroissance de $|e^{i\lambda z}|$ dès qu'on s'éloigne de l'axe réel.`),
    () => preuve('une primitive sur un ouvert étoilé', r`Soit $\Omega$ un ouvert étoilé par rapport à $c$, et $f$ holomorphe sur $\Omega$. On admet que l'intégrale de $f$ sur le bord de tout triangle plein de $\Omega$ est nulle. On veut construire une primitive de $f$.`, [
      r`Pour $z \in \Omega$, le segment $[c, z]$ est dans $\Omega$. On peut donc poser $F(z) = \displaystyle\int_{[c, z]} f(w)\,dw$.`,
      r`Pour étudier la dérivée de cette fonction $F$, on considère $h$ petit et le triangle de sommets $c$, $z$, $z + h$. Il est contenu dans $\Omega$.`,
      r`L'intégrale sur le bord de ce triangle est nulle, donc $F(z + h) - F(z) = \displaystyle\int_{[z, z + h]} f(w)\,dw$.`,
      r`On divise cette égalité par $h$ et on retranche $f(z)$ : $\left|\dfrac{F(z + h) - F(z)}{h} - f(z)\right| \le \max\limits_{w \in [z, z + h]}|f(w) - f(z)|$.`,
      r`Ce maximum tend vers $0$ quand $h \to 0$, car $f$ est continue. Donc $F'(z) = f(z)$.`
    ], r`L'hypothèse « étoilé » sert deux fois : pour définir $F$, et pour que le triangle soit dans $\Omega$.`)
  ];

  Object.assign(G, {
    'complement_L3-HOL'(tier) {
      return tire(tier, {
        1: [derivee, logarithme, primitive, puissances, residuSimple, indiceFigure, reconnaitre, () => pick(ORDRE1)()],
        2: [cauchyRiemann, formuleCauchy, formuleDerivees, poleDouble, maximum, essentielle, residusFigure, singularites, () => pick(ORDRE2)()],
        3: [rationnelle, trigonometrique, rayon, troisPoles, identifier, theoreme, erreur, juger3, () => pick(ORDRE3)()],
        4: [fourier, parametre, secteur, croissance, laurent, juger4, () => pick(ORDRE4)()]
      });
    }
  });
})();
