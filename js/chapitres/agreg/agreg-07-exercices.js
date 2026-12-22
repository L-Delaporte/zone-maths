// Fichier généré par scripts/build_chapters.js d'après js/advancedGenerators.js, js/agregGenAlgebre.js, js/agregGenGroupes.js, js/agregGenArithmetique.js, js/agregGenGeometrie.js, js/agregGenSeries.js, js/agregGenEspaces.js, js/agregGenAnalyse.js, js/agregGenProbas.js, js/agregGenNumerique.js, js/agregGenerators.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const U = window.MathsGenUtils;
const r = String.raw;
const R = (a, b) => U.randInt(a, b);
const pick = (arr) => U.randChoice(arr);
const mod = (a, n) => ((a % n) + n) % n;
const invmod = (a, n) => { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return 0; };
const factorize = (n) => {
    const out = [];
    for (let p = 2; p * p <= n; p++) {
      let v = 0;
      while (n % p === 0) { n /= p; v++; }
      if (v) out.push([p, v]);
    }
    if (n > 1) out.push([n, 1]);
    return out;
  };
const texFactors = (f) => f.map(([p, v]) => (v > 1 ? `${p}^{${v}}` : `${p}`)).join(r` \times `);
const phi = (n) => factorize(n).reduce((x, [p, v]) => x * Math.pow(p, v - 1) * (p - 1), 1);
const divisors = (n) => { const out = []; for (let d = 1; d <= n; d++) if (n % d === 0) out.push(d); return out; };
const order = (a, n) => { let v = mod(a, n), k = 1; while (v !== 1) { v = (v * a) % n; k++; } return k; };
function ask(id, t, title, skill, statement, answer, distractors, h1, h2, sol, exact, instruction) {
    const q = U.makeMcq(id, t, title, skill, statement, answer, distractors, h1, h2, sol);
    if (exact === null) q.keepMcq = true;
    else if (exact !== undefined) {
      q.exactAnswer = String(exact);
      if (instruction) q.exactInstruction = instruction;
      else if (typeof exact === 'number') q.exactInstruction = 'Saisir un nombre entier.';
    }
    return U.applyExactPolicy(q, t);
  }
