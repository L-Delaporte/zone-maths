/**
 * Cours L1-SUI : suites réelles, limites, suites extraites, suites récurrentes, équivalents. Format : README, « Cours du supérieur ». Contenu original.
 * String.raw : une seule barre oblique inverse dans les formules ; ni accent grave ni dollar suivi d'une accolade dans les textes.
 */
(function () {
  const r = String.raw;
  const py = (s) => '\n\n~~~python\n'.replace(/~/g, String.fromCharCode(96)) + s + '\n' + String.fromCharCode(96).repeat(3) + '\n\n';
  window.MATHS_COURSES = window.MATHS_COURSES || {};
  window.MATHS_COURSES['L1-SUI'] = {
    title: r`L1-SUI : Suites réelles : limites (ε-N), suites de Cauchy et Bolzano-Weierstrass`,
    domain: 'Analyse Réelle',
    intro: r`Au lycée, on dit que $\frac{1}{n}$ « se rapproche de $0$ ». Cette phrase suffit pour deviner une limite, mais pas pour démontrer quoi que ce soit. Il faut une définition précise.

**La question du chapitre :** comment prouver qu'une suite converge, surtout quand on ne connaît pas sa limite ? On dispose de plusieurs outils : la définition, l'encadrement, la monotonie, les suites extraites. Un tableau, à la partie 9, aide à choisir.`,
    prerequis: [
      { id: 'L1-REL', pour: 'borne supérieure, valeur absolue, partie entière' },
      { id: 'L1-LOG', pour: 'quantificateurs, récurrence' },
      { pour: 'suites arithmétiques et géométriques, sens de variation' }
    ],
    objectives: [
      r`Démontrer une convergence avec la définition en $\varepsilon$.`,
      r`Utiliser les théorèmes d'opérations, d'encadrement et de la limite monotone.`,
      r`Reconnaître deux suites adjacentes et encadrer leur limite.`,
      r`Utiliser les suites extraites pour prouver une divergence, et le théorème de Bolzano-Weierstrass.`,
      r`Étudier une suite $u_{n+1} = f(u_n)$.`,
      r`Résoudre une récurrence linéaire d'ordre $1$ ou $2$.`,
      r`Lever une forme indéterminée avec des équivalents.`
    ],
    keyPoints: [
      {
        title: r`1. Que veut dire « $u_n$ tend vers $\ell$ » ?`,
        content: r`:::idee
On fixe une marge d'erreur, aussi petite que l'on veut. À partir d'un certain rang, **tous** les termes sont à moins de cette marge de $\ell$.
:::

:::definition
• $(u_n)$ **converge** vers le réel $\ell$ si
$$\forall \varepsilon > 0,\ \exists N \in \mathbb{N},\ \forall n \ge N,\ |u_n - \ell| \le \varepsilon.$$
• $(u_n)$ **tend vers $+\infty$** si, pour tout réel $A$, il existe $N$ tel que $u_n \ge A$ pour tout $n \ge N$.
• Une suite qui ne converge pas **diverge**. Elle peut tendre vers $+\infty$ ou $-\infty$, ou n'avoir aucune limite.
:::

<svg class="geo-svg-figure" viewBox="0 0 440 230" width="440" height="230" style="width:100%; max-width:440px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Points d’une suite et bande horizontale entre ℓ − ε et ℓ + ε. À partir du rang N = 8, tous les points sont dans la bande." xmlns="http://www.w3.org/2000/svg"><defs><marker id="suia-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><path d="M60.6,113.1 L423,113.1 L423,71.1 L60.6,71.1 Z" fill="var(--fig-vert, #047857)" fill-opacity="0.16" stroke="none"/><line x1="50" y1="197.2" x2="430" y2="197.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suia-m)"/><line x1="60.6" y1="213" x2="60.6" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suia-m)"/><line x1="201.3" y1="193.2" x2="201.3" y2="201.2" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="56.6" y1="92.1" x2="64.6" y2="92.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="56.6" y1="71.1" x2="64.6" y2="71.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="56.6" y1="113.1" x2="64.6" y2="113.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="60.6" y1="92.1" x2="423" y2="92.1" stroke="var(--fig-vert, #047857)" stroke-width="1.4"/><line x1="201.3" y1="197.2" x2="201.3" y2="23.8" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="78.1" cy="172.7" r="3.6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="95.7" cy="99.6" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="113.3" cy="53.3" r="3.6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="130.9" cy="128.4" r="3.6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="148.5" cy="77.2" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="166.1" cy="83.4" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="183.7" cy="113.5" r="3.6" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="201.3" cy="73.5" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="218.9" cy="97.3" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="236.5" cy="101.2" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="254.1" cy="76.6" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="271.7" cy="103.5" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="289.3" cy="91.4" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="306.9" cy="83" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="324.4" cy="104.2" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="342" cy="85" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="359.6" cy="90.3" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="377.2" cy="100.9" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="394.8" cy="82.6" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="412.4" cy="96.2" r="3.6" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="201.3" y="215.2" fill="var(--text-main, #0f172a)" text-anchor="middle" font-size="13" font-weight="400">N</text><text x="52.6" y="97.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ</text><text x="52.6" y="76.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ + ε</text><text x="52.6" y="118.1" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ − ε</text><text x="424.7" y="215.2" fill="var(--text-muted, #64748b)" text-anchor="end">n</text></g></svg>

:::exemple
Pour $u_n = \dfrac{1}{n}$ et $\ell = 0$ : avec $\varepsilon = 0{,}01$, le rang $N = 100$ convient, car $\frac{1}{n} \le 0{,}01$ pour tout $n \ge 100$. Pour $\varepsilon > 0$ quelconque, tout entier $N \ge \frac{1}{\varepsilon}$ convient.
:::

Le rang $N$ dépend de $\varepsilon$ : plus la marge est petite, plus il faut attendre.

:::theoreme
La limite d'une suite convergente est **unique**. De plus, toute suite convergente est **bornée**.
:::

:::demonstration de l'unicité
1. Supposons $u_n \to \ell$ et $u_n \to \ell'$ avec $\ell \neq \ell'$. On pose $\varepsilon = \dfrac{|\ell - \ell'|}{3} > 0$.
2. Pour $n$ assez grand, on a à la fois $|u_n - \ell| \le \varepsilon$ et $|u_n - \ell'| \le \varepsilon$.
3. Par l'inégalité triangulaire, $|\ell - \ell'| \le |\ell - u_n| + |u_n - \ell'| \le 2\varepsilon = \frac{2}{3}|\ell - \ell'|$ : contradiction.
:::

:::demonstration du caractère borné
1. Avec $\varepsilon = 1$, il existe $N$ tel que $|u_n| \le |\ell| + 1$ pour tout $n \ge N$.
2. Il ne reste qu'un nombre **fini** de termes, $u_0, \dots, u_{N-1}$. Le plus grand des nombres $|u_0|, \dots, |u_{N-1}|, |\ell| + 1$ majore tous les $|u_n|$.
:::

:::contre-exemple
Une suite bornée ne converge pas forcément : $u_n = (-1)^n$ est bornée et diverge.
:::

:::question Si $u_n \to 3$, peut-on affirmer que $u_n > 2$ à partir d'un certain rang ?
Oui. On applique la définition avec $\varepsilon = 0{,}5$ : à partir d'un rang $N$, $u_n \ge 2{,}5 > 2$.
:::`
      },
      {
        title: r`2. Calculer avec les limites`,
        content: r`:::propriete Opérations
Si $u_n \to \ell$ et $v_n \to \ell'$ (réels), alors $u_n + v_n \to \ell + \ell'$ et $u_nv_n \to \ell\ell'$. Si de plus $\ell' \neq 0$, $\dfrac{u_n}{v_n} \to \dfrac{\ell}{\ell'}$.
:::

:::demonstration pour la somme et le produit
1. **Somme.** Soit $\varepsilon > 0$. À partir d'un certain rang, $|u_n - \ell| \le \frac{\varepsilon}{2}$ et $|v_n - \ell'| \le \frac{\varepsilon}{2}$. Donc $|(u_n + v_n) - (\ell + \ell')| \le \varepsilon$.
2. **Produit.** On écrit $u_nv_n - \ell\ell' = u_n(v_n - \ell') + \ell'(u_n - \ell)$.
3. La suite $(u_n)$ est bornée par un réel $M$. Donc $|u_nv_n - \ell\ell'| \le M|v_n - \ell'| + |\ell'||u_n - \ell|$, qui tend vers $0$.
:::

:::attention Formes indéterminées
$\infty - \infty$, $\ 0 \times \infty$, $\ \dfrac{\infty}{\infty}$, $\ \dfrac{0}{0}$ et $\ 1^{\infty}$. Dans ces cas, il faut transformer l'expression (partie 8).
:::

:::theoreme Comparer deux suites
On suppose les inégalités vraies à partir d'un certain rang.
• **Encadrement** : si $v_n \le u_n \le w_n$ et si $v_n \to \ell$, $w_n \to \ell$, alors $u_n \to \ell$.
• **Minoration** : si $u_n \ge v_n$ et $v_n \to +\infty$, alors $u_n \to +\infty$.
• **Passage à la limite** : si $u_n \le v_n$ et si les deux suites convergent, alors $\lim u_n \le \lim v_n$.
:::

:::exemple
$\left|\dfrac{\sin n}{n}\right| \le \dfrac{1}{n}$, donc $\dfrac{\sin n}{n} \to 0$, même si $\sin n$ n'a pas de limite.
:::

:::attention
Le théorème d'encadrement **prouve** que la limite existe. Le passage à la limite, lui, suppose qu'on le sait déjà. De plus, une inégalité stricte devient large : $\frac{1}{n} > 0$, mais $\lim \frac{1}{n} = 0$.
:::`
      },
      {
        title: r`3. Suites monotones : converger sans connaître la limite`,
        content: r`:::idee
Une suite qui monte toujours sans dépasser un plafond finit par se stabiliser.
:::

:::theoreme Théorème de la limite monotone
• Toute suite croissante et majorée converge, vers la borne supérieure de ses termes.
• Toute suite croissante et non majorée tend vers $+\infty$.

De même, une suite décroissante converge si elle est minorée, et tend vers $-\infty$ sinon.
:::

:::demonstration
1. **Cas majoré.** L'ensemble des $u_n$ est non vide et majoré : il a une borne supérieure $\ell$.
2. Soit $\varepsilon > 0$. $\ell - \varepsilon$ n'est pas un majorant : il existe $N$ tel que $u_N > \ell - \varepsilon$.
3. Pour $n \ge N$, la croissance donne $\ell - \varepsilon < u_N \le u_n \le \ell$. Donc $u_n \to \ell$.
4. **Cas non majoré.** Pour tout réel $A$, il existe $N$ tel que $u_N > A$. Alors $u_n \ge u_N > A$ pour tout $n \ge N$.
:::

:::exemple
$u_n = \displaystyle\sum_{k=1}^{n} \frac{1}{k^2}$ est croissante. Pour $k \ge 2$, $\dfrac{1}{k^2} \le \dfrac{1}{k(k-1)} = \dfrac{1}{k-1} - \dfrac{1}{k}$. En additionnant, $u_n \le 1 + 1 - \dfrac{1}{n} \le 2$. Donc $(u_n)$ converge, alors qu'on n'a pas calculé sa limite.
:::

:::attention
Le majorant trouvé n'est pas forcément la limite. Ici, on sait seulement que la limite est au plus $2$.
:::

:::question Une suite croissante peut-elle diverger sans tendre vers $+\infty$ ?
Non. Une suite croissante a toujours une limite : finie si elle est majorée, $+\infty$ sinon.
:::`
      },
      {
        title: r`4. Suites adjacentes : prendre la limite en tenaille`,
        content: r`:::definition
$(u_n)$ et $(v_n)$ sont **adjacentes** si $(u_n)$ est croissante, $(v_n)$ est décroissante et $v_n - u_n \to 0$.
:::

<svg class="geo-svg-figure" viewBox="0 0 420 215" width="420" height="215" style="width:100%; max-width:420px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Deux suites adjacentes : les points de la suite u montent, ceux de la suite v descendent, et les deux se rapprochent de la même valeur ℓ." xmlns="http://www.w3.org/2000/svg"><defs><marker id="suib-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="30" y1="194.1" x2="400" y2="194.1" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suib-m)"/><line x1="48.5" y1="203" x2="48.5" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suib-m)"/><line x1="44.5" y1="105.5" x2="52.5" y2="105.5" stroke="var(--text-muted, #64748b)" stroke-width="1.4"/><line x1="48.5" y1="105.5" x2="387.7" y2="105.5" stroke="var(--fig-vert, #047857)" stroke-width="1.4" stroke-dasharray="5 4"/><circle cx="79.3" cy="180.8" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="79.3" cy="30.2" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="110.2" cy="156.7" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="110.2" cy="54.3" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="141" cy="140.3" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="141" cy="70.7" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="171.8" cy="129.2" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="171.8" cy="81.8" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="202.7" cy="121.6" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="202.7" cy="89.4" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="233.5" cy="116.5" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="233.5" cy="94.5" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="264.3" cy="112.9" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="264.3" cy="98.1" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="295.2" cy="110.6" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="295.2" cy="100.4" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="326" cy="108.9" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="326" cy="102.1" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><circle cx="356.8" cy="107.8" r="3.8" fill="var(--fig-bleu, #2563eb)" stroke="var(--fig-bleu, #2563eb)" stroke-width="0"/><circle cx="356.8" cy="103.2" r="3.8" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="40.5" y="110.5" fill="var(--text-main, #0f172a)" text-anchor="end" font-size="13" font-weight="400">ℓ</text><text x="119.4" y="43.5" fill="var(--fig-rouge, #dc2626)">v décroît</text><text x="119.4" y="169.8" fill="var(--fig-bleu, #2563eb)">u croît</text><text x="396.9" y="212.1" fill="var(--text-muted, #64748b)" text-anchor="end">n</text></g></svg>

:::theoreme
Deux suites adjacentes convergent vers la **même** limite $\ell$. De plus, $u_n \le \ell \le v_n$ pour tout $n$.
:::

:::demonstration
1. La suite $w_n = v_n - u_n$ est décroissante et tend vers $0$. Donc $w_n \ge 0$ : si $w_p < 0$, on aurait $w_n \le w_p < 0$ pour $n \ge p$, et la limite ne serait pas $0$.
2. On a donc $u_0 \le u_n \le v_n \le v_0$. La suite $(u_n)$ est croissante et majorée, $(v_n)$ est décroissante et minorée : elles convergent vers $\ell$ et $\ell'$.
3. $\ell' - \ell = \lim (v_n - u_n) = 0$, donc $\ell = \ell'$.
4. $(u_n)$ croît vers $\ell$, donc $u_n \le \ell$. De même, $\ell \le v_n$.
:::

:::exemple Encadrer $e$
$u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \dfrac{1}{n \times n!}$ (pour $n \ge 1$) sont adjacentes, et leur limite est $e$. Pour $n = 5$ : $2{,}7166 < e < 2{,}7184$.
:::`
      },
      {
        title: r`5. Suites extraites, Bolzano-Weierstrass et Cauchy`,
        content: r`:::definition
Une **suite extraite** de $(u_n)$ s'obtient en ne gardant que certains termes, dans l'ordre : $(u_{\varphi(n)})$, où $\varphi : \mathbb{N} \to \mathbb{N}$ est strictement croissante. Si elle converge, sa limite est une **valeur d'adhérence** de $(u_n)$.
:::

:::exemple
$(u_{2n})$ garde les termes d'indice pair, $(u_{2n+1})$ ceux d'indice impair, $(u_{n^2})$ les termes d'indice $0, 1, 4, 9, \dots$
:::

:::propriete
• Si $u_n \to \ell$, **toute** suite extraite tend vers $\ell$.
• Si $u_{2n} \to \ell$ et $u_{2n+1} \to \ell$, alors $u_n \to \ell$.
:::

La première propriété sert surtout à prouver une divergence : deux suites extraites qui ont des limites différentes suffisent.

:::exemple
$u_n = (-1)^n$ : $u_{2n} = 1$ et $u_{2n+1} = -1$. La suite diverge.
:::

:::theoreme Bolzano-Weierstrass
De toute suite réelle **bornée**, on peut extraire une suite convergente.
:::

La démonstration, par dichotomie, est au chapitre L1-PRF.

:::definition Suite de Cauchy
$(u_n)$ est **de Cauchy** si ses termes finissent par être tous proches **les uns des autres** :
$$\forall \varepsilon > 0,\ \exists N,\ \forall p, q \ge N,\ |u_p - u_q| \le \varepsilon.$$
:::

:::theoreme $\mathbb{R}$ est complet
Une suite réelle converge si et seulement si elle est de Cauchy.
:::

:::demonstration
1. **Converge ⟹ Cauchy.** Si $|u_n - \ell| \le \frac{\varepsilon}{2}$ pour $n \ge N$, alors $|u_p - u_q| \le |u_p - \ell| + |\ell - u_q| \le \varepsilon$ pour $p, q \ge N$.
2. **Cauchy ⟹ bornée.** Avec $\varepsilon = 1$, on a $|u_n| \le |u_N| + 1$ pour $n \ge N$. Les premiers termes sont en nombre fini.
3. **Extraction.** Par Bolzano-Weierstrass, une suite extraite $(u_{\varphi(n)})$ converge vers un réel $\ell$.
4. **Conclusion.** Pour $n$ assez grand, $|u_n - \ell| \le |u_n - u_{\varphi(n)}| + |u_{\varphi(n)} - \ell| \le 2\varepsilon$, car $\varphi(n) \ge n$. Donc $u_n \to \ell$.
:::

:::attention
Regarder deux termes **consécutifs** ne suffit pas. Pour $u_n = \sqrt{n}$, $u_{n+1} - u_n \to 0$, et pourtant $u_n \to +\infty$.
:::

:::question Une suite dont les suites extraites $(u_{2n})$ et $(u_{3n})$ convergent vers $1$ converge-t-elle ?
Pas forcément. Les indices $1, 5, 7, 11, \dots$ ne sont ni pairs ni multiples de $3$. On peut prendre $u_n = 0$ pour ces indices et $u_n = 1$ pour les autres.
:::`
      },
      {
        title: r`6. Suites définies par $u_{n+1} = f(u_n)$`,
        content: r`On suppose que $f$ est définie sur un intervalle $I$ **stable** : $f(x) \in I$ pour tout $x \in I$. Si $u_0 \in I$, tous les termes existent et restent dans $I$.

:::theoreme Les seules limites possibles
Si $f$ est continue sur $I$ et si $u_n \to \ell$ avec $\ell \in I$, alors $f(\ell) = \ell$. On dit que $\ell$ est un **point fixe** de $f$.
:::

Sur un dessin, les points fixes sont les intersections de la courbe avec la droite $y = x$.

<svg class="geo-svg-figure" viewBox="0 0 330 270" width="330" height="270" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Suite récurrente avec f croissante : le tracé forme un escalier entre la courbe de f et la droite y = x, et monte vers le point fixe ℓ." xmlns="http://www.w3.org/2000/svg"><defs><marker id="suic-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="26" y1="229.6" x2="316" y2="229.6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suic-m)"/><line x1="42.1" y1="243" x2="42.1" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suic-m)"/><line x1="42.1" y1="229.6" x2="300" y2="14.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><path d="M42.1,162.4 L46.5,160.2 L51,158 L55.4,155.8 L59.8,153.6 L64.3,151.4 L68.7,149.1 L73.1,146.9 L77.5,144.7 L82,142.5 L86.4,140.3 L90.8,138.1 L95.2,135.9 L99.7,133.6 L104.1,131.4 L108.5,129.2 L113,127 L117.4,124.8 L121.8,122.6 L126.2,120.4 L130.7,118.1 L135.1,115.9 L139.5,113.7 L144,111.5 L148.4,109.3 L152.8,107.1 L157.2,104.9 L161.7,102.6 L166.1,100.4 L170.5,98.2 L174.9,96 L179.4,93.8 L183.8,91.6 L188.2,89.4 L192.7,87.1 L197.1,84.9 L201.5,82.7 L205.9,80.5 L210.4,78.3 L214.8,76.1 L219.2,73.9 L223.7,71.6 L228.1,69.4 L232.5,67.2 L236.9,65 L241.4,62.8 L245.8,60.6 L250.2,58.4 L254.6,56.1 L259.1,53.9 L263.5,51.7 L267.9,49.5 L272.4,47.3 L276.8,45.1 L281.2,42.9 L285.6,40.6 L290.1,38.4 L294.5,36.2 L298.9,34 L303.4,31.8 L307.8,29.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><path d="M66.3,229.6 L66.3,150.3 L137.2,150.3 L137.2,114.9 L179.7,114.9 L179.7,93.6 L205.2,93.6 L205.2,80.9 L220.5,80.9 L220.5,73.2 L229.7,73.2 L229.7,68.6 L235.2,68.6 L235.2,65.8 L238.5,65.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="243.5" y1="229.6" x2="243.5" y2="61.7" stroke="var(--fig-vert, #047857)" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="243.5" cy="61.7" r="3.8" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="0"/><line x1="66.3" y1="229.6" x2="66.3" y2="150.3" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="66.3" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="137.2" y1="229.6" x2="137.2" y2="114.9" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="137.2" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="179.7" y1="229.6" x2="179.7" y2="93.6" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="179.7" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="243.5" y="249.6" fill="var(--fig-vert, #047857)" text-anchor="middle">ℓ</text><text x="66.3" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₀</text><text x="137.2" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₁</text><text x="179.7" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₂</text><text x="285.9" y="20.7" fill="var(--text-muted, #64748b)" text-anchor="end">y = x</text><text x="307.9" y="71" fill="var(--fig-bleu, #2563eb)" text-anchor="end">y = f(x)</text></g></svg>

<svg class="geo-svg-figure" viewBox="0 0 330 270" width="330" height="270" style="width:100%; max-width:330px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="Suite récurrente avec f décroissante : le tracé s’enroule autour du point fixe ℓ, comme une coquille d’escargot. Les termes sont tour à tour à gauche et à droite de ℓ." xmlns="http://www.w3.org/2000/svg"><defs><marker id="suid-m" markerWidth="9" markerHeight="8" refX="8" refY="4" orient="auto" markerUnits="userSpaceOnUse"><path d="M0,0 L9,4 L0,8 z" fill="var(--text-muted, #64748b)"/></marker></defs><line x1="26" y1="229.6" x2="316" y2="229.6" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suid-m)"/><line x1="42.1" y1="243" x2="42.1" y2="8" stroke="var(--text-muted, #64748b)" stroke-width="1.4" marker-end="url(#suid-m)"/><line x1="42.1" y1="229.6" x2="300" y2="14.6" stroke="var(--text-muted, #64748b)" stroke-width="1.5"/><path d="M42.1,28.1 L46.5,30.8 L51,33.5 L55.4,36.1 L59.8,38.8 L64.3,41.4 L68.7,44.1 L73.1,46.7 L77.5,49.4 L82,52.1 L86.4,54.7 L90.8,57.4 L95.2,60 L99.7,62.7 L104.1,65.3 L108.5,68 L113,70.7 L117.4,73.3 L121.8,76 L126.2,78.6 L130.7,81.3 L135.1,83.9 L139.5,86.6 L144,89.3 L148.4,91.9 L152.8,94.6 L157.2,97.2 L161.7,99.9 L166.1,102.5 L170.5,105.2 L174.9,107.9 L179.4,110.5 L183.8,113.2 L188.2,115.8 L192.7,118.5 L197.1,121.1 L201.5,123.8 L205.9,126.5 L210.4,129.1 L214.8,131.8 L219.2,134.4 L223.7,137.1 L228.1,139.7 L232.5,142.4 L236.9,145.1 L241.4,147.7 L245.8,150.4 L250.2,153 L254.6,155.7 L259.1,158.3 L263.5,161 L267.9,163.7 L272.4,166.3 L276.8,169 L281.2,171.6 L285.6,174.3 L290.1,176.9 L294.5,179.6 L298.9,182.3 L303.4,184.9 L307.8,187.6" fill="none" stroke="var(--fig-bleu, #2563eb)" stroke-width="2.4"/><path d="M66.3,229.6 L66.3,42.6 L266.4,42.6 L266.4,162.7 L122.3,162.7 L122.3,76.3 L226,76.3 L226,138.5 L151.4,138.5 L151.4,93.7 L205.1,93.7 L205.1,126 L166.4,126 L166.4,102.7 L194.3,102.7 L194.3,119.5 L174.2,119.5 L174.2,107.4 L188.7,107.4 L188.7,116.1 L178.3,116.1 L178.3,109.8 L185.8,109.8" fill="none" stroke="var(--fig-rouge, #dc2626)" stroke-width="1.8"/><line x1="182.6" y1="229.6" x2="182.6" y2="112.5" stroke="var(--fig-vert, #047857)" stroke-width="1.3" stroke-dasharray="5 4"/><circle cx="182.6" cy="112.5" r="3.8" fill="var(--fig-vert, #047857)" stroke="var(--fig-vert, #047857)" stroke-width="0"/><line x1="66.3" y1="229.6" x2="66.3" y2="42.6" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="66.3" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="266.4" y1="229.6" x2="266.4" y2="162.7" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="266.4" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><line x1="122.3" y1="229.6" x2="122.3" y2="76.3" stroke="var(--text-muted, #64748b)" stroke-width="1" stroke-dasharray="2 3"/><circle cx="122.3" cy="229.6" r="3" fill="var(--fig-rouge, #dc2626)" stroke="var(--fig-rouge, #dc2626)" stroke-width="0"/><g font-family="system-ui, sans-serif" font-size="14" font-weight="700"><text x="182.6" y="249.6" fill="var(--fig-vert, #047857)" text-anchor="middle">ℓ</text><text x="66.3" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₀</text><text x="266.4" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₁</text><text x="122.3" y="249.6" fill="var(--fig-rouge, #dc2626)" text-anchor="middle">u₂</text><text x="285.9" y="20.7" fill="var(--text-muted, #64748b)" text-anchor="end">y = x</text><text x="70.3" y="28.1" fill="var(--fig-bleu, #2563eb)">y = f(x)</text></g></svg>

:::propriete Le sens de variation de $f$ donne la forme de la suite
• Si $f$ est **croissante**, $(u_n)$ est monotone : croissante si $u_1 \ge u_0$, décroissante si $u_1 \le u_0$. C'est le dessin en escalier.
• Si $f$ est **décroissante**, $(u_{2n})$ et $(u_{2n+1})$ sont monotones de sens contraires. C'est le dessin en escargot.
:::

:::demonstration
1. **$f$ croissante.** Si $u_n \le u_{n+1}$, alors $f(u_n) \le f(u_{n+1})$, soit $u_{n+1} \le u_{n+2}$. On conclut par récurrence à partir de $u_0 \le u_1$. L'autre cas est identique.
2. **$f$ décroissante.** Alors $f \circ f$ est croissante, et $u_{n+2} = (f \circ f)(u_n)$. On applique le premier point aux suites $(u_{2n})$ et $(u_{2n+1})$. Comme $u_{2n+1} = f(u_{2n})$ et que $f$ est décroissante, leurs sens sont contraires.
:::

:::theoreme Fonction contractante
On suppose qu'il existe $k \in [0 ; 1[$ tel que $|f(x) - f(y)| \le k|x - y|$ sur $I$, et que $\ell \in I$ est un point fixe. Alors
$$|u_n - \ell| \le k^n|u_0 - \ell|, \quad \text{donc } u_n \to \ell.$$
C'est le cas si $f$ est dérivable avec $|f'| \le k$ sur $I$ (inégalité des accroissements finis, chapitre L1-CNT).
:::

:::demonstration
$|u_{n+1} - \ell| = |f(u_n) - f(\ell)| \le k|u_n - \ell|$. On conclut par récurrence.
:::

:::exemple
$f(x) = \cos x$ sur $I = [0 ; 1]$. $I$ est stable, car $\cos 1 \approx 0{,}54 \le \cos x \le 1$. De plus, $|f'(x)| = \sin x \le \sin 1 < 0{,}85$. La suite $u_{n+1} = \cos(u_n)$ converge donc vers l'unique solution de $\cos \ell = \ell$.
:::` + py(r`from math import cos

u = 0
for n in range(100):
    u = cos(u)
print(u)   # environ 0.739085`) + r`:::attention
Résoudre $f(\ell) = \ell$ ne prouve pas la convergence. Pour $u_0 = 1$ et $u_{n+1} = 2u_n$, le seul point fixe est $0$, alors que $u_n = 2^n \to +\infty$.
:::`
      },
      {
        title: r`7. Deux récurrences que l'on sait résoudre`,
        content: r`:::propriete Suites arithmético-géométriques
Soit $u_{n+1} = au_n + b$ avec $a \neq 1$. On note $\ell = \dfrac{b}{1 - a}$ le point fixe. Alors
$$u_n = \ell + a^n(u_0 - \ell).$$
:::

:::demonstration
On soustrait $u_{n+1} = au_n + b$ et $\ell = a\ell + b$ : $u_{n+1} - \ell = a(u_n - \ell)$. La suite $(u_n - \ell)$ est géométrique de raison $a$.
:::

:::exemple
$u_0 = 1$ et $u_{n+1} = \frac{1}{3}u_n + 2$. Ici $\ell = 3$, donc $u_n = 3 - \dfrac{2}{3^n} \to 3$. Si $|a| < 1$, la suite converge toujours vers $\ell$.
:::

**Récurrences d'ordre 2.** On cherche les suites réelles telles que $u_{n+2} = au_{n+1} + bu_n$, avec $b \neq 0$. On essaie $u_n = \rho^n$ : cela marche si $\rho$ est solution de l'**équation caractéristique** $\rho^2 = a\rho + b$.

:::theoreme
Soit $\Delta = a^2 + 4b$ le discriminant de l'équation caractéristique.

| $\Delta$ | Racines | Solutions |
|:---|:---|:---|
| $\Delta > 0$ | $\rho_1 \neq \rho_2$ | $\lambda\rho_1^n + \mu\rho_2^n$ |
| $\Delta = 0$ | $\rho_0$ double | $(\lambda + \mu n)\rho_0^n$ |
| $\Delta < 0$ | $Re^{\pm i\theta}$ | $R^n(\lambda\cos n\theta + \mu\sin n\theta)$ |

Les réels $\lambda$ et $\mu$ sont déterminés par $u_0$ et $u_1$.
:::

:::demonstration
1. **Dimension.** L'ensemble $S$ des solutions est un espace vectoriel. Une solution est déterminée par $u_0$ et $u_1$, que l'on peut choisir librement. Donc $\dim S = 2$ : deux solutions non proportionnelles forment une base.
2. **$\Delta > 0$.** $(\rho_1^n)$ et $(\rho_2^n)$ sont solutions et ne sont pas proportionnelles.
3. **$\Delta = 0$.** Alors $\rho_0 = \frac{a}{2}$ et $(n\rho_0^n)$ est aussi solution. En effet, $a(n+1)\rho_0^{n+1} + bn\rho_0^n = \rho_0^n\big(n(a\rho_0 + b) + a\rho_0\big)$. Comme $a\rho_0 + b = \rho_0^2$ et $a\rho_0 = 2\rho_0^2$, on trouve $(n + 2)\rho_0^{n+2}$.
4. **$\Delta < 0$.** La suite complexe $(Re^{i\theta})^n$ vérifie la relation. Comme $a$ et $b$ sont réels, sa partie réelle et sa partie imaginaire aussi.
:::

:::exemple Racine double
$u_{n+2} = 4u_{n+1} - 4u_n$, $u_0 = 1$, $u_1 = 4$. L'équation $\rho^2 - 4\rho + 4 = 0$ a pour racine double $2$. Donc $u_n = (\lambda + \mu n)2^n$, avec $\lambda = 1$ et $2(1 + \mu) = 4$. On trouve $u_n = (n + 1)2^n$.
:::`
      },
      {
        title: r`8. Comparer deux suites : négligeable, équivalente`,
        content: r`:::idee
Pour une limite, seul compte le terme le plus fort. Dans $n^2 + 3n$, quand $n$ est grand, $3n$ ne pèse presque rien à côté de $n^2$.
:::

:::definition
On suppose $v_n \neq 0$ à partir d'un certain rang.
• $u_n = o(v_n)$ ($u_n$ est **négligeable** devant $v_n$) si $\dfrac{u_n}{v_n} \to 0$.
• $u_n = O(v_n)$ ($u_n$ est **dominée** par $v_n$) si $\left(\dfrac{u_n}{v_n}\right)$ est bornée.
• $u_n \sim v_n$ ($u_n$ est **équivalente** à $v_n$) si $\dfrac{u_n}{v_n} \to 1$, c'est-à-dire si $u_n = v_n + o(v_n)$.
:::

:::exemple
$n^2 + 3n \sim n^2$, car $\dfrac{n^2 + 3n}{n^2} = 1 + \dfrac{3}{n} \to 1$.
:::

:::propriete Croissances comparées
Pour $\alpha, \beta > 0$ et $q > 1$ : $(\ln n)^{\alpha} = o(n^{\beta})$, $\ n^{\beta} = o(q^n)$ et $q^n = o(n!)$.
:::

:::propriete Équivalents usuels
Si $u_n \to 0$ avec $u_n \neq 0$ :

| Expression | Équivalent |
|:---|:---|
| $\sin u_n$, $\ \tan u_n$ | $u_n$ |
| $\ln(1 + u_n)$, $\ e^{u_n} - 1$ | $u_n$ |
| $1 - \cos u_n$ | $\frac{1}{2}u_n^2$ |
| $(1 + u_n)^{\alpha} - 1$, $\ \alpha \neq 0$ | $\alpha u_n$ |
:::

:::propriete Règles de calcul
• Les équivalents se multiplient, se divisent et s'élèvent à une puissance **fixe**.
• Si $u_n \sim v_n$ et $v_n \to \ell$ (fini ou infini), alors $u_n \to \ell$. À partir d'un certain rang, $u_n$ et $v_n$ ont le même signe.
:::

:::attention Deux opérations interdites
• **Additionner** : $n + 1 \sim n$ et $-n \sim -n$, mais la somme vaut $1$, pas $0$. On n'écrit d'ailleurs jamais $u_n \sim 0$.
• **Composer avec une fonction** : $n^2 + n \sim n^2$, mais $\dfrac{e^{n^2 + n}}{e^{n^2}} = e^n \to +\infty$.
:::

:::question Quelle est la limite de $n\sin\frac{2}{n}$ ?
$\frac{2}{n} \to 0$, donc $\sin\frac{2}{n} \sim \frac{2}{n}$ et $n\sin\frac{2}{n} \sim 2$. La limite est $2$.
:::`
      },
      {
        title: r`9. Choisir le bon outil ; moyennes et limites supérieures`,
        content: r`| Ce que l'on voit | Outil |
|:---|:---|
| une forme indéterminée | équivalents, quantité conjuguée |
| $\sin$, $\cos$, $(-1)^n$, $\lfloor\ \rfloor$ | encadrement |
| une somme de termes positifs | limite monotone |
| $u_{n+1} = f(u_n)$ | intervalle stable, puis monotonie |
| un comportement qui alterne | suites extraites |
| deux suites qui s'encadrent | suites adjacentes |

:::theoreme Moyennes de Cesàro
Si $u_n \to \ell$ (fini ou infini), alors $v_n = \dfrac{u_1 + u_2 + \dots + u_n}{n} \to \ell$.
:::

:::demonstration pour $\ell$ réel
1. Soit $\varepsilon > 0$ et $N$ tel que $|u_k - \ell| \le \frac{\varepsilon}{2}$ pour tout $k > N$.
2. On coupe la somme au rang $N$. Pour $n > N$ : $|v_n - \ell| \le \dfrac{1}{n}\displaystyle\sum_{k=1}^{N} |u_k - \ell| + \dfrac{1}{n}\sum_{k=N+1}^{n} |u_k - \ell|$.
3. La première somme est un nombre fixe $C$, donc $\frac{C}{n} \le \frac{\varepsilon}{2}$ pour $n$ assez grand.
4. Le second terme est au plus $\dfrac{n - N}{n} \times \dfrac{\varepsilon}{2} \le \dfrac{\varepsilon}{2}$. Donc $|v_n - \ell| \le \varepsilon$.
:::

:::contre-exemple
La réciproque est fausse : $u_n = (-1)^n$ diverge, mais $|v_n| \le \frac{1}{n}$, donc $v_n \to 0$.
:::

:::definition Limites supérieure et inférieure
Soit $(u_n)$ une suite bornée. La suite $s_n = \displaystyle\sup_{k \ge n} u_k$ est décroissante et minorée, et $i_n = \displaystyle\inf_{k \ge n} u_k$ est croissante et majorée. Elles convergent. On note
$$\limsup u_n = \lim s_n \quad \text{et} \quad \liminf u_n = \lim i_n.$$
:::

:::propriete (admise)
• $\limsup u_n$ est la plus grande valeur d'adhérence de $(u_n)$, $\liminf u_n$ la plus petite.
• $(u_n)$ converge si et seulement si $\liminf u_n = \limsup u_n$.
:::

:::exemple
Pour $u_n = (-1)^n\left(1 + \frac{1}{n}\right)$ : $u_{2n} \to 1$ et $u_{2n+1} \to -1$. Toute suite extraite contient une infinité d'indices pairs ou une infinité d'indices impairs. Les seules valeurs d'adhérence sont donc $1$ et $-1$ : $\limsup u_n = 1$ et $\liminf u_n = -1$.
:::`
      }
    ],
    methods: [
      {
        title: 'Méthode : Démontrer une convergence avec la définition',
        example: r`Démontrer avec la définition que $\dfrac{2n + 1}{n + 3} \to 2$.`,
        steps: [
          r`**Calculer l'écart.** $\left|\dfrac{2n + 1}{n + 3} - 2\right| = \left|\dfrac{2n + 1 - 2n - 6}{n + 3}\right| = \dfrac{5}{n + 3}$.`,
          r`**Majorer simplement.** Pour $n \ge 1$, $\dfrac{5}{n + 3} \le \dfrac{5}{n}$.`,
          r`**Choisir le rang.** Soit $\varepsilon > 0$. On prend un entier $N \ge \dfrac{5}{\varepsilon}$, avec $N \ge 1$. Il existe d'après la propriété d'Archimède.`,
          r`**Conclure.** Pour tout $n \ge N$, $|u_n - 2| \le \dfrac{5}{n} \le \dfrac{5}{N} \le \varepsilon$. Donc $u_n \to 2$. Par exemple, $N = 500$ convient pour $\varepsilon = 0{,}01$.`
        ]
      },
      {
        title: 'Méthode : Étudier une suite récurrente u(n+1) = f(u(n))',
        example: r`Étudier la suite définie par $u_0 = 1$ et $u_{n+1} = \sqrt{2 + u_n}$.`,
        steps: [
          r`**Intervalle stable.** $f(x) = \sqrt{2 + x}$ est croissante et continue sur $I = [0 ; 2]$. Pour $x \in I$, $\sqrt{2} \le f(x) \le 2$. Comme $u_0 \in I$, tous les $u_n$ sont dans $I$.`,
          r`**Monotonie.** $u_1 = \sqrt{3} > u_0$ et $f$ est croissante, donc $(u_n)$ est croissante (récurrence).`,
          r`**Convergence.** $(u_n)$ est croissante et majorée par $2$ : elle converge vers un réel $\ell \in [0 ; 2]$.`,
          r`**Limite.** $f$ est continue, donc $\ell = \sqrt{2 + \ell}$, soit $\ell^2 - \ell - 2 = 0$. Les solutions sont $-1$ et $2$. Comme $\ell \ge 0$, $\ell = 2$.`,
          r`**Contrôle.** $u_1 \approx 1{,}732$, $u_2 \approx 1{,}932$, $u_3 \approx 1{,}983$ : les termes approchent bien $2$.`
        ]
      },
      {
        title: 'Méthode : Montrer que deux suites sont adjacentes',
        example: r`Pour $n \ge 1$, soient $u_n = \displaystyle\sum_{k=0}^{n} \frac{1}{k!}$ et $v_n = u_n + \dfrac{1}{n \times n!}$. Montrer qu'elles sont adjacentes.`,
        steps: [
          r`**Sens de $(u_n)$.** $u_{n+1} - u_n = \dfrac{1}{(n+1)!} > 0$ : la suite est croissante.`,
          r`**Sens de $(v_n)$.** $v_{n+1} - v_n = \dfrac{1}{(n+1)!} + \dfrac{1}{(n+1)(n+1)!} - \dfrac{1}{n \times n!}$. On réduit au dénominateur $n(n+1)(n+1)!$. Le numérateur est $n(n+1) + n - (n+1)^2 = -1$. Donc $(v_n)$ est décroissante.`,
          r`**Écart.** $v_n - u_n = \dfrac{1}{n \times n!} \to 0$.`,
          r`**Conclusion.** Les suites sont adjacentes. Elles ont la même limite $\ell$, et $u_n \le \ell \le v_n$ pour tout $n \ge 1$.`
        ]
      },
      {
        title: 'Méthode : Démontrer qu\'une suite diverge',
        example: r`Montrer que $u_n = \cos\left(\dfrac{n\pi}{3}\right)$ n'a pas de limite.`,
        steps: [
          r`**Repérer deux comportements.** La suite prend périodiquement les mêmes valeurs : elle revient tous les $6$ rangs.`,
          r`**Première suite extraite.** $u_{6n} = \cos(2n\pi) = 1$.`,
          r`**Seconde suite extraite.** $u_{6n+3} = \cos(2n\pi + \pi) = -1$.`,
          r`**Conclure.** Si $(u_n)$ avait une limite, toutes ses suites extraites auraient la même. Or $1 \neq -1$ : la suite diverge.`
        ]
      },
      {
        title: 'Méthode : Lever une forme indéterminée',
        example: r`Calculer les limites de $a_n = n\left(\sqrt{n^2 + 1} - n\right)$ et de $b_n = \left(1 + \dfrac{2}{n}\right)^n$.`,
        steps: [
          r`**Pour $a_n$ : quantité conjuguée.** $\sqrt{n^2 + 1} - n = \dfrac{(n^2 + 1) - n^2}{\sqrt{n^2 + 1} + n} = \dfrac{1}{\sqrt{n^2 + 1} + n}$.`,
          r`**Conclure pour $a_n$.** $\sqrt{n^2 + 1} + n = n\left(\sqrt{1 + \frac{1}{n^2}} + 1\right) \sim 2n$. Donc $a_n \sim \dfrac{n}{2n}$ et $a_n \to \dfrac{1}{2}$.`,
          r`**Pour $b_n$ : passer à l'exponentielle.** L'exposant varie, donc on écrit $b_n = e^{n\ln\left(1 + \frac{2}{n}\right)}$.`,
          r`**Équivalent dans l'exposant.** $\ln\left(1 + \frac{2}{n}\right) \sim \frac{2}{n}$, donc $n\ln\left(1 + \frac{2}{n}\right) \to 2$.`,
          r`**Conclure pour $b_n$.** L'exponentielle est continue : $b_n \to e^2$. Contrôle : $b_{1000} \approx 7{,}37$ et $e^2 \approx 7{,}39$.`
        ]
      },
      {
        title: 'Méthode : Résoudre une récurrence linéaire d\'ordre 2',
        example: r`Trouver $u_n$ sachant que $u_0 = 0$, $u_1 = 1$ et $u_{n+2} = u_{n+1} + 2u_n$. Même question avec $u_{n+2} = 2u_{n+1} - 2u_n$.`,
        steps: [
          r`**Équation caractéristique.** $\rho^2 = \rho + 2$ a pour racines $2$ et $-1$.`,
          r`**Forme générale, puis constantes.** $u_n = \lambda 2^n + \mu(-1)^n$, avec $\lambda + \mu = 0$ et $2\lambda - \mu = 1$. Donc $\lambda = \frac{1}{3}$ et $\mu = -\frac{1}{3}$.`,
          r`**Première réponse.** $u_n = \dfrac{2^n - (-1)^n}{3}$. Contrôle : $u_2 = \dfrac{4 - 1}{3} = 1$, et la relation donne $1 + 0 = 1$.`,
          r`**Seconde suite.** $\rho^2 - 2\rho + 2 = 0$ a pour racines $1 \pm i = \sqrt{2}\,e^{\pm i\pi/4}$. Donc $u_n = (\sqrt{2})^n\left(\lambda\cos\frac{n\pi}{4} + \mu\sin\frac{n\pi}{4}\right)$.`,
          r`**Conclusion.** $u_0 = 0$ donne $\lambda = 0$, et $u_1 = 1$ donne $\mu = 1$ : $u_n = (\sqrt{2})^n\sin\dfrac{n\pi}{4}$. Contrôle : $u_2 = 2$, et la relation donne $2 \times 1 - 0 = 2$.`
        ]
      }
    ],
    traps: [
      r`On n'additionne pas des équivalents, et on n'écrit jamais $u_n \sim 0$.`,
      r`On ne compose pas des équivalents avec une fonction, en particulier avec l'exponentielle.`,
      r`Une inégalité stricte devient large à la limite.`,
      r`Résoudre $f(\ell) = \ell$ donne les limites **possibles**. Il faut d'abord prouver que la suite converge.`,
      r`Une suite bornée ne converge pas forcément. Une suite telle que $u_{n+1} - u_n \to 0$ non plus.`,
      r`$1^{\infty}$ est une forme indéterminée : $\left(1 + \frac{1}{n}\right)^n$ tend vers $e$, pas vers $1$.`,
      r`Une suite majorée par $2$ n'a pas forcément $2$ pour limite.`
    ],
    recap: [
      r`$u_n \to \ell$ : pour tout $\varepsilon > 0$, $|u_n - \ell| \le \varepsilon$ à partir d'un certain rang.`,
      r`Croissante et majorée : la suite converge. Croissante non majorée : elle tend vers $+\infty$.`,
      r`Suites adjacentes : même limite $\ell$, et $u_n \le \ell \le v_n$.`,
      r`Deux suites extraites de limites différentes : la suite diverge.`,
      r`Bolzano-Weierstrass : toute suite bornée a une suite extraite convergente.`,
      r`Dans $\mathbb{R}$, converger équivaut à être de Cauchy.`,
      r`$u_{n+1} = f(u_n)$ : intervalle stable, monotonie, convergence, puis $f(\ell) = \ell$.`,
      r`$u_{n+1} = au_n + b$ : $u_n = \ell + a^n(u_0 - \ell)$ avec $\ell = \frac{b}{1 - a}$.`,
      r`$u_n \sim v_n$ si $\frac{u_n}{v_n} \to 1$ : produits et quotients permis, sommes interdites.`
    ],
    flashcards: [
      { q: r`Énoncer le théorème de la limite monotone.`, a: r`Une suite croissante et majorée converge vers la borne supérieure de ses termes. Une suite croissante non majorée tend vers $+\infty$.` },
      { q: r`Définir deux suites adjacentes et énoncer le théorème associé.`, a: r`$(u_n)$ croissante, $(v_n)$ décroissante, $v_n - u_n \to 0$. Elles convergent vers une même limite $\ell$, avec $u_n \le \ell \le v_n$.` },
      { q: r`Énoncer le théorème de Bolzano-Weierstrass.`, a: r`De toute suite réelle bornée, on peut extraire une suite convergente.` },
      { q: r`Que signifie « $\mathbb{R}$ est complet » ?`, a: r`Toute suite de Cauchy de réels converge.` },
      { q: r`Si $u_{n+1} = f(u_n)$ converge vers $\ell$, que vérifie $\ell$ ?`, a: r`$f(\ell) = \ell$, si $f$ est continue en $\ell$.` },
      { q: r`Comment montrer qu'une suite diverge à l'aide de suites extraites ?`, a: r`On trouve deux suites extraites qui ont des limites différentes, ou une suite extraite divergente.` },
      { q: r`Comment étudier une suite $u_{n+1} = au_n + b$ avec $a \neq 1$ ?`, a: r`On pose $\ell = \frac{b}{1 - a}$. La suite $(u_n - \ell)$ est géométrique de raison $a$, donc $u_n = \ell + a^n(u_0 - \ell)$.` },
      { q: r`Que valent les suites $u_{n+2} = au_{n+1} + bu_n$ quand l'équation caractéristique a une racine double $\rho_0$ ?`, a: r`$u_n = (\lambda + \mu n)\rho_0^n$, où $\lambda$ et $\mu$ sont donnés par $u_0$ et $u_1$.` },
      { q: r`Donner un équivalent de $\ln(1 + u_n)$ et de $1 - \cos u_n$ quand $u_n \to 0$.`, a: r`$u_n$ et $\frac{1}{2}u_n^2$.` }
    ]
  };
})();
