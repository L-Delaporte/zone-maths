/**
 * Agrégation : générateurs dédiés des chapitres d'épreuves (agreg-26 : écrit, agreg-27 : oral, agreg-28 : planches de l'interne).
 * Chargé avant js/agregGenerators.js, qui les tire (window.MathsGenerators.AGREG_DEDICATED).
 * Chaque choix faux d'un QCM a son explication (explanations), chaque erreur de calcul prévue son message (fautes).
 * Recalculs indépendants : scripts/tests/agreg_verify_oraux.js.
 */
(function () {
  if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenUtils) return;
  const U = window.MathsGenUtils;
  const r = String.raw;
  const R = (a, b) => U.randInt(a, b);
  const pick = (arr) => U.randChoice(arr);
  const melange = (arr) => U.shuffleArray(arr);
  const sum = (l) => l.reduce((x, y) => x + y, 0);
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const mat = (rows) => r`\begin{pmatrix} ${rows.map((l) => l.join(' & ')).join(r` \\ `)} \end{pmatrix}`;

  /** Fraction réduite : { n, d, tex, txt } (dénominateur positif) */
  function Q(n, d = 1) {
    if (d < 0) { n = -n; d = -d; }
    const g = U.gcd(n, d);
    n = n / g + 0; d /= g;
    return { n, d, tex: d === 1 ? String(n) : r`${n < 0 ? '-' : ''}\frac{${Math.abs(n)}}{${d}}`, txt: d === 1 ? String(n) : `${n}/${d}` };
  }
  const add = (x, y) => Q(x.n * y.d + y.n * x.d, x.d * y.d);
  const sub = (x, y) => Q(x.n * y.d - y.n * x.d, x.d * y.d);
  const mul = (x, y) => Q(x.n * y.n, x.d * y.d);
  const val = (x) => x.n / x.d;

  /** Somme écrite proprement : lin([[2, 'x'], [-1, 'y'], [3, '']]) = « 2x - y + 3 » */
  function lin(T) {
    let s = '';
    for (const [c, v] of T) {
      if (!c) continue;
      const a = Math.abs(c), u = v ? (a === 1 ? v : a + v) : String(a);
      s += s ? (c < 0 ? ' - ' : ' + ') + u : (c < 0 ? '-' : '') + u;
    }
    return s || '0';
  }

  /** Entier avec ses espaces de milliers, fraction de même */
  const nb = (n) => (n < 0 ? '-' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, () => (Math.abs(n) >= 10000 ? '\\,' : ''));
  const ech = (x) => (x.d === 1 ? nb(x.n) : r`\frac{${nb(x.n)}}{${x.d}}`);
  /** Monôme : xp(1) = « x », xp(3) = « x^{3} » */
  const xp = (k, v = 'x') => (k === 0 ? '1' : k === 1 ? v : `${v}^{${k}}`);

  /** Premier tirage qui convient ; le nombre d'essais est borné */
  function cherche(tirage, convient) {
    for (let i = 0; i < 2000; i++) { const x = tirage(); if (convient(x)) return x; }
    throw new Error('aucun tirage ne convient');
  }

  /** Réponse à écrire. o.v : entier ou fraction Q ; o.fautes : [[valeur fausse, message], …], celles qui donnent la bonne réponse sont écartées */
  function saisie(id, t, o) {
    const v = typeof o.v === 'number' ? Q(o.v) : o.v, vus = new Set([v.txt]), fautes = [];
    for (const [a, m] of o.fautes || []) {
      const x = typeof a === 'number' ? (Number.isInteger(a) ? Q(a) : null) : a;
      if (!x || !Number.isFinite(x.n) || !x.d || vus.has(x.txt)) continue;
      vus.add(x.txt);
      fautes.push({ a: x.txt, m });
    }
    if (v.d > 1 && Math.abs(val(v)) < 0.1 && !vus.has('0')) fautes.push({ a: '0', m: 'La valeur cherchée est petite, mais elle n\'est pas nulle : donnez sa valeur exacte.' });
    return {
      type: 'exact', chapterId: id, tier: t, title: o.titre, skill: o.skill,
      statement: `${o.enonce}\n\n*${o.consigne || (o.entier ? 'Saisir un nombre entier.' : 'Saisir un entier ou une fraction irréductible, par exemple 5/7.')}*`,
      answer: v.txt, fautes, hint1: o.h1, hint2: o.h2, solution: o.sol
    };
  }

  /** Question à choix. o.faux : [[choix, message], …] ; trois au plus sont affichés, tirés au sort */
  function choix(id, t, o) {
    const all = melange([[o.bon, 'C\'est la réponse attendue.'], ...melange(o.faux).slice(0, 3)]);
    return {
      type: 'mcq', chapterId: id, tier: t, title: o.titre, skill: o.skill, statement: o.enonce,
      options: all.map((x) => x[0]), explanations: all.map((x) => x[1]), answer: o.bon, correctIndex: all.findIndex((x) => x[0] === o.bon),
      hint1: o.h1, hint2: o.h2, solution: o.sol
    };
  }

  /** Démonstration à remettre dans l'ordre, tirée dans une banque { sujet, etapes, retenir, indice } */
  function ordonner(id, t, titre, banque) {
    const p = pick(banque);
    return Object.assign(window.MathsGenerators._orderQuestion({
      titre, competence: 'Organiser une démonstration', sujet: p.sujet, etapes: p.etapes, retenir: p.retenir, indice: p.indice
    }), { chapterId: id, tier: t });
  }

  const DEDICATED = {
    /** Écrit : logique, hypothèses, rédaction */
    'agreg-26'(t, id) {
      /** Implications vraies dont la réciproque est fausse : { c: contexte, A, nA, B, nB, r: contre-exemple de la réciproque } */
      const IMPL = [
        { c: r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, A: r`$f$ est dérivable`, nA: r`$f$ n'est pas dérivable`, B: r`$f$ est continue`, nB: r`$f$ n'est pas continue`, r: r`$x \mapsto |x|$ est continue, mais pas dérivable en $0$` },
        { c: r`Soit $(u_n)$ une suite réelle.`, A: r`$(u_n)$ converge`, nA: r`$(u_n)$ diverge`, B: r`$(u_n)$ est bornée`, nB: r`$(u_n)$ n'est pas bornée`, r: r`la suite de terme général $(-1)^n$ est bornée et diverge` },
        { c: r`Soit $(u_n)$ une suite réelle.`, A: r`la série $\sum u_n$ converge`, nA: r`la série $\sum u_n$ diverge`, B: r`$(u_n)$ tend vers $0$`, nB: r`$(u_n)$ ne tend pas vers $0$`, r: r`$\frac{1}{n}$ tend vers $0$, et la série harmonique diverge` },
        { c: r`Soit $A \in \mathcal{M}_n(\mathbb{R})$, avec $n \geq 2$.`, A: r`$A$ a $n$ valeurs propres réelles distinctes`, nA: r`$A$ a moins de $n$ valeurs propres réelles distinctes`, B: r`$A$ est diagonalisable sur $\mathbb{R}$`, nB: r`$A$ n'est pas diagonalisable sur $\mathbb{R}$`, r: r`la matrice $I_n$ est diagonale et n'a qu'une valeur propre` },
        { c: r`Soit $G$ un groupe.`, A: r`$G$ est cyclique`, nA: r`$G$ n'est pas cyclique`, B: r`$G$ est abélien`, nB: r`$G$ n'est pas abélien`, r: r`$(\mathbb{Z}/2\mathbb{Z})^2$ est abélien et n'est pas cyclique` },
        { c: r`Soit $f : [0 ; 1] \to \mathbb{R}$.`, A: r`$f$ est de classe $\mathcal{C}^1$`, nA: r`$f$ n'est pas de classe $\mathcal{C}^1$`, B: r`$f$ est lipschitzienne`, nB: r`$f$ n'est pas lipschitzienne`, r: r`$x \mapsto \left|x - \frac{1}{2}\right|$ est lipschitzienne, sans être dérivable en $\frac{1}{2}$` },
        { c: r`Soit $K$ une partie de $\mathbb{R}^d$.`, A: r`$K$ est compacte`, nA: r`$K$ n'est pas compacte`, B: r`$K$ est fermée`, nB: r`$K$ n'est pas fermée`, r: r`$\mathbb{R}^d$ est fermé dans lui-même, et n'est pas compact` },
        { c: r`Soit $X$ et $Y$ deux variables aléatoires réelles bornées.`, A: r`$X$ et $Y$ sont indépendantes`, nA: r`$X$ et $Y$ ne sont pas indépendantes`, B: r`$\operatorname{Cov}(X, Y) = 0$`, nB: r`$\operatorname{Cov}(X, Y) \neq 0$`, r: r`si $X$ est uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$, la covariance est nulle, sans indépendance` },
        { c: r`Soit $C$ une partie non vide de $\mathbb{R}^2$.`, A: r`$C$ est convexe`, nA: r`$C$ n'est pas convexe`, B: r`$C$ est connexe`, nB: r`$C$ n'est pas connexe`, r: r`un cercle est connexe et n'est pas convexe` },
        { c: r`Soit $A \in \mathcal{M}_n(\mathbb{C})$, avec $n \geq 2$.`, A: r`$A$ est nilpotente`, nA: r`$A$ n'est pas nilpotente`, B: r`$\det A = 0$`, nB: r`$\det A \neq 0$`, r: r`la matrice diagonale $\operatorname{diag}(1, 0, \dots, 0)$ a un déterminant nul, et n'est pas nilpotente` },
        { c: r`Soit $A$ un anneau commutatif non nul.`, A: r`$A$ est un corps`, nA: r`$A$ n'est pas un corps`, B: r`$A$ est intègre`, nB: r`$A$ n'est pas intègre`, r: r`$\mathbb{Z}$ est intègre et n'est pas un corps` },
        { c: r`Soit $(f_n)$ une suite de fonctions de $\mathbb{R}$ dans $\mathbb{R}$.`, A: r`$(f_n)$ converge uniformément`, nA: r`$(f_n)$ ne converge pas uniformément`, B: r`$(f_n)$ converge simplement`, nB: r`$(f_n)$ ne converge pas simplement`, r: r`la suite de fonctions $x \mapsto \frac{x}{n}$ converge simplement vers $0$ sur $\mathbb{R}$, mais pas uniformément` },
        { c: r`Soit $P \in \mathbb{R}[X]$ un polynôme non constant.`, A: r`$P$ est de degré impair`, nA: r`$P$ est de degré pair`, B: r`$P$ a une racine réelle`, nB: r`$P$ n'a pas de racine réelle`, r: r`$X^2 - 1$ a des racines réelles et son degré est pair` },
        { c: r`Soit $u$ un endomorphisme d'un espace euclidien.`, A: r`$u$ est une isométrie`, nA: r`$u$ n'est pas une isométrie`, B: r`$u$ est bijectif`, nB: r`$u$ n'est pas bijectif`, r: r`$2\,\mathrm{id}$ est bijectif et double les normes` }
      ];
      /**
       * Théorèmes et leurs hypothèses, toutes nécessaires : { l: palier (1 ou 2), s: situation, but: conclusion, h: [[hypothèse, ce qui se passe sans elle], …], x: conditions qui ne suffisent jamais }
       */
      const THEO = [
        { l: 1, s: r`$f$ est une fonction de $[a ; b]$ dans $\mathbb{R}$, avec $a < b$.`, but: r`il existe $c \in \left]a ; b\right[$ tel que $f'(c) = 0$ (théorème de Rolle)`,
          h: [[r`$f$ est continue sur $[a ; b]$`, r`sur $[0 ; 1]$, la fonction égale à $x$ pour $x < 1$ et à $0$ en $1$ n'a pas de dérivée nulle`], [r`$f$ est dérivable sur $\left]a ; b\right[$`, r`$x \mapsto |x|$ sur $[-1 ; 1]$ n'a pas de dérivée nulle`], [r`$f(a) = f(b)$`, r`$x \mapsto x$ a une dérivée constante égale à $1$`]],
          x: [r`$f$ est bornée sur $[a ; b]$`, r`$f$ est de signe constant sur $[a ; b]$`, r`$f(a)$ et $f(b)$ sont positifs`] },
        { l: 1, s: r`$f$ est une fonction d'une partie $K$ de $\mathbb{R}^d$ dans $\mathbb{R}$.`, but: r`$f$ est bornée et atteint son maximum`,
          h: [[r`$K$ est non vide`, r`une fonction définie sur l'ensemble vide n'atteint rien`], [r`$K$ est fermée et bornée`, r`$x \mapsto x$ n'atteint pas de maximum sur $[0 ; 1[$`], [r`$f$ est continue sur $K$`, r`sur $[0 ; 1]$, la fonction égale à $x$ pour $x < 1$ et à $0$ en $1$ n'atteint pas sa borne supérieure`]],
          x: [r`$K$ est convexe`, r`$f$ est positive`, r`$K$ est connexe`] },
        { l: 1, s: r`$a$, $b$ et $c$ sont trois entiers non nuls.`, but: r`$a$ divise $c$ (lemme de Gauss)`,
          h: [[r`$a$ divise $bc$`, r`$2$ est premier avec $3$ et ne divise pas $5$`], [r`$a$ et $b$ sont premiers entre eux`, r`$4$ divise $2 \times 2$ sans diviser $2$`]],
          x: [r`$b$ est un nombre premier`, r`$a$ ne divise pas $b$`, r`$b$ et $c$ sont premiers entre eux`] },
        { l: 1, s: r`$a$ et $p$ sont deux entiers, avec $p \geq 2$.`, but: r`$a^{p-1} \equiv 1 \pmod p$ (petit théorème de Fermat)`,
          h: [[r`$p$ est un nombre premier`, r`$2^{8} = 256 \equiv 4 \pmod 9$`], [r`$p$ ne divise pas $a$`, r`si $p$ divise $a$, alors $a^{p-1} \equiv 0 \pmod p$`]],
          x: [r`$p$ est impair`, r`$a$ est un nombre premier`, r`$a \geq 2$`] },
        { l: 1, s: r`$f$ est une fonction d'un intervalle $I$ dans $\mathbb{R}$, et $a \in I$.`, but: r`$f'(a) = 0$`,
          h: [[r`$f$ a un extremum local en $a$`, r`$x \mapsto x$ a une dérivée non nulle en $0$`], [r`$a$ n'est pas une borne de $I$`, r`$x \mapsto x$ sur $[0 ; 1]$ est maximale en $1$, où sa dérivée vaut $1$`], [r`$f$ est dérivable en $a$`, r`$x \mapsto |x|$ est minimale en $0$, sans y être dérivable`]],
          x: [r`$f$ est convexe`, r`$f$ est continue en $a$`, r`$f$ est bornée sur $I$`] },
        { l: 1, s: r`$(a_n)$ est une suite de réels positifs.`, but: r`la série $\sum (-1)^na_n$ converge (critère des séries alternées)`,
          h: [[r`$(a_n)$ est décroissante`, r`avec $a_{2k} = \frac{1}{k+1}$ et $a_{2k+1} = 0$, la série diverge`], [r`$(a_n)$ tend vers $0$`, r`avec $a_n = 1$, le terme général ne tend pas vers $0$`]],
          x: [r`$(a_n)$ est bornée`, r`$(a_n)$ est majorée par $1$`, r`la suite $(a_{n+1} - a_n)$ tend vers $0$`] },
        { l: 1, s: r`$F$ et $G$ sont deux sous-espaces d'un espace $E$ de dimension finie.`, but: r`$E = F \oplus G$`,
          h: [[r`$F \cap G = \{0\}$`, r`dans $\mathbb{R}^2$, on peut prendre $F = G$ de dimension $1$`], [r`$\dim F + \dim G = \dim E$`, r`dans $\mathbb{R}^3$, deux droites distinctes n'engendrent qu'un plan`]],
          x: [r`$F$ et $G$ ne sont pas réduits à $\{0\}$`, r`$F$ et $G$ sont distincts`, r`$F$ n'est pas inclus dans $G$`] },
        { l: 1, s: r`$H$ est une partie d'un groupe $G$.`, but: r`$H$ est un sous-groupe de $G$`,
          h: [[r`$H$ est non vide`, r`la partie vide est finie et stable, sans élément neutre`], [r`$H$ est stable par produit`, r`une partie finie quelconque n'est pas un sous-groupe`], [r`$H$ est finie`, r`$\mathbb{N}$ est stable par addition dans $\mathbb{Z}$, et n'est pas un sous-groupe`]],
          x: [r`$G$ est abélien`, r`$H$ est distincte de $G$`, r`deux éléments quelconques de $H$ commutent`] },
        { l: 1, s: r`$X$ et $Y$ sont deux variables aléatoires, $X \sim \mathcal{B}(n, p)$ et $Y \sim \mathcal{B}(m, q)$, avec $p$ et $q$ dans $\left]0 ; 1\right[$.`, but: r`$X + Y$ suit une loi binomiale de paramètre $n + m$`,
          h: [[r`$X$ et $Y$ sont indépendantes`, r`si $Y = X$, la somme ne prend que des valeurs paires`], [r`$p = q$`, r`avec des paramètres différents, la variance n'a pas la forme voulue`]],
          x: [r`$n = m$`, r`$X$ et $Y$ ont une espérance finie`, r`$p$ et $q$ sont inférieurs à $\frac12$`] },
        { l: 2, s: r`$(f_n)$ est une suite de fonctions de $\mathbb{R}$ dans $\mathbb{R}$, $f$ et $g$ sont deux fonctions, toutes continues par morceaux.`, but: r`$\displaystyle\int_{\mathbb{R}} f_n \to \int_{\mathbb{R}} f$ (convergence dominée)`,
          h: [[r`$(f_n)$ converge simplement vers $f$`, r`la suite $f_n = (-1)^n\mathbf{1}_{[0 ; 1]}$ est dominée, et ses intégrales n'ont pas de limite`], [r`$|f_n| \leq g$ pour tout $n$`, r`$f_n = \mathbf{1}_{[n ; n+1]}$ tend simplement vers $0$, avec des intégrales égales à $1$`], [r`la fonction $g$ est intégrable sur $\mathbb{R}$`, r`$f_n = \mathbf{1}_{[n ; n+1]}$ est majorée par la constante $1$, qui n'est pas intégrable`]],
          x: [r`les fonctions $f_n$ sont continues`, r`la fonction $f$ est continue`, r`les fonctions $f_n$ sont positives`] },
        { l: 2, s: r`$(E, d)$ est un espace métrique non vide, $f$ est une fonction définie sur $E$.`, but: r`$f$ a un unique point fixe dans $E$`,
          h: [[r`$E$ est complet`, r`$x \mapsto \frac{x}{2}$ n'a pas de point fixe dans $\left]0 ; 1\right]$`], [r`$f(E) \subset E$`, r`$x \mapsto \frac{x}{2} + 2$, sur $[0 ; 1]$, n'a pas de point fixe`], [r`il existe $k < 1$ tel que $d(f(x), f(y)) \leq k\,d(x, y)$ pour tous $x, y$`, r`$x \mapsto x + 1$ n'a pas de point fixe dans $\mathbb{R}$`]],
          x: [r`$E$ est connexe`, r`$f$ est continue`, r`$f$ est injective`] },
        { l: 2, s: r`$A \in \mathcal{M}_n(\mathbb{C})$.`, but: r`il existe une base orthonormée de $\mathbb{R}^n$ formée de vecteurs propres de $A$`,
          h: [[r`les coefficients de $A$ sont réels`, r`la matrice symétrique $${mat([['1', 'i'], ['i', '-1']])}$ est nilpotente et non nulle`], [r`$A$ est symétrique`, r`$${mat([[1, 1], [0, 1]])}$ n'est pas diagonalisable`]],
          x: [r`$A$ est inversible`, r`la trace de $A$ est réelle`, r`$A$ n'est pas nulle`] },
        { l: 2, s: r`$F : I \times \mathbb{R} \to \mathbb{R}$ ; on étudie $y' = F(t, y)$, où $I$ est un intervalle ouvert.`, but: r`par chaque point $(t_0, y_0)$ passe une unique solution maximale`,
          h: [[r`$F$ est continue`, r`si $F(t, y)$ vaut $0$ pour $t < 0$ et $1$ pour $t \geq 0$, aucune solution dérivable ne traverse $t = 0$`], [r`$F$ est localement lipschitzienne par rapport à $y$`, r`$y' = 2\sqrt{|y|}$ a plusieurs solutions nulles en $0$`]],
          x: [r`$F$ est bornée`, r`$F$ est positive`, r`$I = \mathbb{R}$`] },
        { l: 2, s: r`$(f_n)$ est une suite de fonctions d'un intervalle $I$ dans $\mathbb{R}$ qui converge simplement vers $f$.`, but: r`$f$ est continue sur $I$`,
          h: [[r`chaque fonction $f_n$ est continue`, r`une suite constante égale à une fonction discontinue converge uniformément`], [r`la convergence est uniforme sur tout segment de $I$`, r`$x \mapsto x^n$ converge simplement sur $[0 ; 1]$ vers une fonction discontinue en $1$`]],
          x: [r`les fonctions $f_n$ sont bornées`, r`les fonctions $f_n$ sont croissantes`, r`$f$ est bornée`] },
        { l: 2, s: r`$(u_n)$ et $(v_n)$ sont deux suites réelles.`, but: r`la série $\sum u_n$ converge`,
          h: [[r`$u_n \sim v_n$`, r`rien ne relie sinon la série $\sum u_n$ à la série $\sum v_n$`], [r`$v_n \geq 0$ à partir d'un certain rang`, r`$\frac{(-1)^n}{\sqrt n} + \frac{1}{n}$ est équivalent à $\frac{(-1)^n}{\sqrt n}$, et les deux séries n'ont pas la même nature`], [r`la série $\sum v_n$ converge`, r`avec $u_n = v_n = \frac{1}{n}$, la série diverge`]],
          x: [r`$(u_n)$ tend vers $0$`, r`$(u_n)$ est bornée`, r`$u_n - v_n$ tend vers $0$`] },
        { l: 2, s: r`$u$ et $v$ sont deux endomorphismes d'un espace $E$ de dimension finie.`, but: r`$u$ et $v$ sont diagonalisables dans une même base`,
          h: [[r`$u$ est diagonalisable`, r`$u$ peut être nilpotent non nul, avec $v = \mathrm{id}$`], [r`$v$ est diagonalisable`, r`$v$ peut être nilpotent non nul, avec $u = \mathrm{id}$`], [r`$u \circ v = v \circ u$`, r`$${mat([[1, 0], [0, 0]])}$ et $${mat([[0, 1], [1, 0]])}$ sont diagonalisables et ne commutent pas`]],
          x: [r`$u$ et $v$ ont le même rang`, r`$u$ et $v$ ont la même trace`, r`$u$ et $v$ sont inversibles`] },
        { l: 2, s: r`$u$ est un endomorphisme de $E$, $P$ et $Q$ sont deux polynômes.`, but: r`$E = \operatorname{Ker} P(u) \oplus \operatorname{Ker} Q(u)$`,
          h: [[r`$P$ et $Q$ sont premiers entre eux`, r`avec $P = Q = X$ et $u$ nilpotent d'indice $2$, les deux noyaux sont égaux`], [r`$(PQ)(u) = 0$`, r`la somme directe des deux noyaux n'est alors que $\operatorname{Ker}\,(PQ)(u)$`]],
          x: [r`$P$ et $Q$ sont unitaires`, r`$E$ est de dimension finie`, r`$P$ et $Q$ sont de même degré`] },
        { l: 2, s: r`(Programme de l'externe.) $f$ et $g$ sont deux fonctions d'un ouvert $\Omega$ de $\mathbb{R}^n$ dans $\mathbb{R}$, et $a \in \Omega$ vérifie $g(a) = 0$.`, but: r`il existe $\lambda \in \mathbb{R}$ tel que $\nabla f(a) = \lambda\,\nabla g(a)$`,
          h: [[r`$f$ et $g$ sont de classe $\mathcal{C}^1$`, r`sans dérivabilité, les gradients n'ont pas de sens`], [r`$\nabla g(a) \neq 0$`, r`avec $g(x, y) = x^2 + y^2$ et $f(x, y) = x$, l'origine est le seul point où $g = 0$, et $\nabla f(0, 0) \neq 0$`], [r`la restriction de $f$ à l'ensemble $\{g = 0\}$ a un extremum local en $a$`, r`en un point quelconque de la contrainte, les deux gradients n'ont aucune raison d'être colinéaires`]],
          x: [r`l'ensemble $\{g = 0\}$ est fermé`, r`$f$ est bornée`, r`$\Omega$ est connexe`] },
        { l: 2, s: r`$f$ est une fonction d'un ouvert $\Omega$ de $\mathbb{R}^n$ dans $\mathbb{R}^n$.`, but: r`$f(\Omega)$ est ouvert et $f$ est un $\mathcal{C}^1$-difféomorphisme de $\Omega$ sur $f(\Omega)$`,
          h: [[r`$f$ est de classe $\mathcal{C}^1$`, r`un $\mathcal{C}^1$-difféomorphisme est lui-même de classe $\mathcal{C}^1$, donc la conclusion est alors fausse`], [r`$f$ est injective`, r`$(x, y) \mapsto (e^x\cos y, e^x\sin y)$ a partout un jacobien non nul, et n'est pas injective sur $\mathbb{R}^2$`], [r`la différentielle de $f$ est inversible en tout point de $\Omega$`, r`$x \mapsto x^3$ est injective, et sa réciproque n'est pas dérivable en $0$`]],
          x: [r`$\Omega$ est connexe`, r`$\Omega$ est borné`, r`$f$ est bornée`] },
        { l: 2, s: r`$(X_n)$ est une suite de variables aléatoires réelles de même loi, $S_n = X_1 + \dots + X_n$.`, but: r`$\dfrac{S_n - \mathbb{E}(S_n)}{\sqrt{\operatorname{Var}(S_n)}}$ converge en loi vers une variable normale centrée réduite`,
          h: [[r`les variables $X_n$ sont indépendantes`, r`si $X_n = X_1$ pour tout $n$, le quotient garde la loi de $X_1$ centrée réduite`], [r`$X_1$ a une variance finie`, r`pour une loi de Cauchy, la variance n'existe pas et $\frac{S_n}{n}$ garde la même loi`], [r`$X_1$ n'est pas constante presque sûrement`, r`la variance serait nulle, et l'on diviserait par zéro`]],
          x: [r`$X_1$ est positive`, r`$X_1$ a une espérance finie`, r`$X_1$ est de loi symétrique`] }
      ];
      const fam = {
        /** Négation d'un énoncé quantifié : la formule est donnée (palier 1) ou seulement nommée (palier 2) */
        negation() {
          const f = pick(['f', 'g', 'h']), u = pick(['u', 'v', 'w']), A = (l, s, rr) => ({ k: 'a', l, s, r: rr });
          const NEG = { '\\leq': '>', '>': '\\leq', '\\geq': '<', '<': '\\geq', '=': '\\neq', '\\neq': '=' };
          const non = (b) => (b.k === 'a' ? A(b.l, NEG[b.s], b.r) : b.k === 'imp' ? { k: 'et', x: [b.x[0], non(b.x[1])] } : b.k === 'ou' ? { k: 'et', x: b.x.map(non) } : { k: 'ou', x: b.x.map(non) });
          const fusion = (b) => (b.k === 'et' ? { k: 'et', x: b.x.flatMap((y) => { const z = fusion(y); return z.k === 'et' ? z.x : [z]; }) } : b);
          const ecrit = (b, sub1) => {
            if (b.k === 'a') return `${b.l} ${b.s} ${b.r}`;
            const s = b.x.map((y) => ecrit(y, true)).join(b.k === 'imp' ? r` \Rightarrow ` : b.k === 'et' ? r` \text{ et } ` : r` \text{ ou } `);
            return sub1 ? `(${s})` : s;
          };
          const E = r`\exists`, V = r`\forall`, eps = r`\varepsilon > 0`, N0 = r`N \in \mathbb{N}`, nN = r`n \geq N`;
          const imp = (a, b) => ({ k: 'imp', x: [a, b] });
          const B = [
            [r`la suite $(${u}_n)$ converge vers $\ell$`, r`la suite $(${u}_n)$ ne converge pas vers $\ell$`, [[V, eps], [E, N0], [V, nN]], A(r`|${u}_n - \ell|`, r`\leq`, r`\varepsilon`)],
            [r`la suite $(${u}_n)$ est bornée`, r`la suite $(${u}_n)$ n'est pas bornée`, [[E, 'M > 0'], [V, r`n \in \mathbb{N}`]], A(`|${u}_n|`, r`\leq`, 'M')],
            [r`la suite $(${u}_n)$ est de Cauchy`, r`la suite $(${u}_n)$ n'est pas de Cauchy`, [[V, eps], [E, N0], [V, r`p \geq N`], [V, r`q \geq N`]], A(`|${u}_p - ${u}_q|`, r`\leq`, r`\varepsilon`)],
            [r`la suite $(${u}_n)$ tend vers $+\infty$`, r`la suite $(${u}_n)$ ne tend pas vers $+\infty$`, [[V, 'A > 0'], [E, N0], [V, nN]], A(`${u}_n`, r`\geq`, 'A')],
            [r`$\ell$ est une valeur d'adhérence de la suite $(${u}_n)$`, r`$\ell$ n'est pas une valeur d'adhérence de la suite $(${u}_n)$`, [[V, eps], [V, N0], [E, nN]], A(r`|${u}_n - \ell|`, r`\leq`, r`\varepsilon`)],
            [r`la fonction $${f}$ est continue en $a$`, r`la fonction $${f}$ n'est pas continue en $a$`, [[V, eps], [E, r`\eta > 0`], [V, r`x \in I`]], imp(A('|x - a|', r`\leq`, r`\eta`), A(`|${f}(x) - ${f}(a)|`, r`\leq`, r`\varepsilon`))],
            [r`la fonction $${f}$ est lipschitzienne sur $I$`, r`la fonction $${f}$ n'est pas lipschitzienne sur $I$`, [[E, 'k > 0'], [V, r`x \in I`], [V, r`y \in I`]], A(`|${f}(x) - ${f}(y)|`, r`\leq`, 'k|x - y|')],
            [r`la fonction $${f} : E \to F$ est injective`, r`la fonction $${f} : E \to F$ n'est pas injective`, [[V, r`x \in E`], [V, r`y \in E`]], imp(A(`${f}(x)`, '=', `${f}(y)`), A('x', '=', 'y'))],
            [r`la fonction $${f} : E \to F$ est surjective`, r`la fonction $${f} : E \to F$ n'est pas surjective`, [[V, r`y \in F`], [E, r`x \in E`]], A(`${f}(x)`, '=', 'y')],
            [r`la fonction $${f}$ est croissante sur $I$`, r`la fonction $${f}$ n'est pas croissante sur $I$`, [[V, r`x \in I`], [V, r`y \in I`]], imp(A('x', r`\leq`, 'y'), A(`${f}(x)`, r`\leq`, `${f}(y)`))],
            [r`la suite de fonctions $(${f}_n)$ converge simplement vers $\varphi$ sur $I$`, r`la suite de fonctions $(${f}_n)$ ne converge pas simplement vers $\varphi$ sur $I$`, [[V, r`x \in I`], [V, eps], [E, N0], [V, nN]], A(r`|${f}_n(x) - \varphi(x)|`, r`\leq`, r`\varepsilon`)],
            [r`la suite de fonctions $(${f}_n)$ converge uniformément vers $\varphi$ sur $I$`, r`la suite de fonctions $(${f}_n)$ ne converge pas uniformément vers $\varphi$ sur $I$`, [[V, eps], [E, N0], [V, r`x \in I`], [V, nN]], A(r`|${f}_n(x) - \varphi(x)|`, r`\leq`, r`\varepsilon`)],
            [r`la fonction $${f}$, définie sur $\mathbb{R}$, est périodique`, r`la fonction $${f}$, définie sur $\mathbb{R}$, n'est pas périodique`, [[E, 'T > 0'], [V, r`x \in \mathbb{R}`]], A(`${f}(x + T)`, '=', `${f}(x)`)],
            [r`la partie $D$ est dense dans $\mathbb{R}$`, r`la partie $D$ n'est pas dense dans $\mathbb{R}$`, [[V, r`x \in \mathbb{R}`], [V, eps], [E, r`d \in D`]], A('|x - d|', r`\leq`, r`\varepsilon`)],
            [r`la fonction $${f}$ a un maximum sur $I$`, r`la fonction $${f}$ n'a pas de maximum sur $I$`, [[E, r`a \in I`], [V, r`x \in I`]], A(`${f}(x)`, r`\leq`, `${f}(a)`)],
            [r`la fonction $${f}$ a une limite réelle en $+\infty$`, r`la fonction $${f}$ n'a pas de limite réelle en $+\infty$`, [[E, r`\ell \in \mathbb{R}`], [V, eps], [E, 'A > 0'], [V, r`x \geq A`]], A(r`|${f}(x) - \ell|`, r`\leq`, r`\varepsilon`)],
            [r`l'anneau commutatif $A$, non nul, est intègre`, r`l'anneau commutatif $A$, non nul, n'est pas intègre`, [[V, r`x \in A`], [V, r`y \in A`]], imp(A('xy', '=', '0'), { k: 'ou', x: [A('x', '=', '0'), A('y', '=', '0')] })]
          ];
          const [oui, nonDit, q, b] = pick(B);
          const tex = (qs, body) => r`$${qs.map(([k, v]) => `${k} ${v}`).join(r`,\ `)},\ ${ecrit(fusion(body))}$`;
          const inv = q.map(([k, v]) => [k === E ? V : E, v]), nb = non(b);
          const faux = [[tex(inv, b), r`Les quantificateurs ont changé, mais la phrase finale est restée la même. La nier aussi.`],
            [tex(q, nb), r`Seule la phrase finale a été niée. Que devient un « pour tout » dans une négation ?`]];
          if (b.k === 'imp') faux.push([tex(inv, { k: 'imp', x: [b.x[0], non(b.x[1])] }), r`La négation d'une implication « $P \Rightarrow Q$ » n'est pas une implication : dans quel cas est-elle fausse ?`]);
          else {
            const j = q.findIndex(([, v]) => / > 0$/.test(v));
            faux.push(j >= 0 ? [tex(inv.map(([k, v], i) => (i === j ? [k, v.replace('> 0', r`\leq 0`)] : [k, v])), nb), r`La condition « $> 0$ » dit dans quel ensemble on choisit la variable : elle ne se nie pas.`]
              : [tex([inv[1], inv[0], ...inv.slice(2)], nb), r`L'ordre des quantificateurs a changé, et avec lui le sens de la phrase : lequel est choisi en premier ?`]);
          }
          return choix(id, t, {
            titre: 'Nier un énoncé quantifié', skill: 'Écrire la négation d\'une définition',
            enonce: t === 1 ? `« ${oui[0].toUpperCase() + oui.slice(1)} » s'écrit $$${tex(q, b).slice(1, -1)}$$ Quelle est la négation de cet énoncé ?` : `Quelle formule traduit la phrase « ${nonDit} » ?`,
            bon: tex(inv, nb), faux,
            h1: t === 1 ? r`Lisez la formule de gauche à droite : que devient chaque quantificateur ?` : r`Écrivez d'abord la définition de la propriété, avec ses quantificateurs, puis niez-la.`,
            h2: b.k === 'imp' ? r`Il reste à nier l'implication : « $P \Rightarrow Q$ » est fausse quand $P$ est vraie et $Q$ fausse.` : r`Chaque « pour tout » devient « il existe », et inversement, sans toucher aux ensembles où varient les variables. Niez ensuite l'inégalité ou l'égalité finale.`,
            sol: `La propriété positive s'écrit ${tex(q, b)}. On échange les quantificateurs sans changer leur ordre ni les ensembles où varient les variables, puis on nie la phrase finale : ${tex(inv, nb)}.`
          });
        },

        /** Contraposée, réciproque, négation (palier 1) ; ce que l'on sait de leur vérité (palier 2) */
        relation() {
          const x = pick(IMPL), kind = t === 1 ? pick(['con', 'rec', 'neg', 'inv']) : pick(['con', 'con', 'neg', 'neg', 'rec', 'inv']);
          const S = { con: `Si ${x.nB}, alors ${x.nA}.`, rec: `Si ${x.B}, alors ${x.A}.`, neg: `Il existe un cas où ${x.A} et où ${x.nB}.`, inv: `Si ${x.nA}, alors ${x.nB}.` };
          const L = { con: 'la contraposée de (P)', rec: 'la réciproque de (P)', neg: 'la négation de (P)', inv: 'la contraposée de la réciproque de (P)' };
          const debut = `${x.c} On note (P) l'énoncé : « Si ${x.A}, alors ${x.B}. »\n\n(S) est l'énoncé : « ${S[kind]} »\n\n`;
          if (t === 1) {
            const M = { con: r`La contraposée de « $\alpha \Rightarrow \beta$ » est « non $\beta \Rightarrow$ non $\alpha$ ». Comparez avec (S).`, rec: r`La réciproque échange l'hypothèse et la conclusion, sans rien nier. Est-ce le cas de (S) ?`,
              neg: r`La négation d'une implication n'est pas une implication : elle affirme l'existence d'un cas où (P) échoue.`, inv: r`Écrivez d'abord la réciproque de (P), puis sa contraposée, et comparez avec (S).` };
            return choix(id, t, {
              titre: 'Contraposée, réciproque ou négation', skill: 'Reconnaître la forme logique d\'un énoncé',
              enonce: `${debut}Que représente (S) pour (P) ?`, bon: `(S) est ${L[kind]}`, faux: Object.keys(L).filter((k) => k !== kind).map((k) => [`(S) est ${L[k]}`, M[k]]),
              h1: r`Notez $\alpha$ l'hypothèse de (P) et $\beta$ sa conclusion, puis écrivez (S) avec $\alpha$ et $\beta$.`, h2: r`Regardez d'abord si (S) est une implication, puis si $\alpha$ et $\beta$ y ont été échangés, niés, ou les deux.`,
              sol: `Avec (P) écrite « $\\alpha \\Rightarrow \\beta$ », l'énoncé (S) s'écrit ${{ con: r`« non $\beta \Rightarrow$ non $\alpha$ »`, rec: r`« $\beta \Rightarrow \alpha$ »`, neg: r`« $\alpha$ et non $\beta$ », dans un cas au moins`, inv: r`« non $\alpha \Rightarrow$ non $\beta$ »` }[kind]} : c'est ${L[kind]}.`
            });
          }
          const O = { v: '(S) est vraie', f: '(S) est fausse', r: 'La vérité de (P) ne permet de rien dire de (S)' };
          const bon = kind === 'con' ? 'v' : kind === 'neg' ? 'f' : 'r';
          const M = { v: r`(S) dit-elle la même chose que (P) ? Cherchez un cas où (P) est respectée et où (S) échoue.`, f: r`(S) contredit-elle (P) ? Écrivez les deux énoncés avec $\alpha$ et $\beta$.`, r: r`(S) est liée à (P) : écrivez-la avec $\alpha$, $\beta$ et leurs négations, puis comparez les cas où les deux énoncés sont vrais.` };
          return choix(id, t, {
            titre: 'Ce qu\'un énoncé dit d\'un autre', skill: 'Distinguer contraposée, réciproque et négation',
            enonce: `${debut}On a démontré (P), et rien d'autre. Que peut-on en déduire, par la logique seule, sur (S) ?`, bon: O[bon], faux: Object.keys(O).filter((k) => k !== bon).map((k) => [O[k], M[k]]),
            h1: r`Écrivez (S) avec $\alpha$ (hypothèse de (P)) et $\beta$ (conclusion de (P)).`, h2: r`Une implication et sa contraposée sont vraies ou fausses en même temps. Qu'en est-il des autres formes ?`,
            sol: `(S) est ${L[kind]}. ${{ v: 'Une implication et sa contraposée sont équivalentes : (S) est vraie.', f: 'Un énoncé vrai a une négation fausse : (S) est fausse.', r: `Une implication vraie ne dit rien de sa réciproque, ni de la contraposée de celle-ci. Ici, (S) est d'ailleurs fausse : ${x.r}.` }[bon]}`
          });
        },

        /** Hypothèse oubliée, ou rédaction complète */
        hypothese() {
          const T = pick(THEO.filter((x) => (t === 1 ? x.l === 1 : t === 3 ? x.l === 2 : true)));
          const complet = Math.random() < 0.27, j = complet ? -1 : R(0, T.h.length - 1);
          const cites = melange(T.h.filter((x, i) => i !== j).map((x) => x[0]));
          const RIEN = 'Rien : toutes les hypothèses utiles sont citées';
          const M = (x) => [`Il manque : ${x}`, r`Cette condition ne figure pas parmi les hypothèses du théorème. Récitez-les une par une, puis cherchez chacune dans la copie.`];
          return choix(id, t, {
            titre: 'Hypothèse oubliée dans une rédaction', skill: 'Citer toutes les hypothèses d\'un théorème',
            enonce: `**Situation.** ${T.s}\n\n**La copie a vérifié :**\n${cites.map((x) => `• ${x}`).join('\n')}\n\n**Elle conclut :** ${T.but}.\n\nQue manque-t-il à cette rédaction ?`,
            bon: complet ? RIEN : `Il manque : ${T.h[j][0]}`,
            faux: complet ? T.x.map(M) : [...melange(T.x).slice(0, 2).map(M), [RIEN, r`Énoncez le théorème en entier, puis cochez chaque hypothèse dans la copie : l'une d'elles n'y est pas.`]],
            h1: r`Énoncez le théorème utilisé, avec toutes ses hypothèses, avant de relire la copie.`, h2: r`Pour chaque hypothèse du théorème, cherchez la ligne de la copie qui la vérifie. Si tout est là, une condition de plus est inutile.`,
            sol: complet ? `La rédaction est complète. Chaque hypothèse sert :\n${T.h.map((x) => `• ${x[0]} ; sans elle : ${x[1]}.`).join('\n')}`
              : `Il manque : ${T.h[j][0]}. Sans cette hypothèse, la conclusion n'est plus assurée : ${T.h[j][1]}.`
          });
        },

        /** Entiers couverts par une récurrence */
        portee() {
          const M = R(20, 40), k = R(2, 5), n0 = R(0, 4), double = t === 2;
          const init = U.pickDistinct([...Array(9).keys()], R(2, 3)).sort((a, b) => a - b), d0 = R(1, 4);
          const vrai = new Set(init);
          for (let n = 0; n <= M; n++) if (vrai.has(n)) { if (n >= n0 && n + k <= M) vrai.add(n + k); if (double && n >= d0 && 2 * n <= M) vrai.add(2 * n); }
          const sans = new Set(init); for (let n = 0; n <= M; n++) if (sans.has(n) && n + k <= M) sans.add(n + k);
          const seul = new Set(init); for (let n = 0; n <= M; n++) if (seul.has(n) && n >= n0 && n + k <= M) seul.add(n + k);
          const liste = [...vrai].sort((a, b) => a - b);
          return saisie(id, t, {
            titre: 'Portée d\'une récurrence', skill: 'Initialiser une récurrence', entier: true, v: vrai.size,
            enonce: `Pour tout entier naturel $n$, $P(n)$ est une propriété. Une copie a démontré :\n• ${init.map((x) => `$P(${x})$`).join(', ')} ;\n• pour tout entier $n \\geq ${n0}$, $P(n)$ entraîne $P(n + ${k})$${double ? ` ;\n• pour tout entier $n \\geq ${d0}$, $P(n)$ entraîne $P(2n)$` : ''}.\n\nPour combien d'entiers $n$ compris entre $0$ et $${M}$ (bornes comprises) la propriété $P(n)$ est-elle établie ?`,
            fautes: [[M + 1, r`Une récurrence de pas supérieur à $1$ n'atteint pas forcément tous les entiers : listez ceux que l'on obtient vraiment.`],
              [double ? seul.size : null, r`Avez-vous utilisé la dernière implication, celle qui passe de $n$ à $2n$, puis relancé l'autre à partir des entiers obtenus ?`],
              [sans.size, r`L'implication n'est démontrée qu'à partir d'un certain rang : que devient un cas initial placé avant ce rang ?`],
              [vrai.size - init.length, r`Les cas initiaux comptent aussi : ils ont été démontrés.`]],
            h1: r`Partez de chaque cas initial et avancez de proche en proche, en vérifiant que l'implication s'applique.`, h2: `Classez les entiers selon leur reste dans la division par $${k}$ : quels restes sont atteints, et à partir de quel entier ?`,
            sol: `De proche en proche, on établit $P(n)$ pour les entiers $${liste.join('$, $')}$. Cela fait $${vrai.size}$ entiers.${init.some((x) => x < n0) ? ` Un cas initial inférieur à $${n0}$ ne permet pas d'avancer de $${k}$ en $${k}$.` : ''}`
          });
        },

        /** Rang explicite dans la définition d'une limite */
        rang() {
          const e = cherche(() => ({ a: R(-5, 6), b: R(-9, 9), c: R(1, 4), d: R(1, 7), k: R(1, 3) }), (x) => x.a !== 0 && U.gcd(x.a, x.c) === 1 && Math.abs(x.b * x.c - x.a * x.d) > 1 && Math.abs(x.b * x.c - x.a * x.d) < 40 && Math.abs(x.b * x.c - x.a * x.d) * 10 ** x.k > x.c * x.d + x.c * x.c);
          const { a, b, c, d, k } = e, D = Math.abs(b * c - a * d), P = 10 ** k, N = Math.max(0, Math.ceil((D * P - c * d) / (c * c)));
          const l = Q(a, c);
          return saisie(id, t, {
            titre: 'Rang explicite dans une limite', skill: 'Utiliser la définition d\'une limite', entier: true, v: N,
            enonce: r`Pour $n \in \mathbb{N}$, on pose $u_n = \dfrac{${lin([[a, 'n'], [b, '']])}}{${lin([[c, 'n'], [d, '']])}}$, de limite $\ell = ${l.tex}$. Quel est le plus petit entier $N$ tel que $|u_n - \ell| \leq 10^{-${k}}$ pour tout entier $n \geq N$ ?`,
            fautes: [[N - 1, r`Calculez $|u_n - \ell|$ pour l'entier que vous proposez, puis comparez avec le seuil de l'énoncé.`], [Math.ceil((D * P) / (c * c)), r`Le terme constant du dénominateur compte aussi quand on isole $n$.`], [Math.ceil((D * P - d) / c), r`Réduisez au même dénominateur : $\ell$ apporte un facteur au dénominateur.`]],
            h1: r`Calculez $u_n - \ell$ en réduisant au même dénominateur : il ne reste pas de $n$ au numérateur.`, h2: r`On a $|u_n - \ell| = \dfrac{${D}}{${c === 1 ? '' : c}${c === 1 ? lin([[c, 'n'], [d, '']]) : `(${lin([[c, 'n'], [d, '']])})`}}$. Résolvez l'inéquation, puis arrondissez à l'entier supérieur.`,
            sol: r`On trouve $u_n - \ell = \dfrac{${b * c - a * d}}{${c === 1 ? lin([[c, 'n'], [d, '']]) : `${c}(${lin([[c, 'n'], [d, '']])})`}}$. L'inégalité équivaut à $${c === 1 ? lin([[c, 'n'], [d, '']]) : `${c}(${lin([[c, 'n'], [d, '']])})`} \geq ${nb(D * P)}$, soit $n \geq ${ech(Q(D * P - c * d, c * c))}$. L'écart décroît quand $n$ augmente : le plus petit rang est $N = ${nb(N)}$.`
          });
        },

        /** Condition nécessaire, suffisante */
        implication() {
          const EQ = [
            [r`Soit $A \in \mathcal{M}_n(\mathbb{C})$.`, r`$A$ est nilpotente`, r`toutes les valeurs propres de $A$ sont nulles`, r`le polynôme caractéristique est alors $X^n$, et l'on conclut par le théorème de Cayley-Hamilton`],
            [r`Soit $(u_n)$ une suite réelle.`, r`$(u_n)$ converge`, r`$(u_n)$ est de Cauchy`, r`$\mathbb{R}$ est complet`],
            [r`Soit $u$ un endomorphisme d'un espace de dimension finie.`, r`$u$ est injectif`, r`$u$ est surjectif`, r`c'est le théorème du rang, entre espaces de même dimension finie`],
            [r`Soit $I$ une partie de $\mathbb{R}$.`, r`$I$ est connexe`, r`$I$ est un intervalle`, r`c'est la description des parties connexes de $\mathbb{R}$`],
            [r`Soit $K$ une partie de $\mathbb{R}^d$.`, r`$K$ est compacte`, r`$K$ est fermée et bornée`, r`c'est le théorème de Borel-Lebesgue, en dimension finie`],
            [r`Soit $p \geq 2$ un entier.`, r`$p$ est premier`, r`l'anneau $\mathbb{Z}/p\mathbb{Z}$ est intègre`, r`si $p = ab$ avec $1 < a < p$, les classes de $a$ et de $b$ sont des diviseurs de zéro ; le lemme d'Euclide donne l'autre sens`],
            [r`Soit $a$ et $n \geq 2$ deux entiers.`, r`la classe de $a$ est inversible dans $\mathbb{Z}/n\mathbb{Z}$`, r`$a$ et $n$ sont premiers entre eux`, r`les deux énoncés traduisent une même relation de Bézout`],
            [r`Soit $f$ une fonction dérivable sur un intervalle $I$.`, r`$f$ est croissante`, r`$f'$ est positive ou nulle sur $I$`, r`un sens vient du signe du taux d'accroissement, l'autre du théorème des accroissements finis`]
          ];
          const NON = [
            [r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, r`$f$ est bornée`, r`$f$ est continue`, r`l'indicatrice de $\mathbb{Q}$ est bornée et discontinue ; $x \mapsto x$ est continue et non bornée`],
            [r`Soit $(u_n)$ une suite réelle.`, r`la série $\sum u_n$ converge`, r`la série $\sum u_n^2$ converge`, r`$\frac{(-1)^n}{\sqrt n}$ réfute un sens, $\frac{1}{n}$ réfute l'autre`],
            [r`Soit $A \in \mathcal{M}_2(\mathbb{R})$.`, r`$A$ est inversible`, r`$A$ est diagonalisable sur $\mathbb{R}$`, r`$${mat([[1, 1], [0, 1]])}$ est inversible et non diagonalisable ; la matrice nulle est diagonale et non inversible`],
            [r`Soit $G$ un groupe fini.`, r`$G$ est abélien`, r`l'ordre de $G$ est une puissance d'un nombre premier`, r`$\mathbb{Z}/6\mathbb{Z}$ est abélien d'ordre $6$ ; le groupe des isométries du carré est d'ordre $8$ et non abélien`],
            [r`Soit $f : [0 ; +\infty[ \to \mathbb{R}$ continue et positive.`, r`l'intégrale $\int_0^{+\infty} f$ converge`, r`$f$ tend vers $0$ en $+\infty$`, r`$\frac{1}{1+x}$ tend vers $0$ et son intégrale diverge ; des triangles de hauteur $1$ et d'aires sommables donnent une intégrale convergente sans limite nulle`],
            [r`Soit $f : \mathbb{R} \to \mathbb{R}$ dérivable.`, r`$f$ est bornée`, r`$f'$ est bornée`, r`$x \mapsto \sin(x^2)$ est bornée, et sa dérivée ne l'est pas ; $x \mapsto x$ a une dérivée bornée`],
            [r`Soit $f : \mathbb{R} \to \mathbb{R}$.`, r`$f$ est convexe`, r`$f$ est croissante`, r`$x \mapsto x^2$ est convexe et non croissante ; $\arctan$ est croissante et non convexe`],
            [r`Soit $F$ une partie de $\mathbb{R}$.`, r`$F$ est fermée`, r`$F$ est bornée`, r`$\mathbb{Z}$ est fermé et non borné ; $]0 ; 1[$ est borné et non fermé`]
          ];
          const kind = pick(['AB', 'BA', 'eq', 'non']);
          let c, A, B, why;
          if (kind === 'eq' || kind === 'non') { [c, A, B, why] = pick(kind === 'eq' ? EQ : NON); if (Math.random() < 0.5) [A, B] = [B, A]; } else { const x = pick(IMPL); c = x.c; why = x.r; [A, B] = kind === 'AB' ? [x.A, x.B] : [x.B, x.A]; }
          const O = { AB: '(1) entraîne (2), et la réciproque est fausse', BA: '(2) entraîne (1), et la réciproque est fausse', eq: '(1) et (2) sont équivalentes', non: 'Aucune des deux n\'entraîne l\'autre' };
          const M = { AB: r`Cherchez un cas où (1) est vraie et (2) fausse, puis un cas où (2) est vraie et (1) fausse.`, BA: r`Essayez de démontrer chacun des deux sens séparément, en partant des exemples les plus simples.`, eq: r`Une équivalence demande deux démonstrations : le sens réciproque est-il un théorème, ou a-t-il un contre-exemple ?`, non: r`Vérifiez chaque sens : l'un d'eux est peut-être un résultat du cours.` };
          return choix(id, t, {
            titre: 'Condition nécessaire ou suffisante', skill: 'Étudier une implication et sa réciproque',
            enonce: `${c}\n\n(1) ${A}.\n\n(2) ${B}.\n\nQuel lien logique y a-t-il entre (1) et (2) ?`, bon: O[kind], faux: Object.keys(O).filter((k) => k !== kind).map((k) => [O[k], M[k]]),
            h1: r`Traitez séparément « si (1) alors (2) » et « si (2) alors (1) ».`, h2: r`Pour chaque sens : un théorème du cours, ou un contre-exemple parmi les objets les plus simples.`,
            sol: kind === 'eq' ? `Les deux propriétés sont équivalentes : ${why}.` : kind === 'non' ? `Aucun des deux sens n'est vrai : ${why}.` : `${kind === 'AB' ? 'Le sens « si (1) alors (2) »' : 'Le sens « si (2) alors (1) »'} est un résultat du cours. L'autre sens est faux : ${why}.`
          });
        },

        /** Majoration d'un trinôme sur un segment : la juger (palier 2), donner la meilleure (palier 3) */
        majoration() {
          const kind = pick(['F', 'L', 'O']);
          const x = cherche(() => {
            const a = pick([-3, -2, -1, 1, 2, 3]), b = R(-6, 6), c = R(-6, 6), p = R(-3, 0), q = R(p + 2, 4);
            const f = (n, d) => Q(a * n * n + b * n * d + c * d * d, d * d), abs = (y) => Q(Math.abs(y.n), y.d);
            const bords = [abs(f(p, 1)), abs(f(q, 1))], s = -b / (2 * a), dans = s > p && s < q, som = dans ? abs(f(-b, 2 * a)) : null;
            const mb = val(bords[0]) >= val(bords[1]) ? bords[0] : bords[1], S = som && val(som) > val(mb) ? som : mb, m = Math.max(-p, q);
            return { a, b, c, p, q, dans, som, mb, S, tri: Q(Math.abs(a) * m * m + Math.abs(b) * m + Math.abs(c)) };
          }, (y) => y.b !== 0 && y.S.d <= 8 && val(y.S) > 1 && (t === 3 ? y.dans : kind !== 'L' || val(y.tri) > val(y.S)) && (t === 3 || kind !== 'F' || (y.dans && val(y.mb) !== val(y.som) && Math.min(val(y.mb), val(y.som)) > 0)));
          const P = lin([[x.a, 'x^2'], [x.b, 'x'], [x.c, '']]), I = `[${x.p} ; ${x.q}]`, s = Q(-x.b, 2 * x.a);
          const f = (n) => x.a * n * n + x.b * n + x.c, sf = x.dans ? Q(4 * x.a * x.c - x.b * x.b, 4 * x.a) : null;
          const etude = `${x.dans ? `Le trinôme change de sens de variation en $${s.tex}$, où il vaut $${sf.tex}$.` : `Le trinôme est monotone sur $${I}$, car son sommet est en $${s.tex}$.`} Aux bornes, il vaut $${f(x.p)}$ et $${f(x.q)}$. Donc $\\displaystyle\\max_{${I}}|f| = ${x.S.tex}$.`;
          if (t === 3) {
            return saisie(id, t, {
              titre: 'Meilleure constante d\'une majoration', skill: 'Majorer une fonction sur un segment', v: x.S,
              enonce: `Une copie majore terme à terme $f(x) = ${P}$ sur $${I}$ : « $|f(x)| \\leq ${x.tri.tex}$ ». Quelle est la plus petite constante $M$ telle que $|f(x)| \\leq M$ pour tout $x \\in ${I}$ ?`,
              fautes: [[x.tri, r`L'inégalité triangulaire donne une majoration juste, mais il est rare que tous les termes soient maximaux et de même signe au même point.`], [x.mb, r`Comparer les deux bornes ne suffit pas : la fonction n'est pas monotone sur ce segment.`], [x.som, r`Au sommet, la valeur absolue est peut-être plus petite qu'à une borne : comparez les trois valeurs.`], [Q(-x.S.n, x.S.d), r`On majore une valeur absolue : la constante est positive.`]],
              h1: r`Étudiez les variations de $f$ sur le segment. Où $|f|$ peut-elle être maximale ?`, h2: `Comparez $|f(${x.p})|$, $|f(${x.q})|$ et $\\left|f\\left(${s.tex}\\right)\\right|$.`,
              sol: `${etude} Cette valeur est atteinte : aucune constante plus petite ne convient.`
            });
          }
          const Mx = kind === 'O' ? x.S : kind === 'L' ? x.tri : val(x.mb) < val(x.som) ? x.mb : x.som;
          const O = { F: 'Elle est fausse', L: 'Elle est juste, mais une constante plus petite convient aussi', O: 'Elle est juste, et aucune constante plus petite ne convient' };
          const Ms = { F: r`Trouvez un point du segment où l'inégalité échoue. S'il n'y en a pas, elle n'est pas fausse.`, L: r`Calculez le maximum de $|f|$ sur le segment, puis comparez-le à la constante de la copie.`, O: r`Une constante optimale est atteinte : en quel point du segment aurait-on l'égalité ? Et l'inégalité tient-elle partout ?` };
          return choix(id, t, {
            titre: 'Juger une majoration', skill: 'Majorer une fonction sur un segment',
            enonce: `Une copie affirme : « Soit $f(x) = ${P}$. Pour tout $x \\in ${I}$, $|f(x)| \\leq ${Mx.tex}$. » Que vaut cette majoration ?`,
            bon: O[kind], faux: Object.keys(O).filter((k) => k !== kind).map((k) => [O[k], Ms[k]]),
            h1: r`Où la fonction $|f|$ peut-elle atteindre son maximum sur ce segment ?`, h2: r`Trois valeurs sont à comparer : les deux bornes, et le sommet de la parabole s'il est dans le segment.`,
            sol: `${etude} La constante de la copie est ${kind === 'F' ? `$${Mx.tex}$, plus petite : la majoration est fausse.` : kind === 'L' ? `$${Mx.tex}$, plus grande : la majoration est juste, mais pas optimale.` : 'exactement ce maximum : la majoration est juste et optimale.'}`
          });
        },

        /** Passage à la limite fautif, à rectifier */
        limite() {
          const a = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6]), b = cherche(() => R(-5, 5), (x) => x !== 0 && x !== a), c = R(1, 9), d = R(1, 9);
          const F2 = [
            () => [r`\sqrt{${lin([[1, 'n^2'], [a, 'n'], [c, '']])}} - \sqrt{${lin([[1, 'n^2'], [b, 'n'], [d, '']])}}`, r`les deux racines sont équivalentes à $n$, donc leur différence tend vers $0$`, Q(a - b, 2), r`Multipliez par la quantité conjuguée : le numérateur devient $${lin([[a - b, 'n'], [c - d, '']])}$ et le dénominateur est équivalent à $2n$.`, [Q(a - b), 0]],
            () => [r`n\ln\left(\frac{${lin([[1, 'n'], [a, '']])}}{${lin([[1, 'n'], [b, '']])}}\right)`, r`le quotient tend vers $1$ et $\ln 1 = 0$, donc le produit tend vers $0$`, Q(a - b), r`Le quotient s'écrit $1 + \frac{${a - b}}{${lin([[1, 'n'], [b, '']])}}$, et $\ln(1 + h) \sim h$ en $0$.`, [Q(b - a), Q(a, b), 0]],
            () => [r`n^2\left(1 - \cos\frac{${Math.abs(a)}}{n}\right)`, r`$\cos\frac{${Math.abs(a)}}{n}$ tend vers $1$, donc l'expression tend vers $0$`, Q(a * a, 2), r`On utilise $1 - \cos h \sim \frac{h^2}{2}$ avec $h = \frac{${Math.abs(a)}}{n}$.`, [Q(a * a), Q(Math.abs(a), 2), 0]],
            () => [r`\sqrt[3]{${lin([[1, 'n^3'], [a, 'n^2']])}} - n`, r`la racine cubique est équivalente à $n$, donc la différence tend vers $0$`, Q(a, 3), r`On factorise : $n\left(\left(${a < 0 ? r`1 - \frac{${-a}}{n}` : r`1 + \frac{${a}}{n}`}\right)^{1/3} - 1\right)$, et $(1 + h)^{1/3} - 1 \sim \frac{h}{3}$.`, [Q(a), Q(a, 2), 0]]
          ];
          const e = Math.abs(a), F3 = [
            () => [r`n^2\left(e^{${e}/n} - 1 - \frac{${e}}{n}\right)`, r`$e^{${e}/n} \sim 1 + \frac{${e}}{n}$, donc la parenthèse est nulle et la limite vaut $0$`, Q(e * e, 2), r`Le terme suivant du développement compte : $e^h = 1 + h + \frac{h^2}{2} + o(h^2)$, avec $h = \frac{${e}}{n}$.`, [Q(e * e), Q(e, 2), 0]],
            () => [r`n^2\left(\frac{${e}}{n} - \ln\left(1 + \frac{${e}}{n}\right)\right)`, r`$\ln\left(1 + \frac{${e}}{n}\right) \sim \frac{${e}}{n}$, donc la parenthèse est nulle et la limite vaut $0$`, Q(e * e, 2), r`Le terme suivant compte : $\ln(1 + h) = h - \frac{h^2}{2} + o(h^2)$, avec $h = \frac{${e}}{n}$.`, [Q(-e * e, 2), Q(e * e), 0]],
            () => [r`n\left(\sqrt{${lin([[1, 'n^2'], [2 * a, 'n']])}} - n ${a < 0 ? `+ ${-a}` : `- ${a}`}\right)`, r`$\sqrt{${lin([[1, 'n^2'], [2 * a, 'n']])}} - n$ tend vers $${a}$, donc la parenthèse tend vers $0$ et le produit aussi`, Q(-a * a, 2), r`On développe à l'ordre suivant : $\sqrt{1 + h} = 1 + \frac{h}{2} - \frac{h^2}{8} + o(h^2)$, avec $h = \frac{${2 * a}}{n}$.`, [Q(a * a, 2), Q(-a * a), Q(-a * a, 8), 0]],
            () => [r`n\left(\sqrt{${lin([[1, 'n^2'], [c, '']])}} - \sqrt{${lin([[1, 'n^2'], [-d, '']])}}\right)`, r`les deux racines sont équivalentes à $n$, donc leur différence est équivalente à $0$ et la limite vaut $0$`, Q(c + d, 2), r`Par la quantité conjuguée, la parenthèse vaut $\frac{${c + d}}{\sqrt{${lin([[1, 'n^2'], [c, '']])}} + \sqrt{${lin([[1, 'n^2'], [-d, '']])}}}$, équivalent à $\frac{${c + d}}{2n}$.`, [Q(c + d), Q(c - d, 2), 0]],
            () => [r`n^2\left(\cos\frac{1}{n} - \cos\frac{${e}}{n}\right)`, r`les deux cosinus tendent vers $1$, donc leur différence, et tout le produit, tendent vers $0$`, Q(e * e - 1, 2), r`On développe chaque cosinus à l'ordre $2$ : $\cos h = 1 - \frac{h^2}{2} + o(h^2)$.`, [Q(1 - e * e, 2), Q(e * e - 1), Q(e - 1, 2), 0]]
          ];
          const [expr, faute, v, why, fx] = pick(t === 2 ? F2 : F3)();
          return saisie(id, t, {
            titre: 'Rectifier un passage à la limite', skill: 'Manier équivalents et développements limités', v,
            enonce: `On cherche la limite, quand $n \\to +\\infty$, de $$${expr}$$ Une copie écrit : « ${faute}. » Le raisonnement est faux. Quelle est la limite ?`,
            fautes: fx.map((x, i) => [x, x === 0 ? r`C'est la conclusion de la copie. Des équivalents ne se soustraient pas, et un facteur qui tend vers l'infini ne s'oublie pas.` : i === 0 ? r`Reprenez le premier terme non nul du développement : son coefficient et son signe.` : r`Contrôlez le coefficient du développement limité utilisé, puis refaites la simplification par la puissance de $n$.`]),
            h1: r`C'est une forme indéterminée. Quelle transformation ou quel développement limité fait apparaître le premier terme non nul ?`, h2: why,
            sol: `La copie perd le terme qui compte : des équivalents ne se soustraient pas, et un facteur qui tend vers l'infini peut compenser un facteur qui tend vers $0$. ${why} La limite est $${v.tex}$.`
          });
        },

        /** Rédactions à remettre dans l'ordre */
        ordre() {
          const p = pick([2, 3, 5, 7, 11, 13]);
          const B = [
            { l: [2], sujet: `Voici, dans le désordre, une rédaction de : « $\\sqrt{${p}}$ est irrationnel ».`, indice: 'On raisonne par l\'absurde : quelle étape fixe les notations ?', retenir: 'La contradiction porte sur la fraction irréductible du départ : cette précision doit être écrite dès la première ligne.',
              etapes: [`Supposons $\\sqrt{${p}} = \\frac{a}{b}$, avec $a$ et $b$ entiers strictement positifs premiers entre eux.`, `On élève au carré : $a^2 = ${p}b^2$, donc $${p}$ divise $a^2$.`, `Comme $${p}$ est premier, il divise alors $a$ : on écrit $a = ${p}c$, avec $c$ entier.`, `On remplace $a$ par $${p}c$ et on simplifie : $b^2 = ${p}c^2$, donc $${p}$ divise $b^2$.`, `Ainsi $${p}$ divise aussi $b$ : c'est un diviseur commun de $a$ et $b$, ce qui contredit l'hypothèse.`] },
            { l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « une suite de Cauchy $(u_n)$ qui a une valeur d'adhérence $\ell$ converge vers $\ell$ ».`, indice: r`Le rang $N$ vient de la propriété de Cauchy, l'indice $m$ de la valeur d'adhérence. Lequel dépend de l'autre ?`, retenir: r`Le rang $N$ est choisi avant l'indice $m$ : l'ordre des quantificateurs dicte l'ordre de la rédaction.`,
              etapes: [r`Soit $\varepsilon > 0$. La suite est de Cauchy : il existe $N$ tel que $|u_p - u_q| \leq \frac{\varepsilon}{2}$ pour tous $p, q \geq N$.`, r`Comme $\ell$ est une valeur d'adhérence, il existe un indice $m \geq N$ tel que $|u_m - \ell| \leq \frac{\varepsilon}{2}$.`, r`Soit $n \geq N$. Les indices $n$ et $m$ dépassent tous deux $N$, donc $|u_n - u_m| \leq \frac{\varepsilon}{2}$.`, r`On ajoute les deux inégalités où figure $u_m$ : $|u_n - \ell| \leq \varepsilon$.`, r`Cette majoration vaut pour tout $n \geq N$, et $\varepsilon$ est quelconque : la suite converge vers $\ell$.`] },
            { l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction du théorème de Lagrange : « l'ordre d'un sous-groupe $H$ d'un groupe fini $G$ divise l'ordre de $G$ ».`, indice: 'Il faut une relation d\'équivalence avant de parler de ses classes.', retenir: 'Une partition en classes de même cardinal donne la divisibilité : c\'est le schéma de beaucoup de preuves de dénombrement.',
              etapes: [r`On définit sur $G$ la relation « $x^{-1}y \in H$ » : c'est une relation d'équivalence, car $H$ est un sous-groupe.`, r`La classe de $x$ pour cette relation est l'ensemble $xH$.`, r`L'application $h \mapsto xh$ est une bijection de $H$ sur cette classe, qui a donc $|H|$ éléments.`, r`Les classes, toutes de ce même cardinal, forment une partition de $G$ : s'il y en a $k$, alors $|G| = k|H|$.`, r`Cette dernière égalité montre que $|H|$ divise $|G|$.`] },
            { l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « si $u$ est un endomorphisme d'un espace $E$ de dimension finie et si $\operatorname{Ker} u^2 = \operatorname{Ker} u$, alors $E = \operatorname{Ker} u \oplus \operatorname{Im} u$ ».`, indice: r`On étudie d'abord l'intersection, en prenant un vecteur $y$ dedans.`, retenir: r`L'intersection nulle ne suffit pas : c'est le théorème du rang qui donne la bonne dimension.`,
              etapes: [r`Soit $y \in \operatorname{Ker} u \cap \operatorname{Im} u$. Il existe $x \in E$ tel que $y = u(x)$.`, r`On applique $u$ à cette égalité : $u^2(x) = u(y) = 0$.`, r`Le vecteur $x$ est donc dans $\operatorname{Ker} u^2$, c'est-à-dire dans $\operatorname{Ker} u$, par hypothèse.`, r`Par conséquent $y = u(x) = 0$ : l'intersection est réduite à $\{0\}$.`, r`La somme $\operatorname{Ker} u + \operatorname{Im} u$ est donc directe ; sa dimension est celle de $E$ d'après le théorème du rang, d'où l'égalité.`] },
            { l: [2, 3], sujet: r`Voici, dans le désordre, une rédaction de : « une fonction $f$ continue sur $[a ; b]$ est majorée et atteint sa borne supérieure ».`, indice: r`On part d'une suite dont les images s'approchent de la borne supérieure.`, retenir: r`On ne suppose pas au départ que $f$ est majorée : la dernière ligne le démontre en même temps.`,
              etapes: [r`Soit $M \in \mathbb{R} \cup \{+\infty\}$ la borne supérieure de $f$, et $(x_n)$ une suite de $[a ; b]$ telle que $f(x_n) \to M$.`, r`Le segment est compact : de cette suite $(x_n)$, on extrait une suite $(x_{\varphi(n)})$ qui converge vers un point $c$ de $[a ; b]$.`, r`Par continuité de $f$ en ce point $c$, $f(x_{\varphi(n)}) \to f(c)$.`, r`Or cette suite d'images extraite tend aussi vers $M$. Par unicité de la limite, $M = f(c)$ : $M$ est réel et il est atteint.`] },
            { l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction de : « les valeurs propres complexes d'une matrice $A$ réelle et symétrique sont réelles ».`, indice: r`Où apparaissent pour la première fois $\lambda$ et $X$ ?`, retenir: r`On travaille dans $\mathbb{C}^n$, et la précision $X \neq 0$ sert à la dernière ligne.`,
              etapes: [r`Soit $\lambda \in \mathbb{C}$ une valeur propre de $A$, et $X \in \mathbb{C}^n$ non nul tel que $AX = \lambda X$.`, r`On multiplie cette égalité à gauche par $\overline{X}^{\mathsf T}$ : $\overline{X}^{\mathsf T}AX = \lambda\,\overline{X}^{\mathsf T}X$.`, r`On transpose et on conjugue l'égalité obtenue. Comme $A$ est réelle et symétrique, son premier membre ne change pas : $\overline{X}^{\mathsf T}AX = \overline{\lambda}\,\overline{X}^{\mathsf T}X$.`, r`Par différence de ces deux expressions, $(\lambda - \overline{\lambda})\,\overline{X}^{\mathsf T}X = 0$.`, r`Or $\overline{X}^{\mathsf T}X = \sum |x_i|^2 > 0$. On peut simplifier : $\lambda = \overline{\lambda}$.`] },
            { l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction du théorème de Cesàro : « si $u_n \to \ell$, alors $\frac{u_1 + \dots + u_n}{n} \to \ell$ ».`, indice: r`Un premier rang $N$ vient de la limite de $(u_n)$ ; un second dépend de $N$.`, retenir: r`Le rang $N$ est fixé avant de faire tendre $n$ vers l'infini : c'est ce qui rend constante la somme des premiers termes.`,
              etapes: [r`Soit $\varepsilon > 0$. Il existe $N$ tel que $|u_k - \ell| \leq \frac{\varepsilon}{2}$ pour tout $k > N$.`, r`Ce rang $N$ étant fixé, on coupe en deux, pour $n > N$, la somme $\frac{1}{n}\sum_{k=1}^n |u_k - \ell|$ : les indices jusqu'à $N$, puis les suivants.`, r`Le second morceau est majoré par $\frac{\varepsilon}{2}$ ; le premier s'écrit $\frac{C}{n}$, où $C$ ne dépend pas de $n$.`, r`Il existe donc $N' \geq N$ tel que ce quotient $\frac{C}{n}$ soit majoré par $\frac{\varepsilon}{2}$ dès que $n \geq N'$.`, r`Pour tout $n > N'$, la somme des deux morceaux est majorée par $\varepsilon$, donc $\left|\frac{u_1 + \dots + u_n}{n} - \ell\right| \leq \varepsilon$.`] },
            { l: [3, 4], sujet: r`Voici, dans le désordre, une rédaction de : « la limite uniforme $f$ d'une suite $(f_n)$ de fonctions continues sur $I$ est continue en tout point $a$ de $I$ ».`, indice: r`On fixe d'abord l'entier $n$, et ensuite seulement le réel $\eta$.`, retenir: r`L'entier $n$ ne dépend pas de $x$ : c'est là que sert la convergence uniforme.`,
              etapes: [r`Soit $a \in I$ et $\varepsilon > 0$. Par convergence uniforme, il existe $n$ tel que $|f_n(x) - f(x)| \leq \frac{\varepsilon}{3}$ pour tout $x \in I$.`, r`Pour cet entier $n$, la fonction $f_n$ est continue en $a$ : il existe $\eta > 0$ tel que $|f_n(x) - f_n(a)| \leq \frac{\varepsilon}{3}$ dès que $|x - a| \leq \eta$.`, r`Soit $x \in I$ tel que $|x - a| \leq \eta$. On écrit $f(x) - f(a) = (f(x) - f_n(x)) + (f_n(x) - f_n(a)) + (f_n(a) - f(a))$.`, r`Chacune de ces trois différences est majorée par $\frac{\varepsilon}{3}$, donc $|f(x) - f(a)| \leq \varepsilon$.`, r`On a trouvé, pour un $\varepsilon$ quelconque, un $\eta$ qui convient : $f$ est continue en $a$.`] },
            { l: [4], sujet: r`Voici, dans le désordre, une rédaction de : « une fonction $f : \mathbb{R} \to \mathbb{R}$ continue telle que $f(x + y) = f(x) + f(y)$ pour tous $x, y$ est linéaire ».`, indice: r`On traite les entiers naturels, puis les entiers relatifs, puis les rationnels, puis les réels.`, retenir: r`La continuité ne sert qu'à la fin, pour passer des rationnels aux réels par densité.`,
              etapes: [r`On pose $a = f(1)$. Par récurrence, l'additivité donne $f(nx) = nf(x)$ pour tout $n \in \mathbb{N}$ et tout réel $x$.`, r`Comme $f(0) = 0$, on a $f(-x) = -f(x)$, et l'égalité précédente s'étend à tout $n \in \mathbb{Z}$.`, r`On l'applique à $n = q$ et $x = \frac{p}{q}$, avec $p \in \mathbb{Z}$ et $q \in \mathbb{N}^*$ : $q\,f\left(\frac{p}{q}\right) = f(p) = pa$, donc $f(s) = as$ pour tout rationnel $s$.`, r`Soit $x$ réel et $(s_n)$ une suite de rationnels de limite $x$ : on a donc $f(s_n) = as_n$ pour tout $n$.`, r`On fait tendre $n$ vers l'infini dans cette égalité. Par continuité de $f$, $f(x) = ax$.`] },
            { l: [4], sujet: r`Voici, dans le désordre, une rédaction de : « des vecteurs propres $x_1, \dots, x_p$ associés à des valeurs propres distinctes $\lambda_1, \dots, \lambda_p$ de $u$ sont linéairement indépendants ».`, indice: r`On raisonne par l'absurde, avec une relation la plus courte possible.`, retenir: r`Choisir une relation de longueur minimale évite une récurrence : la nouvelle relation, plus courte, contredit ce choix.`,
              etapes: [r`Supposons la famille liée, et choisissons une relation $\sum_{i \in J} a_ix_i = 0$ à coefficients tous non nuls, avec le moins de termes possible.`, r`Cette relation a au moins deux termes, car chaque $x_i$ est non nul. Soit $j \in J$ l'un de ses indices.`, r`On applique $u$ à la relation, puis on retranche $\lambda_j$ fois la relation elle-même : $\sum_{i \in J} a_i(\lambda_i - \lambda_j)x_i = 0$.`, r`Dans cette nouvelle relation, le terme d'indice $j$ a disparu, et les autres coefficients sont non nuls, car les valeurs propres sont distinctes.`, r`On obtient donc une relation non triviale plus courte, ce qui contredit la minimalité : la famille est libre.`] }
          ];
          return ordonner(id, t, 'Ordonner une rédaction d\'écrit', B.filter((x) => x.l.includes(t)));
        },

        /** Théorème à invoquer devant un problème concret */
        theoreme() {
          const D = { CD: ['le théorème de convergence dominée', 'échanger une limite et une intégrale'], PF: ['le théorème du point fixe de Banach', 'obtenir l\'unique point fixe d\'une application contractante et l\'approcher par itération'], TVI: ['le théorème des valeurs intermédiaires', 'montrer qu\'une fonction réelle continue prend une valeur donnée'],
            IAF: ['l\'inégalité des accroissements finis', 'majorer un accroissement à partir d\'une majoration de la dérivée'], SP: ['le théorème spectral', 'diagonaliser une matrice symétrique réelle dans une base orthonormée'], CH: ['le théorème de Cayley-Hamilton', 'obtenir un polynôme annulateur à partir du polynôme caractéristique'],
            LN: ['le lemme des noyaux', 'décomposer l\'espace à partir d\'un polynôme annulateur factorisé'], RG: ['le théorème du rang', 'relier les dimensions du noyau et de l\'image'], BZ: ['le théorème de Bézout', 'écrire $au + bv = 1$ pour deux entiers premiers entre eux'], LG: ['le théorème de Lagrange sur les groupes', 'limiter les ordres possibles des sous-groupes et des éléments d\'un groupe fini'],
            CL: ['le théorème de Cauchy-Lipschitz', 'obtenir l\'unicité de la solution d\'une équation différentielle par un point donné'], HE: ['le théorème de Heine', 'obtenir la continuité uniforme sur un compact'], BA: ['le théorème des bornes atteintes', 'montrer qu\'une fonction continue sur un compact a un minimum et un maximum'],
            IL: ['le théorème d\'inversion locale', 'inverser une application de classe $\\mathcal{C}^1$ près d\'un point'], FI: ['le théorème des fonctions implicites', 'exprimer localement une variable en fonction des autres le long d\'une équation'], BT: ['l\'inégalité de Bienaymé-Tchebychev', 'majorer la probabilité d\'un écart à la moyenne à l\'aide de la variance'],
            TL: ['le théorème central limite', 'obtenir la loi limite d\'une somme centrée et réduite'], SA: ['le critère des séries alternées', 'démontrer une convergence qui n\'est pas absolue'], RO: ['le théorème de Rolle', 'trouver un zéro de la dérivée entre deux points où la fonction prend la même valeur'], CS: ['l\'inégalité de Cauchy-Schwarz', 'majorer un produit scalaire par un produit de normes'] };
          const k = R(2, 7), p = pick([3, 5, 7, 11, 13, 17, 19]), m = pick([3, 5, 7, 9]), [g, h] = pick([[4, 9], [5, 8], [7, 12], [9, 10], [3, 14]]), q = R(2, 4);
          const F = pick([r`e^{-x}\cos\frac{x}{n}`, r`\frac{\arctan(nx)}{1 + x^2}`, r`\frac{e^{-x/n}}{1 + x^2}`, r`\frac{n\sin(x/n)}{x(1 + x^2)}`]);
          const C = {
            3: [
              ['TVI', `Montrer que tout polynôme réel de degré $${m}$ a au moins une racine réelle.`, ['RO', 'PF', 'BA'], r`Le polynôme prend des valeurs de signes opposés en $-\infty$ et en $+\infty$, et il est continu.`],
              ['IAF', `Montrer que $|\\sin(${k}x) - \\sin(${k}y)| \\leq ${k}|x - y|$ pour tous réels $x$ et $y$.`, ['TVI', 'HE', 'BA'], `La dérivée de $x \\mapsto \\sin(${k}x)$ est majorée en valeur absolue par $${k}$.`],
              ['RO', `Soit $P \\in \\mathbb{R}[X]$ de degré $${k + 1}$, avec $${k + 1}$ racines réelles distinctes. Montrer que $P'$ a $${k}$ racines réelles distinctes.`, ['BZ', 'HE', 'CS'], r`Entre deux racines consécutives de $P$, la dérivée s'annule.`],
              ['BA', `Soit $f : \\mathbb{R}^{${q}} \\to \\mathbb{R}$ continue, qui tend vers $+\\infty$ quand $\\|x\\| \\to +\\infty$. Montrer que $f$ a un minimum.`, ['HE', 'PF', 'TVI'], r`On se ramène à une boule fermée, compacte, hors de laquelle $f$ dépasse $f(0)$.`],
              ['RG', `Soit $u : \\mathbb{R}^{${k + 1}} \\to \\mathbb{R}^{${k}}$ linéaire. Montrer qu'il existe $x \\neq 0$ tel que $u(x) = 0$.`, ['CH', 'SP', 'LN'], `Le rang est au plus $${k}$, donc le noyau est de dimension au moins $1$.`],
              ['LN', `Soit $u$ un endomorphisme d'un espace vectoriel $E$ tel que $(u - \\mathrm{id}) \\circ (u - ${k}\\,\\mathrm{id}) = 0$. Montrer que $E = \\operatorname{Ker}(u - \\mathrm{id}) \\oplus \\operatorname{Ker}(u - ${k}\\,\\mathrm{id})$.`, ['RG', 'CH', 'SP'], `Les polynômes $X - 1$ et $X - ${k}$ sont premiers entre eux, et leur produit annule $u$.`],
              ['BZ', `Dans un groupe de neutre $e$, un élément $x$ vérifie $x^{${g}} = e$ et $x^{${h}} = e$. Montrer que $x = e$.`, ['CS', 'CH', 'RG'], `Il existe des entiers $u$ et $v$ tels que $${g}u + ${h}v = 1$, donc $x = (x^{${g}})^u(x^{${h}})^v = e$.`],
              ['LG', `Montrer qu'un groupe d'ordre $${p}$ n'a pas d'autre sous-groupe que lui-même et $\\{e\\}$.`, ['BZ', 'RG', 'CH'], `L'ordre d'un sous-groupe divise $${p}$, qui est premier.`],
              ['SA', `Montrer que la série $\\displaystyle\\sum_{n \\geq 1}\\frac{(-1)^n}{\\sqrt[${k}]{n}}$ converge.`, ['CS', 'IAF', 'CD'], r`Le terme général change de signe à chaque rang, et sa valeur absolue décroît vers $0$. La convergence n'est pas absolue.`],
              ['CS', `Montrer que $\\left(\\displaystyle\\int_0^{${k}} f\\right)^2 \\leq ${k}\\displaystyle\\int_0^{${k}} f^2$ pour toute fonction $f$ continue sur $[0 ; ${k}]$.`, ['IAF', 'HE', 'CD'], r`On l'applique à $f$ et à la fonction constante égale à $1$.`],
              ['BT', `$S_n$ est le nombre de succès en $n$ essais indépendants, chacun de probabilité $\\frac{1}{${k}}$. Montrer que $\\mathbb{P}\\left(\\left|\\frac{S_n}{n} - \\frac{1}{${k}}\\right| \\geq \\varepsilon\\right) \\leq \\frac{1}{4n\\varepsilon^2}$ pour tout $n \\geq 1$.`, ['TL', 'CD', 'IAF'], r`La variance de $\frac{S_n}{n}$ est majorée par $\frac{1}{4n}$. La majoration vaut pour chaque $n$ : un résultat limite ne suffirait pas.`]
            ],
            4: [
              ['CD', r`Calculer la limite, quand $n \to +\infty$, de $\displaystyle\int_0^{+\infty} ${F}\,\mathrm{d}x$.`, ['HE', 'IAF', 'BA'], r`On cherche une fonction intégrable, indépendante de $n$, qui majore l'intégrande.`],
              ['PF', `Montrer que l'équation $x = \\frac{\\cos x}{${k}}$ a une unique solution réelle, limite de toute suite définie par $u_{n+1} = \\frac{\\cos u_n}{${k}}$, quel que soit $u_0$.`, ['TVI', 'RO', 'BA'], `L'application $x \\mapsto \\frac{\\cos x}{${k}}$ est contractante sur $\\mathbb{R}$, qui est complet. Le résultat fournit aussi la convergence des itérées.`],
              ['SP', `Soit $S$ une matrice symétrique réelle telle que $S^{${m}} = I_n$. Montrer que $S = I_n$.`, ['CH', 'RG', 'BZ'], `$S$ est semblable à une matrice diagonale réelle, dont les coefficients vérifient $\\lambda^{${m}} = 1$, donc $\\lambda = 1$.`],
              ['CH', r`Montrer que l'inverse d'une matrice inversible $A \in \mathcal{M}_{${k}}(\mathbb{R})$ est un polynôme en $A$, de degré au plus $${k - 1}$.`, ['SP', 'RG', 'IL'], r`On isole $I_n$ dans la relation donnée par le polynôme caractéristique, dont le terme constant est non nul.`],
              ['CL', `Soit $y$ une solution sur $\\mathbb{R}$ de $y' = y(y - ${k})$, telle que $y(0) = 0$. Montrer que $y$ est nulle.`, ['TVI', 'RO', 'HE'], r`La fonction nulle est solution et passe par le même point : l'unicité conclut.`],
              ['HE', `Soit $f$ continue sur $[0 ; ${k}]$. Montrer que $f$ est limite uniforme de fonctions en escalier.`, ['TVI', 'RO', 'CS'], r`La continuité uniforme donne un pas de subdivision qui convient en tout point du segment.`],
              ['IL', `Montrer que toute matrice de $\\mathcal{M}_n(\\mathbb{R})$ assez proche de $I_n$ s'écrit $M^{${k}}$, avec $M \\in \\mathcal{M}_n(\\mathbb{R})$.`, ['CH', 'BA', 'RG'], `L'application $M \\mapsto M^{${k}}$ est de classe $\\mathcal{C}^1$, et sa différentielle en $I_n$ est $H \\mapsto ${k}H$, inversible.`],
              ['FI', `Montrer qu'au voisinage du point $(0, 1)$, la courbe d'équation $y^3 + ${k}xy + x^2 = 1$ est le graphe d'une fonction $y = \\varphi(x)$ de classe $\\mathcal{C}^1$.`, ['TVI', 'CL', 'BA'], r`La dérivée partielle par rapport à $y$ vaut $3$ au point $(0, 1)$ : elle est non nulle.`],
              ['TL', `$S_n$ est le nombre de succès en $n$ essais indépendants, de probabilité $\\frac{1}{2}$. Trouver la limite de $\\mathbb{P}\\left(S_n \\leq \\frac{n}{2} + \\frac{${k}\\sqrt{n}}{2}\\right)$.`, ['BT', 'CD', 'BA'], `L'écart type de $S_n$ est $\\frac{\\sqrt n}{2}$ : la limite est $\\Phi(${k})$, où $\\Phi$ est la fonction de répartition normale. Une majoration ne donnerait pas la limite.`]
            ]
          };
          const [bon, cas, faux, why] = pick(C[t]), N = (x) => `On utilise ${D[x][0]}`;
          return choix(id, t, {
            titre: 'Choisir le théorème qui conclut', skill: 'Choisir un théorème adapté à la question',
            enonce: `${cas}\n\nParmi ces résultats, lequel est l'argument principal d'une rédaction courte ?`,
            bon: N(bon), faux: faux.map((x) => [N(x), `Ce résultat sert à ${D[x][1]}. Est-ce bien ce que demande la question ?`]),
            h1: r`Qu'est-ce qui est demandé : une existence, une unicité, une majoration, une limite, une dimension ?`, h2: r`Écrivez la conclusion de chaque théorème proposé, puis gardez celui dont la conclusion ressemble à la question.`,
            sol: `Argument principal : ${D[bon][0]}. ${why}`
          });
        },

        /** Première ligne fausse d'une rédaction, ou aucune */
        faille() {
          // Chaque ligne : [juste, version fausse, raison]
          const B = [
            { l: [3], s: r`Soit $A \in \mathcal{M}_3(\mathbb{R})$ telle que $A^3 = A$.`, L: [[r`Le polynôme $X^3 - X$ annule $A$.`], [r`Il est scindé à racines simples, donc $A$ est diagonalisable.`, r`Il est scindé à racines simples, donc $A$ a trois valeurs propres distinctes.`, r`un polynôme annulateur peut avoir des racines qui ne sont pas valeurs propres : prendre $A = I_3$`], [r`Les valeurs propres de $A$ appartiennent à $\{-1 ; 0 ; 1\}$.`, r`L'ensemble des valeurs propres de $A$ est exactement $\{-1 ; 0 ; 1\}$.`, r`la matrice nulle vérifie l'hypothèse et n'a que la valeur propre $0$`], [r`La trace de $A$ est un entier compris entre $-3$ et $3$.`, r`La trace de $A$ est nulle.`, r`la trace de $I_3$ vaut $3$`], [r`La matrice $A^2$ est celle d'un projecteur.`, r`La matrice $A^2$ est égale à $I_3$.`, r`on ne peut simplifier par $A$ que si elle est inversible`]] },
            { l: [3], s: r`Soit $G$ un groupe fini d'ordre pair, de neutre $e$.`, L: [[r`On regroupe chaque élément $x$ avec $x^{-1}$ : les éléments tels que $x \neq x^{-1}$ sont en nombre pair.`], [r`Le nombre de solutions de $x^2 = e$ dans $G$ est donc pair.`, r`Le nombre de solutions de $x^2 = e$ dans $G$ est donc impair.`, r`pair moins pair donne un nombre pair`], [r`Comme $e$ est l'une d'elles, il y a au moins deux solutions.`, r`Comme $e$ est l'une d'elles, il y a exactement deux solutions.`, r`dans $(\mathbb{Z}/2\mathbb{Z})^2$, les quatre éléments conviennent`], [r`Le groupe $G$ contient donc un élément d'ordre $2$.`, r`Le groupe $G$ contient donc un élément d'ordre $4$.`, r`$\mathbb{Z}/2\mathbb{Z}$ n'en a pas`], [r`Cet élément engendre un sous-groupe d'ordre $2$ de $G$.`, r`Cet élément engendre un sous-groupe distingué d'ordre $2$ de $G$.`, r`dans $\mathfrak{S}_3$, le sous-groupe engendré par une transposition n'est pas distingué`]] },
            { l: [3, 4], s: r`On pose $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$ pour tout $n \in \mathbb{N}$.`, L: [[r`La fonction $f : x \mapsto \sqrt{2 + x}$ est croissante sur $[0 ; 2]$, et $f([0 ; 2]) \subset [0 ; 2]$.`, r`La fonction $f : x \mapsto \sqrt{2 + x}$ est croissante sur $[0 ; 2]$, et $f([0 ; 2]) = [0 ; 2]$.`, r`l'image du segment est $[\sqrt2 ; 2]$`], [r`Comme $u_1 = \sqrt3 \geq u_0$, une récurrence montre que $(u_n)$ est croissante.`, r`Comme $f$ est croissante, la suite $(u_n)$ est croissante.`, r`la croissance de $f$ ne suffit pas, il faut comparer $u_0$ et $u_1$ : avec $u_0 = 3$, la suite serait décroissante`], [r`Elle est majorée par $2$, donc elle converge.`, r`Elle est majorée par $\sqrt3$, donc elle converge.`, r`$u_2 = \sqrt{2 + \sqrt3}$ dépasse $\sqrt3$`], [r`Sa limite $\ell$ vérifie $\ell^2 = \ell + 2$ et $\ell \geq 0$, donc $\ell = 2$.`, r`Sa limite $\ell$ vérifie $\ell^2 = \ell + 2$, donc $\ell = -1$ ou $\ell = 2$, et l'on ne peut pas trancher.`, r`tous les termes sont positifs, ce qui écarte $-1$`], [r`Comme $f'(2) = \frac14$, on a $2 - u_{n+1} \sim \frac14(2 - u_n)$.`, r`Comme $f'(2) = \frac12$, on a $2 - u_{n+1} \sim \frac12(2 - u_n)$.`, r`$f'(x) = \frac{1}{2\sqrt{2 + x}}$ vaut $\frac14$ en $2$`]] },
            { l: [3], s: r`$X$ et $Y$ sont deux variables indépendantes de loi uniforme sur $[0 ; 1]$. On note $M$ la plus grande des deux et $m$ la plus petite.`, L: [[r`Pour $t \in [0 ; 1]$, $\mathbb{P}(M \leq t) = t^2$.`, r`Pour $t \in [0 ; 1]$, $\mathbb{P}(M \leq t) = 2t - t^2$.`, r`c'est la fonction de répartition de $m$ ; dire que $M \leq t$, c'est dire que $X \leq t$ et $Y \leq t$`], [r`La variable $M$ a pour densité $t \mapsto 2t$ sur $[0 ; 1]$.`, r`La variable $M$ a pour densité $t \mapsto t^2$ sur $[0 ; 1]$.`, r`la densité est la dérivée de la fonction de répartition`], [r`Son espérance est $\frac23$.`, r`Son espérance est $\frac12$.`, r`$\int_0^1 2t^2\,\mathrm{d}t = \frac23$`], [r`Comme $M + m = X + Y$, l'espérance de $m$ est $\frac13$.`, r`Comme $m$ a la même loi que $1 - X$, l'espérance de $m$ est $\frac12$.`, r`$1 - X$ est uniforme, et $m$ ne l'est pas ; en revanche $M + m = X + Y$`], [r`Les variables $M$ et $m$ ne sont pas indépendantes, car $m \leq M$.`, r`Les variables $M$ et $m$ sont indépendantes, comme $X$ et $Y$.`, r`$\mathbb{P}\left(m > \frac12 \text{ et } M \leq \frac12\right) = 0$, alors que les deux probabilités sont non nulles`]] },
            { l: [3, 4], s: r`Soit $n$ un entier et $p$ un nombre premier **impair** qui divise $n^2 + 1$.`, L: [[r`On a $n^2 \equiv -1 \pmod p$, donc $n^4 \equiv 1 \pmod p$.`, r`On a $n^2 \equiv 1 \pmod p$, donc $n^4 \equiv 1 \pmod p$.`, r`$p$ divise $n^2 + 1$, donc $n^2 \equiv -1 \pmod p$`], [r`Comme $-1 \not\equiv 1 \pmod p$, la classe de $n$ est d'ordre $4$ dans $(\mathbb{Z}/p\mathbb{Z})^*$.`, r`Comme $n^4 \equiv 1 \pmod p$, cela suffit pour dire que la classe de $n$ est d'ordre $4$.`, r`il faut aussi que $n^2 \not\equiv 1$ : la classe de $1$ vérifie $1^4 = 1$ et elle est d'ordre $1$`], [r`D'après le théorème de Lagrange, $4$ divise $p - 1$.`, r`D'après le théorème de Lagrange, $4$ divise $p$.`, r`le groupe des inversibles a $p - 1$ éléments`], [r`Donc $p \equiv 1 \pmod 4$.`, r`Donc $p \equiv 3 \pmod 4$.`, r`$4$ divise $p - 1$`], [r`En particulier, aucun entier de la forme $n^2 + 1$ n'est divisible par $7$.`, r`En particulier, aucun entier de la forme $n^2 + 1$ n'est divisible par $5$.`, r`$5 = 2^2 + 1$, et $5 \equiv 1 \pmod 4$`]] },
            { l: [4], s: r`On étudie la série de terme général $u_n = \dfrac{(-1)^n}{\sqrt n + (-1)^n}$, pour $n \geq 2$.`, L: [[r`On écrit $u_n = \frac{(-1)^n}{\sqrt n} \times \left(1 + \frac{(-1)^n}{\sqrt n}\right)^{-1}$.`], [r`Donc $u_n = \frac{(-1)^n}{\sqrt n} - \frac1n + O\left(\frac{1}{n^{3/2}}\right)$.`, r`Donc $u_n = \frac{(-1)^n}{\sqrt n} + \frac1n + O\left(\frac{1}{n^{3/2}}\right)$.`, r`$(1 + h)^{-1} = 1 - h + O(h^2)$, et $(-1)^n \times (-1)^n = 1$`], [r`La série de terme général $\frac{(-1)^n}{\sqrt n}$ converge, d'après le critère des séries alternées.`, r`La série de terme général $\frac{(-1)^n}{\sqrt n}$ converge absolument.`, r`la série de terme général $\frac{1}{\sqrt n}$ diverge`], [r`Le reste $O\left(\frac{1}{n^{3/2}}\right)$ est le terme général d'une série absolument convergente.`, r`Le reste $O\left(\frac{1}{n^{3/2}}\right)$ peut être le terme général d'une série divergente.`, r`la série de terme général $\frac{1}{n^{3/2}}$ converge, donc la comparaison conclut`], [r`Comme la série harmonique diverge, la série $\sum u_n$ diverge.`, r`Comme $u_n \sim \frac{(-1)^n}{\sqrt n}$, la série $\sum u_n$ converge.`, r`la comparaison par équivalents demande un signe constant ; ici, le terme en $\frac1n$ impose la divergence`]] },
            { l: [4], s: r`On pose $f(x, y) = \dfrac{x^2y}{x^2 + y^2}$ et $f(0, 0) = 0$.`, L: [[r`On a $|f(x, y)| \leq |y|$, donc $f$ est continue en $(0, 0)$.`, r`On a $|f(x, y)| \leq x^2$, donc $f$ est continue en $(0, 0)$.`, r`en $\left(\frac{1}{10}, \frac{1}{10}\right)$, $f$ vaut $\frac{1}{20}$, plus que $\frac{1}{100}$`], [r`Les deux dérivées partielles de $f$ en $(0, 0)$ existent et sont nulles.`, r`Les dérivées partielles de $f$ en $(0, 0)$ n'existent pas.`, r`$f$ est nulle sur les deux axes, donc ses dérivées partielles y existent et valent $0$`], [r`Si $f$ était différentiable en $(0, 0)$, sa différentielle y serait donc nulle.`, r`Ces dérivées partielles existent, donc $f$ est différentiable en $(0, 0)$, de différentielle nulle.`, r`il faudrait par exemple que les dérivées partielles soient continues en $(0, 0)$`], [r`Pour $h > 0$, le quotient $\frac{f(h, h)}{\|(h, h)\|}$ est constant et non nul (norme euclidienne).`, r`Pour $h > 0$, le quotient $\frac{f(h, h)}{\|(h, h)\|}$ tend vers $0$ avec $h$ (norme euclidienne).`, r`il vaut $\frac{h/2}{h\sqrt2} = \frac{1}{2\sqrt2}$`], [r`Donc $f$ n'est pas différentiable en $(0, 0)$.`, r`Donc $f$ n'est pas continue en $(0, 0)$.`, r`la première ligne démontre la continuité`]] },
            { l: [4], s: r`On étudie $\displaystyle\int_0^{+\infty}\frac{\sin t}{t}\,\mathrm{d}t$.`, L: [[r`La fonction $t \mapsto \frac{\sin t}{t}$ se prolonge par continuité en $0$.`, r`La fonction $t \mapsto \frac{\sin t}{t}$ n'est pas bornée au voisinage de $0$.`, r`elle tend vers $1$ en $0$`], [r`Pour $X \geq 1$, $\int_1^X\frac{\sin t}{t}\,\mathrm{d}t = \cos 1 - \frac{\cos X}{X} - \int_1^X\frac{\cos t}{t^2}\,\mathrm{d}t$.`, r`Pour $X \geq 1$, $\int_1^X\frac{\sin t}{t}\,\mathrm{d}t = \cos 1 - \frac{\cos X}{X} + \int_1^X\frac{\cos t}{t^2}\,\mathrm{d}t$.`, r`une primitive de $\sin$ est $-\cos$ et la dérivée de $\frac1t$ est $-\frac{1}{t^2}$ : le produit des deux est $\frac{\cos t}{t^2}$, et l'intégration par parties retranche son intégrale`], [r`La fonction $t \mapsto \frac{\cos t}{t^2}$ est intégrable sur $[1 ; +\infty[$, car $\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t^2}$.`, r`La fonction $t \mapsto \frac{\cos t}{t^2}$ est intégrable sur $[1 ; +\infty[$, car $\left|\frac{\cos t}{t^2}\right| \leq \frac{1}{t}$, qui est intégrable.`, r`$t \mapsto \frac1t$ n'est pas intégrable sur $[1 ; +\infty[$`], [r`L'intégrale étudiée converge donc.`, r`L'intégrale étudiée converge donc absolument.`, r`l'intégration par parties a donné une limite, pas l'intégrabilité de $\left|\frac{\sin t}{t}\right|$`], [r`Comme $\frac{|\sin t|}{t} \geq \frac{\sin^2 t}{t} = \frac{1 - \cos 2t}{2t}$, elle ne converge pas absolument.`, r`Comme $\frac{|\sin t|}{t} \leq \frac1t$, elle ne converge pas absolument.`, r`une majoration par une fonction non intégrable ne permet pas de conclure à la divergence`]] }
          ].filter((x) => x.l.includes(t));
          const P = pick(B), rangs = P.L.map((x, i) => i).filter((i) => P.L[i][1]);
          const j = Math.random() < 0.14 ? -1 : pick(rangs), n = P.L.length;
          const q = saisie(id, t, {
            titre: 'Première ligne fausse d\'une rédaction', skill: 'Relire une preuve pour y trouver une faille', v: j + 1, consigne: 'Écrire le numéro de la première ligne fausse, ou 0 si tout est juste.',
            enonce: `${P.s} Une copie écrit :\n\n${P.L.map((x, i) => `**Ligne ${i + 1}.** ${i === j ? x[1] : x[0]}`).join('\n\n')}\n\nQuelle est la première ligne fausse ? Une ligne est fausse si son affirmation ou sa justification l'est.`,
            fautes: [],
            h1: r`Pour chaque ligne, demandez-vous quel théorème la justifie, et testez-la sur l'exemple le plus simple.`, h2: r`Séparez, dans chaque ligne, ce qui est affirmé de la raison donnée : les deux doivent être exacts.`,
            sol: j < 0 ? `Toutes les lignes sont justes : la réponse est $0$. Chacune s'appuie sur la précédente ou sur un résultat du cours.` : `La première ligne fausse est la ligne $${j + 1}$ : ${P.L[j][2]}. On pouvait écrire : « ${P.L[j][0]} »`
          });
          q.fautes = [...Array(n + 1).keys()].filter((i) => i !== j + 1).map((i) => ({ a: String(i), m: i === 0 ? r`Toutes les lignes ne se justifient pas : testez chacune sur un cas simple.` : r`Cette ligne se justifie, ou une autre avant elle est déjà fausse. Reprenez la rédaction depuis le début, en nommant l'argument de chaque ligne.` }));
          return q;
        },

        /** Limite d'intégrales : la limite simple ne suffit pas toujours */
        integrale() {
          const a = pick([-4, -3, -2, 1, 2, 3, 4, 5]), b = cherche(() => R(-5, 6), (x) => x !== 0 && x !== -a), c = R(1, 4), k = R(2, 5), A = R(2, 5);
          const F = [
            () => [r`\int_0^1 n\,x^n\left(${lin([[a, ''], [b, xp(c)]])}\right)\mathrm{d}x`, Q(a + b), r`La masse de $n\,x^n$ se concentre en $1$, et $\int_0^1 n\,x^n\,\mathrm{d}x \to 1$ : la limite est la valeur en $1$ de $x \mapsto ${lin([[a, ''], [b, xp(c)]])}$.`, [[0, r`Pour $x < 1$, l'intégrande tend vers $0$, mais aucune fonction intégrable ne le domine : calculez l'intégrale.`], [Q(a * (c + 1) + b, c + 1), r`C'est l'intégrale du facteur qui ne dépend pas de $n$ : où se concentre $n\,x^n$ ?`], [a, r`C'est la valeur en $0$ du facteur qui ne dépend pas de $n$ : près de quel point $n\,x^n$ est-il grand ?`]]],
            () => [r`\int_0^1 n^2x^n(1 - x)\left(${lin([[a, ''], [b, xp(c)]])}\right)\mathrm{d}x`, Q(a + b), r`On a $\int_0^1 n^2x^n(1 - x)\,\mathrm{d}x = \frac{n^2}{(n+1)(n+2)} \to 1$, et cette masse se concentre en $1$ : la limite est la valeur en $1$ du dernier facteur.`, [[0, r`L'intégrande tend vers $0$ en tout point, mais son maximum explose : l'échange n'est pas permis.`], [Q(a * (c + 1) + b, c + 1), r`C'est l'intégrale du dernier facteur : où se concentre la masse de $n^2x^n(1 - x)$ ?`]]],
            () => [r`\int_0^{${A}} \frac{${lin([[2 * a, 'x'], [b, '']])}}{1 + x^n}\,\mathrm{d}x`, Q(a + b), r`L'intégrande tend vers $${lin([[2 * a, 'x'], [b, '']])}$ pour $x < 1$ et vers $0$ pour $x > 1$. Il est dominé par une constante sur le segment : la limite est $\int_0^1 (${lin([[2 * a, 'x'], [b, '']])})\,\mathrm{d}x$.`, [[Q(a * A * A + b * A), r`La limite simple n'est pas la même avant et après $1$.`], [0, r`Pour $x < 1$, $x^n$ tend vers $0$ : que devient alors le quotient ?`], [Q(2 * a + 2 * b, 4), r`En $x = 1$ seulement, le quotient garde un facteur $\frac12$ : un point ne change pas l'intégrale.`]]],
            () => [r`\int_0^n \left(1 - \frac{x}{n}\right)^n${xp(c + 1)}\,\mathrm{d}x`, Q(fact(c + 1)), r`On prolonge par $0$ au-delà de $n$ : comme $\ln(1 - u) \leq -u$, l'intégrande est dominé par $e^{-x}x^{${c + 1}}$, et tend vers cette fonction. La limite est $\int_0^{+\infty}x^{${c + 1}}e^{-x}\,\mathrm{d}x = ${c + 1}!$.`, [[Q(fact(c + 2)), r`Attention au décalage : $\int_0^{+\infty}x^me^{-x}\,\mathrm{d}x = m!$, à vérifier pour $m = 0$ et $m = 1$.`], [Q(fact(c)), r`Attention au décalage : $\int_0^{+\infty}x^me^{-x}\,\mathrm{d}x = m!$, à vérifier pour $m = 0$ et $m = 1$.`], [0, r`Quelle est la limite de $\left(1 - \frac{x}{n}\right)^n$ quand $x$ est fixé ?`]]],
            () => [r`\int_0^1 ${k}n\ln\left(1 + \frac{${xp(c)}}{n}\right)\mathrm{d}x`, Q(k, c + 1), r`On a $n\ln\left(1 + \frac{${xp(c)}}{n}\right) \to ${xp(c)}$, et $0 \leq n\ln\left(1 + \frac{${xp(c)}}{n}\right) \leq ${xp(c)}$. L'échange est justifié : la limite est $\int_0^1 ${k}${xp(c)}\,\mathrm{d}x$.`, [[0, r`Le logarithme tend vers $0$, mais il est multiplié par $n$ : quel est son équivalent ?`], [k, r`Reste à intégrer la limite simple : c'est une fonction de $x$, pas une constante.`]]]
          ];
          const [I, v, why, fautes] = pick(F)();
          return saisie(id, t, {
            titre: 'Limite d\'une suite d\'intégrales', skill: 'Justifier un échange de limite et d\'intégrale', v, fautes,
            enonce: r`Quelle est la limite, quand $n \to +\infty$, de $$${I}\ ?$$ Avant de conclure par la limite simple, demandez-vous si l'échange est justifié.`,
            h1: r`Déterminez la limite simple de l'intégrande, puis cherchez une fonction intégrable, indépendante de $n$, qui le domine.`, h2: r`Si aucune domination n'existe, repérez l'endroit où la masse se concentre et calculez l'intégrale de la partie qui dépend de $n$.`,
            sol: `${why} On obtient $${v.tex}$.`
          });
        }
      };
      const byTier = {
        1: ['negation', 'relation', 'hypothese', 'portee', 'rang', 'implication'],
        2: ['negation', 'relation', 'hypothese', 'implication', 'majoration', 'limite', 'portee', 'ordre'],
        3: ['hypothese', 'majoration', 'limite', 'ordre', 'theoreme', 'faille'],
        4: ['theoreme', 'ordre', 'faille', 'integrale']
      };
      return fam[pick(byTier[t])]();
    },

    /** Oral : questions de jury, contre-exemples, développements */
    'agreg-27'(t, id) {
      const parts = (n, max = n) => (n === 0 ? [[]] : [...Array(Math.min(n, max)).keys()].flatMap((i) => parts(n - i - 1, i + 1).map((p) => [i + 1, ...p])));
      const ppcm = (l) => l.reduce((x, y) => U.lcm(x, y), 1);
      const fam = {
        /** Plus grand ordre d'un élément */
        ordreMax() {
          const kind = pick(['S', 'A', 'P', 'P', 'M']);
          if (kind === 'S' || kind === 'A') {
            const n = kind === 'S' ? pick([4, 6, 7, 8, 9, 10, 11, 12]) : R(4, 11);
            const L = parts(n).filter((p) => kind === 'S' || p.filter((x) => x % 2 === 0).length % 2 === 0).map((p) => [ppcm(p), p]).sort((x, y) => y[0] - x[0] || x[1].length - y[1].length);
            const [v, p] = L[0], G = kind === 'S' ? r`symétrique $\mathfrak{S}_{${n}}$` : r`alterné $\mathfrak{A}_{${n}}$`, sup = kind === 'A' ? Math.max(...parts(n).map(ppcm)) : null;
            return saisie(id, t, {
              titre: 'Plus grand ordre dans un groupe', skill: 'Calculer l\'ordre d\'un élément', entier: true, v,
              enonce: `Le jury demande : « Quel est le plus grand ordre d'un élément du groupe ${G} ? »`,
              fautes: [[sup, r`Cette permutation est-elle paire ? Un cycle de longueur $\ell$ a pour signature $(-1)^{\ell - 1}$.`], [n, r`Un cycle n'est pas la seule possibilité : que donne un produit de cycles à supports disjoints ?`], [fact(n), r`C'est le nombre d'éléments du groupe symétrique : l'ordre d'un élément est bien plus petit.`], [n - 1, r`Comparez toutes les décompositions possibles en cycles à supports disjoints, sans oublier celles qui n'ont qu'un cycle.`]],
              h1: r`L'ordre d'une permutation est le PPCM des longueurs de ses cycles à supports disjoints.`, h2: `Parcourez les partitions de $${n}$${kind === 'A' ? ' qui correspondent à des permutations paires (un nombre pair de cycles de longueur paire)' : ''} et cherchez le plus grand PPCM.`,
              sol: `L'ordre est le PPCM des longueurs des cycles, dont la somme est $${n}$ (points fixes compris).${kind === 'A' ? ' La permutation doit être paire.' : ''} Le plus grand PPCM est $${v}$, obtenu avec ${p.filter((x) => x > 1).length > 1 ? 'des cycles de longueurs' : 'un cycle de longueur'} $${p.filter((x) => x > 1).join('$, $')}$.`
            });
          }
          const [a, b, c] = cherche(() => [R(4, 24), R(4, 24), kind === 'M' ? R(3, 15) : 1], ([x, y, w]) => U.gcd(x, y) > 1 && ppcm([x, y, w]) < x * y * w);
          const l = [a, b, c].filter((x) => x > 1), v = ppcm(l);
          return saisie(id, t, {
            titre: 'Plus grand ordre dans un groupe', skill: 'Calculer l\'ordre d\'un élément', entier: true, v,
            enonce: `Le jury demande : « Quel est le plus grand ordre d'un élément du groupe $${l.map((x) => r`\mathbb{Z}/${x}\mathbb{Z}`).join(r` \times `)}$ ? »`,
            fautes: [[a * b * c, r`C'est le nombre d'éléments du groupe. Il n'est atteint que si le groupe est cyclique : est-ce le cas ?`], [Math.max(...l), r`Un couple peut avoir un ordre plus grand que chacune de ses coordonnées.`], [l.reduce((x, y) => U.gcd(x, y)), r`Le PGCD mesure ce qui empêche le groupe d'être cyclique. Quel entier annule toutes les coordonnées ?`], [sum(l), r`Les ordres ne s'additionnent pas : cherchez le plus petit entier qui annule toutes les coordonnées.`]],
            h1: r`Quel est l'ordre d'un élément d'un produit direct, en fonction des ordres de ses coordonnées ?`, h2: r`C'est le PPCM de ces ordres. Il est maximal pour l'élément dont toutes les coordonnées sont égales à $\bar 1$.`,
            sol: `L'ordre d'un élément est le PPCM des ordres de ses coordonnées. Il divise donc $\\operatorname{ppcm}(${l.join(' ; ')}) = ${v}$, et l'élément $(${l.map(() => r`\bar 1`).join(' ; ')})$ a exactement cet ordre.`
          });
        },

        /** Dimension d'un espace de matrices, d'endomorphismes ou de polynômes */
        dimension() {
          const n = R(3, 7), p = R(1, n - 1), q = R(2, 4), m = R(4, 9);
          const N2 = n * n;
          const E = t === 1 ? [
            [r`l'espace des matrices symétriques de $\mathcal{M}_{${n}}(\mathbb{R})$`, (n * (n + 1)) / 2, r`On choisit librement les coefficients de la diagonale et ceux placés au-dessus : $${n} + \frac{${n} \times ${n - 1}}{2}$.`, [(n * (n - 1)) / 2, N2]],
            [r`l'espace des matrices antisymétriques de $\mathcal{M}_{${n + 2}}(\mathbb{R})$`, ((n + 2) * (n + 1)) / 2, r`La diagonale est nulle, et les coefficients placés au-dessus sont libres : $\frac{${n + 2} \times ${n + 1}}{2}$.`, [((n + 2) * (n + 3)) / 2, (n + 2) ** 2]],
            [r`l'espace des matrices de trace nulle de $\mathcal{M}_{${n}}(\mathbb{R})$`, N2 - 1, r`C'est le noyau de la trace, forme linéaire non nulle : un hyperplan de $\mathcal{M}_{${n}}(\mathbb{R})$.`, [N2, N2 - n]],
            [r`l'espace des matrices triangulaires supérieures de $\mathcal{M}_{${n}}(\mathbb{R})$ de trace nulle`, (n * (n + 1)) / 2 - 1, r`Les matrices triangulaires supérieures forment un espace de dimension $\frac{${n} \times ${n + 1}}{2}$, et la trace y est une forme linéaire non nulle.`, [(n * (n + 1)) / 2, (n * (n - 1)) / 2]],
            [`l'espace des polynômes $P \\in \\mathbb{R}_{${m}}[X]$ divisibles par $(X - 1)^{${q}}$`, m + 1 - q, `Ces polynômes s'écrivent $(X - 1)^{${q}}Q$, avec $\\deg Q \\leq ${m - q}$.`, [m - q, m + 1]],
            [`l'espace des polynômes $P \\in \\mathbb{R}_{${m}}[X]$ pairs`, Math.floor(m / 2) + 1, `Une base est formée des $X^{2k}$, avec $0 \\leq 2k \\leq ${m}$.`, [Math.floor(m / 2), m + 1]]
          ] : [
            [`l'espace des matrices $M \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ telles que $AM = 0$, où $A \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ est de rang $${p}$`, n * (n - p), `Chaque colonne de $M$ est dans $\\operatorname{Ker} A$, de dimension $${n - p}$ : il y a $${n}$ colonnes.`, [n * p, n - p, N2 - p]],
            [`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $u(F) \\subset F$, où $F$ est un sous-espace de dimension $${p}$`, N2 - p * (n - p), `Dans une base adaptée à $F$, la matrice est triangulaire par blocs : un bloc de taille $${n - p} \\times ${p}$ est nul.`, [N2 - p, p * p, p * (n - p)]],
            [`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $F \\subset \\operatorname{Ker} u$, où $F$ est un sous-espace de dimension $${p}$`, n * (n - p), `On choisit librement les images des $${n - p}$ vecteurs qui complètent une base de $F$ en une base de $E$.`, [n * p, N2 - p, n - p]],
            [`l'espace des endomorphismes $u$ d'un espace $E$ de dimension $${n}$ tels que $\\operatorname{Im} u \\subset F$, où $F$ est un sous-espace de dimension $${p}$`, n * p, `C'est l'espace des applications linéaires de $E$ dans $F$.`, [p * p, n * (n - p), p]],
            [`l'espace des formes quadratiques sur $\\mathbb{R}^{${n}}$ qui s'annulent en un vecteur $e$ non nul fixé`, (n * (n + 1)) / 2 - 1, `L'espace des formes quadratiques est de dimension $\\frac{${n} \\times ${n + 1}}{2}$, et $q \\mapsto q(e)$ y est une forme linéaire non nulle.`, [(n * (n + 1)) / 2, (n * (n - 1)) / 2]],
            [`l'espace des matrices de $\\mathcal{M}_{${n}}(\\mathbb{R})$ dont la somme de chaque ligne est nulle`, N2 - n, `Chaque ligne vérifie une équation linéaire non nulle, et les $${n}$ lignes sont indépendantes les unes des autres.`, [N2 - 1, N2 - 2 * n]]
          ];
          const [e, v, why, fx] = pick(E);
          return saisie(id, t, {
            titre: 'Dimension, question courte', skill: 'Calculer une dimension', entier: true, v, enonce: `Le jury demande : « Quelle est la dimension de ${e} ? »`,
            fautes: fx.map((x, i) => [x, i === 0 ? r`Refaites le décompte sur le plus petit cas possible, où l'on peut écrire une base à la main.` : r`Comptez les coefficients que l'on choisit librement, puis les relations qui les lient.`]),
            h1: r`Écrivez un élément quelconque de cet espace : quels coefficients choisit-on librement ?`, h2: r`On peut aussi voir l'espace comme un noyau, et compter les équations indépendantes.`, sol: `${why} La dimension est $${v}$.`
          });
        },

        /** Rayon de convergence */
        rayon() {
          const a = R(2, 7), b = cherche(() => R(1, 6), (x) => x < a && !(a === 3 && x === 1)), k = R(1, 4), d = cherche(() => R(2, 7), (x) => U.gcd(x, a) === 1);
          const F = t === 1 ? [
            () => [`\\left(${a} + ${b === 1 ? '' : `${b} \\times `}(-1)^n\\right)^nx^n`, Q(1, a + b), `La suite des racines $n$-ièmes des coefficients prend les valeurs $${a + b}$ et $${a - b}$ : la plus grande impose le rayon.`, [[Q(1, a - b), r`Quand les coefficients ont deux comportements, c'est le plus gros qui fait diverger la série.`], [Q(1, a), r`Le terme alterné ne disparaît pas à la limite : regardez à part les indices pairs et les indices impairs.`], [a + b, r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`]]],
            () => [`\\left(${a}^n + ${d}^n\\right)x^n`, Q(1, Math.max(a, d)), `Le coefficient est équivalent à $${Math.max(a, d)}^n$.`, [[Q(1, Math.min(a, d)), r`Une somme de deux séries entières de rayons différents a pour rayon le plus petit des deux.`], [Q(1, a + d), r`La somme de deux puissances $n$-ièmes n'est pas la puissance $n$-ième de la somme.`], [Math.max(a, d), r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`]]],
            () => [`\\frac{${xp(k, 'n')}\\,${a}^n}{${d}^n}x^n`, Q(d, a), `Le facteur $${xp(k, 'n')}$ ne change pas le rayon : il reste $\\left(\\frac{${a}}{${d}}\\right)^n$.`, [[Q(a, d), r`Appliquez la règle de d'Alembert au terme général entier : pour quels $x$ la limite du quotient est-elle inférieure à $1$ ?`], [Q(d, a * k), r`Une puissance de $n$ ne change pas un rayon de convergence.`], [1, r`Le facteur géométrique, lui, change le rayon.`]]],
            () => [`\\frac{${a}^n(n! + ${k})}{n!}x^n`, Q(1, a), `Le coefficient vaut $${a}^n\\left(1 + \\frac{${k}}{n!}\\right)$, équivalent à $${a}^n$.`, [[a, r`Un coefficient de l'ordre de $c^n$ donne un rayon égal à l'inverse de $c$.`], [1, r`Simplifiez le coefficient par $n!$ : que reste-t-il ?`]]]
          ] : [
            () => [`\\frac{1}{${a}^n}\\binom{2n}{n}x^n`, Q(a, 4), `Le quotient $\\binom{2n+2}{n+1} \\big/ \\binom{2n}{n} = \\frac{2(2n+1)}{n+1}$ tend vers $4$.`, [[Q(a, 2), r`Écrivez le quotient de deux coefficients consécutifs : $\frac{(2n+2)(2n+1)}{(n+1)^2}$.`], [Q(4, a), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [a, r`Le coefficient binomial $\binom{2n}{n}$ croît lui aussi de façon géométrique.`]]],
            () => [`\\frac{(3n)!}{${a}^n\\,(n!)^3}x^n`, Q(a, 27), `Le quotient de deux coefficients consécutifs est $\\frac{(3n+3)(3n+2)(3n+1)}{${a}(n+1)^3}$, de limite $\\frac{27}{${a}}$.`, [[Q(27, a), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [Q(a, 3), r`$(3n+3)!$ contient trois facteurs de plus que $(3n)!$, et non un seul.`], [Q(a, 9), r`Chacun des trois facteurs nouveaux de $(3n+3)!$ est équivalent à $3n$.`]]],
            () => [`\\frac{n!\\,(2n)!}{(3n)!}\\,${a}^nx^n`, Q(27, 4 * a), `Le quotient de deux coefficients consécutifs est $\\frac{${a}(n+1)(2n+2)(2n+1)}{(3n+3)(3n+2)(3n+1)}$, de limite $\\frac{${4 * a}}{27}$.`, [[Q(4 * a, 27), r`La série converge quand le quotient de deux termes consécutifs, $|x|$ compris, a une limite inférieure à $1$ : écrivez cette condition.`], [Q(27, 2 * a), r`$(2n+2)!$ contient deux facteurs de plus que $(2n)!$, chacun équivalent à $2n$.`]]],
            () => [`\\left(\\frac{${a * a}}{${d * d}}\\right)^nx^{2n}`, Q(d, a), `La série converge si et seulement si $\\frac{${a * a}}{${d * d}}x^2 < 1$ : la variable apparaît au carré.`, [[Q(d * d, a * a), r`La série est en $x^{2n}$ : on a trouvé une condition sur $x^2$, pas encore sur $x$.`], [Q(a, d), r`Isolez $|x|$ dans la condition de convergence.`]]],
            () => [`\\left(\\sum_{k=0}^n ${a}^k\\,${d}^{n-k}\\right)x^n`, Q(1, Math.max(a, d)), `C'est le produit de Cauchy des séries $\\sum ${a}^nx^n$ et $\\sum ${d}^nx^n$ ; le coefficient vaut $${Math.abs(a - d) === 1 ? `${Math.max(a, d)}^{n+1} - ${Math.min(a, d)}^{n+1}` : `\\frac{${Math.max(a, d)}^{n+1} - ${Math.min(a, d)}^{n+1}}{${Math.abs(a - d)}}`}$, équivalent à une constante fois $${Math.max(a, d)}^n$.`, [[Q(1, Math.min(a, d)), r`Un produit de Cauchy converge au moins sur le plus petit des deux disques ; au-delà, le coefficient explicite tranche.`], [Q(1, a * d), r`Calculez la somme géométrique pour obtenir le coefficient.`], [Q(1, a + d), r`Le coefficient n'est pas la puissance $n$-ième d'une somme : aucun coefficient binomial n'y figure.`]]]
          ];
          const [e, v, why, fautes] = pick(F)();
          return saisie(id, t, {
            titre: 'Rayon de convergence au tableau', skill: 'Calculer un rayon de convergence', v, fautes, enonce: `Le jury écrit au tableau la série entière $$\\sum ${e}$$ et demande son rayon de convergence.`,
            h1: r`Quel est l'ordre de grandeur géométrique du coefficient ? Une puissance de $n$ ne compte pas.`, h2: r`Règle de d'Alembert si le quotient de deux termes consécutifs a une limite ; sinon, étudiez pour quels $x$ le terme général est borné.`,
            sol: `${why} Le rayon est $${v.tex}$.`
          });
        },

        /** x^a sin(1/x^b) : régularité en 0 (palier 2), classe exacte (palier 3) */
        oscillante() {
          const g = pick([r`\sin`, r`\cos`]), b = R(1, 4), kind = pick(['disc', 'cont', 'der', 'C1']);
          const c = pick([1, 2, 3, 5]);
          const f = (a) => `${c === 1 ? '' : c}${a === 0 ? '' : xp(a)}${c === 1 && a === 0 ? '' : r`\,`}${g}\\left(\\frac{1}{${xp(b)}}\\right)`;
          if (t === 2) {
            const a = kind === 'disc' ? 0 : kind === 'cont' ? 1 : kind === 'der' ? R(2, b + 1) : b + 1 + R(1, 3);
            const O = { disc: 'Elle n\'est pas continue en $0$', cont: 'Elle est continue en $0$, mais pas dérivable en $0$', der: 'Elle est dérivable sur $\\mathbb{R}$, mais sa dérivée n\'est pas continue en $0$', C1: 'Elle est de classe $\\mathcal{C}^1$ sur $\\mathbb{R}$' };
            const M = { disc: r`Encadrez $|f(x)|$ : tend-il vers $0$ avec $x$ ?`, cont: r`Étudiez la limite du taux d'accroissement $\frac{f(x)}{x}$ en $0$.`, der: r`Écrivez $f'(x)$ pour $x \neq 0$ et cherchez sa limite en $0$, terme par terme.`, C1: r`Trois questions dans l'ordre : $f$ est-elle continue en $0$ ? dérivable en $0$ ? sa dérivée est-elle continue en $0$ ?` };
            return choix(id, t, {
              titre: 'Régularité d\'une fonction oscillante', skill: 'Étudier la régularité en un point',
              enonce: `Le jury demande : « On pose $f(x) = ${f(a)}$ pour $x \\neq 0$, et $f(0) = 0$. Quelle est la régularité de $f$ ? »`, bon: O[kind], faux: Object.keys(O).filter((x) => x !== kind).map((x) => [O[x], M[x]]),
              h1: r`Le facteur trigonométrique est borné et n'a pas de limite en $0$. Que fait la puissance de $x$ devant lui ?`, h2: `Pour $x \\neq 0$, dériver fait apparaître un facteur $\\frac{1}{${xp(b + 1)}}$. Comparez-le à la puissance de $x$.`,
              sol: `$f$ est continue en $0$ si et seulement si l'exposant de $x$ devant le facteur trigonométrique est strictement positif ; il vaut ici $${a}$. Elle est dérivable en $0$ si et seulement s'il dépasse $1$ (taux d'accroissement). Dans $f'(x)$, le terme dominant est le produit d'une fonction bornée sans limite en $0$ et d'une puissance de $x$ d'exposant $${a - b - 1}$ : $f'$ est continue en $0$ si et seulement si cet exposant est strictement positif, c'est-à-dire si l'exposant de départ dépasse $${b + 1}$. ${O[kind]}.`
            });
          }
          const k = R(0, 4), a = k * (b + 1) + R(1, b + 1);
          return saisie(id, t, {
            titre: 'Classe d\'une fonction oscillante', skill: 'Étudier la régularité en un point', entier: true, v: k,
            enonce: `Le jury demande : « On pose $f(x) = ${f(a)}$ pour $x \\neq 0$, et $f(0) = 0$. Quel est le plus grand entier $k \\geq 0$ tel que $f$ soit de classe $\\mathcal{C}^k$ sur $\\mathbb{R}$ ? »`,
            fautes: [[a - 1, `Chaque dérivation ne fait pas perdre un seul degré : le facteur trigonométrique, dérivé, apporte $\\frac{1}{${xp(b + 1)}}$.`], [Math.ceil(a / b) - 1, r`Quand on dérive le facteur trigonométrique, l'exposant baisse d'un cran de plus que celui de la fraction intérieure.`], [k + 1, r`Votre dernière dérivée a-t-elle vraiment une limite en $0$ ? Regardez l'exposant de $x$ qui reste devant le terme oscillant.`], [a, r`C'est l'exposant de départ : combien en perd-on à chaque dérivation ?`]],
            h1: r`Pour $x \neq 0$, dérivez une fois : quelle est la plus petite puissance de $x$ devant un terme oscillant ?`, h2: `À chaque dérivation, cet exposant baisse de $${b + 1}$. La dérivée est continue en $0$ tant qu'il reste strictement positif.`,
            sol: `À chaque dérivation, le terme dominant perd $${b + 1}$ degrés : dans $f^{(k)}(x)$, il est, à une constante près, $x^{${a} - ${b + 1}k}$ fois une fonction bornée sans limite en $0$. La fonction est de classe $\\mathcal{C}^k$ si et seulement si $${a} - ${b + 1}k > 0$. Le plus grand entier possible est $k = ${k}$.`
          });
        },

        /** Équations dans Z/nZ */
        congruences() {
          const n = t === 1 ? cherche(() => R(8, 60), (x) => [2, 3, 5, 7].some((p) => x % p === 0)) : pick([24, 30, 36, 40, 42, 45, 48, 56, 60, 63, 66, 70, 72, 75, 80, 84, 90, 96, 100, 108, 110, 112, 120, 126, 130, 132, 140, 144, 150, 165, 168, 180]);
          const a = R(2, n - 1), g = U.gcd(a, n), fac = []; let m = n;
          for (let p = 2; m > 1; p++) if (m % p === 0) { let e = 0; while (m % p === 0) { m /= p; e++; } fac.push([p, e]); }
          const K = t === 1 ? ['lin', 'lin', 'inv', 'idem'] : ['carre', 'idem', 'nil', 'lin2', 'carre', 'nil'];
          const decomp = `$${n} = ${fac.map(([p, e]) => (e === 1 ? p : `${p}^{${e}}`)).join(r` \times `)}$`;
          const F = {
            lin: () => [`$${a}x = \\bar 0$`, g, `$${a}x \\equiv 0 \\pmod{${n}}$ équivaut à : $x$ est multiple de $${n / g}$, car $\\operatorname{pgcd}(${a} ; ${n}) = ${g}$. Il y a $${g}$ classes possibles.`, [[1, r`Dans un anneau non intègre, un produit peut être nul sans qu'aucun facteur le soit.`], [n / g, r`C'est le plus petit multiple utile : combien de fois tient-il dans un tour ?`], [n, r`Toutes les classes ne conviennent pas : essayez $x = \bar 1$.`]]],
            inv: () => { const v = fac.reduce((x, [p, e]) => x * p ** (e - 1) * (p - 1), 1); return [`$xy = \\bar 1$ pour au moins un $y$ de l'anneau`, v, `Ces $x$ sont les éléments inversibles, c'est-à-dire les classes des entiers premiers avec $${n}$ : il y en a $\\varphi(${n}) = ${v}$.`, [[n - 1, r`Toutes les classes non nulles ne sont inversibles que si l'anneau est un corps.`], [n - v, r`C'est le nombre d'éléments non inversibles.`], [n - 1 - v, r`C'est le nombre de diviseurs de zéro non nuls.`]]]; },
            idem: () => [`$x^2 = x$`, 2 ** fac.length, `Dans chaque $\\mathbb{Z}/p^k\\mathbb{Z}$, $x(x - 1) = 0$ impose $x = 0$ ou $x = 1$, car $x$ et $x - 1$ sont premiers entre eux. Comme ${decomp}, le théorème chinois donne $2^{${fac.length}}$ solutions.`, [[2, r`$\bar 0$ et $\bar 1$ conviennent, mais d'autres peuvent apparaître quand l'anneau n'est pas intègre.`], [fac.length, r`Les choix faits modulo chaque puissance de nombre premier se multiplient, ils ne s'ajoutent pas.`], [2 * fac.length, r`Les choix faits modulo chaque puissance de nombre premier se multiplient, ils ne s'ajoutent pas.`]]],
            carre: () => { const v = fac.reduce((x, [p, e]) => x * (p === 2 ? (e === 1 ? 1 : e === 2 ? 2 : 4) : 2), 1); return [`$x^2 = \\bar 1$`, v, `Comme ${decomp}, on compte les solutions modulo chaque facteur, puis on multiplie (théorème chinois). Modulo une puissance d'un nombre premier impair, il y en a $2$ ; modulo $2$, une seule ; modulo $4$, deux ; modulo $2^k$ avec $k \\geq 3$, quatre.`, [[2, r`$\bar 1$ et $-\bar 1$ conviennent, mais un polynôme de degré $2$ peut avoir plus de deux racines dans un anneau non intègre.`], [2 ** fac.length, r`Attention au facteur $2$ : modulo $2$, $4$ ou $8$, le nombre de solutions n'est pas toujours $2$.`], [2 * fac.length, r`Les choix faits modulo chaque facteur se multiplient.`]]]; },
            nil: () => { const v = fac.reduce((x, [p, e]) => x * p ** Math.floor(e / 2), 1); return [`$x^2 = \\bar 0$`, v, `Comme ${decomp}, $x^2$ est nul si et seulement si $x$ est multiple de $${fac.map(([p, e]) => (Math.ceil(e / 2) === 1 ? p : `${p}^{${Math.ceil(e / 2)}}`)).join(r` \times `)} = ${n / v}$ : cela fait $${v}$ classes.`, [[0, r`$x = \bar 0$ convient toujours.`], [n / v, r`C'est le plus petit entier dont le carré est nul : combien de multiples a-t-il modulo $n$ ?`], [2, r`Regardez les exposants dans la décomposition de l'entier $n$ en facteurs premiers.`]]]; },
            lin2: () => { const b = pick([...Array(n).keys()].filter((x) => x % g === 0 || Math.random() < 0.06)), v = b % g === 0 ? g : 0; return [`$${a}x = \\overline{${b}}$`, v, v ? `$\\operatorname{pgcd}(${a} ; ${n}) = ${g}$ divise $${b}$ : il y a des solutions, et deux d'entre elles diffèrent d'un multiple de $${n / g}$. Cela fait $${g}$ classes.` : `$\\operatorname{pgcd}(${a} ; ${n}) = ${g}$ ne divise pas $${b}$ : il n'y a aucune solution.`, [[1, r`Le coefficient de $x$ est-il inversible ? Sinon, la solution, quand elle existe, n'est pas unique.`], [n / g, r`C'est l'écart entre deux solutions consécutives, pas leur nombre.`], [0, r`Le PGCD du coefficient et du module divise-t-il le second membre ?`]]]; }
          };
          const draw = () => F[pick(K)]();
          let [e, v, why, fautes] = draw();
          for (let i = 0; i < 6 && v === 1; i++) [e, v, why, fautes] = draw();
          return saisie(id, t, {
            titre: 'Compter dans un anneau de congruences', skill: 'Dénombrer dans un anneau non intègre', entier: true, v, fautes,
            enonce: `Le jury demande : « Combien d'éléments $x$ de l'anneau $\\mathbb{Z}/${n}\\mathbb{Z}$ vérifient ${e} ? »`,
            h1: r`L'anneau n'est pas forcément intègre : ne simplifiez pas, et traduisez l'égalité par une divisibilité.`, h2: `Utilisez la décomposition ${decomp}.`, sol: why
          });
        },

        /** Quels exemples réfutent une affirmation ? { l: paliers, s: affirmation, o: [[exemple, raison], …] qui réfutent, n: [[exemple, raison], …] qui ne réfutent pas } */
        contreExemple() {
          const M = (rows) => `$${mat(rows)}$`, D2 = r`$x \mapsto `;
          const [m, u, v, w] = cherche(() => { const n = R(6, 15), a = R(2, n - 1), b = R(1, n - 1); return [n, a, b, R(1, n - 1)]; }, ([n, a, b, c]) => b < c && (a * b - a * c) % n === 0);
          const [m2, u2, v2, w2] = cherche(() => { const n = R(6, 15), a = R(2, n - 1), b = R(1, n - 1); return [n, a, b, R(1, n - 1)]; }, ([n, a, b, c]) => b < c && (a * b - a * c) % n === 0 && n !== m);
          const non = () => { const [n, a, b, c] = cherche(() => [R(6, 15), R(2, 9), R(1, 9), R(1, 9)], ([N, x, y, z]) => x < N && y < z && z < N && (x * y - x * z) % N !== 0); return [`$n = ${n}$, $(a, b, c) = (${a}, ${b}, ${c})$`, `$${a} \\times ${b} = ${a * b}$ et $${a} \\times ${c} = ${a * c}$ ne sont pas congrus modulo $${n}$, donc l'hypothèse $ab = ac$ n'est pas vérifiée`]; };
          const B = [
            { l: [1], s: r`Toute fonction continue et bornée sur $\mathbb{R}$ a un maximum.`, o: [[r`$x \mapsto \arctan x$`, r`elle est bornée, de borne supérieure $\frac{\pi}{2}$, jamais atteinte`], [r`$x \mapsto -\frac{1}{1 + x^2}$`, r`sa borne supérieure est $0$, jamais atteinte`]], n: [[r`$x \mapsto \cos x$`, r`elle atteint son maximum $1$ en $0$`], [r`$x \mapsto \frac{1}{1 + x^2}$`, r`elle atteint son maximum $1$ en $0$`], [r`$x \mapsto x^2$`, r`elle n'est pas bornée, donc l'hypothèse n'est pas vérifiée`]] },
            { l: [1], s: r`Si $f : \mathbb{R} \to \mathbb{R}$ est dérivable et si $f'(0) = 0$, alors $f$ a un extremum local en $0$.`, o: [[r`$x \mapsto x^3$`, r`sa dérivée est nulle en $0$, et elle est strictement croissante`], [r`$x \mapsto x - \sin x$`, r`sa dérivée $1 - \cos x$ est positive et nulle en $0$ : la fonction est strictement croissante`]], n: [[r`$x \mapsto x^4$`, r`elle a un minimum en $0$`], [r`$x \mapsto |x|$`, r`elle n'est pas dérivable en $0$`], [r`$x \mapsto \cos x$`, r`elle a un maximum en $0$`]] },
            { l: [1], s: r`Si la suite $(u_{2n})$ converge, alors la suite $(u_n)$ converge.`, o: [[r`$u_n = (-1)^n$`, r`$u_{2n} = 1$, et la suite diverge`], [r`$u_n = \sin\frac{n\pi}{2}$`, r`$u_{2n} = 0$, et $u_{4n+1} = 1$ : la suite diverge`]], n: [[r`$u_n = \frac{(-1)^n}{n + 1}$`, r`la suite converge vers $0$`], [r`$u_n = n(-1)^n$`, r`$u_{2n} = 2n$ diverge, donc l'hypothèse n'est pas vérifiée`], [r`$u_n = \cos(2n\pi)$`, r`la suite est constante, égale à $1$`]] },
            { l: [1], s: r`Si $u_n \to 0$, alors la série $\sum u_n$ converge.`, o: [[r`$u_n = \frac{1}{\sqrt n}$`, r`c'est une série de Riemann divergente, et $u_n \to 0$`], [r`$u_n = \ln\left(1 + \frac1n\right)$`, r`$u_n \to 0$, et les sommes partielles valent $\ln(n + 1)$`]], n: [[r`$u_n = \frac{1}{n^2}$`, r`la série converge`], [r`$u_n = \frac{(-1)^n}{n}$`, r`la série converge, d'après le critère des séries alternées`], [r`$u_n = 1 + \frac1n$`, r`$u_n \to 1$, donc l'hypothèse n'est pas vérifiée`]] },
            { l: [1, 2], s: r`Toute matrice de $\mathcal{M}_2(\mathbb{R})$ est trigonalisable dans $\mathcal{M}_2(\mathbb{R})$.`, o: [[M([[0, -1], [1, 0]]), r`son polynôme caractéristique $X^2 + 1$ n'a pas de racine réelle`], [M([[1, -2], [1, -1]]), r`son polynôme caractéristique $X^2 + 1$ n'a pas de racine réelle`]], n: [[M([[0, 1], [0, 0]]), r`elle est déjà triangulaire`], [M([[1, 1], [1, 1]]), r`elle est symétrique réelle, donc diagonalisable`], [M([[0, 4], [1, 0]]), r`elle a deux valeurs propres réelles, $2$ et $-2$`]] },
            { l: [1, 2], s: r`Toute matrice inversible de $\mathcal{M}_2(\mathbb{C})$ est diagonalisable.`, o: [[M([[1, 1], [0, 1]]), r`sa seule valeur propre est $1$, et elle n'est pas égale à $I_2$`], [M([[3, -1], [1, 1]]), r`sa seule valeur propre est $2$, et elle n'est pas égale à $2I_2$`]], n: [[M([[0, 1], [0, 0]]), r`elle n'est pas inversible, donc l'hypothèse n'est pas vérifiée`], [M([[0, -1], [1, 0]]), r`elle a deux valeurs propres complexes distinctes, $i$ et $-i$`], [M([[1, 0], [0, 2]]), r`elle est diagonale`]] },
            { l: [1], s: r`Tout groupe d'ordre $8$ est abélien.`, o: [[r`le groupe des isométries du carré`, r`il a $8$ éléments, et une rotation d'un quart de tour ne commute pas avec une réflexion`], [r`le groupe des quaternions $\{\pm 1, \pm i, \pm j, \pm k\}$`, r`il a $8$ éléments, et $ij = k$, $ji = -k$`]], n: [[r`$\mathbb{Z}/8\mathbb{Z}$`, r`il est abélien`], [r`$(\mathbb{Z}/2\mathbb{Z})^3$`, r`il est abélien`], [r`$\mathfrak{S}_3$`, r`il n'est pas abélien, mais il a $6$ éléments`]] },
            { l: [1, 2], s: r`Tout groupe abélien fini est cyclique.`, o: [[r`$(\mathbb{Z}/2\mathbb{Z})^2$`, r`il a $4$ éléments, et aucun d'ordre $4$`], [r`$\mathbb{Z}/6\mathbb{Z} \times \mathbb{Z}/4\mathbb{Z}$`, r`il a $24$ éléments, et l'ordre de chacun divise $12$`]], n: [[r`$\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$`, r`il est cyclique, d'après le théorème chinois`], [r`$\mathfrak{S}_3$`, r`il n'est pas abélien, donc l'hypothèse n'est pas vérifiée`], [r`le groupe des racines sixièmes de l'unité dans $\mathbb{C}$`, r`il est engendré par $e^{i\pi/3}$`]] },
            { l: [1, 2], s: r`Dans $\mathbb{Z}/n\mathbb{Z}$, si $\bar a \neq \bar 0$ et $\bar a\,\bar b = \bar a\,\bar c$, alors $\bar b = \bar c$.`, o: [[`$n = ${m}$, $(a, b, c) = (${u}, ${v}, ${w})$`, `$${m}$ divise $${u} \\times ${w - v} = ${u * (w - v)}$, sans que $b$ et $c$ soient congrus`], [`$n = ${m2}$, $(a, b, c) = (${u2}, ${v2}, ${w2})$`, `$${m2}$ divise $${u2} \\times ${w2 - v2} = ${u2 * (w2 - v2)}$, sans que $b$ et $c$ soient congrus`]], n: [non(), non(), non()] },
            { l: [1], s: r`La réunion de deux sous-espaces vectoriels de $\mathbb{R}^2$ est un sous-espace vectoriel.`, o: [[r`$\operatorname{Vect}(1, 0)$ et $\operatorname{Vect}(0, 1)$`, r`la réunion contient $(1, 0)$ et $(0, 1)$, mais pas leur somme`], [r`$\operatorname{Vect}(1, 1)$ et $\operatorname{Vect}(1, -1)$`, r`la réunion contient $(1, 1)$ et $(1, -1)$, mais pas leur somme $(2, 0)$`]], n: [[r`$\{0\}$ et $\operatorname{Vect}(1, 1)$`, r`la réunion est $\operatorname{Vect}(1, 1)$`], [r`$\operatorname{Vect}(1, 2)$ et $\operatorname{Vect}(2, 4)$`, r`ces deux droites sont confondues`], [r`$\operatorname{Vect}(1, 0)$ et $\mathbb{R}^2$`, r`la réunion est $\mathbb{R}^2$`]] },
            { l: [1, 2], s: r`Une partie de $\mathbb{R}$ qui n'est pas ouverte est fermée.`, o: [[r`$[0 ; 1[$`, r`elle n'est ni ouverte (en $0$) ni fermée (en $1$)`], [r`$\mathbb{Q}$`, r`elle n'est ni ouverte ni fermée : $\mathbb{Q}$ et son complémentaire sont denses`]], n: [[r`$]0 ; 1[$`, r`elle est ouverte, donc l'hypothèse n'est pas vérifiée`], [r`$[0 ; 1]$`, r`elle est fermée`], [r`$\mathbb{Z}$`, r`elle est fermée`]] },
            { l: [2, 3], s: r`Si $f$ est dérivable sur $[1 ; +\infty[$ et tend vers $0$ en $+\infty$, alors $f'$ tend vers $0$ en $+\infty$.`, o: [[r`$x \mapsto \frac{\sin(x^2)}{x}$`, r`$f'(x) = 2\cos(x^2) - \frac{\sin(x^2)}{x^2}$ n'a pas de limite`], [r`$x \mapsto e^{-x}\sin(e^{2x})$`, r`$f'(x) = 2e^{x}\cos(e^{2x}) - e^{-x}\sin(e^{2x})$ n'est même pas bornée`]], n: [[r`$x \mapsto \frac{\sin x}{x}$`, r`sa dérivée tend vers $0$`], [r`$x \mapsto e^{-x}$`, r`sa dérivée tend vers $0$`], [r`$x \mapsto \sin x$`, r`elle ne tend pas vers $0$, donc l'hypothèse n'est pas vérifiée`]] },
            { l: [3, 4], s: r`Si $f : [0 ; +\infty[ \to \mathbb{R}$ est continue, positive et intégrable, alors $f$ est bornée.`, o: [[r`des triangles de hauteur $n$ et de base $\frac{1}{n^3}$, centrés en chaque entier $n \geq 1$, et $f = 0$ ailleurs`, r`les aires $\frac{1}{2n^2}$ ont une somme finie, et $f(n) = n$`], [r`$x \mapsto \frac{x}{1 + x^6\sin^2x}$`, r`$f(k\pi) = k\pi$, et l'aire autour de $k\pi$ est de l'ordre de $\frac{1}{k^2}$`]], n: [[r`$x \mapsto e^{-x}$`, r`elle est bornée par $1$`], [r`$x \mapsto \frac{x^2}{1 + x^2}$`, r`elle n'est pas intégrable, et elle est bornée`], [r`$x \mapsto xe^{-x}$`, r`elle est intégrable, et bornée par $\frac1e$`]] },
            { l: [2, 3], s: r`Sur $[0 ; 1]$, la limite simple d'une suite de fonctions continues est continue.`, o: [[r`$f_n(x) = x^n$`, r`la limite vaut $0$ sur $[0 ; 1[$ et $1$ en $1$`], [r`$f_n(x) = \frac{1}{1 + nx}$`, r`la limite vaut $1$ en $0$ et $0$ ailleurs`]], n: [[r`$f_n(x) = \frac{x}{n}$`, r`la limite est nulle, donc continue`], [r`$f_n(x) = x^n(1 - x)$`, r`la limite est nulle, donc continue`], [r`$f_n(x) = \left(1 + \frac{x}{n}\right)^n$`, r`la limite est $e^x$, continue`]] },
            { l: [3, 4], s: r`Sur $[0 ; 1]$, si $f_n \to f$ uniformément et si toutes ces fonctions sont dérivables, alors $f_n' \to f'$ simplement.`, o: [[r`$f_n(x) = \frac{\sin(nx)}{n}$`, r`$f_n \to 0$ uniformément, et $f_n'(0) = 1$`], [r`$f_n(x) = \frac{x^n}{n}$`, r`$f_n \to 0$ uniformément, et $f_n'(1) = 1$`]], n: [[r`$f_n(x) = \frac{x}{n}$`, r`$f_n' = \frac1n$ tend vers $0$`], [r`$f_n(x) = \frac{e^{-x}}{n}$`, r`$f_n'$ tend vers $0$`], [r`$f_n(x) = x^n$`, r`la convergence n'est pas uniforme, donc l'hypothèse n'est pas vérifiée`]] },
            { l: [2, 3, 4], s: r`Si $A$ et $B$ sont deux matrices diagonalisables de $\mathcal{M}_2(\mathbb{R})$, alors $A + B$ est diagonalisable.`, o: [[`$A = ${mat([[1, 1], [0, 0]])}$ et $B = ${mat([[-1, 0], [0, 0]])}$`, r`$A$ et $B$ sont diagonalisables, et leur somme est nilpotente non nulle`], [`$A = ${mat([[2, 1], [0, 1]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`$A$ et $B$ sont diagonalisables ; leur somme a $2$ pour seule valeur propre, sans être égale à $2I_2$`]], n: [[`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`la somme est $I_2$`], [`$A = ${mat([[1, 1], [0, 1]])}$ et $B = ${mat([[1, 0], [0, 1]])}$`, r`$A$ n'est pas diagonalisable, donc l'hypothèse n'est pas vérifiée`], [`$A = ${mat([[0, 1], [1, 0]])}$ et $B = ${mat([[1, 0], [0, -1]])}$`, r`la somme est symétrique réelle, donc diagonalisable`]] },
            { l: [2, 3], s: r`Une matrice de $\mathcal{M}_3(\mathbb{R})$ de trace nulle et de déterminant nul est nilpotente.`, o: [[r`$\operatorname{diag}(1, -1, 0)$`, r`elle a des valeurs propres non nulles`], [`$${mat([[0, 1, 0], [1, 0, 0], [0, 0, 0]])}$`, r`ses valeurs propres sont $1$, $-1$ et $0$`]], n: [[r`$\operatorname{diag}(1, 1, 0)$`, r`sa trace vaut $2$, donc l'hypothèse n'est pas vérifiée`], [r`$\operatorname{diag}(1, 1, -2)$`, r`son déterminant vaut $-2$, donc l'hypothèse n'est pas vérifiée`], [`$${mat([[0, 1, 0], [0, 0, 1], [0, 0, 0]])}$`, r`elle est nilpotente`]] },
            { l: [2, 3], s: r`Pour $A$ et $B$ dans $\mathcal{M}_2(\mathbb{R})$, si $AB = 0$, alors $BA = 0$.`, o: [[`$A = ${mat([[0, 1], [0, 0]])}$ et $B = ${mat([[1, 0], [0, 0]])}$`, r`$AB = 0$, et $BA = A$ n'est pas nulle`], [`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [1, 0]])}$`, r`$AB = 0$, et $BA = B$ n'est pas nulle`]], n: [[`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 0], [0, 1]])}$`, r`les deux produits sont nuls`], [`$A = ${mat([[0, 1], [0, 0]])}$ et $B = ${mat([[0, 2], [0, 0]])}$`, r`les deux produits sont nuls`], [`$A = ${mat([[1, 0], [0, 0]])}$ et $B = ${mat([[0, 1], [0, 0]])}$`, r`$AB = B$ n'est pas nulle, donc l'hypothèse n'est pas vérifiée`]] },
            { l: [3, 4], s: r`Deux matrices de $\mathcal{M}_2(\mathbb{R})$ qui ont le même polynôme caractéristique sont semblables.`, o: [[`$${mat([[1, 0], [0, 1]])}$ et $${mat([[1, 1], [0, 1]])}$`, r`même polynôme $(X - 1)^2$, mais $I_2$ n'est semblable qu'à elle-même`], [`$${mat([[0, 0], [0, 0]])}$ et $${mat([[0, 1], [0, 0]])}$`, r`même polynôme $X^2$, mais les rangs sont différents`]], n: [[`$${mat([[1, 0], [0, 2]])}$ et $${mat([[2, 0], [0, 1]])}$`, r`elles sont semblables : on échange les vecteurs de la base`], [`$${mat([[1, 0], [0, 2]])}$ et $${mat([[1, 1], [0, 2]])}$`, r`elles ont les deux mêmes valeurs propres distinctes : elles sont semblables`], [`$${mat([[1, 0], [0, 1]])}$ et $${mat([[2, 0], [0, 2]])}$`, r`leurs polynômes caractéristiques sont différents`]] },
            { l: [4], s: r`Si $H$ est distingué dans $K$ et si $K$ est distingué dans $G$, alors $H$ est distingué dans $G$.`, o: [[r`$G = \mathfrak{S}_4$, $K = \{\mathrm{id}, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$ et $H = \{\mathrm{id}, (1\ 2)(3\ 4)\}$`, r`$K$ est distingué et abélien ; un conjugué de $(1\ 2)(3\ 4)$ est $(1\ 3)(2\ 4)$, hors de $H$`], [r`$G$ groupe des isométries du carré, $K$ engendré par les deux réflexions d'axes diagonaux, $H$ engendré par une seule de ces réflexions`, r`$K$ est d'indice $2$ et abélien ; le quart de tour échange les deux diagonales`]], n: [[r`$G = \mathfrak{S}_3$, $K = G$ et $H = \mathfrak{A}_3$`, r`$H$ est distingué dans $G$`], [r`$G = \mathfrak{S}_4$, $K = \mathfrak{A}_4$ et $H = \{\mathrm{id}, (1\ 2)(3\ 4), (1\ 3)(2\ 4), (1\ 4)(2\ 3)\}$`, r`$H$ est stable par conjugaison dans $\mathfrak{S}_4$ : il est distingué`], [r`$G = \mathbb{Z}/8\mathbb{Z}$, $K = 2G$ et $H = 4G$`, r`dans un groupe abélien, tout sous-groupe est distingué`]] },
            { l: [3, 4], s: r`Si $f : \mathbb{R}^2 \to \mathbb{R}$, avec $f(0, 0) = 0$, est continue sur chaque droite passant par l'origine, alors $f$ est continue en $(0, 0)$.`, o: [[r`$f(x, y) = \frac{x^2y}{x^4 + y^2}$ hors de l'origine`, r`la limite est nulle le long de chaque droite, et $f(x, x^2) = \frac12$`], [r`$f(x, y) = \frac{xy^3}{x^2 + y^6}$ hors de l'origine`, r`la limite est nulle le long de chaque droite, et $f(y^3, y) = \frac12$`]], n: [[r`$f(x, y) = \frac{x^2y}{x^2 + y^2}$ hors de l'origine`, r`$|f(x, y)| \leq |y|$ : elle est continue`], [r`$f(x, y) = \frac{xy}{x^2 + y^2}$ hors de l'origine`, r`elle vaut $\frac12$ sur la droite $y = x$, sauf en l'origine, donc l'hypothèse n'est pas vérifiée`], [r`$f(x, y) = \frac{x^3}{x^2 + y^2}$ hors de l'origine`, r`$|f(x, y)| \leq |x|$ : elle est continue`]] },
            { l: [2, 3, 4], s: r`Une fonction continue et bornée sur $]0 ; 1[$ y est uniformément continue.`, o: [[D2 + r`\sin\frac1x$`, r`elle prend les valeurs $1$ et $-1$ en des points aussi proches que l'on veut`], [D2 + r`\cos(\ln x)$`, r`elle n'a pas de limite en $0$ : elle ne se prolonge pas par continuité sur $[0 ; 1]$`]], n: [[D2 + r`\frac1x$`, r`elle n'est pas bornée, donc l'hypothèse n'est pas vérifiée`], [D2 + r`\sqrt x$`, r`elle se prolonge par continuité à $[0 ; 1]$, compact`], [D2 + r`x\sin\frac1x$`, r`elle se prolonge par continuité à $[0 ; 1]$, compact`]] },
            { l: [2, 3, 4], s: r`Si une série entière $\sum a_nx^n$, de rayon $1$, converge en $x = -1$, alors elle converge en $x = 1$.`, o: [[r`$a_n = \frac1n$`, r`en $-1$, série alternée convergente ; en $1$, série harmonique`], [r`$a_n = \frac{1}{\ln n}$ (pour $n \geq 2$)`, r`en $-1$, le critère des séries alternées s'applique ; en $1$, $\frac{1}{\ln n} \geq \frac1n$`]], n: [[r`$a_n = \frac{1}{n^2}$`, r`la série converge aux deux points`], [r`$a_n = \frac{(-1)^n}{n}$`, r`en $-1$, on obtient la série harmonique, donc l'hypothèse n'est pas vérifiée`], [r`$a_n = n$`, r`la série diverge aux deux points`]] },
            { l: [2, 3, 4], s: r`Une variable aléatoire à densité qui a une espérance a aussi une variance.`, o: [[r`densité $\frac{2}{x^3}$ sur $[1 ; +\infty[$`, r`$\mathbb{E}(X) = 2$, et $x^2 \times \frac{2}{x^3} = \frac2x$ n'est pas intégrable`], [r`densité $\frac{3}{2x^{5/2}}$ sur $[1 ; +\infty[$`, r`$\mathbb{E}(X) = 3$, et $x^2 \times \frac{3}{2x^{5/2}} = \frac{3}{2\sqrt x}$ n'est pas intégrable`]], n: [[r`densité $\frac{1}{x^2}$ sur $[1 ; +\infty[$`, r`$\frac1x$ n'est pas intégrable : il n'y a pas d'espérance`], [r`densité $\frac{4}{x^5}$ sur $[1 ; +\infty[$`, r`elle a une espérance et une variance`], [r`densité $e^{-x}$ sur $[0 ; +\infty[$`, r`l'espérance et la variance valent $1$`]] },
            { l: [2, 3], s: r`Deux variables aléatoires bornées de covariance nulle sont indépendantes.`, o: [[r`$X$ uniforme sur $\{-1 ; 0 ; 1\}$ et $Y = X^2$`, r`$\mathbb{E}(XY) = \mathbb{E}(X) = 0$, et $Y$ est une fonction de $X$`], [r`$X = \cos\Theta$ et $Y = \sin\Theta$, avec $\Theta$ uniforme sur $[0 ; 2\pi]$`, r`$\mathbb{E}(XY) = \mathbb{E}(X) = \mathbb{E}(Y) = 0$, et $X^2 + Y^2 = 1$`]], n: [[r`$X$ et $Y$ les résultats de deux dés lancés séparément`, r`elles sont indépendantes`], [r`$X$ uniforme sur $\{-1 ; 1\}$ et $Y = X$`, r`la covariance vaut $1$, donc l'hypothèse n'est pas vérifiée`], [r`$X$ uniforme sur $\{0 ; 1\}$ et $Y = 1 - X$`, r`la covariance vaut $-\frac14$, donc l'hypothèse n'est pas vérifiée`]] }
          ].filter((x) => x.l.includes(t));
          const x = pick(B), k = R(1, 2);
          return Object.assign(window.MathsGenerators._multiQuestion({
            titre: 'Exemples qui réfutent une affirmation', competence: 'Choisir un contre-exemple',
            sujet: `Le jury dit : « ${x.s} » C'est faux. Un contre-exemple vérifie l'hypothèse, mais pas la conclusion.`, question: 'Quels exemples réfutent cette affirmation ?',
            propositions: [...melange(x.o).slice(0, k).map(([e, p]) => ({ t: `${e}.`, v: true, p: `C'est un contre-exemple : ${p}.` })), ...melange(x.n).slice(0, 4 - k).map(([e, p]) => ({ t: `${e}.`, v: false, p: `Ce n'est pas un contre-exemple : ${p}.` }))],
            indice: r`Pour chaque exemple, deux questions : l'hypothèse est-elle vérifiée ? La conclusion est-elle fausse ?`, indice2: r`Éliminez d'abord les exemples qui ne vérifient pas l'hypothèse, puis ceux pour lesquels la conclusion est vraie.`
          }), { chapterId: id, tier: t });
        },

        /** Étapes d'un développement */
        ordreDev() {
          const B = [
            { l: [3, 4], sujet: r`Développement : tout polynôme complexe non constant $P$ a une racine (théorème de d'Alembert-Gauss).`, indice: r`On montre d'abord que $|P|$ atteint un minimum, puis que ce minimum est nul.`, retenir: r`La compacité donne le minimum ; le choix d'une racine $k$-ième donne une direction dans laquelle $|P|$ diminue.`,
              etapes: [r`Comme $|P(z)| \to +\infty$ quand $|z| \to +\infty$, la fonction continue $|P|$ atteint son minimum sur $\mathbb{C}$, en un point $z_0$.`, r`Supposons $P(z_0) \neq 0$ et posons $Q(z) = \frac{P(z_0 + z)}{P(z_0)}$ : alors $|Q| \geq 1 = |Q(0)|$.`, r`On isole le premier terme non constant de $Q$ : $Q(z) = 1 + bz^k + z^{k+1}S(z)$, avec $b \neq 0$, $k \geq 1$ et $S$ polynôme.`, r`On choisit $w$ tel que $bw^k = -1$ : pour $s \in ]0 ; 1[$, $Q(sw) = 1 - s^k + O(s^{k+1})$ quand $s \to 0$.`, r`Pour $s$ assez petit, on a donc $|Q(sw)| < 1$ : contradiction, et $P(z_0) = 0$.`] },
            { l: [2], sujet: r`Développement : le nombre $e = \displaystyle\sum_{k=0}^{+\infty}\frac{1}{k!}$ est irrationnel.`, indice: r`On suppose $e = \frac pq$ et on fabrique un entier strictement compris entre $0$ et $1$.`, retenir: r`Un entier strictement compris entre $0$ et $1$ : c'est la contradiction de la plupart des preuves d'irrationalité.`,
              etapes: [r`Supposons $e = \frac pq$, avec $p, q \in \mathbb{N}^*$, et posons $a = q!\left(e - \sum_{k=0}^q\frac{1}{k!}\right)$.`, r`Ce nombre $a$ est la somme des $\frac{q!}{k!}$ pour $k > q$, tous strictement positifs : donc $a > 0$.`, r`Chaque terme de cette dernière somme vérifie $\frac{q!}{k!} \leq \frac{1}{(q+1)^{k-q}}$ ; en sommant, $a \leq \frac1q$, et l'inégalité est stricte.`, r`Le nombre $a$ appartient donc à $]0 ; 1[$.`, r`Or $q!\,e$ et les $\frac{q!}{k!}$, pour $k \leq q$, sont entiers : $a$ serait un entier de cet intervalle, ce qui est impossible.`] },
            { l: [2, 3], sujet: r`Développement : une application $k$-contractante $f$ ($k < 1$) d'un espace métrique complet non vide $E$ dans lui-même a un unique point fixe.`, indice: r`On majore d'abord la distance de deux termes consécutifs de la suite des itérées.`, retenir: r`La série géométrique donne à la fois la convergence et la vitesse : $d(x_n, a) \leq \frac{k^n}{1 - k}\,d(x_0, x_1)$.`,
              etapes: [r`On choisit $x_0 \in E$ et on pose $x_{n+1} = f(x_n)$. Par récurrence, $d(x_n, x_{n+1}) \leq k^n\,d(x_0, x_1)$.`, r`On somme ces majorations : $d(x_n, x_{n+p}) \leq \frac{k^n}{1 - k}\,d(x_0, x_1)$ pour tout $p \geq 1$.`, r`La suite $(x_n)$ est donc de Cauchy : comme $E$ est complet, elle converge vers un point $a$.`, r`On passe à la limite dans $x_{n+1} = f(x_n)$ : $f$ est continue, donc $f(a) = a$.`, r`Si $b$ est un point fixe, alors $d(a, b) = d(f(a), f(b)) \leq k\,d(a, b)$, donc $b = a$ : le point fixe trouvé est le seul.`] },
            { l: [3, 4], sujet: r`Développement : si un nombre premier $p$ divise l'ordre d'un groupe fini $G$, de neutre $e$, alors $G$ a un élément d'ordre $p$ (théorème de Cauchy).`, indice: r`On fait agir $\mathbb{Z}/p\mathbb{Z}$ sur un ensemble bien choisi, puis on compte modulo $p$.`, retenir: r`L'équation aux classes d'un groupe d'ordre $p$ : le nombre de points fixes est congru au cardinal de l'ensemble.`,
              etapes: [r`Soit $X$ l'ensemble des $p$-uplets d'éléments de $G$ dont le produit est $e$. On choisit librement les $p - 1$ premiers, donc $|X| = |G|^{p-1}$.`, r`Le groupe $\mathbb{Z}/p\mathbb{Z}$ agit sur $X$ par permutation circulaire.`, r`Les orbites de cette action ont $1$ ou $p$ éléments : le nombre $N$ de points fixes vérifie $N \equiv |X| \equiv 0 \pmod p$.`, r`Ces points fixes sont les $p$-uplets constants $(x, \dots, x)$ avec $x^p = e$ : $N$ est donc le nombre de solutions de $x^p = e$.`, r`Comme $x = e$ est solution, ce nombre est au moins $p \geq 2$ : il existe $x \neq e$ tel que $x^p = e$.`] },
            { l: [2, 3, 4], sujet: r`Développement (programme de l'externe) : toute matrice $A \in GL_n(\mathbb{R})$ s'écrit $A = OH$, avec $O$ orthogonale et $H$ symétrique définie positive (existence).`, indice: r`Si $A = OH$, que vaut $A^{\mathsf T}A$ ? Cela dit par où commencer.`, retenir: r`On trouve $H$ en premier, comme racine carrée de $A^{\mathsf T}A$ ; $O$ est alors imposée.`,
              etapes: [r`La matrice $S = A^{\mathsf T}A$ est symétrique définie positive, car $A$ est inversible.`, r`On la diagonalise dans une base orthonormée : $S = PDP^{\mathsf T}$, avec $P$ orthogonale et $D$ diagonale à coefficients strictement positifs.`, r`On remplace chaque coefficient de cette matrice $D$ par sa racine carrée pour obtenir $\Delta$, et on pose $H = P\Delta P^{\mathsf T}$ : alors $H^2 = S$.`, r`La matrice $H$ ainsi construite est symétrique définie positive, donc inversible : on pose $O = AH^{-1}$.`, r`On vérifie que $O^{\mathsf T}O = H^{-1}SH^{-1} = I_n$ : $O$ est orthogonale, et $A = OH$.`] },
            { l: [4], sujet: r`Développement : toute fonction $f$ continue sur $[0 ; 1]$ est limite uniforme de polynômes (théorème de Weierstrass, par les polynômes de Bernstein).`, indice: r`Le polynôme s'écrit comme une espérance ; on découpe ensuite selon l'écart entre $\frac{S_n}{n}$ et $x$.`, retenir: r`La majoration finale ne dépend pas de $x$ : c'est ce qui rend la convergence uniforme.`,
              etapes: [r`Pour $x \in [0 ; 1]$, soit $S_n$ de loi $\mathcal{B}(n, x)$. On pose $B_n(x) = \mathbb{E}\left(f\left(\frac{S_n}{n}\right)\right)$, qui est un polynôme en $x$.`, r`On a $|B_n(x) - f(x)| \leq \mathbb{E}\left|f\left(\frac{S_n}{n}\right) - f(x)\right|$. Soit $\varepsilon > 0$, et $\eta > 0$ donné par la continuité uniforme de $f$.`, r`On découpe cette espérance selon que $\left|\frac{S_n}{n} - x\right|$ dépasse ou non $\eta$ : elle est majorée par $\varepsilon + 2\|f\|_\infty\,\mathbb{P}\left(\left|\frac{S_n}{n} - x\right| > \eta\right)$.`, r`L'inégalité de Bienaymé-Tchebychev majore cette dernière probabilité par $\frac{1}{4n\eta^2}$, indépendant de $x$.`, r`Pour $n$ assez grand, on obtient $|B_n(x) - f(x)| \leq 2\varepsilon$ pour tout $x \in [0 ; 1]$.`] },
            { l: [3, 4], sujet: r`Développement : un sous-groupe fini $G$, d'ordre $n$, du groupe multiplicatif d'un corps $K$ est cyclique.`, indice: r`On compte les éléments d'ordre $d$, pour chaque diviseur $d$ de $n$.`, retenir: r`Deux décomptes de $n$ se comparent terme à terme : $\sum_{d \mid n}\psi(d) = \sum_{d \mid n}\varphi(d)$.`,
              etapes: [r`Soit $d$ un diviseur de $n$. On suppose que $G$ contient un élément $x$ d'ordre $d$.`, r`Les $d$ puissances de cet élément $x$ sont des racines de $X^d - 1$, qui en a au plus $d$ dans $K$ : ce sont donc toutes ses racines.`, r`Tout élément d'ordre $d$ de $G$ est ainsi une puissance de $x$ : il y en a exactement $\varphi(d)$.`, r`Par conséquent, le nombre $\psi(d)$ d'éléments d'ordre $d$ de $G$ vaut $0$ ou $\varphi(d)$, pour chaque diviseur $d$ de $n$.`, r`Or $\sum_{d \mid n}\psi(d) = n = \sum_{d \mid n}\varphi(d)$ : aucun $\psi(d)$ n'est nul. Donc $\psi(n) \neq 0$, et $G$ est cyclique.`] },
            { l: [2, 3], sujet: r`Développement : si $f$ est continue par morceaux sur $[a ; b]$, alors $\displaystyle\int_a^b f(t)e^{ixt}\,\mathrm{d}t \to 0$ quand $x \to +\infty$ (lemme de Riemann-Lebesgue).`, indice: r`On commence par les fonctions en escalier, qui approchent toutes les autres.`, retenir: r`Schéma à retenir : un cas simple par le calcul, puis l'approximation, puis l'inégalité triangulaire.`,
              etapes: [r`On traite d'abord les fonctions en escalier : sur un intervalle où la fonction est constante, une primitive montre que l'intégrale est majorée par une constante divisée par $x$.`, r`Soit maintenant $f$ continue par morceaux et $\varepsilon > 0$ : il existe une telle fonction en escalier $g$ vérifiant $\int_a^b|f - g| \leq \varepsilon$.`, r`On écrit $f = (f - g) + g$, d'où $\left|\int_a^b f(t)e^{ixt}\,\mathrm{d}t\right| \leq \varepsilon + \left|\int_a^b g(t)e^{ixt}\,\mathrm{d}t\right|$.`, r`Le dernier terme de cette majoration tend vers $0$ quand $x \to +\infty$ : le tout est inférieur à $2\varepsilon$ pour $x$ assez grand.`] }
          ];
          return ordonner(id, t, 'Étapes d\'un développement', B.filter((x) => x.l.includes(t)));
        },

        /** Dimension du commutant, d'après les valeurs propres (palier 3) ou les blocs de Jordan (palier 4) */
        commutant() {
          const vp = U.pickDistinct([-3, -2, -1, 0, 1, 2, 3, 4, 5], 3);
          if (t === 3) {
            const m = cherche(() => [R(1, 5), R(1, 4), R(0, 3)], (x) => sum(x) >= 4 && sum(x) <= 9).filter((x) => x), n = sum(m), v = sum(m.map((x) => x * x));
            return saisie(id, t, {
              titre: 'Dimension d\'un commutant', skill: 'Étudier les matrices qui commutent avec une matrice donnée', entier: true, v,
              enonce: `$A \\in \\mathcal{M}_{${n}}(\\mathbb{R})$ est diagonalisable, de polynôme caractéristique $${m.map((x, i) => { const f = vp[i] === 0 ? 'X' : `(X ${vp[i] < 0 ? `+ ${-vp[i]}` : `- ${vp[i]}`})`; return x === 1 ? f : `${f}^{${x}}`; }).join('')}$. Quelle est la dimension du commutant $\\{M \\in \\mathcal{M}_{${n}}(\\mathbb{R}) : AM = MA\\}$ ?`,
              fautes: [[n, r`C'est la dimension de l'espace des polynômes en $A$ seulement si $A$ a des valeurs propres toutes distinctes : ici, le commutant est plus gros.`], [m.length, r`C'est la dimension de l'espace des polynômes en $A$ ; d'autres matrices commutent avec $A$.`], [n * n, r`Toutes les matrices ne commutent avec $A$ que si $A$ est une homothétie.`], [m.reduce((x, y) => x * y), r`Une matrice du commutant est diagonale par blocs : les dimensions des blocs s'ajoutent.`]],
              h1: r`Une matrice qui commute avec $A$ laisse stables les sous-espaces propres de $A$. Et réciproquement ?`, h2: r`Dans une base de vecteurs propres, elle est diagonale par blocs, avec un bloc quelconque par valeur propre.`,
              sol: `$M$ commute avec $A$ si et seulement si elle laisse stable chaque sous-espace propre. Elle est donc formée de blocs quelconques de tailles $${m.join('$, $')}$, et la dimension est $${m.map((x) => `${x}^2`).join(' + ')} = ${v}$.`
            });
          }
          const J = cherche(() => [0, 1].slice(0, R(1, 2)).map(() => [...Array(R(1, 3))].map(() => R(1, 4)).sort((x, y) => y - x)), (x) => sum(x.map(sum)) >= 4 && sum(x.map(sum)) <= 8 && x.some((y) => y.length > 1));
          const n = sum(J.map(sum)), dimJ = (l) => sum(l.map((x) => sum(l.map((y) => Math.min(x, y))))), v = sum(J.map(dimJ));
          return saisie(id, t, {
            titre: 'Commutant et blocs de Jordan', skill: 'Étudier les matrices qui commutent avec une matrice donnée', entier: true, v,
            enonce: `$A \\in \\mathcal{M}_{${n}}(\\mathbb{C})$ a pour réduite de Jordan une matrice formée des blocs suivants :\n${J.map((l, i) => `• valeur propre $${vp[i]}$ : ${l.length > 1 ? `$${l.length}$ blocs, de tailles $${l.join('$, $')}$` : `un bloc de taille $${l[0]}$`}`).join(' ;\n')}.\n\nQuelle est la dimension du commutant $\\{M \\in \\mathcal{M}_{${n}}(\\mathbb{C}) : AM = MA\\}$ ?`,
            fautes: [[n, r`C'est le minimum possible, atteint quand il y a un seul bloc par valeur propre.`], [sum(J.map((l) => sum(l) ** 2)), r`Ce serait la réponse si $A$ était diagonalisable : ici, les blocs de taille supérieure à $1$ réduisent le commutant.`], [sum(J.map((l) => sum(l.map((x) => x * x)))), r`Un bloc de Jordan de taille $k$ ne commute qu'avec un espace de dimension $k$. Et n'oubliez pas les blocs hors de la diagonale.`], [sum(J.map((l) => l.length)), r`C'est la somme des dimensions des sous-espaces propres.`]],
            h1: r`Entre deux valeurs propres différentes, les blocs de $M$ sont nuls. On traite donc chaque valeur propre à part.`, h2: r`Entre deux blocs de tailles $p$ et $q$ de même valeur propre, les blocs possibles de $M$ forment un espace de dimension $\min(p, q)$, y compris pour un bloc avec lui-même.`,
            sol: `Pour une valeur propre dont les blocs ont pour tailles $n_1, \\dots, n_r$, la contribution est $\\sum_{i, j}\\min(n_i, n_j)$. ${J.map((l, i) => `Pour $${vp[i]}$ : $${dimJ(l)}$.`).join(' ')} La dimension est $${v}$.`
          });
        },

        /** Modes de convergence d'une suite X_n = n^b avec la probabilité n^{-a} */
        modes() {
          const A = [[1, 2], [1, 1], [3, 2], [2, 1], [5, 2], [3, 1], [4, 1]], B0 = [[1, 4], [1, 3], [1, 2], [3, 4], [1, 1], [3, 2], [2, 1]];
          const lie = t === 4 && Math.random() < 0.5;
          const [a, b] = cherche(() => [Q(...pick(A)), Q(...pick(B0))], ([x, y]) => (lie || val(x) > 1 || val(x) > val(y)) && !(val(x) > 1 && val(x) > 2 * val(y) && Math.random() < 0.7));
          const va = val(a), vb = val(b), p = (x) => (x.txt === '1' ? 'n' : `n^{${x.txt}}`), moins = (x, y) => { const d = sub(x, y); return d.n === 0 ? '1' : d.txt === '1' ? 'n' : `n^{${d.txt}}`; };
          const inv = `\\frac{1}{${p(a)}}`;
          const props = [
            { t: r`$(X_n)$ converge presque sûrement vers $0$.`, v: lie || va > 1, p: lie ? r`Si $U > 0$, alors $U > \frac{1}{` + p(a) + r`}$ pour $n$ assez grand : $X_n$ s'annule à partir d'un certain rang.` : va > 1 ? r`La série des probabilités $\mathbb{P}(X_n \neq 0)$ converge : d'après le lemme de Borel-Cantelli, presque sûrement, $X_n$ s'annule à partir d'un certain rang.` : r`La série des probabilités $\mathbb{P}(X_n \neq 0)$ diverge et les variables sont indépendantes : presque sûrement, $X_n \geq 1$ pour une infinité de $n$.` },
            { t: r`$\mathbb{E}(|X_n|) \to 0$.`, v: va > vb, p: `$\\mathbb{E}(X_n) = ${moins(b, a)}$.` },
            { t: r`$\mathbb{E}(X_n^2) \to 0$.`, v: va > 2 * vb, p: `$\\mathbb{E}(X_n^2) = ${moins(Q(2 * b.n, b.d), a)}$.` },
            { t: r`La suite $(\operatorname{Var}(X_n))$ est bornée.`, v: va >= 2 * vb, p: `$\\operatorname{Var}(X_n) \\leq \\mathbb{E}(X_n^2) = ${moins(Q(2 * b.n, b.d), a)}$${va >= 2 * vb ? ', qui est bornée' : `, et $\\mathbb{E}(X_n)^2$ est négligeable devant $\\mathbb{E}(X_n^2)$ : la variance tend vers $+\\infty$`}.` }
          ];
          return Object.assign(window.MathsGenerators._multiQuestion({
            titre: 'Comparer des modes de convergence', competence: 'Distinguer les modes de convergence',
            sujet: lie ? `Soit $U$ une variable de loi uniforme sur $]0 ; 1[$. Pour tout $n \\geq 1$, on pose $X_n = ${p(b)}$ si $U \\leq ${inv}$, et $X_n = 0$ sinon. Le jury fait remarquer que $(X_n)$ converge en probabilité vers $0$, puis demande ce que l'on peut dire de plus.`
              : `Les variables $X_n$, pour $n \\geq 1$, sont **indépendantes**. $X_n$ vaut $${p(b)}$ avec la probabilité $${inv}$, et $0$ sinon. Le jury fait remarquer que $(X_n)$ converge en probabilité vers $0$, puis demande ce que l'on peut dire de plus.`,
            propositions: props, indice: r`Calculez $\mathbb{E}(X_n)$ et $\mathbb{E}(X_n^2)$ comme puissances de $n$.`,
            indice2: lie ? r`Pour la convergence presque sûre, fixez une valeur de $U$ et regardez $X_n$ quand $n$ grandit.` : r`Pour la convergence presque sûre, étudiez la série des probabilités $\mathbb{P}(X_n \neq 0)$ et utilisez l'indépendance.`
          }), { chapterId: id, tier: t });
        },

        /** Degré d'une extension engendrée par des racines */
        extension() {
          const cub = Math.random() < 0.4, L = [2, 3, 5, 6, 7, 8, 10, 12, 15, 18, 20, 24, 27, 14, 21, 32, 45, 50];
          const sf = (n) => { for (let p = 2; p * p <= n; p++) while (n % (p * p) === 0) n /= p * p; return n; };
          const rang = (l) => { const E = new Set([1]); l.forEach((x) => { if (!E.has(sf(x))) [...E].forEach((y) => E.add(sf(x * y))); }); return Math.log2(E.size); };
          const but = pick([1, 2, 3]);
          const l = cherche(() => U.pickDistinct(L, cub ? R(1, 2) : R(2, 3)), (x) => cub || rang(x) === but);
          const c = pick([2, 3, 5, 6, 7, 10]), d = 2 ** rang(l), v = d * (cub ? 3 : 1), gens = [...(cub ? [`\\sqrt[3]{${c}}`] : []), ...l.map((x) => `\\sqrt{${x}}`)].join(', ');
          return saisie(id, t, {
            titre: 'Degré d\'une extension de corps', skill: 'Calculer le degré d\'une extension', entier: true, v,
            enonce: `Le jury demande : « Quel est le degré de l'extension $\\mathbb{Q}(${gens})$ sur $\\mathbb{Q}$ ? »`,
            fautes: [[2 ** l.length * (cub ? 3 : 1), r`Chaque racine carrée double-t-elle vraiment le degré ? L'une peut déjà être dans le corps engendré par les autres.`], [2 * l.length + (cub ? 3 : 0), r`Les degrés se multiplient le long d'une tour d'extensions.`], [cub ? d : null, r`La racine cubique compte aussi : quel est le degré de son polynôme minimal ?`], [cub ? 2 * d : null, r`Le polynôme minimal d'une racine cubique non entière est de degré $3$.`], [l.length + (cub ? 1 : 0), r`C'est le nombre de générateurs, pas la dimension du corps comme espace vectoriel sur $\mathbb{Q}$.`]],
            h1: r`Ajoutez les racines une à une, et utilisez la multiplicativité des degrés.`, h2: r`Simplifiez chaque racine carrée, puis cherchez si un produit de ces racines est rationnel : dans ce cas, l'une d'elles est déjà obtenue avec les autres.`,
            sol: `Après simplification, les racines carrées sont, à un facteur entier près, ${l.map((x) => `$\\sqrt{${sf(x)}}$`).join(', ')} : elles engendrent une extension de degré $${d}$${d < 2 ** l.length ? ', car certaines s\'obtiennent à partir des autres' : ''}.${cub ? ` La racine cubique a un polynôme minimal de degré $3$. Comme $3$ et $${d}$ sont premiers entre eux, le degré total est leur produit.` : ''} Le degré est $${v}$.`
          });
        },

        /** Exposant d'un quotient de Z² */
        quotient() {
          const [a, b, c, d] = cherche(() => { const g = pick([1, 2, 2, 3, 3, 4]); return [g * R(1, 4), g * R(-4, 4), g * R(-4, 4), g * R(1, 5)]; }, ([x, y, z, w]) => { const D = Math.abs(x * w - y * z); return D > 3 && D < 90 && !(y === 0 && z === 0); });
          const D = Math.abs(a * d - b * c), g = [a, b, c, d].reduce((x, y) => U.gcd(x, y), 0), v = D / g;
          return saisie(id, t, {
            titre: 'Exposant d\'un groupe quotient', skill: 'Décrire un quotient de groupes abéliens', entier: true, v,
            enonce: `Soit $H$ le sous-groupe de $\\mathbb{Z}^2$ engendré par $(${a}, ${b})$ et $(${c}, ${d})$. Le jury demande : « Quel est le plus petit entier $m \\geq 1$ tel que $mx = 0$ pour tout élément $x$ du groupe quotient $\\mathbb{Z}^2/H$ ? »`,
            fautes: [[D, r`C'est l'ordre du groupe quotient : il n'est égal à son exposant que si le quotient est cyclique.`], [g, r`C'est le premier facteur invariant. L'exposant est le plus grand, un multiple de celui-ci.`], [a * d + b * c, r`Vérifiez le calcul du déterminant.`]],
            h1: r`L'ordre du quotient est la valeur absolue d'un déterminant. Le quotient est-il cyclique ?`, h2: r`Calculez le PGCD des quatre coordonnées : c'est le premier facteur invariant. Le produit des deux facteurs invariants est l'ordre du quotient.`,
            sol: `Le déterminant des deux générateurs vaut $${a * d - b * c}$ : le quotient a $${D}$ éléments. Le PGCD des coordonnées est $${g}$. Donc $\\mathbb{Z}^2/H \\simeq ${g === 1 ? '' : `\\mathbb{Z}/${g}\\mathbb{Z} \\times `}\\mathbb{Z}/${v}\\mathbb{Z}$, d'exposant $${v}$.`
          });
        }
      };
      const byTier = {
        1: ['ordreMax', 'dimension', 'rayon', 'congruences', 'contreExemple'],
        2: ['dimension', 'rayon', 'oscillante', 'congruences', 'contreExemple', 'ordreDev'],
        3: ['oscillante', 'contreExemple', 'ordreDev', 'commutant', 'modes', 'extension'],
        4: ['contreExemple', 'ordreDev', 'commutant', 'modes', 'quotient']
      };
      return fam[pick(byTier[t])]();
    },

    /** Planches de l'interne : calculs types */
    'agreg-28'(t, id) {
      const ordre = (a, m) => { let k = 1; for (let x = a % m; x !== 1; x = (x * a) % m) k++; return k; };
      const premiers = [2, 3, 5, 7, 11, 13];
      const fam = {
        /** Permutations : cycles d'une puissance */
        cycles() {
          const l = cherche(() => [R(2, 12), R(2, 12), R(2, 10)], (x) => new Set(x).size === 3), k = R(2, 12), n = sum(l), v = sum(l.map((x) => U.gcd(x, k)));
          return saisie(id, t, {
            titre: 'Cycles d\'une puissance de permutation', skill: 'Calculer dans le groupe symétrique', entier: true, v,
            enonce: `Dans $\\mathfrak{S}_{${n}}$, $\\sigma$ est le produit de trois cycles à supports disjoints, de longueurs $${l.join('$, $')}$. Combien d'orbites la permutation $\\sigma^{${k}}$ a-t-elle dans $\\{1 ; \\dots ; ${n}\\}$ ? Un point fixe compte pour une orbite.`,
            fautes: [[3, r`Une puissance d'un cycle n'est pas toujours un cycle : regardez le carré d'un cycle de longueur $4$.`], [3 * k, r`Un cycle de longueur $\ell$ ne se casse en $k$ morceaux que si $k$ divise $\ell$.`], [sum(l.map((x) => x / U.gcd(x, k))), r`Vous avez additionné les longueurs des nouveaux cycles, et non leur nombre.`]],
            h1: r`Traitez chaque cycle à part : que devient un cycle de longueur $\ell$ quand on l'élève à la puissance $k$ ?`, h2: r`Il se casse en $\operatorname{pgcd}(\ell ; k)$ cycles de même longueur.`,
            sol: `Un cycle de longueur $\\ell$, élevé à la puissance $${k}$, donne $\\operatorname{pgcd}(\\ell ; ${k})$ orbites. Le total est $${l.map((x) => U.gcd(x, k)).join(' + ')} = ${v}$.`
          });
        },
        /** PGCD et PPCM donnés : plus petite somme */
        sommePgcd() {
          const g = R(2, 9), [m, fac] = cherche(() => { const p = U.pickDistinct(premiers, R(2, 3)), f = p.map((x) => x ** (x < 4 ? R(1, 2) : 1)); return [f.reduce((x, y) => x * y, 1), f]; }, ([x]) => x <= 420 && !(g === 6 && x === 70));
          const div = [...Array(m).keys()].map((x) => x + 1).filter((x) => m % x === 0 && U.gcd(x, m / x) === 1 && x * x <= m), x = Math.max(...div), y = m / x, v = g * (x + y);
          return saisie(id, t, {
            titre: 'PGCD et PPCM imposés : plus petite somme', skill: 'Utiliser PGCD et PPCM', entier: true, v,
            enonce: `Deux entiers strictement positifs $a$ et $b$ ont pour PGCD $${g}$ et pour PPCM $${nb(g * m)}$. Quelle est la plus petite valeur possible de $a + b$ ?`,
            fautes: [[g + g * m, r`Ce couple convient, mais il donne la plus grande somme.`], [x + y, r`Avez-vous remultiplié par le PGCD ?`], [g * g * m, r`C'est le produit $ab$ : on demande la somme.`]],
            h1: r`Écrivez $a = da'$ et $b = db'$, où $d$ est le PGCD. Que vaut $a'b'$, et que sait-on de $a'$ et $b'$ ?`, h2: `On a $a'b' = ${m}$, avec $a'$ et $b'$ premiers entre eux. Chaque facteur $${fac.join('$, $')}$ va donc entièrement dans $a'$ ou dans $b'$.`,
            sol: `On écrit $a = ${g}a'$ et $b = ${g}b'$, avec $a'$ et $b'$ premiers entre eux et $a'b' = ${m}$. À produit fixé, la somme est la plus petite quand les facteurs sont les plus proches : $a' = ${x}$ et $b' = ${y}$. La somme vaut $${g} \\times ${x + y} = ${nb(v)}$.`
          });
        },
        /** Rang d'une matrice donnée par une formule */
        rang() {
          const n = R(5, 9), k = R(2, 3), c = R(2, 5);
          const [f, v, why, fx] = pick([
            () => [`(i + j)^{${k}}`, k + 1, `Par la formule du binôme, la matrice est une somme de $${k + 1}$ matrices de rang $1$, de coefficients $\\binom{${k}}{s}i^sj^{${k}-s}$. Les vecteurs $(i^s)$, pour $0 \\leq s \\leq ${k}$, forment une famille libre (Vandermonde).`, [k, n]],
            () => [`${c}ij`, 1, r`Les colonnes sont toutes proportionnelles à la colonne $(i)$.`, [n, 2]],
            () => [`i^2 + ${c}j`, 2, `La matrice est la somme de deux matrices de rang $1$, et ses colonnes $(i^2 + ${c}j)$ engendrent le plan formé par $(i^2)$ et $(1)$.`, [1, n]],
            () => [r`\min(i, j)`, n, r`En retranchant à chaque ligne la précédente, on obtient une matrice triangulaire supérieure dont tous les coefficients non nuls valent $1$.`, [1, n - 1]],
            () => [`${c}^{i + j}`, 1, `Le coefficient s'écrit $${c}^i \\times ${c}^j$ : les colonnes sont proportionnelles.`, [n, 2]],
            () => [r`|i - j|`, n, r`Les différences de deux lignes consécutives n'ont que des coefficients $1$ et $-1$ ; en recommençant, on obtient une matrice triangulaire à diagonale non nulle, à une permutation des lignes près.`, [n - 1, 2]],
            () => [`ij + ${c}`, 2, r`La matrice est la somme de deux matrices de rang $1$ ; ses colonnes sont dans le plan engendré par $(i)$ et $(1)$, et deux d'entre elles ne sont pas proportionnelles.`, [1, n]],
            () => [`(i - j)^2`, 3, r`On développe $i^2 - 2ij + j^2$ : l'espace des colonnes est engendré par $(i^2)$, $(i)$ et $(1)$, qui sont indépendants.`, [2, 1, n]]
          ])();
          return saisie(id, t, {
            titre: 'Rang d\'une matrice définie par une formule', skill: 'Calculer un rang', entier: true, v,
            enonce: `Quel est le rang de la matrice $A = \\left(${f}\\right)_{1 \\leq i, j \\leq ${n}}$ ?`,
            fautes: fx.map((x) => [x, r`Écrivez la matrice de taille $3$ ou $4$ : quelles relations voyez-vous entre ses colonnes ?`]),
            h1: r`Essayez d'écrire le coefficient comme une somme de produits (fonction de $i$) $\times$ (fonction de $j$).`, h2: r`Chaque produit de ce type donne une matrice de rang $1$. Sinon, retranchez à chaque ligne la précédente.`, sol: `${why} Le rang est $${v}$.`
          });
        },
        /** Somme télescopique */
        telescopique() {
          const [a, d, c] = cherche(() => [R(0, 3), R(1, 4), R(1, 6)], ([x, y, z]) => !(x === 0 && y === 3 && z === 1));
          const T = [...Array(d).keys()].map((i) => Q(1, a + 1 + i)), S = T.reduce(add), v = mul(Q(c, d), S), g = (k) => (k === 0 ? 'n' : `(n + ${k})`);
          return saisie(id, t, {
            titre: 'Somme télescopique', skill: 'Calculer la somme d\'une série', v,
            enonce: `Calculez $\\displaystyle\\sum_{n=1}^{+\\infty}\\frac{${c}}{${g(a)}${g(a + d)}}$.`,
            fautes: [[mul(Q(c), S), r`Vérifiez la décomposition en éléments simples en remettant tout au même dénominateur : il manque peut-être un facteur.`], [d > 1 ? mul(Q(c, d), T[0]) : null, r`Écrivez les premiers termes de la somme partielle : combien ne sont pas compensés ?`], [mul(Q(c, d), add(S, Q(1, a || 1))), r`La somme commence à $n = 1$ : quel est le premier dénominateur ?`]],
            h1: r`Décomposez la fraction en éléments simples.`, h2: `Écrivez $\\frac{${c}}{${g(a)}${g(a + d)}}$ comme un multiple de $\\frac{1}{${a ? `n + ${a}` : 'n'}} - \\frac{1}{n + ${a + d}}$, puis repérez les termes qui ne se compensent pas.`,
            sol: `On a $\\frac{${c}}{${g(a)}${g(a + d)}} = ${c === d ? '' : Q(c, d).tex}\\left(\\frac{1}{${a ? `n + ${a}` : 'n'}} - \\frac{1}{n + ${a + d}}\\right)$. Dans la somme partielle, il reste, à la limite, ${d === 1 ? 'le premier terme' : `les $${d}$ premiers termes`} : $${c === d && d === 1 ? '' : `${c === d ? '' : `${Q(c, d).tex} \\times `}${d === 1 ? T[0].tex : `\\left(${T.map((x) => x.tex).join(' + ')}\\right)`} = `}${v.tex}$.`
          });
        },
        /** Minimum d'une somme pondérée de carrés de distances */
        carres() {
          const w = t === 1 ? [1, 1, 1] : cherche(() => [R(1, 4), R(1, 4), R(1, 3)], (x) => new Set(x).size > 1);
          const P = cherche(() => [0, 1, 2].map(() => [R(-4, 6), R(-4, 6)]), ([A, B, C]) => (B[0] - A[0]) * (C[1] - A[1]) !== (B[1] - A[1]) * (C[0] - A[0]) && (t !== 1 || ((A[0] + B[0] + C[0]) % 3 === 0 && A[0] + B[0] + C[0] !== 0)));
          const W = sum(w), sx = sum(P.map((p, i) => w[i] * p[0])), sy = sum(P.map((p, i) => w[i] * p[1])), K = sum(P.map((p, i) => w[i] * (p[0] ** 2 + p[1] ** 2)));
          const v = Q(K * W - sx * sx - sy * sy, W), T = ['A', 'B', 'C'].map((x, i) => `${w[i] === 1 ? '' : w[i]}M${x}^2`).join(' + ');
          return saisie(id, t, {
            titre: 'Minimum d\'une somme de carrés de distances', skill: 'Utiliser un barycentre', v,
            enonce: `Dans un repère orthonormé, on donne ${['A', 'B', 'C'].map((x, i) => `$${x}(${P[i].join(' ; ')})$`).join(', ')}. Quelle est la plus petite valeur de $${T}$ quand $M$ parcourt le plan ?`,
            fautes: [[K, r`C'est la valeur à l'origine du repère : le minimum est atteint en un autre point.`], [new Set(w).size === 1 ? sum([[0, 1], [1, 2], [2, 0]].map(([i, j]) => (P[i][0] - P[j][0]) ** 2 + (P[i][1] - P[j][1]) ** 2)) : null, r`C'est la somme des carrés des trois côtés du triangle, et non des distances au point cherché.`], [new Set(w).size > 1 ? Q(3 * K - sum(P.map((p) => p[0])) ** 2 - sum(P.map((p) => p[1])) ** 2, 3) : null, r`Le minimum est atteint au barycentre affecté des coefficients de l'énoncé, pas à l'isobarycentre.`]],
            h1: r`En quel point cette somme est-elle minimale ? Développez en introduisant ce point (formule de Leibniz).`, h2: `Le barycentre $G$ de $(A, ${w[0]})$, $(B, ${w[1]})$ et $(C, ${w[2]})$ a pour coordonnées $\\left(${Q(sx, W).tex} ; ${Q(sy, W).tex}\\right)$.`,
            sol: `Soit $G$ le barycentre de $(A, ${w[0]})$, $(B, ${w[1]})$, $(C, ${w[2]})$ : $G\\left(${Q(sx, W).tex} ; ${Q(sy, W).tex}\\right)$. Pour tout point $M$, la somme vaut $${W}MG^2$ plus sa valeur en $G$ : elle est minimale en $G$, où elle vaut $${v.tex}$.`
          });
        },
        /** Indépendance : retrouver une probabilité */
        independance() {
          const [a, b] = cherche(() => [Q(R(1, 5), R(2, 6)), Q(R(1, 5), R(2, 6))], ([x, y]) => val(x) < 1 && val(y) < 1 && x.txt !== y.txt), un = Q(1);
          const inter = mul(a, b), U1 = sub(add(a, b), inter), X = sub(U1, inter);
          const [e, v, why, fx] = pick([
            () => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(A \\cup B) = ${U1.tex}$. Calculez $\\mathbb{P}(B)$.`, b, `On a $\\mathbb{P}(A \\cup B) = \\mathbb{P}(A) + \\mathbb{P}(B) - \\mathbb{P}(A)\\,\\mathbb{P}(B)$. Donc $\\mathbb{P}(B) = \\frac{\\mathbb{P}(A \\cup B) - \\mathbb{P}(A)}{1 - \\mathbb{P}(A)}$.`, [[sub(U1, a), r`Ce serait vrai pour des événements incompatibles. Ici, l'intersection n'est pas vide.`], [Q(U1.n * a.d, U1.d * a.n), r`Ce quotient n'a pas de sens ici : c'est l'intersection, et non la réunion, qui est un produit.`]]],
            () => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(B) = ${b.tex}$. Quelle est la probabilité qu'**un seul** des deux événements se réalise ?`, X, `C'est $\\mathbb{P}(A)(1 - \\mathbb{P}(B)) + \\mathbb{P}(B)(1 - \\mathbb{P}(A))$.`, [[U1, r`C'est la probabilité qu'au moins un des deux se réalise.`], [add(a, b), r`L'intersection est comptée deux fois dans cette somme, alors qu'il ne faut pas la compter.`], [inter, r`C'est la probabilité que les deux se réalisent.`]]],
            () => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(\\overline{A} \\cap \\overline{B}) = ${sub(un, U1).tex}$. Calculez $\\mathbb{P}(B)$.`, b, `Les contraires de $A$ et $B$ sont aussi indépendants : $\\mathbb{P}(\\overline{A} \\cap \\overline{B}) = (1 - \\mathbb{P}(A))(1 - \\mathbb{P}(B))$.`, [[sub(un, b), r`On demande $\mathbb{P}(B)$ : à quel événement correspond le nombre que vous avez trouvé ?`], [Q(sub(un, U1).n * a.d, sub(un, U1).d * a.n), r`Le produit porte sur les contraires : quelle est la probabilité du contraire de $A$ ?`]]],
            () => [`$\\mathbb{P}(A) = ${a.tex}$ et $\\mathbb{P}(B) = ${b.tex}$. Sachant qu'au moins un des deux événements se réalise, quelle est la probabilité que $A$ se réalise ?`, Q(a.n * U1.d, a.d * U1.n), `L'événement $A$ est inclus dans $A \\cup B$ : la probabilité conditionnelle est $\\frac{\\mathbb{P}(A)}{\\mathbb{P}(A \\cup B)}$, avec $\\mathbb{P}(A \\cup B) = ${U1.tex}$.`, [[a, r`L'information donnée change la probabilité de $A$.`], [Q(a.n * add(a, b).d, a.d * add(a, b).n), r`La probabilité de la réunion n'est pas la somme : les deux événements peuvent se réaliser ensemble.`]]]
          ])();
          return saisie(id, t, { titre: 'Probabilité retrouvée par indépendance', skill: 'Utiliser l\'indépendance', v, fautes: fx, enonce: `Deux événements $A$ et $B$ sont **indépendants**. On donne ${e}`,
            h1: r`Écrivez la formule de l'événement cité, puis remplacez $\mathbb{P}(A \cap B)$ par un produit.`, h2: r`Les contraires de deux événements indépendants sont aussi indépendants.`, sol: `${why} On obtient $${v.tex}$.` });
        },
        /** Ordre d'un mélange de cartes */
        melange() {
          const [n, dehors] = cherche(() => [2 * R(4, 30), Math.random() < 0.5], ([x, y]) => !(x === 32 && y)), m = dehors ? n - 1 : n + 1, v = ordre(2, m);
          return saisie(id, t, {
            titre: 'Mélanges parfaits répétés', skill: 'Calculer l\'ordre d\'une permutation', entier: true, v,
            enonce: dehors ? `On coupe un paquet de $${n}$ cartes en deux moitiés et on les intercale exactement, la carte du dessus **restant au-dessus**. Au bout de combien de mélanges identiques, au minimum, le paquet retrouve-t-il son ordre initial ?`
              : `On coupe un paquet de $${n}$ cartes en deux moitiés et on les intercale exactement, la carte du dessus passant **en deuxième position**. Au bout de combien de mélanges identiques, au minimum, le paquet retrouve-t-il son ordre initial ?`,
            fautes: [[ordre(2, dehors ? n + 1 : n - 1), r`Regardez où va la carte du dessus : le module n'est pas le même dans les deux façons d'intercaler.`], [n, r`Le nombre de cartes ne donne pas directement la réponse : suivez la position d'une carte.`], [n / 2, r`Suivez la position d'une carte au fil des mélanges : elle est multipliée par $2$ modulo un entier à trouver.`]],
            h1: dehors ? `Numérotez les positions de $0$ à $${n - 1}$, du dessus vers le dessous. Où va la carte en position $i$ ?` : `Numérotez les positions de $1$ à $${n}$, du dessus vers le dessous. Où va la carte en position $i$ ?`,
            h2: `La position est multipliée par $2$ modulo $${m}$. Cherchez l'ordre de $2$ modulo $${m}$.`,
            sol: `La position $i$, comptée à partir de $${dehors ? 0 : 1}$, devient $2i$ modulo $${m}$${dehors ? ' (la dernière carte ne bouge pas)' : ''}. Le paquet retrouve son ordre après $k$ mélanges si et seulement si $2^k \\equiv 1 \\pmod{${m}}$. Le plus petit $k$ qui convient est $${v}$.`
          });
        },
        /** Jetons de deux valeurs : dernier montant impossible, ou nombre de montants impossibles */
        jetons() {
          const [a, b] = cherche(() => [R(3, 13), R(4, 17)], ([x, y]) => x < y && U.gcd(x, y) === 1 && !(x === 8 && y === 13)), max = Math.random() < 0.5;
          const F = a * b - a - b, N = ((a - 1) * (b - 1)) / 2;
          return saisie(id, t, {
            titre: 'Montants impossibles avec deux jetons', skill: 'Résoudre une équation diophantienne', entier: true, v: max ? F : N,
            enonce: `Un distributeur ne contient que des jetons de valeurs $${a}$ et $${b}$, en grand nombre. ${max ? 'Quel est le plus grand montant entier qu\'il ne peut pas rendre ?' : 'Combien de montants entiers strictement positifs ne peut-il pas rendre ?'}`,
            fautes: [[max ? a * b : null, r`Ce montant est possible : avec des jetons d'une seule valeur.`], [max ? N : F, max ? r`C'est le nombre de montants impossibles : on demande le plus grand.` : r`C'est le plus grand montant impossible : on demande combien il y en a.`], [max ? a * b - 1 : null, r`Ce montant est possible : cherchez une écriture avec les deux valeurs.`], [F + 1, r`À partir de ce montant, tout est possible. Relisez la question.`]],
            h1: `Pour chaque nombre de jetons de valeur $${b}$, regardez le reste du montant dans la division par $${a}$.`, h2: `Pour chaque reste modulo $${a}$, le plus petit montant possible est un multiple de $${b}$ : lequel ?`,
            sol: `Les plus petits montants possibles, pour chaque reste modulo $${a}$, sont $0, ${b}, ${2 * b}${a > 4 ? ', \\dots' : ''}${a > 3 ? `, ${(a - 1) * b}` : ''}$. ${max ? `Le plus grand montant impossible est donc $${(a - 1) * b} - ${a} = ${F}$.` : `Le plus grand montant impossible est $${F}$. De plus, parmi $x$ et $${F} - x$, avec $0 \\leq x \\leq ${F}$, un seul est possible : la moitié des $${F + 1}$ montants de $0$ à $${F}$ est impossible, soit $${N}$.`}`
          });
        },
        /** Série n² x^n */
        geometrique() {
          const [p, q] = pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 5], [3, 4], [-1, 2], [-1, 3]]), [a, b] = cherche(() => [R(0, 2), R(-3, 4)], ([x, y]) => x + Math.abs(y) > 1 && !(x === 1 && y === 0 && p === 1 && q === 3));
          const s1 = Q(p * q, (q - p) ** 2), s2 = Q(p * q * (q + p), (q - p) ** 3), v = add(mul(Q(a), s2), mul(Q(b), s1));
          const e = lin([[a, 'n^2'], [b, 'n']]), x = p < 0 ? `\\left(-\\frac{1}{${q}}\\right)` : `\\left(\\frac{${p}}{${q}}\\right)`;
          return saisie(id, t, {
            titre: 'Somme d\'une série dérivée', skill: 'Calculer la somme d\'une série entière', v,
            enonce: `Calculez $\\displaystyle\\sum_{n=1}^{+\\infty}${a && b ? `(${e})` : e}${x}^n$.`,
            fautes: [[add(mul(Q(a), Q(p * q, (q - p) ** 2)), mul(Q(b), Q(p, q - p))), r`La série de terme général $nx^n$ n'est pas la série géométrique : il faut dériver.`], [add(mul(Q(a), Q(2 * q ** 3, (q - p) ** 3)), mul(Q(b), Q(q * q, (q - p) ** 2))), r`Après avoir dérivé, multipliez par la bonne puissance de $x$ pour retrouver $x^n$.`]],
            h1: r`Dérivez une ou deux fois l'égalité $\sum_{n \geq 0} x^n = \frac{1}{1 - x}$ sur $]-1 ; 1[$.`, h2: r`Pour $|x| < 1$ : $\sum nx^n = \frac{x}{(1 - x)^2}$ et $\sum n^2x^n = \frac{x(1 + x)}{(1 - x)^3}$.`,
            sol: `Pour $|x| < 1$, $\\sum nx^n = \\frac{x}{(1 - x)^2}$ et $\\sum n^2x^n = \\frac{x(1 + x)}{(1 - x)^3}$. En $x = ${Q(p, q).tex}$, ces sommes valent $${s1.tex}$ et $${s2.tex}$. Le total est $${v.tex}$.`
          });
        },
        /** Relais qui inversent un bit */
        relais() {
          const [n, p, d, bon] = cherche(() => [R(2, 4), 1, R(3, 10), Math.random() < 0.6], ([x, , y, z]) => !(x === 2 && y === 4 && z)), u = Q(d - 2 * p, d), un = [...Array(n)].reduce((x) => mul(x, u), Q(1));
          const v = mul(Q(1, 2), bon ? add(Q(1), un) : sub(Q(1), un)), sans = [...Array(n)].reduce((x) => mul(x, Q(d - 1, d)), Q(1));
          return saisie(id, t, {
            titre: 'Bit transmis par des relais', skill: 'Conditionner par étapes', v,
            enonce: `Un bit traverse $${n}$ relais. Chacun l'inverse avec la probabilité $\\frac{1}{${d}}$, indépendamment des autres. Quelle est la probabilité que le bit reçu soit ${bon ? '**le même** que' : '**différent** de'} celui qui a été émis ?`,
            fautes: [[bon ? sans : sub(Q(1), sans), r`Un nombre pair d'inversions redonne le bit de départ : l'avez-vous compté ?`], [mul(Q(1, 2), bon ? sub(Q(1), un) : add(Q(1), un)), r`Relisez la question : bit identique ou bit différent ?`], [Q(n, d), r`Les relais peuvent se tromper plusieurs fois : les probabilités d'erreur ne s'ajoutent pas simplement.`]],
            h1: r`Notez $p_k$ la probabilité que le bit soit correct après $k$ relais, et cherchez une relation entre $p_{k+1}$ et $p_k$.`, h2: r`On trouve $p_{k+1} - \frac12 = (1 - 2p)\left(p_k - \frac12\right)$, où $p$ est la probabilité d'inversion.`,
            sol: `La probabilité $p_k$ que le bit soit correct après $k$ relais vérifie $p_{k+1} - \\frac12 = ${u.tex}\\left(p_k - \\frac12\\right)$, avec $p_0 = 1$. Donc $p_{${n}} = \\frac12\\left(1 + \\left(${u.tex}\\right)^{${n}}\\right)$${bon ? '' : ', et l\'on prend le contraire'}. La probabilité demandée est $${v.tex}$.`
          });
        },
        /** Nombre de pas d'une méthode d'intégration */
        pas() {
          const trap = Math.random() < 0.5, [K, L, k] = cherche(() => [R(1, 12), R(1, 3), R(2, 4)], ([x, y, z]) => !(x === 6 && y === 1 && !trap)), c = trap ? 12 : 24;
          const N = (cc, kk, ll) => { let n = 1; while (kk * ll ** 3 * 10 ** k > cc * n * n) n++; return n; }, v = N(c, K, L);
          return saisie(id, t, {
            titre: 'Nombre de pas pour une précision donnée', skill: 'Utiliser une majoration d\'erreur', entier: true, v,
            enonce: `On approche $\\displaystyle\\int_0^{${L}} f$ par la méthode des ${trap ? 'trapèzes' : 'points milieux'}, avec $n$ intervalles de même longueur. On sait que $|f''| \\leq ${K}$ sur $[0 ; ${L}]$, et que l'erreur est majorée par $\\frac{(b - a)^3}{${c}n^2}\\max|f''|$. Quel est le plus petit $n$ pour lequel cette majoration garantit une erreur d'au plus $10^{-${k}}$ ?`,
            fautes: [[v - 1, r`Remplacez $n$ par votre valeur dans la majoration : la précision demandée est-elle garantie ?`], [N(36 - c, K, L), r`Vérifiez le dénominateur de la majoration donnée dans l'énoncé.`], [L > 1 ? N(c, K, 1) : null, r`La longueur de l'intervalle intervient aussi, à la puissance $3$.`]],
            h1: r`Écrivez l'inéquation d'inconnue $n$, puis isolez $n^2$.`, h2: `On obtient $n^2 \\geq ${ech(Q(K * L ** 3 * 10 ** k, c))}$.`,
            sol: `La condition s'écrit $\\frac{${L ** 3} \\times ${K}}{${c}n^2} \\leq 10^{-${k}}$, soit $n^2 \\geq ${ech(Q(K * L ** 3 * 10 ** k, c))}$. Comme $${v - 1}^2 = ${nb((v - 1) ** 2)}$ et $${v}^2 = ${nb(v * v)}$, le plus petit entier est $n = ${v}$.`
          });
        },
        /** Extremum d'une forme quadratique sur la sphère unité */
        sphere() {
          const max = Math.random() < 0.5;
          if (t === 2 || Math.random() < 0.4) {
            const n = R(3, 6), [a, b] = cherche(() => [R(-4, 6), R(-3, 4)], (x) => x[1] !== 0), l = [a - b, a + (n - 1) * b], v = max ? Math.max(...l) : Math.min(...l);
            const e = lin([[a, `\\sum_{i=1}^{${n}} x_i^2`], [2 * b, r`\sum_{1 \leq i < j \leq ${n}} x_ix_j`]]);
            return saisie(id, t, {
              titre: 'Forme quadratique sur la sphère unité', skill: 'Utiliser le théorème spectral', entier: true, v,
              enonce: `Quel est le ${max ? 'maximum' : 'minimum'}, sur la sphère unité de $\\mathbb{R}^{${n}}$, de $$q(x) = ${e}\\ ?$$`,
              fautes: [[l.find((x) => x !== v), max ? r`C'est la plus petite valeur propre.` : r`C'est la plus grande valeur propre.`], [a, r`C'est la valeur sur un vecteur de la base canonique, qui n'est pas propre ici.`], [a + (n - 1) * 2 * b, r`Dans la matrice d'une forme quadratique, le coefficient de $x_ix_j$ est partagé en deux.`], [a - 2 * b, r`Dans la matrice d'une forme quadratique, le coefficient de $x_ix_j$ est partagé en deux.`]],
              h1: r`Écrivez la matrice symétrique $S$ de $q$. Quel lien y a-t-il entre ses valeurs propres et les extremums cherchés ?`, h2: `On a $S = ${lin([[a - b, `I_{${n}}`], [b, 'J']])}$, où $J$ est la matrice dont tous les coefficients valent $1$, de valeurs propres $0$ et $${n}$.`,
              sol: `La matrice de $q$ est $${lin([[a - b, `I_{${n}}`], [b, 'J']])}$, où $J$ n'a que des coefficients $1$. Ses valeurs propres sont $${a - b}$ et $${a - b} ${n * b < 0 ? '-' : '+'} ${Math.abs(n * b)} = ${a + (n - 1) * b}$. D'après le théorème spectral, $q(x)$ varie sur la sphère unité entre ces deux nombres. Le ${max ? 'maximum' : 'minimum'} est $${v}$.`
            });
          }
          const [p, q, h] = pick([[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13]]), c = R(-4, 6), sg = pick([1, -1]), v = max ? c + h : c - h;
          return saisie(id, t, {
            titre: 'Forme quadratique sur la sphère unité', skill: 'Utiliser le théorème spectral', entier: true, v,
            enonce: `Quel est le ${max ? 'maximum' : 'minimum'}, sur la sphère unité de $\\mathbb{R}^3$, de $$q(x, y, z) = ${c ? `${lin([[c, '(x^2 + y^2 + z^2)']])} ` : ''}${c ? '+ ' : ''}${2 * p}xy ${sg < 0 ? '-' : '+'} ${2 * q}yz\\ ?$$`,
            fautes: [[max ? c - h : c + h, max ? r`C'est la plus petite valeur propre.` : r`C'est la plus grande valeur propre.`], [max ? c + 2 * h : c - 2 * h, r`Dans la matrice d'une forme quadratique, le coefficient de $xy$ est partagé en deux.`], [max ? c + p + q : c - p - q, r`Les deux produits ne peuvent pas être maximaux en même temps : cherchez les valeurs propres de la matrice.`], [c, r`C'est une valeur propre, mais ce n'est pas celle qui donne l'extremum demandé.`]],
            h1: r`Écrivez la matrice symétrique de $q$, puis ses valeurs propres.`, h2: `Les valeurs propres sont $${c}$ et $${c === 0 ? '' : c} \\pm \\sqrt{${p}^2 + ${q}^2}$.`,
            sol: `La matrice de $q$ est $${mat([[c, p, 0], [p, c, sg * q], [0, sg * q, c]])}$. Son polynôme caractéristique est $${c === 0 ? 'X' : `(X ${c < 0 ? `+ ${-c}` : `- ${c}`})`}\\left(${c === 0 ? 'X' : `(X ${c < 0 ? `+ ${-c}` : `- ${c}`})`}^2 - ${p * p + q * q}\\right)$ : ses valeurs propres sont $${c - h}$, $${c}$ et $${c + h}$. Sur la sphère unité, $q$ varie entre la plus petite et la plus grande. Le ${max ? 'maximum' : 'minimum'} est $${v}$.`
          });
        },
        /** Degré du PGCD de deux polynômes X^a ± 1 */
        pgcdPoly() {
          const s = pick([[-1, 1], [1, -1], [1, 1], [1, 1]]);
          const deg = (a, b) => { const g = U.gcd(a, b), u = a / g, w = b / g; return s[0] < 0 && s[1] < 0 ? g : s[0] > 0 && s[1] > 0 ? (u % 2 && w % 2 ? g : 0) : (s[0] < 0 ? u : w) % 2 === 0 ? g : 0; };
          const [a, b] = cherche(() => [R(4, 40), R(4, 40)], ([x, y]) => x !== y && U.gcd(x, y) > 1 && (deg(x, y) > 0 || Math.random() < (t === 4 ? 0.3 : 0.15))), v = deg(a, b), g = U.gcd(a, b), f = (n, e) => `X^{${n}} ${e > 0 ? '+' : '-'} 1`;
          if (t === 4) { // une idée de plus : les racines communes, dont le nombre peut être nul, comptent une seule fois
            return saisie(id, t, {
              titre: 'Racines distinctes d\'un produit', skill: 'Compter des racines de l\'unité', entier: true, v: a + b - v,
              enonce: `Combien de racines complexes **distinctes** le polynôme $(${f(a, s[0])})(${f(b, s[1])})$ a-t-il ?`,
              fautes: [[a + b, r`C'est le degré du produit : les deux facteurs ont-ils une racine commune ?`], [a + b - g, r`Vous avez retiré le PGCD des deux exposants. Est-ce bien le nombre de racines communes ? Vérifiez sur $X + 1$ et $X^2 + 1$.`], [a + b - 2 * v, r`Une racine commune aux deux facteurs reste une racine du produit : combien de fois faut-il la compter ?`], [v || null, r`C'est le nombre de racines communes aux deux facteurs, et non celui des racines du produit.`]],
              h1: r`Chaque facteur est à racines simples dans $\mathbb{C}$. Y a-t-il des racines comptées deux fois ? Si oui, combien ?`, h2: `Le PGCD de $${a}$ et $${b}$ est $${g}$. Si $z$ est une racine commune, une relation de Bézout donne $z^{${g}} = \\pm 1$. Testez les deux signes.`,
              sol: `Les deux facteurs sont à racines simples : ils ont $${a}$ et $${b}$ racines. Une racine commune $z$ vérifie $z^{${g}} = \\pm 1$, par une relation de Bézout. On écrit $${a} = ${g} \\times ${a / g}$ et $${b} = ${g} \\times ${b / g}$. ${v ? `Le signe ${s[0] < 0 && s[1] < 0 ? '$+$' : '$-$'} convient, et lui seul : il y a $${g}$ racines communes, et $${a} + ${b} - ${g} = ${a + b - v}$ racines distinctes.` : `Aucun des deux signes ne donne à la fois les deux égalités : il n'y a pas de racine commune, et l'on compte $${a} + ${b} = ${a + b}$ racines distinctes.`}`
            });
          }
          return saisie(id, t, {
            titre: 'Degré d\'un PGCD de polynômes', skill: 'Calculer un PGCD de polynômes', entier: true, v,
            enonce: `Quel est le degré du PGCD de $${f(a, s[0])}$ et de $${f(b, s[1])}$ dans $\\mathbb{Q}[X]$ ?`,
            fautes: [[g, r`Une racine commune est une racine de l'unité, mais vérifiez avec un cas simple, $X + 1$ et $X^2 + 1$ : ont-ils une racine commune ?`], [0, r`Cherchez une racine complexe commune : un nombre $z$ de module $1$ dont vous connaissez deux puissances.`], [Math.min(a, b), r`Le plus petit des deux polynômes divise-t-il l'autre ?`], [2 * g, r`Comptez les racines communes : elles sont solutions d'une même équation $z^k = \pm 1$.`]],
            h1: r`Ces polynômes sont à racines simples dans $\mathbb{C}$ : le degré cherché est le nombre de racines communes.`, h2: `Le PGCD de $${a}$ et $${b}$ est $${g}$. Si $z$ est une racine commune, une relation de Bézout donne $z^{${g}} = \\pm 1$. Testez les deux signes.`,
            sol: `Une racine commune $z$ vérifie $z^{${g}} = \\pm 1$, par une relation de Bézout. On écrit $${a} = ${g} \\times ${a / g}$ et $${b} = ${g} \\times ${b / g}$. ${v ? `Le signe ${s[0] < 0 && s[1] < 0 ? '$+$' : '$-$'} convient, et lui seul : les racines communes sont les $${g}$ solutions de $z^{${g}} = ${s[0] < 0 && s[1] < 0 ? '' : '-'}1$.` : 'Aucun des deux signes ne donne à la fois les deux égalités : il n\'y a pas de racine commune, et le PGCD est constant.'} Le degré est $${v}$.`
          });
        },
        /** Explosion en temps fini */
        explosion() {
          const k = R(2, 4), c = R(1, 4), y0 = pick([Q(1), Q(2), Q(3), Q(1, 2), Q(1, 3), Q(2, 3), Q(3, 2)]), pu = (e) => Q(y0.n ** e, y0.d ** e), v = Q(pu(k - 1).d, (k - 1) * c * pu(k - 1).n);
          return saisie(id, t, {
            titre: 'Solution qui explose en temps fini', skill: 'Résoudre une équation différentielle à variables séparables', v,
            enonce: `La solution maximale de $y' = ${c === 1 ? '' : c}y^{${k}}$, $y(0) = ${y0.tex}$, est définie sur un intervalle $]\\alpha ; T[$ avec $T$ réel. Calculez $T$.`,
            fautes: [[Q(pu(k - 1).d, c * pu(k - 1).n), k > 2 ? `Vérifiez la primitive de $y^{-${k}}$ : un facteur apparaît.` : r`Reprenez la séparation des variables.`], [Q(pu(k).d, c * pu(k).n), r`Reprenez l'exposant de la primitive.`], [Q((k - 1) * c * pu(k - 1).n, pu(k - 1).d), r`Isolez $T$ : la durée diminue quand la condition initiale augmente.`]],
            h1: r`La solution est strictement positive : séparez les variables.`, h2: `On intègre $\\frac{y'}{y^{${k}}} = ${c}$ : la fonction $y^{-${k - 1}}$ est affine. Quand s'annule-t-elle ?`,
            sol: `La solution ne s'annule pas (unicité). En intégrant $y'y^{-${k}} = ${c}$, on obtient $y(x)^{-${k - 1}} = y(0)^{-${k - 1}} - ${(k - 1) * c === 1 ? '' : (k - 1) * c}x$. Le second membre s'annule en $T = ${(k - 1) * c === 1 ? '' : `\\frac{1}{${(k - 1) * c}} \\times ${Q(pu(k - 1).d, pu(k - 1).n).tex} = `}${v.tex}$, et $y$ tend vers $+\\infty$ en ce point.`
          });
        },
        /** Problème aux limites : compter les valeurs propres */
        bouts() {
          const l = R(1, 4), mixte = Math.random() < 0.5, S = R(5, 90), W = [];
          for (let n = mixte ? 0 : 1; ; n++) { const x = mixte ? Q((2 * n + 1) ** 2, 4 * l * l) : Q(n * n, l * l); if (val(x) > S) break; W.push(x); }
          const v = W.length, L = l === 1 ? r`\pi` : `${l}\\pi`;
          return saisie(id, t, {
            titre: 'Compter les solutions d\'un problème aux limites', skill: 'Résoudre un problème aux limites', entier: true, v,
            enonce: `Pour combien de réels $\\lambda \\in ]0 ; ${S}]$ le problème $y'' + \\lambda y = 0$, $y(0) = 0$, $${mixte ? `y'(${L})` : `y(${L})`} = 0$, a-t-il une solution **non nulle** ?`,
            fautes: [[Math.floor(Math.sqrt(S)), l > 1 ? r`La longueur de l'intervalle change les valeurs propres : reprenez la condition au bout droit.` : r`Quelle condition donne le bout droit : sur $y$ ou sur $y'$ ?`], [S, r`Seules certaines valeurs isolées de $\lambda$ conviennent.`], [mixte ? Math.floor(l * Math.sqrt(S)) : Math.floor(l * Math.sqrt(S) + 0.5), mixte ? r`La condition porte sur $y'$ : c'est un cosinus qui doit s'annuler.` : r`La condition porte sur $y$ : c'est un sinus qui doit s'annuler.`], [v + 1, r`La valeur $\lambda = 0$ ne compte pas, et la dernière valeur doit rester dans l'intervalle.`]],
            h1: r`Avec $y(0) = 0$ et $\lambda = \omega^2$, $\omega > 0$, quelle est la forme des solutions ?`, h2: `Les solutions sont $y(x) = c\\sin(\\omega x)$. La condition s'écrit $${mixte ? '\\cos' : '\\sin'}(${l === 1 ? '' : l}\\omega\\pi) = 0$.`,
            sol: `Avec $\\lambda = \\omega^2$, $y(x) = c\\sin(\\omega x)$, et la condition ${mixte ? `$\\cos(${l === 1 ? '' : l}\\omega\\pi) = 0$ donne $\\omega = \\frac{2n + 1}{${2 * l}}$, avec $n \\in \\mathbb{N}$` : `$\\sin(${l === 1 ? '' : l}\\omega\\pi) = 0$ donne $\\omega = ${l === 1 ? 'n' : `\\frac{n}{${l}}`}$, avec $n \\geq 1$`}. On veut $\\omega^2 \\leq ${S}$ : la dernière valeur est $\\lambda = ${W[v - 1].tex}$, et il y en a $${v}$.`
          });
        },
        /** Temps d'attente d'une séquence de pile ou face */
        attente() {
          const p = t === 3 ? pick([Q(1, 2), Q(1, 3), Q(2, 3)]) : pick([Q(1, 2), Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4)]), n = t === 3 ? R(2, 3) : R(3, 5);
          const mot = cherche(() => [...Array(n)].map(() => pick(['P', 'F'])).join(''), (m) => !(m === 'PFP' && p.txt === '1/2') && (t === 3 || m.includes('P') && m.includes('F')));
          const inv = (m) => [...m].reduce((x, c) => mul(x, c === 'P' ? Q(p.d, p.n) : Q(p.d, p.d - p.n)), Q(1));
          const bords = [...Array(n).keys()].map((i) => i + 1).filter((k) => mot.slice(0, k) === mot.slice(n - k)), v = bords.map((k) => inv(mot.slice(0, k))).reduce(add);
          const lettres = [...mot].join(', ');
          return saisie(id, t, {
            titre: 'Temps d\'attente d\'une séquence', skill: 'Calculer une espérance par conditionnement', v,
            enonce: `On lance une pièce qui donne pile (P) avec la probabilité $${p.tex}$ et face (F) sinon, les lancers étant indépendants. On s'arrête dès que la séquence ${lettres} apparaît dans $${n}$ lancers consécutifs. Quelle est l'espérance du nombre de lancers ? On admet qu'elle est finie.`,
            fautes: [[inv(mot), r`C'est l'inverse de la probabilité de la séquence : ce n'est l'espérance que si aucun début de la séquence n'est aussi une fin.`], [mul(Q(n), inv(mot)), r`On ne lance pas la pièce par blocs séparés : la séquence peut commencer à n'importe quel rang.`], [p.txt === '1/2' ? Q(2 ** n - 1) : null, r`Reprenez le système d'équations, un état par nombre de lettres déjà obtenues.`]],
            h1: r`Prenez pour état le nombre de lettres de la séquence déjà obtenues à la fin des derniers lancers.`, h2: r`Écrivez une équation par état, pour l'espérance du nombre de lancers restants. Après une mauvaise lettre, on ne repart pas toujours de zéro.`,
            sol: `On note $E_i$ le nombre moyen de lancers restants quand les $i$ premières lettres de la séquence viennent d'être obtenues : $E_{${n}} = 0$, et chaque lancer donne une équation. Le système a pour solution $E_0 = ${v.tex}$. Contrôle : on additionne les inverses des probabilités des débuts de la séquence qui sont aussi des fins. ${bords.length === 1 ? 'Ici, seule la séquence entière convient, et l\'on retrouve l\'inverse de sa probabilité.' : `Ici, ce sont les débuts de longueurs $${bords.join('$, $')}$ : $${bords.map((k) => inv(mot.slice(0, k)).tex).join(' + ')} = ${v.tex}$.`}`
          });
        },
        /** Stratégie des tiroirs : longueur du plus long cycle */
        tiroirs() {
          const [n, k] = cherche(() => { const x = t === 3 ? R(4, 9) : R(6, 11); return [x, R(Math.max(Math.ceil(x / 2), x - 3), x - 1)]; // trois fractions à ajouter au plus
          }, ([x, y]) => !(x === 4 && y === 2)), echec = Math.random() < 0.5;
          const S = [...Array(n - k).keys()].map((i) => Q(1, k + 1 + i)), E = S.reduce(add), v = echec ? E : sub(Q(1), E);
          return saisie(id, t, {
            titre: 'Joueurs et tiroirs : stratégie des cycles', skill: 'Dénombrer des permutations par leurs cycles', v,
            enonce: `$${n}$ joueurs cherchent chacun leur numéro dans $${n}$ tiroirs, où les numéros $1$ à $${n}$ ont été rangés au hasard. Chacun ouvre au plus $${k}$ tiroirs : d'abord celui qui porte son numéro, puis celui que désigne le numéro trouvé, et ainsi de suite. L'équipe gagne si **tous** trouvent leur numéro. Quelle est la probabilité que l'équipe ${echec ? 'perde' : 'gagne'} ?`,
            fautes: [[echec ? sub(Q(1), E) : E, r`Relisez la question : l'équipe gagne-t-elle ou perd-elle ?`], [Q(k ** n, n ** n), r`Avec cette stratégie, les réussites des joueurs ne sont pas indépendantes.`], [echec ? Q(n - k, n) : Q(k, n), r`C'est la probabilité pour un seul joueur : quand l'un échoue, d'autres échouent avec lui.`]],
            h1: r`À quelle condition sur les cycles de la permutation tous les joueurs réussissent-ils ?`, h2: `Il faut qu'aucun cycle ne soit plus long que $${k}$. Comme $2 \\times ${k + 1} > ${n}$, il y a au plus un cycle trop long. Quelle est la probabilité d'avoir un cycle de longueur $j$ ?`,
            sol: `L'équipe perd si et seulement si la permutation a un cycle de longueur $j > ${k}$, et il y en a alors un seul. La probabilité d'avoir un cycle de longueur $j$ est $\\frac{1}{${n}!}\\binom{${n}}{j}(j - 1)!\\,(${n} - j)! = \\frac1j$. Donc $\\mathbb{P}(\\text{perdre}) = ${S.map((x) => x.tex).join(' + ')}${S.length > 1 ? ` = ${E.tex}` : ''}$${echec ? '' : `, et $\\mathbb{P}(\\text{gagner}) = ${v.tex}$`}.`
          });
        },
        /** Triangle formé par trois céviennes : rapport d'aires */
        ceviennes() {
          const L = [Q(1, 2), Q(1, 3), Q(2, 3), Q(1, 4), Q(1, 5), Q(3, 4), Q(2, 5)], rap = (x) => Q(x.n, x.d - x.n);
          const [a, b, c] = cherche(() => { const x = pick(L); return Math.random() < 0.5 ? [x, x, x] : [x, pick(L), pick(L)]; }, (l) => { const m = l.map(rap).reduce(mul); return m.n !== m.d && !l.every((x) => x.txt === '1/4') && l.every((x) => x.d <= 4 || l.every((y) => y.txt === x.txt)); });
          const [x, y, z] = [a, b, c].map(rap), un = Q(1), num = sub(mul(mul(x, y), z), un), den = [[x, y], [y, z], [z, x]].map(([u, w]) => add(add(mul(u, w), w), un)).reduce(mul), d2 = [[x, y], [y, z], [z, x]].map(([u, w]) => add(add(mul(u, w), u), un)).reduce(mul);
          const num2 = mul(num, num), v = Q(num2.n * d2.d, num2.d * d2.n);
          return saisie(id, t, {
            titre: 'Triangle formé par trois céviennes', skill: 'Calculer un rapport d\'aires', v,
            enonce: `Dans un triangle $ABC$, on place $D$, $E$, $F$ tels que $\\overrightarrow{BD} = ${a.tex}\\overrightarrow{BC}$, $\\overrightarrow{CE} = ${b.tex}\\overrightarrow{CA}$ et $\\overrightarrow{AF} = ${c.tex}\\overrightarrow{AB}$. Les droites $(AD)$, $(BE)$ et $(CF)$ délimitent un triangle. Quel est le rapport de son aire à celle de $ABC$ ?`,
            fautes: [[Q(num2.n * den.d, num2.d * den.n), r`Vérifiez dans quel sens chaque point partage son côté.`], [sub(un, add(add(a, b), c)), r`Les trois triangles retirés se recouvrent : leurs aires ne se retranchent pas simplement.`], [mul(mul(a, b), c), r`Un produit de rapports ne suffit pas : calculez les sommets du petit triangle.`]],
            h1: r`Le rapport ne dépend pas du triangle (une application affine conserve les rapports d'aires) : choisissez des coordonnées simples.`, h2: r`Prenez $A(0 ; 0)$, $B(1 ; 0)$, $C(0 ; 1)$, écrivez les équations des trois droites, puis calculez leurs points d'intersection et un déterminant.`,
            sol: `Avec $A(0 ; 0)$, $B(1 ; 0)$ et $C(0 ; 1)$, on a $D\\left(${sub(un, a).tex} ; ${a.tex}\\right)$, $E\\left(0 ; ${sub(un, b).tex}\\right)$ et $F\\left(${c.tex} ; 0\\right)$. Les trois intersections donnent un triangle dont l'aire, rapportée à celle de $ABC$, est la valeur absolue d'un déterminant. On retrouve la formule de Routh : avec $x = \\frac{BD}{DC} = ${x.tex}$, $y = \\frac{CE}{EA} = ${y.tex}$ et $z = \\frac{AF}{FB} = ${z.tex}$, le rapport est $$\\frac{(xyz - 1)^2}{(xy + x + 1)(yz + y + 1)(zx + z + 1)} = ${v.tex}.$$`
          });
        },
        /** Distance d'un monôme à un espace de polynômes, dans L²([0 ; 1]) */
        distance() {
          const [E, k, c] = cherche(() => [pick([[0], [1], [0, 1], [0, 1], [0, 2], [1, 2], [0, 1, 2]]), R(1, 5), R(1, 3)], ([e, x, y]) => !e.includes(x) && !(e.join() === '0,1' && x === 3 && y === 1));
          const v = E.reduce((x, p) => mul(x, Q((k - p) ** 2, (k + p + 1) ** 2)), Q(c * c, 2 * k + 1)), noms = ['a', 'b', 'c'];
          const e = E.map((p, i) => ` - ${noms[i]}${p === 0 ? '' : xp(p, 't')}`).join(''), nm = E.map((p, i) => noms[i]).join(', ');
          return saisie(id, t, {
            titre: 'Meilleure approximation en moyenne quadratique', skill: 'Calculer une distance à un sous-espace', v,
            enonce: `Calculez $\\displaystyle\\min_{${E.length > 1 ? `(${nm}) \\in \\mathbb{R}^{${E.length}}` : 'a \\in \\mathbb{R}'}}\\int_0^1\\left(${c === 1 ? '' : c}${xp(k, 't')}${e}\\right)^2\\,\\mathrm{d}t$.`,
            fautes: [[Q(c * c, 2 * k + 1), r`C'est l'intégrale obtenue avec des coefficients nuls : le minimum est plus petit.`], [c > 1 ? E.reduce((x, p) => mul(x, Q((k - p) ** 2, (k + p + 1) ** 2)), Q(1, 2 * k + 1)) : null, r`Le coefficient du monôme compte aussi, et il est élevé au carré.`], [E.length > 1 ? mul(Q(c * c, 2 * k + 1), Q((k - E[0]) ** 2, (k + E[0] + 1) ** 2)) : null, r`Vous avez projeté sur une partie seulement du sous-espace.`]],
            h1: r`C'est le carré d'une distance à un sous-espace, pour le produit scalaire $\langle f, g \rangle = \int_0^1 fg$.`, h2: `La différence cherchée est orthogonale à ${E.map((p) => `$${xp(p, 't')}$`).join(', ')} : écrivez ${E.length > 1 ? `ces $${E.length}$ équations` : 'cette équation'}, avec $\\int_0^1 t^m\\,\\mathrm{d}t = \\frac{1}{m + 1}$.`,
            sol: `Le minimum est atteint au projeté orthogonal, déterminé par ${E.length > 1 ? `les $${E.length}$ équations d'orthogonalité` : 'l\'équation d\'orthogonalité'}. C'est le quotient de deux déterminants de Gram, calculables ici par la formule de Cauchy : $\\frac{${c * c}}{${2 * k + 1}} \\times ${E.map((p) => `\\left(\\frac{${k} - ${p}}{${k} + ${p} + 1}\\right)^2`).join(r` \times `)} = ${v.tex}$.`
          });
        }
      };
      const byTier = {
        1: ['cycles', 'sommePgcd', 'rang', 'telescopique', 'carres', 'independance'],
        2: ['melange', 'jetons', 'geometrique', 'relais', 'pas', 'sphere', 'carres'],
        3: ['melange', 'sphere', 'pgcdPoly', 'explosion', 'bouts', 'attente', 'tiroirs'],
        4: ['ceviennes', 'attente', 'distance', 'tiroirs', 'pgcdPoly']
      };
      return fam[pick(byTier[t])]();
    }
  };

  // Cumulable : en chargement par chapitre, chaque morceau n'apporte que ses propres chapitres
  const api = { AGREG_DEDICATED: Object.assign({}, window.MathsGenerators.AGREG_DEDICATED, DEDICATED) };
  Object.assign(window.MathsGenerators, api);
})();