const DEDICATED = {
'agreg-07'(t, id) {
      const SF = [2, 3, 5, 6, 7, 10, 11, 13, 14, 15, 21, 22];
      const legendre = (a, p) => (mod(a, p) === 0 ? 0 : Array.from({ length: p - 1 }, (_, i) => ((i + 1) * (i + 1)) % p).includes(mod(a, p)) ? 1 : -1);
      const leg = (a, p) => r`\left(\frac{${a}}{${p}}\right)`;
      const fam = {
        sousCorps() {
          const p = pick([2, 3, 5, 7]), n = R(4, 60), D = divisors(n), v = D.length;
          return ask(id, t, 'Compter les sous-corps', 'Étudier les sous-corps d\'un corps fini',
            r`Combien le corps à $${p}^{${n}}$ éléments possède-t-il de sous-corps, lui-même compris ?`,
            `$${v}$`, [`$${n}$`, `$${v - 1 || 3}$`, `$${factorize(n).length}$`, `$${v + 1}$`],
            r`Un sous-corps a $${p}^d$ éléments. Quelles sont les valeurs possibles de $d$ ?`,
            r`Il existe un unique sous-corps à $${p}^d$ éléments pour chaque diviseur $d$ de $${n}$, et aucun autre.`,
            r`Si $k$ est un sous-corps à $${p}^d$ éléments, le corps est un $k$-espace vectoriel, donc $d$ divise $${n}$ ; et pour chaque diviseur il y a exactement un sous-corps. Les diviseurs de $${n}$ sont $${D.join(', ')}$ : il y a $${v}$ sous-corps.`, v);
        },
        racinesPuissance() {
          const [q, tex] = pick([[13, '13'], [16, '16'], [19, '19'], [25, '25'], [27, '27'], [31, '31'], [37, '37'], [49, '49'], [61, '61'], [64, '64'], [81, '81'], [121, '121'], [125, '125'], [128, '128']]);
          const k = R(3, 40), v = U.gcd(k, q - 1);
          return ask(id, t, 'Racines de l\'unité dans un corps fini', 'Calculer dans un corps fini',
            r`Combien l'équation $x^{${k}} = 1$ a-t-elle de solutions dans le corps $\mathbb{F}_{${tex}}$ ?`,
            `$${v}$`, [`$${k}$`, '$1$', `$${q - 1}$`, `$${v + 1}$`],
            r`Quelle est la structure du groupe multiplicatif de $\mathbb{F}_{${tex}}$ ?`,
            r`Ce groupe est cyclique d'ordre $${q - 1}$.`,
            r`$\mathbb{F}_{${tex}}^\times$ est cyclique d'ordre $${q - 1}$. Dans un groupe cyclique d'ordre $N$, l'équation $x^k = 1$ a $k \wedge N$ solutions. Ici, $${k} \wedge ${q - 1} = ${v}$.`, v);
        },
        generateurs() {
          const q = pick([8, 9, 11, 13, 16, 17, 19, 23, 25, 27, 29, 31, 32, 37, 41, 43, 47, 49, 53, 61, 64, 81, 121, 125, 128]);
          const v = phi(q - 1);
          return ask(id, t, 'Générateurs du groupe multiplicatif', 'Calculer dans un corps fini',
            r`Combien le groupe multiplicatif du corps $\mathbb{F}_{${q}}$ possède-t-il de générateurs ?`,
            `$${v}$`, [`$${q - 1}$`, '$1$', `$${phi(q)}$`, `$${v + 1}$`],
            r`Ce groupe est cyclique : quel est son ordre ?`,
            r`Un groupe cyclique d'ordre $N$ a $\varphi(N)$ générateurs.`,
            r`$\mathbb{F}_{${q}}^\times$ est cyclique d'ordre $${q - 1} = ${texFactors(factorize(q - 1))}$. Il a donc $\varphi(${q - 1}) = ${v}$ générateurs.`, v);
        },
        multiquadratique() {
          let L;
          const sf = (n) => factorize(n).reduce((x, [p, v]) => (v % 2 ? x * p : x), 1);
          do {
            L = U.pickDistinct(SF, t === 1 ? R(2, 3) : R(3, 4));
            if (Math.random() < 0.6) L[L.length - 1] = sf(L[0] * L[1]) * pick([1, 1, 4, 9]);
          } while (new Set(L).size < L.length || L.some((x) => x > 200 || Number.isInteger(Math.sqrt(x))));
          const span = [1];
          const gens = [];
          L.forEach((x) => { const s = sf(x); if (!span.includes(s)) { gens.push(x); span.slice().forEach((y) => span.push(sf(y * s))); } });
          const v = span.length;
          const dep = L.filter((x) => !gens.includes(x));
          return ask(id, t, 'Degré d\'une extension multiquadratique', 'Calculer le degré d\'une extension',
            r`Quel est le degré sur $\mathbb{Q}$ du corps $\mathbb{Q}(${L.map((x) => r`\sqrt{${x}}`).join(', ')})$ ?`,
            `$${v}$`, [`$${v * 2}$`, `$${v / 2}$`, `$${L.length}$`, `$${2 * L.length}$`, '$6$'],
            r`Y a-t-il, à un carré près, une relation multiplicative entre les nombres sous les radicaux ?`,
            r`On adjoint les racines une par une : chacune multiplie le degré par $1$ ou par $2$, selon que le nombre est ou non un carré dans le corps précédent.`,
            r`Le degré est $2^k$, où $k$ est le nombre de générateurs indépendants modulo les carrés de $\mathbb{Q}$. ${dep.length ? r`Ici, ${dep.map((x) => r`$\sqrt{${x}}$`).join(' et ')} ${dep.length > 1 ? 'sont des produits' : 'est un produit'} de racines déjà adjointes et ${dep.length > 1 ? 'de rationnels' : 'd\'un rationnel'} : il reste $${gens.map((x) => r`\sqrt{${x}}`).join(', ')}$.` : r`Aucun produit de plusieurs de ces nombres n'est un carré de $\mathbb{Q}$ : ils sont tous indépendants.`} Le degré est $2^{${gens.length}} = ${v}$.`, v);
        },
        inverseRupture() {
          const p = pick([5, 7, 11, 13]);
          let d;
          do d = R(2, p - 1); while (legendre(d, p) !== -1);
          const a = R(1, p - 1), b = R(1, p - 1);
          const N = mod(a * a - d * b * b, p), iN = invmod(N, p), u = mod(a * iN, p), w = mod(-b * iN, p);
          const bt = b === 1 ? r`\theta` : r`${b}\theta`;
          return ask(id, t, 'Inverse dans un corps de rupture', 'Calculer dans un corps fini',
            r`Le polynôme $X^2 - ${d}$ est irréductible sur $\mathbb{F}_{${p}}$. Soit $\theta$ l'une de ses racines. On écrit $(${a} + ${bt})^{-1} = u + v\theta$ avec $u, v \in \{0, \dots, ${p - 1}\}$. Que vaut $u$ ?`,
            `$${u}$`, [`$${w}$`, `$${mod(-u, p)}$`, `$${invmod(a, p)}$`, `$${mod(u + 1, p)}$`, `$${mod(u + 2, p)}$`],
            r`Multipliez par la quantité conjuguée $${a} - ${bt}$.`,
            r`$(${a} + ${bt})(${a} - ${bt}) = ${a * a} - ${d * b * b} \equiv ${N} \pmod{${p}}$, qu'il reste à inverser dans $\mathbb{F}_{${p}}$.`,
            r`$(${a} + ${bt})(${a} - ${bt}) = ${a * a} - ${b * b} \times ${d} = ${N}$ dans $\mathbb{F}_{${p}}$, et l'inverse de $${N}$ est $${iN}$. Donc $(${a} + ${bt})^{-1} = ${iN}(${a} - ${bt}) = ${u} + ${w}\theta$, et $u = ${u}$.`, u);
        },
        sommeRadicaux() {
          const [a, b] = U.pickDistinct(SF, 2).sort((x, y) => x - y);
          const B = -2 * (a + b), C = (a - b) * (a - b);
          const askC = Math.random() < 0.5;
          const v = askC ? C : B;
          return ask(id, t, 'Polynôme minimal d\'une somme de deux radicaux', 'Déterminer un polynôme minimal',
            r`Le polynôme minimal de $\sqrt{${a}} + \sqrt{${b}}$ sur $\mathbb{Q}$ s'écrit $X^4 + sX^2 + p$. Que vaut $${askC ? 'p' : 's'}$ ?`,
            `$${v}$`, [`$${-v}$`, `$${askC ? B : C}$`, `$${a * b}$`, `$${a + b}$`],
            r`Élevez $\alpha = \sqrt{${a}} + \sqrt{${b}}$ au carré, puis isolez le radical restant.`,
            r`$\alpha^2 - ${a + b} = 2\sqrt{${a * b}}$.`,
            r`$\alpha^2 = ${a + b} + 2\sqrt{${a * b}}$, donc $(\alpha^2 - ${a + b})^2 = ${4 * a * b}$ et $\alpha^4 - ${2 * (a + b)}\alpha^2 + ${C} = 0$. Le degré est bien $4$, car $${a}$, $${b}$ et $${a * b}$ ne sont pas des carrés de $\mathbb{Q}$. Donc $${askC ? 'p' : 's'} = ${v}$.`, v);
        },
        legendreSymbole() {
          const p = pick([29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151]);
          let a;
          do a = R(5, p - 1); while (Number.isInteger(Math.sqrt(a)));
          const fac = factorize(a).filter(([, e]) => e % 2);
          const v = fac.reduce((x, [l]) => x * legendre(l, p), 1);
          const why = ([l]) => {
            if (l === 2) return r`$${leg(2, p)} = ${legendre(2, p)}$, car $${p} \equiv ${p % 8} \pmod 8$`;
            const neg = l % 4 === 3 && p % 4 === 3;
            return r`$${leg(l, p)} = ${neg ? '-' : ''}${leg(p, l)} = ${neg ? '-' : ''}${leg(p % l, l)} = ${legendre(l, p)}$, car $${p % l}$ ${legendre(p, l) === 1 ? 'est' : 'n\'est pas'} un carré modulo $${l}$`;
          };
          return ask(id, t, 'Symbole de Legendre', 'Utiliser la réciprocité quadratique',
            r`Calculez le symbole de Legendre $${leg(a, p)}$, qui vaut $1$ si $${a}$ est un carré modulo le nombre premier $${p}$ et $-1$ sinon.`,
            `$${v}$`, [`$${-v}$`, '$0$'],
            r`Commencez par savoir si $${a}$ est premier ; sinon, utilisez la multiplicativité du symbole.`,
            r`Appliquez la loi de réciprocité quadratique à chaque facteur premier impair d'exposant impair. Le signe change seulement si les deux nombres premiers sont congrus à $3$ modulo $4$.`,
            r`${factorize(a).length === 1 && factorize(a)[0][1] === 1 ? r`$${a}$ est premier.` : r`$${a} = ${texFactors(factorize(a))}$${factorize(a).some(([, e]) => e % 2 === 0) ? ' ; un facteur d\'exposant pair ne compte pas' : ''}.`} ${fac.map(why).join(' ; ')}. ${fac.length > 1 ? 'Le produit donne' : 'Donc'} $${leg(a, p)} = ${v}$.`, v);
        },
        irreductibles() {
          let q, n;
          do { q = pick([2, 3, 4, 5, 7, 8, 9]); n = R(2, 10); } while (Math.pow(q, n) > 20000);
          const mu = (m) => { const f = factorize(m); return f.some(([, v]) => v > 1) ? 0 : f.length % 2 ? -1 : 1; };
          const D = divisors(n).reverse().filter((d) => mu(n / d) !== 0);
          const S = D.reduce((x, d) => x + mu(n / d) * Math.pow(q, d), 0), v = S / n;
          const sum = D.map((d, i) => `${mu(n / d) < 0 ? (i ? ' - ' : '-') : i ? ' + ' : ''}${q}${d > 1 ? `^{${d}}` : ''}`).join('');
          return ask(id, t, 'Compter les polynômes irréductibles sur un corps fini', 'Dénombrer des polynômes irréductibles',
            r`Combien y a-t-il de polynômes **unitaires** irréductibles de degré $${n}$ dans $\mathbb{F}_{${q}}[X]$ ?`,
            `$${v}$`, [`$${Math.pow(q, n)}$`, `$${S}$`, `$${Math.floor(Math.pow(q, n) / n) + (Math.floor(Math.pow(q, n) / n) === v ? 1 : 0)}$`, `$${v + 1}$`, `$${v + 2}$`],
            r`$X^{${q}^{${n}}} - X$ est le produit des polynômes unitaires irréductibles de degré divisant $${n}$.`,
            r`Comparez les degrés : $${q}^{${n}} = \sum_{d \mid ${n}}d\,I(d)$, puis inversez cette formule.`,
            r`La comparaison des degrés dans la factorisation de $X^{${q}^{${n}}} - X$ et l'inversion de Möbius donnent $I(${n}) = \frac{1}{${n}}\left(${sum}\right) = \frac{${S}}{${n}} = ${v}$.`, v);
        },
        facteursCyclo() {
          let n, p;
          do { n = pick([5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 20, 21, 24, 25, 26, 28, 30, 31]); p = pick([2, 3, 5, 7, 11, 13, 17, 19]); } while (n % p === 0);
          const f = phi(n), k = order(p, n), v = f / k;
          return ask(id, t, 'Factoriser un polynôme cyclotomique sur un corps premier', 'Factoriser sur un corps fini',
            r`Combien de facteurs irréductibles la réduction modulo $${p}$ du polynôme cyclotomique $\Phi_{${n}}$ possède-t-elle dans $\mathbb{F}_{${p}}[X]$ ?`,
            `$${v}$`, [`$${k}$`, `$${f}$`, '$1$', `$${v * 2}$`, `$${v + 1}$`],
            r`Tous les facteurs irréductibles ont le même degré : le degré sur $\mathbb{F}_{${p}}$ d'un élément d'ordre $${n}$.`,
            r`Ce degré est l'ordre de $${p}$ dans $(\mathbb{Z}/${n}\mathbb{Z})^\times$.`,
            r`$${p}$ ne divise pas $${n}$, donc les racines de la réduction sont simples et d'ordre $${n}$. Une telle racine est dans $\mathbb{F}_{${p}^m}$ si et seulement si $${n}$ divise $${p}^m - 1$ : son degré est l'ordre de $${p}$ modulo $${n}$, soit $${k}$. Comme $\deg\Phi_{${n}} = ${f}$, il y a $\frac{${f}}{${k}} = ${v}$ facteur${v > 1 ? 's' : ''}.`, v);
        },
        conique() {
          const p = pick([5, 7, 11, 13, 17, 19, 23, 29, 31]);
          const d = R(2, p - 1), c = R(1, p - 1), e = legendre(d, p), v = p - e;
          return ask(id, t, 'Points d\'une conique sur un corps fini', 'Compter les carrés d\'un corps fini',
            r`Combien l'équation $x^2 - ${d}y^2 = ${c}$ a-t-elle de solutions $(x, y)$ dans $\mathbb{F}_{${p}}^2$ ?`,
            `$${v}$`, [`$${p + e}$`, `$${p}$`, `$${2 * p}$`, `$${(p + 1) / 2}$`],
            r`$${d}$ est-il un carré de $\mathbb{F}_{${p}}$ ?`,
            e === 1 ? r`$${d}$ est un carré : factorisez le premier membre.` : r`$${d}$ n'est pas un carré : le premier membre est $z^{${p + 1}}$ pour $z = x + y\delta \in \mathbb{F}_{${p * p}}$, avec $\delta^2 = ${d}$.`,
            e === 1 ? r`$${d}$ est un carré de $\mathbb{F}_{${p}}$ : avec $\delta^2 = ${d}$, l'équation s'écrit $(x - \delta y)(x + \delta y) = ${c}$. Le changement de variables est bijectif et $st = ${c}$ a $${p} - 1 = ${v}$ solutions.`
              : r`$${d}$ n'est pas un carré de $\mathbb{F}_{${p}}$ : avec $\delta^2 = ${d}$ dans $\mathbb{F}_{${p * p}}$, l'équation s'écrit $(x + y\delta)^{${p + 1}} = ${c}$. L'application $z \mapsto z^{${p + 1}}$ est un morphisme surjectif de $\mathbb{F}_{${p * p}}^\times$ sur $\mathbb{F}_{${p}}^\times$, de noyau de cardinal $${p + 1}$ : il y a $${v}$ solutions.`, v);
        }
      };
      const byTier = {
        1: ['sousCorps', 'racinesPuissance', 'generateurs', 'multiquadratique'],
        2: ['multiquadratique', 'inverseRupture', 'sommeRadicaux', 'legendreSymbole'],
        3: ['irreductibles', 'facteursCyclo', 'conique', 'inverseRupture'],
        4: ['irreductibles', 'facteursCyclo', 'conique', 'legendreSymbole']
      };
      return fam[pick(byTier[t])]();
    }
};
const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
const pick = (arr) => window.MathsGenUtils.randChoice(arr);
const SOURCES = {
'agreg-07': []
};
const EXTERNE = new Set([
    'Valeur d\'un polynôme cyclotomique', 'Nombre de facteurs irréductibles sur les rationnels', 'Nombre premier du critère d\'Eisenstein', 'Calcul d\'un résultant',
    'Composantes connexes d\'une partie de la droite', 'Convolution de deux fonctions en escalier', 'Exposants de convergence dans Lᵖ',
    'Localiser un spectre avec les disques', 'Conditionnement pour la norme infinie', 'Dernier pivot d\'une factorisation LU',
    'Facteur de convergence de la puissance inverse', 'Gauss-Seidel pour une matrice tridiagonale'
  ]);
const SKIPPED = {};
const VOUS_SURS = {
    fais: 'faites', refais: 'refaites', écris: 'écrivez', réécris: 'réécrivez', décris: 'décrivez', résous: 'résolvez', construis: 'construisez',
    reconnais: 'reconnaissez', soustrais: 'soustrayez', choisis: 'choisissez', descends: 'descendez', déduis: 'déduisez', réduis: 'réduisez',
    prends: 'prenez', mets: 'mettez', lis: 'lisez', retiens: 'retenez', dois: 'devez', peux: 'pouvez', obtiens: 'obtenez', tu: 'vous'
  };
const VOUS_VERBES = Object.assign({
    essaie: 'essayez', complète: 'complétez', intègre: 'intégrez', procède: 'procédez', considère: 'considérez', sépare: 'séparez', repère: 'repérez'
  }, ...('calcule cherche commence développe utilise remplace décompose pose compte factorise divise multiplie identifie passe compare annule isole diagonalise '
    + 'étudie majore minore applique compose pense note exploite vérifie change élimine ajoute reporte trigonalise dérive additionne dresse teste regroupe '
    + 'détermine traite regarde contrôle montre relie recommence oublie trouve simplifie').split(' ').map((v) => ({ [v]: `${v}z` })));
const SUJETS = new Set('on il elle ils elles qui je nous vous ce cela ça'.split(' '));
function vouvoyer(text) {
    const kept = [];
    const s = String(text).replace(/-tu(?!\p{L})/gu, '-vous').replace(/(^|[^\p{L}])as-vous/gu, '$1avez-vous').replace(/```[\s\S]*?```|`[^`\n]+`|\$\$[\s\S]+?\$\$|\$[^$]+?\$|<[^>]+>/g, (m) => `\uE000${kept.push(m) - 1}\uE001`);
    let start = true, link = 0, imperative = false, subject = false;
    const out = s.replace(/[\p{L}]+|\uE000\d+\uE001|[^\p{L}\uE000]+/gu, (tok) => {
      if (!/^\p{L}/u.test(tok)) {
        if (/[.!?:;\n•]/.test(tok)) { start = true; link = 0; imperative = false; subject = false; }
        else if (tok[0] === '\uE000') { start = false; link = 0; }
        else if (/[,(]/.test(tok)) link = 2;
        return tok;
      }
      const w = tok.toLowerCase();
      const v = VOUS_SURS[w] || ((start || (!subject && (link === 2 || (link && imperative)))) && VOUS_VERBES[w]);
      if (v) { imperative = true; subject = false; start = false; link = 0; return tok[0] === w[0] ? v : v[0].toUpperCase() + v.slice(1); }
      if (SUJETS.has(w)) subject = true;
      link = w === 'puis' ? 2 : /^(et|ou|mais|ensuite|enfin)$/.test(w) ? link || 1 : w === 'n' ? link : 0;
      start = false;
      return tok;
    });
    return out.replace(/(^|[^\p{L}])te ramener/gu, '$1vous ramener').replace(/\uE000(\d+)\uE001/g, (m, i) => kept[+i]);
  }
const NOTATIONS = {};
function licence(chapterId, sources, t) {
    const skipped = SKIPPED[chapterId] || [];
    let q = null;
    for (let i = 0; i < 20 && !q; i++) {
      q = window.MathsAdvancedGenerators.generate(pick(sources), t + 1);
      if (q && skipped.includes(q.title)) q = null;
    }
    if (!q) return null;
    const notation = NOTATIONS[chapterId];
    if (notation) {
      const conv = (x) => (typeof x === 'string' ? x.replace(/\$[^$]+\$/g, notation) : Array.isArray(x) ? x.map(conv) : x);
      ['statement', 'hint1', 'hint2', 'solution', 'answer', 'options', 'explanations'].forEach((k) => { if (q[k]) q[k] = conv(q[k]); });
    }
    ['statement', 'hint1', 'hint2', 'solution'].forEach((k) => {
      if (typeof q[k] !== 'string') return;
      q[k] = vouvoyer(q[k]);
      if (chapterId === 'agreg-08') {
        q[k] = q[k].replace(/\\,\{\}\^\{t\}\s*u/g, '\\,u^{\\mathsf T}').replace(/(signature[^.]{0,20}\(\d), (\d\))/gi, '$1 ; $2');
      }
    });
    return q;
  }
const STATIC_SHARE = { 1: 0.35, 2: 0.35, 3: 0.45, 4: 0.6 };
const DEDICATED_SHARE = 0.7;
const api = {
    AGREG_SOURCES: Object.assign({}, window.MathsGenerators.AGREG_SOURCES, SOURCES),
    _agregGenerate(chapterId, tier) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      const ded = (window.MathsGenerators.AGREG_DEDICATED || {})[chapterId];
      const sources = t <= 3 && window.MathsAdvancedGenerators ? SOURCES[chapterId] || [] : [];
      if (!ded && !sources.length) return null;
      if (Math.random() < STATIC_SHARE[t]) return null;
      const useDed = ded && (!sources.length || Math.random() < DEDICATED_SHARE);
      let q = null;
      try {
        q = useDed ? ded(t, chapterId) : licence(chapterId, sources, t);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (EXTERNE.has(q.title)) q.statement = `(Programme de l'externe.) ${q.statement}`;
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${useDed ? 'ded' : 'lic'}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach((id) => {
    api['generate' + id] = function (tier) {
      return api._agregGenerate(id, tier);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(window.MathsChapitres = window.MathsChapitres || {})["agreg-07"] = "d6b141";
