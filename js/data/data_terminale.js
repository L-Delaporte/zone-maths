/**
 * Données pédagogiques officielles de la classe de Terminale (Spécialité & Mathématiques Expertes)
 * Conforme aux programmes officiels de l'Éducation nationale
 */

window.MATHS_COURSES_TALE = {
  "TA1": { // cours : js/data/cours/TA1.js
    "flashcards": [
      {
        "q": "Quelles sont les 3 étapes d'une démonstration par récurrence ?",
        "a": "1. Initialisation, 2. Hérédité, 3. Conclusion."
      },
      {
        "q": "Dans l'étape d'hérédité, que suppose-t-on et que démontre-t-on ?",
        "a": "On suppose $P(k)$ vraie pour un entier fixé $k \\ge n_0$, et on démontre que $P(k+1)$ est vraie."
      },
      {
        "q": "Énoncer l'inégalité de Bernoulli.",
        "a": "Pour tout réel $a > 0$ et tout $n \\in \\mathbb{N}$ : $(1 + a)^n \\ge 1 + na$."
      },
      {
        "q": "Une propriété héréditaire est-elle forcément vraie ?",
        "a": "Non : il faut aussi l'initialisation. Exemple : « $9$ divise $10^n + 1$ » est héréditaire mais toujours fausse."
      },
      {
        "q": "Pour montrer par récurrence que $u_n \\le u_{n+1}$ avec $u_{n+1} = f(u_n)$, quelle propriété de $f$ est utile ?",
        "a": "La **croissance** de $f$ sur un intervalle contenant tous les termes de la suite."
      },
      {
        "q": "Dans une récurrence de divisibilité, comment exploiter l'hypothèse « $6$ divise $7^k - 1$ » ?",
        "a": "On l'écrit $7^k = 6m + 1$ avec $m$ entier, puis on remplace dans $7^{k+1} = 7 \\times 7^k$ pour factoriser par $6$."
      }
    ]
  },
  "TA3": { // cours : js/data/cours/TA3.js
    "flashcards": [
      {
        "q": "Quelles sont les deux conditions requises pour appliquer le corollaire du TVI (unicité) ?",
        "a": "La fonction doit être **continue** et **strictement monotone** sur l'intervalle."
      },
      {
        "q": "Si $\\lim_{x \\to +\\infty} f(x) = 3$, quelle asymptote admet la courbe de $f$ ?",
        "a": "Une asymptote horizontale d'équation $y = 3$ au voisinage de $+\\infty$."
      },
      {
        "q": "Que vaut $\\lim\\limits_{x \\to +\\infty} \\dfrac{e^x}{x}$ ?",
        "a": "$+\\infty$ (croissances comparées)."
      },
      {
        "q": "Une fonction continue en $a$ est-elle dérivable en $a$ ?",
        "a": "Pas forcément : $x \\mapsto |x|$ est continue mais non dérivable en $0$. En revanche, dérivable implique continue."
      },
      {
        "q": "Que vaut $\\lim\\limits_{x \\to -\\infty} x e^x$ ?",
        "a": "$0$ (croissances comparées)."
      },
      {
        "q": "Quelle inégalité permet de démontrer que $\\lim\\limits_{x \\to +\\infty} e^x = +\\infty$ ?",
        "a": "$e^x > x$ pour tout réel $x$ (étude de $x \\mapsto e^x - x$, de minimum $1$), puis comparaison."
      },
      {
        "q": "Que signifie $\\lim\\limits_{x \\to +\\infty} f(x) = \\ell$ ?",
        "a": "Tout intervalle ouvert contenant $\\ell$ contient toutes les valeurs $f(x)$ pour $x$ assez grand."
      },
      {
        "q": "Que vaut $\\lim\\limits_{x \\to -\\infty} x^n$, pour un entier $n \\ge 1$ ?",
        "a": "$+\\infty$ si $n$ est pair, $-\\infty$ si $n$ est impair."
      }
    ]
  },
  "TA5": { // cours : js/data/cours/TA5.js
    "flashcards": [
      {
        "q": "Quel est le domaine de définition de la fonction logarithme népérien ?",
        "a": "$]0 ; +\\infty[$ (les réels strictement positifs)."
      },
      {
        "q": "Que vaut $\\lim_{x \\to +\\infty} \\frac{\\ln(x)}{x}$ ?",
        "a": "$0$ (par croissance comparée)."
      },
      {
        "q": "Pour quels $x$ a-t-on $\\ln(x) < 0$ ?",
        "a": "Pour $0 < x < 1$."
      },
      {
        "q": "Dériver $g(x) = \\ln(x^2 + 1)$.",
        "a": "$g'(x) = \\dfrac{2x}{x^2 + 1}$."
      },
      {
        "q": "Que vaut $\\lim\\limits_{x \\to 0} \\dfrac{\\ln(1 + x)}{x}$ ?",
        "a": "$1$ (nombre dérivé de $\\ln$ en $1$)."
      }
    ]
  },
  "TA7": { // cours : js/data/cours/TA7.js
    "flashcards": [
      {
        "q": "Énoncer la formule d'intégration par parties sur $[a ; b]$.",
        "a": "$\\int_a^b u'v = [uv]_a^b - \\int_a^b uv'$."
      },
      {
        "q": "Que vaut la valeur moyenne $\\mu$ d'une fonction $f$ sur $[a ; b]$ ?",
        "a": "$\\mu = \\frac{1}{b - a} \\int_a^b f(t) dt$."
      },
      {
        "q": "Calculer $\\int_0^1 x e^x\\,dx$.",
        "a": "Par IPP : $[x e^x]_0^1 - \\int_0^1 e^x\\,dx = e - (e - 1) = 1$."
      },
      {
        "q": "Quelle est la dérivée de $F(x) = \\int_a^x f(t)\\,dt$ (avec $f$ continue) ?",
        "a": "$F'(x) = f(x)$."
      },
      {
        "q": "Comment calcule-t-on l'aire entre les courbes de $f$ et $g$ sur $[a ; b]$ si $f \\ge g$ ?",
        "a": "$\\int_a^b \\big(f(x) - g(x)\\big)\\,dx$ (en unités d'aire)."
      },
      {
        "q": "Sur quelle formule repose la démonstration de l'intégration par parties ?",
        "a": "La dérivée d'un produit, $(uv)' = u'v + uv'$, que l'on intègre entre $a$ et $b$ avant d'utiliser la linéarité."
      },
      {
        "q": "Comment définit-on l'intégrale d'une fonction continue et positive sur $[a ; b]$ ?",
        "a": "C'est l'aire, en unités d'aire, du domaine compris entre sa courbe, l'axe des abscisses et les droites d'équations $x = a$ et $x = b$."
      }
    ]
  },
  "TG2": { // cours : js/data/cours/TG2.js
    "flashcards": [
      {
        "q": "Quel est un vecteur normal au plan d'équation $2x - 3y + 5z - 8 = 0$ ?",
        "a": "$\\vec{n}\\begin{pmatrix} 2 \\\\ -3 \\\\ 5 \\end{pmatrix}$."
      },
      {
        "q": "Comment montre-t-on que deux plans de l'espace sont perpendiculaires ?",
        "a": "On calcule le produit scalaire de leurs vecteurs normaux : ils sont perpendiculaires ssi $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$."
      },
      {
        "q": "Calculer la norme de $\\vec{u}(2 ; -1 ; 2)$.",
        "a": "$\\|\\vec{u}\\| = \\sqrt{4 + 1 + 4} = 3$."
      },
      {
        "q": "Une droite de vecteur directeur $\\vec{w}$ est orthogonale au plan de vecteur normal $\\vec{n}$ si…",
        "a": "… $\\vec{w}$ et $\\vec{n}$ sont colinéaires."
      },
      {
        "q": "Le point $A(1 ; 1 ; 1)$ appartient-il au plan $2x - y + 3z - 4 = 0$ ?",
        "a": "Oui : $2 - 1 + 3 - 4 = 0$."
      },
      {
        "q": "Pourquoi le projeté orthogonal $H$ de $M$ sur un plan est-il le point du plan le plus proche de $M$ ?",
        "a": "Pour tout point $N$ du plan, $\\overrightarrow{MH} \\cdot \\overrightarrow{HN} = 0$, donc $MN^2 = MH^2 + HN^2 \\ge MH^2$."
      }
    ]
  },
  "TS1": { // cours : js/data/cours/TS1.js
    "flashcards": [
      {
        "q": "Quelle est la formule de $P(X = k)$ lorsque $X \\sim \\mathcal{B}(n, p)$ ?",
        "a": "$P(X = k) = \\binom{n}{k} p^k (1-p)^{n-k}$."
      },
      {
        "q": "Que valent l'espérance et la variance de $X \\sim \\mathcal{B}(n, p)$ ?",
        "a": "$E(X) = np$ et $V(X) = np(1-p)$."
      },
      {
        "q": "Calculer $\\binom{5}{2}$.",
        "a": "$\\binom{5}{2} = \\dfrac{5!}{2!\\,3!} = \\dfrac{120}{2 \\times 6} = 10$."
      },
      {
        "q": "Énoncer la relation de Pascal.",
        "a": "$\\binom{n}{k} + \\binom{n}{k+1} = \\binom{n+1}{k+1}$."
      },
      {
        "q": "Pour $X \\sim \\mathcal{B}(50 ; 0{,}2)$, que valent $E(X)$ et $V(X)$ ?",
        "a": "$E(X) = 10$ et $V(X) = 8$."
      },
      {
        "q": "Pourquoi y a-t-il $\\binom{n}{k}$ issues réalisant exactement $k$ succès dans un schéma de Bernoulli ?",
        "a": "Une telle issue est déterminée par le choix des $k$ rangs des succès parmi les $n$ rangs."
      }
    ]
  },
  "TX1": {
    "title": "TX1 : Nombres complexes : forme algébrique et équations du second degré",
    "domain": "Mathématiques Expertes",
    "objectives": [
      "Connaître l'ensemble $\\mathbb{C}$, l'unité imaginaire $i$ telle que $i^2 = -1$, la forme algébrique $z = a + ib$ ($a, b \\in \\mathbb{R}$).",
      "Définir le conjugué $\\bar{z} = a - ib$ et utiliser $z\\bar{z} = a^2 + b^2$ pour calculer l'inverse et les quotients.",
      "Associer à un complexe un point du plan (affixe), calculer un module et l'interpréter comme une distance.",
      "Résoudre dans $\\mathbb{C}$ les équations du second degré à coefficients réels lorsque $\\Delta < 0$ ($z_{1,2} = \\frac{-b \\pm i\\sqrt{|\\Delta|}}{2a}$).",
      "Utiliser les propriétés du conjugué et résoudre des équations faisant intervenir $z$ et $\\bar{z}$.",
      "Factoriser un polynôme par $z - a$ lorsque $a$ est racine, et utiliser la formule du binôme de Newton.",
      "Démontrer les propriétés du conjugué, la formule du binôme et la factorisation d'un polynôme par $z - a$."
    ],
    "keyPoints": [
      {
        "title": "1. Forme algébrique, conjugué, affixe et module",
        "content": "Tout nombre complexe $z$ s'écrit de manière unique sous forme algébrique :\n$$z = a + ib \\quad (a = \\text{Re}(z), b = \\text{Im}(z) \\in \\mathbb{R})$$\n• Le **conjugué** de $z$ est $\\bar{z} = a - ib$.\n• Propriété clé : $z \\bar{z} = (a+ib)(a-ib) = a^2 + b^2 \\in \\mathbb{R}_+$.\n• Quotient : $\\frac{1}{a+ib} = \\frac{a - ib}{a^2 + b^2}$.\n• **Image et affixe** : le plan muni d'un repère orthonormé $(O ; \\vec{u}, \\vec{v})$ est appelé **plan complexe**. Au complexe $z = a + ib$, on associe le point $M(a ; b)$, appelé **image** de $z$ ; réciproquement, $z$ est l'**affixe** du point $M$, notée $z_M$. De même, un vecteur $\\vec{w}$ de coordonnées $(a ; b)$ a pour **affixe** $a + ib$ ; si $A$ et $B$ ont pour affixes $z_A$ et $z_B$, le vecteur $\\overrightarrow{AB}$ a pour affixe $z_B - z_A$. L'image de $\\bar{z}$ est le symétrique de $M$ par rapport à l'axe des abscisses (section 3).\n• **Module** : $|z| = \\sqrt{a^2 + b^2}$ ; c'est la distance $OM$, et $z\\bar{z} = |z|^2$.\n• **Distance** : si $A$ et $B$ ont pour affixes $z_A$ et $z_B$, alors $AB = |z_B - z_A|$. Ainsi, pour $A \\neq B$, l'ensemble des points $M$ d'affixe $z$ tels que $|z - z_A| = |z - z_B|$ est la médiatrice de $[AB]$, puisque $|z - z_A| = AM$ et $|z - z_B| = BM$. Le chapitre TX2 approfondit cette interprétation géométrique (argument, forme exponentielle)."
      },
      {
        "title": "2. Équations du second degré dans $\\mathbb{C}$ à coefficients réels",
        "content": "Soit l'équation $az^2 + bz + c = 0$ avec $a, b, c \\in \\mathbb{R}$ et $a \\neq 0$. Discriminant $\\Delta = b^2 - 4ac$ :\n• Si $\\Delta > 0$ : deux racines réelles distinctes.\n• Si $\\Delta = 0$ : une racine réelle double $z_0 = -\\frac{b}{2a}$.\n• Si $\\Delta < 0$ : deux racines complexes conjuguées distinctes :\n$$z_1 = \\frac{-b - i\\sqrt{-\\Delta}}{2a} \\quad \\text{et} \\quad z_2 = \\frac{-b + i\\sqrt{-\\Delta}}{2a} = \\bar{z}_1$$"
      },
      {
        "title": "3. Propriétés du conjugué",
        "content": "Pour tous complexes $z$ et $z'$ et tout entier $n \\ge 1$ :\n• $\\overline{z + z'} = \\bar{z} + \\bar{z'}$, $\\overline{zz'} = \\bar{z}\\,\\bar{z'}$, $\\overline{z^n} = \\bar{z}^n$ et, si $z' \\ne 0$, $\\overline{\\left(\\dfrac{z}{z'}\\right)} = \\dfrac{\\bar{z}}{\\bar{z'}}$.\n• $\\text{Re}(z) = \\dfrac{z + \\bar{z}}{2}$ et $\\text{Im}(z) = \\dfrac{z - \\bar{z}}{2i}$.\n• $z$ est **réel** $\\iff \\bar{z} = z$ ; $z$ est **imaginaire pur** $\\iff \\bar{z} = -z$.\n• Dans le plan muni d'un repère orthonormé, le point d'affixe $\\bar{z}$ est le symétrique du point d'affixe $z$ par rapport à l'axe des abscisses."
      },
      {
        "title": "4. Polynômes et racines",
        "content": "• Pour tous complexes $z$, $a$ et tout entier $n \\ge 1$ :\n$$z^n - a^n = (z - a)\\left(z^{n-1} + az^{n-2} + \\dots + a^{n-2}z + a^{n-1}\\right)$$\n• **Factorisation** : si $P$ est un polynôme de degré $n \\ge 1$ et si $P(a) = 0$, alors il existe un polynôme $Q$ de degré $n - 1$ tel que $P(z) = (z - a)Q(z)$.\n• Un polynôme de degré $n \\ge 1$ admet **au plus $n$ racines**.\n• Si $P$ est à coefficients **réels** et si $z_0$ est racine, alors $\\bar{z_0}$ est aussi racine."
      },
      {
        "title": "5. Formule du binôme de Newton",
        "content": "Pour tous complexes $a$, $b$ et tout entier naturel $n$ :\n$$(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$$\nLes coefficients se lisent dans le triangle de Pascal. Exemple : $(1 + i)^4 = 1 + 4i + 6i^2 + 4i^3 + i^4 = 1 + 4i - 6 - 4i + 1 = -4$.\nRappel utile : les puissances de $i$ sont périodiques de période $4$ : $i^0 = 1$, $i^1 = i$, $i^2 = -1$, $i^3 = -i$."
      },
      {
        "title": "6. Démonstrations : conjugué d'un produit, d'un inverse, d'une puissance",
        "content": "Soient $z = a + ib$ et $z' = a' + ib'$ deux complexes sous forme algébrique.\n• **Produit** : $zz' = (aa' - bb') + i(ab' + a'b)$, donc $\\overline{zz'} = (aa' - bb') - i(ab' + a'b)$. Par ailleurs, $\\bar{z}\\,\\bar{z'} = (a - ib)(a' - ib') = (aa' - bb') - i(ab' + a'b)$. Donc $\\overline{zz'} = \\bar{z}\\,\\bar{z'}$.\n• **Inverse** ($z \\ne 0$) : $z \\times \\dfrac{1}{z} = 1$, donc d'après le point précédent $\\bar{z} \\times \\overline{\\left(\\dfrac{1}{z}\\right)} = \\bar{1} = 1$, d'où $\\overline{\\left(\\dfrac{1}{z}\\right)} = \\dfrac{1}{\\bar{z}}$.\n• **Puissance** : par récurrence sur $n \\in \\mathbb{N}$. On a $\\overline{z^0} = 1 = \\bar{z}^0$. Si $\\overline{z^k} = \\bar{z}^k$, alors $\\overline{z^{k+1}} = \\overline{z^k \\times z} = \\overline{z^k} \\times \\bar{z} = \\bar{z}^k \\times \\bar{z} = \\bar{z}^{k+1}$."
      },
      {
        "title": "7. Démonstration : formule du binôme (par récurrence)",
        "content": "On note $P(n)$ : « pour tous complexes $a$ et $b$, $(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k}$ ».\n• **Initialisation** : $(a + b)^0 = 1$ et $\\binom{0}{0}a^0b^0 = 1$.\n• **Hérédité** : supposons $P(n)$ vraie. Alors\n$$(a + b)^{n+1} = (a + b)\\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n-k} = \\sum_{k=0}^{n} \\binom{n}{k} a^{k+1} b^{n-k} + \\sum_{k=0}^{n} \\binom{n}{k} a^k b^{n+1-k}$$\nOn regroupe les termes en $a^j b^{n+1-j}$ : pour $1 \\le j \\le n$, le coefficient obtenu est $\\binom{n}{j-1} + \\binom{n}{j} = \\binom{n+1}{j}$ (relation de Pascal) ; les termes extrêmes $a^{n+1}$ et $b^{n+1}$ ont pour coefficient $1 = \\binom{n+1}{n+1} = \\binom{n+1}{0}$. Donc $(a + b)^{n+1} = \\sum_{j=0}^{n+1} \\binom{n+1}{j} a^j b^{n+1-j}$ : $P(n+1)$ est vraie.\n• **Conclusion** : la formule est vraie pour tout $n \\in \\mathbb{N}$."
      },
      {
        "title": "8. Démonstrations : factorisation par $z - a$ et nombre de racines",
        "content": "• **Factorisation de $z^n - a^n$** : en développant,\n$$(z - a)(z^{n-1} + az^{n-2} + \\dots + a^{n-1}) = (z^n + az^{n-1} + \\dots + a^{n-1}z) - (az^{n-1} + \\dots + a^{n-1}z + a^n) = z^n - a^n$$\ncar tous les termes intermédiaires se simplifient.\n• **Factorisation de $P$ si $P(a) = 0$** : soit $P(z) = c_nz^n + \\dots + c_1z + c_0$. Alors $P(z) = P(z) - P(a) = c_n(z^n - a^n) + \\dots + c_1(z - a)$. Chaque $z^k - a^k$ se factorise par $z - a$, donc $P(z) = (z - a)Q(z)$, où $Q$ est un polynôme de degré $n - 1$ (de coefficient dominant $c_n$).\n• **Au plus $n$ racines** : par récurrence sur le degré $n \\ge 1$. Un polynôme de degré $1$, $c_1z + c_0$ avec $c_1 \\ne 0$, a une seule racine. Supposons le résultat vrai au degré $n$ et soit $P$ de degré $n + 1$. Si $P$ n'a pas de racine, c'est terminé ; sinon, soit $a$ une racine : $P(z) = (z - a)Q(z)$ avec $Q$ de degré $n$. Si $P(b) = 0$, alors $(b - a)Q(b) = 0$, donc $b = a$ ou $Q(b) = 0$ (un produit de complexes est nul si et seulement si l'un des facteurs l'est). Comme $Q$ a au plus $n$ racines, $P$ en a au plus $n + 1$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Écrire un quotient de complexes sous forme algébrique",
        "example": "Mettre $Z = \\frac{2 + 3i}{1 - 2i}$ sous forme algébrique.",
        "steps": [
          "**Étape 1 (Multiplier par le conjugué)** : On multiplie numérateur et dénominateur par le conjugué du dénominateur $1 + 2i$.\n$$Z = \\frac{(2 + 3i)(1 + 2i)}{(1 - 2i)(1 + 2i)}$$",
          "**Étape 2 (Développement)** : Dénominateur : $1^2 + (-2)^2 = 1 + 4 = 5$.\nNumérateur : $2(1) + 2(2i) + 3i(1) + 6i^2 = 2 + 4i + 3i - 6 = -4 + 7i$.",
          "**Conclusion** : $Z = -\\frac{4}{5} + \\frac{7}{5}i$."
        ]
      },
      {
        "title": "Méthode : Factoriser un polynôme de degré 3 et le résoudre dans $\\mathbb{C}$",
        "example": "Soit $P(z) = z^3 - 4z^2 + 9z - 10$. Vérifier que $2$ est racine, factoriser $P$ et résoudre $P(z) = 0$ dans $\\mathbb{C}$.",
        "steps": [
          "**Étape 1 (Racine évidente)** : $P(2) = 8 - 16 + 18 - 10 = 0$, donc $P(z) = (z - 2)(az^2 + bz + c)$.",
          "**Étape 2 (Identification)** : en développant, $(z - 2)(az^2 + bz + c) = az^3 + (b - 2a)z^2 + (c - 2b)z - 2c$. Par identification : $a = 1$, $b - 2a = -4$ donc $b = -2$, et $-2c = -10$ donc $c = 5$ (contrôle : $c - 2b = 5 + 4 = 9$). Ainsi $P(z) = (z - 2)(z^2 - 2z + 5)$.",
          "**Étape 3 (Second degré)** : pour $z^2 - 2z + 5$, $\\Delta = 4 - 20 = -16 < 0$, donc deux racines complexes conjuguées $z = \\dfrac{2 \\pm 4i}{2} = 1 \\pm 2i$.",
          "**Conclusion** : $\\mathcal{S} = \\{2 ; 1 - 2i ; 1 + 2i\\}$."
        ]
      },
      {
        "title": "Méthode : Résoudre une équation avec $z$ et $\\bar{z}$",
        "example": "Résoudre dans $\\mathbb{C}$ l'équation $2z + i\\bar{z} = 3$.",
        "steps": [
          "**Étape 1 (Forme algébrique)** : on pose $z = a + ib$ avec $a, b$ réels, donc $\\bar{z} = a - ib$.",
          "**Étape 2 (Développement)** : $2(a + ib) + i(a - ib) = 2a + 2ib + ia + b = (2a + b) + i(a + 2b)$.",
          "**Étape 3 (Identification)** : par unicité de la forme algébrique, $2a + b = 3$ et $a + 2b = 0$. La seconde donne $a = -2b$, puis $-4b + b = 3$, soit $b = -1$ et $a = 2$.",
          "**Conclusion** : $z = 2 - i$. Vérification : $2(2 - i) + i(2 + i) = 4 - 2i + 2i - 1 = 3$."
        ]
      },
      {
        "title": "Méthode : Développer une puissance avec le binôme de Newton",
        "example": "Calculer $\\left(1 + i\\sqrt{3}\\right)^3$ sous forme algébrique.",
        "steps": [
          "**Étape 1 (Formule)** : $(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ (coefficients $1, 3, 3, 1$ du triangle de Pascal), avec $a = 1$ et $b = i\\sqrt{3}$.",
          "**Étape 2 (Puissances de $b$)** : $b^2 = i^2 \\times 3 = -3$ et $b^3 = b^2 \\times b = -3i\\sqrt{3}$.",
          "**Étape 3 (Somme)** : $\\left(1 + i\\sqrt{3}\\right)^3 = 1 + 3i\\sqrt{3} + 3 \\times (-3) - 3i\\sqrt{3} = 1 - 9 = -8$.",
          "**Conclusion** : $\\left(1 + i\\sqrt{3}\\right)^3 = -8$. On le retrouvera avec la forme exponentielle (TX2) : $1 + i\\sqrt{3} = 2e^{i\\frac{\\pi}{3}}$ et $2^3 e^{i\\pi} = -8$."
        ]
      }
    ],
    "traps": [
      "⚠️ La partie imaginaire $\\text{Im}(z)$ est un **nombre réel** : pour $z = 3 - 5i$, $\\text{Im}(z) = -5$ et non $-5i$ !",
      "⚠️ Ne jamais laisser $i$ au dénominateur d'une réponse finale.",
      "⚠️ Il n'y a pas d'ordre sur $\\mathbb{C}$ : écrire « $3i > 2i$ » ou « $z > 0$ » pour un complexe non réel n'a aucun sens.",
      "⚠️ La notation $\\sqrt{\\ }$ est réservée aux réels positifs : ne jamais écrire $\\sqrt{-1}$ ou $\\sqrt{-16}$ ; écrire que $-16 = (4i)^2$.",
      "⚠️ $(a + ib)^2 = a^2 - b^2 + 2iab$ (car $i^2 = -1$) et non $a^2 + b^2 + 2iab$."
    ],
    "flashcards": [
      {
        "q": "Que vaut $i^2$ ?",
        "a": "$i^2 = -1$."
      },
      {
        "q": "Quelles sont les solutions de $z^2 = -9$ dans $\\mathbb{C}$ ?",
        "a": "$z = 3i$ ou $z = -3i$."
      },
      {
        "q": "Que vaut $i^{2026}$ ?",
        "a": "$2026 = 4 \\times 506 + 2$, donc $i^{2026} = i^2 = -1$."
      },
      {
        "q": "Comment caractériser un complexe réel à l'aide du conjugué ?",
        "a": "$z \\in \\mathbb{R} \\iff \\bar{z} = z$."
      },
      {
        "q": "Que vaut $(1 + i)^2$ ?",
        "a": "$(1 + i)^2 = 1 + 2i + i^2 = 2i$."
      },
      {
        "q": "Comment démontre-t-on que $\\overline{z^n} = \\bar{z}^n$ ?",
        "a": "Par récurrence sur $n$, en utilisant $\\overline{zz'} = \\bar{z}\\,\\bar{z'}$ : $\\overline{z^{k+1}} = \\overline{z^k}\\,\\bar{z} = \\bar{z}^{k+1}$."
      }
    ]
  },
  "TA2": { // cours : js/data/cours/TA2.js
    "flashcards": [
      {
        "q": "Que dit le théorème de convergence monotone pour une suite croissante majorée ?",
        "a": "Elle converge vers une limite réelle finie inférieure ou égale à son majorant."
      },
      {
        "q": "Si $u_n \\ge 2^n$ pour tout $n$, quelle est la limite de $(u_n)$ ?",
        "a": "Par comparaison, $\\lim u_n = +\\infty$ car $\\lim 2^n = +\\infty$."
      },
      {
        "q": "Que vaut $\\lim q^n$ lorsque $-1 < q < 1$ ?",
        "a": "$0$."
      },
      {
        "q": "Que peut-on dire d'une suite croissante non majorée ?",
        "a": "Elle tend vers $+\\infty$."
      },
      {
        "q": "Si $u_{n+1} = f(u_n)$, $u_n \\to \\ell$ et $f$ continue en $\\ell$, quelle équation vérifie $\\ell$ ?",
        "a": "$f(\\ell) = \\ell$ : $\\ell$ est un point fixe de $f$."
      },
      {
        "q": "Comment démontre-t-on que $q^n \\to +\\infty$ lorsque $q > 1$ ?",
        "a": "On écrit $q = 1 + a$ avec $a > 0$ ; l'inégalité de Bernoulli donne $q^n \\ge 1 + na$, qui tend vers $+\\infty$, puis on conclut par comparaison."
      }
    ]
  },
  "TA4": { // cours : js/data/cours/TA4.js
    "flashcards": [
      {
        "q": "Quelle condition sur $f''$ assure que $f$ est convexe sur un intervalle ?",
        "a": "$f''(x) \\ge 0$ pour tout $x$ de l'intervalle."
      },
      {
        "q": "Où se situe la courbe d'une fonction concave par rapport à ses tangentes ?",
        "a": "Elle est entièrement située en dessous de ses tangentes."
      },
      {
        "q": "Où se situe la courbe d'une fonction convexe par rapport à ses cordes ?",
        "a": "En dessous de ses cordes (entre les deux points considérés)."
      },
      {
        "q": "La fonction $\\ln$ est-elle convexe ou concave ?",
        "a": "Concave sur $]0 ; +\\infty[$, car $\\ln''(x) = -\\frac{1}{x^2} < 0$."
      },
      {
        "q": "Quelle inégalité découle de la convexité de l'exponentielle ?",
        "a": "$e^x \\ge 1 + x$ pour tout réel $x$."
      },
      {
        "q": "Quelle fonction étudie-t-on pour démontrer qu'une courbe convexe est au-dessus de sa tangente en $a$ ?",
        "a": "$g(x) = f(x) - [f'(a)(x - a) + f(a)]$ : $g' = f' - f'(a)$ change de signe en $a$ car $f'$ est croissante, donc $g$ a pour minimum $g(a) = 0$."
      },
      {
        "q": "Sur la courbe de $f'$, que faut-il regarder pour connaître la convexité de $f$ ?",
        "a": "Les **variations** de $f'$ : $f$ est convexe où $f'$ est croissante, concave où $f'$ est décroissante."
      }
    ]
  },
  "TA6": { // cours : js/data/cours/TA6.js
    "flashcards": [
      {
        "q": "Quelles sont les solutions de $y' = 2y$ sur $\\mathbb{R}$ ?",
        "a": "$y(x) = C e^{2x}$ avec $C \\in \\mathbb{R}$."
      },
      {
        "q": "Quelle est la valeur de la solution particulière constante de $y' = ay + b$ ?",
        "a": "$y_p = -\\frac{b}{a}$."
      },
      {
        "q": "Donner les primitives de $\\cos$ sur $\\mathbb{R}$.",
        "a": "$x \\mapsto \\sin(x) + C$, $C \\in \\mathbb{R}$."
      },
      {
        "q": "Donner une primitive de $x \\mapsto e^{3x}$.",
        "a": "$x \\mapsto \\frac{1}{3}e^{3x}$."
      },
      {
        "q": "Si $g$ est une solution particulière de $y' = ay + f$, quelles sont toutes les solutions ?",
        "a": "Les fonctions $x \\mapsto Ce^{ax} + g(x)$, $C \\in \\mathbb{R}$."
      },
      {
        "q": "Pourquoi deux primitives d'une même fonction sur un intervalle diffèrent-elles d'une constante ?",
        "a": "Leur différence a une dérivée nulle sur un intervalle, donc elle est constante."
      }
    ]
  },
  "TG1": { // cours : js/data/cours/TG1.js
    "flashcards": [
      {
        "q": "Combien de paramètres interviennent dans la représentation paramétrique d'une droite de l'espace ?",
        "a": "Un seul paramètre réel $t \\in \\mathbb{R}$."
      },
      {
        "q": "Comment qualifie-t-on deux droites de l'espace sans intersection et non parallèles ?",
        "a": "Elles sont non coplanaires."
      },
      {
        "q": "Le point $A(1 ; 0 ; 2)$ appartient-il à la droite $\\begin{cases} x = 3 + t \\\\ y = 4 + 2t \\\\ z = 4 + t \\end{cases}$ ?",
        "a": "Oui : $x = 1$ impose $t = -2$, et alors $y = 0$ et $z = 2$."
      },
      {
        "q": "Énoncer le théorème du toit.",
        "a": "Si deux plans sécants contiennent respectivement deux droites parallèles, leur droite d'intersection est parallèle à ces deux droites."
      },
      {
        "q": "Qu'est-ce qu'une base de l'espace ?",
        "a": "Un triplet de vecteurs non coplanaires $(\\vec{i}, \\vec{j}, \\vec{k})$ : tout vecteur s'écrit de façon unique $x\\vec{i} + y\\vec{j} + z\\vec{k}$."
      },
      {
        "q": "Qu'est-ce que la translation de vecteur $\\vec{u}$ dans l'espace ?",
        "a": "La transformation qui, à tout point $M$, associe l'unique point $M'$ tel que $\\overrightarrow{MM'} = \\vec{u}$."
      },
      {
        "q": "Comment démontrer que trois vecteurs forment une base de l'espace ?",
        "a": "On montre qu'ils ne sont pas coplanaires : deux d'entre eux ne sont pas colinéaires et le troisième n'est pas combinaison linéaire des deux premiers."
      }
    ]
  },
  "TS2": { // cours : js/data/cours/TS2.js
    "flashcards": [
      {
        "q": "Que vaut la variance de la moyenne $M_n$ de $n$ variables indépendantes, de même loi et de variance $\\sigma^2$ ?",
        "a": "$V(M_n) = \\frac{\\sigma^2}{n}$."
      },
      {
        "q": "Énoncer l'inégalité de Bienaymé-Tchebychev.",
        "a": "$P(|X - \\mu| \\ge \\delta) \\le \\frac{V(X)}{\\delta^2}$ pour tout $\\delta > 0$."
      },
      {
        "q": "L'égalité $E(X + Y) = E(X) + E(Y)$ nécessite-t-elle l'indépendance ?",
        "a": "Non, la linéarité de l'espérance est toujours vraie. C'est pour la variance que l'indépendance est nécessaire."
      },
      {
        "q": "Exprimer $V(3X - 2)$ en fonction de $V(X)$.",
        "a": "$V(3X - 2) = 9V(X)$."
      },
      {
        "q": "Énoncer la loi faible des grands nombres.",
        "a": "Pour tout $\\delta > 0$, $\\lim\\limits_{n \\to +\\infty} P(|M_n - \\mu| \\ge \\delta) = 0$, où $M_n$ est la moyenne d'un échantillon de taille $n$."
      },
      {
        "q": "Comment démontre-t-on que $V(X) = np(1-p)$ pour $X \\sim \\mathcal{B}(n, p)$ ?",
        "a": "On écrit $X$ comme somme de $n$ variables de Bernoulli indépendantes, de variance $p(1-p)$ chacune, et on additionne les variances."
      }
    ]
  },
  "TX2": {
    "title": "TX2 : Nombres complexes et géométrie : forme trigonométrique et exponentielle",
    "domain": "Mathématiques Expertes",
    "objectives": [
      "Associer un point ou un vecteur du plan complexe à son affixe.",
      "Calculer le module $|z|$ et un argument $\\arg(z)$ d'un nombre complexe non nul.",
      "Passer de la forme algébrique à la forme trigonométrique et exponentielle $r e^{i\\theta}$.",
      "Interpréter géométriquement les modules (distances) et arguments (angles orientés de vecteurs).",
      "Utiliser les formules de Moivre et d'Euler.",
      "Connaître les racines $n$-ièmes de l'unité et leur interprétation géométrique.",
      "Démontrer $|z|^2 = z\\bar{z}$, le module d'un produit, une formule d'addition et la description de $\\mathbb{U}_n$."
    ],
    "keyPoints": [
      {
        "title": "1. Plan complexe, forme trigonométrique et exponentielle",
        "content": "Le plan est muni d'un repère orthonormé direct $(O ; \\vec{u}, \\vec{v})$ : on l'appelle le **plan complexe**.\n• À tout complexe $z = a + ib$ ($a$ et $b$ réels), on associe le point $M(a ; b)$, appelé **image** de $z$ ; réciproquement, $z$ est l'**affixe** du point $M$, notée $z_M$.\n• Le vecteur $\\vec{w}(a ; b)$ a pour **affixe** $a + ib$. En particulier, $\\overrightarrow{AB}$ a pour affixe $z_B - z_A$, et l'affixe d'une somme de vecteurs est la somme de leurs affixes.\nPour $z = a + ib \\ne 0$ d'image $M$ :\n• Module : $|z| = \\sqrt{a^2 + b^2} = OM$.\n• Argument : toute mesure $\\theta$ de l'angle orienté $\\left(\\vec{u}, \\overrightarrow{OM}\\right)$, notée $\\arg(z)$ et définie modulo $2\\pi$ ; elle vérifie $\\cos\\theta = \\frac{a}{|z|}$ et $\\sin\\theta = \\frac{b}{|z|}$.\n• **Forme trigonométrique** : comme $a = r\\cos\\theta$ et $b = r\\sin\\theta$ avec $r = |z| > 0$, on a $z = r(\\cos\\theta + i\\sin\\theta)$.\n• **Exponentielle imaginaire** : pour tout réel $\\theta$, on pose $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$. C'est le complexe de module $1$ et d'argument $\\theta$, dont l'image est le point du cercle trigonométrique associé à $\\theta$. Elle vérifie la relation fonctionnelle $e^{i\\theta} \\times e^{i\\theta'} = e^{i(\\theta + \\theta')}$ (démontrée à la section 7), analogue à celle de l'exponentielle réelle.\n• **Forme exponentielle** : $z = r e^{i\\theta}$ avec $r = |z| > 0$.\nExemple : $1 + i = \\sqrt{2}\\left(\\cos\\frac{\\pi}{4} + i\\sin\\frac{\\pi}{4}\\right) = \\sqrt{2}\\,e^{i\\frac{\\pi}{4}}$."
      },
      {
        "title": "2. Interprétation géométrique",
        "content": "Soient $A(z_A)$, $B(z_B)$, $C(z_C)$ et $D(z_D)$ dans le plan complexe :\n• Distance : $AB = |z_B - z_A|$.\n• Angle orienté (avec $A \\ne B$ et $C \\ne D$) : $(\\overrightarrow{AB} ; \\overrightarrow{CD}) = \\arg\\left(\\frac{z_D - z_C}{z_B - z_A}\\right) \\pmod{2\\pi}$.\n• Alignement (avec $A \\ne B$) : $A, B, C$ alignés $\\iff \\frac{z_C - z_A}{z_B - z_A} \\in \\mathbb{R}$.\n• Orthogonalité (avec $A \\ne B$ et $A \\ne C$) : $(AB) \\perp (AC) \\iff \\frac{z_C - z_A}{z_B - z_A}$ est un imaginaire pur.\n• Le module de $\\frac{z_C - z_A}{z_B - z_A}$ vaut $\\frac{AC}{AB}$ et un argument est une mesure de l'angle orienté $(\\overrightarrow{AB}, \\overrightarrow{AC})$."
      },
      {
        "title": "3. Propriétés du module et de l'argument",
        "content": "Pour tous complexes non nuls $z$, $z'$ et tout entier $n$ :\n• $|zz'| = |z| \\times |z'|$, $\\left|\\dfrac{z}{z'}\\right| = \\dfrac{|z|}{|z'|}$, $|z^n| = |z|^n$, $|\\bar{z}| = |z|$ et $z\\bar{z} = |z|^2$.\n• $\\arg(zz') = \\arg(z) + \\arg(z')$, $\\arg\\left(\\dfrac{z}{z'}\\right) = \\arg(z) - \\arg(z')$, $\\arg(z^n) = n\\arg(z)$, $\\arg(\\bar{z}) = -\\arg(z)$ (modulo $2\\pi$).\n• En notation exponentielle : $e^{i\\theta} \\times e^{i\\theta'} = e^{i(\\theta + \\theta')}$ et $\\left(e^{i\\theta}\\right)^n = e^{in\\theta}$.\n• **Inégalité triangulaire** : $|z + z'| \\le |z| + |z'|$."
      },
      {
        "title": "4. Formules de Moivre et d'Euler",
        "content": "• **Moivre** : pour tout réel $\\theta$ et tout entier $n$, $(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$.\n• **Euler** : pour tout réel $\\theta$,\n$$\\cos\\theta = \\frac{e^{i\\theta} + e^{-i\\theta}}{2} \\qquad \\sin\\theta = \\frac{e^{i\\theta} - e^{-i\\theta}}{2i}$$\n• Application (formules de duplication) : en développant $(\\cos\\theta + i\\sin\\theta)^2$ et en identifiant avec $\\cos(2\\theta) + i\\sin(2\\theta)$, on obtient $\\cos(2\\theta) = \\cos^2\\theta - \\sin^2\\theta$ et $\\sin(2\\theta) = 2\\sin\\theta\\cos\\theta$."
      },
      {
        "title": "5. Racines $n$-ièmes de l'unité",
        "content": "Pour $n \\ge 2$, les solutions de $z^n = 1$ sont les $n$ nombres :\n$$\\omega_k = e^{\\frac{2ik\\pi}{n}}, \\quad k \\in \\{0, 1, \\dots, n - 1\\}$$\n• Leurs images sont les sommets d'un **polygone régulier** à $n$ côtés inscrit dans le cercle unité.\n• (Approfondissement) Leur somme est nulle : $1 + \\omega_1 + \\dots + \\omega_{n-1} = 0$, car c'est la somme des termes d'une suite géométrique de raison $\\omega_1 \\ne 1$ : elle vaut $\\frac{1 - \\omega_1^n}{1 - \\omega_1} = 0$.\n• Cas $n = 3$ : $1$, $j = e^{\\frac{2i\\pi}{3}} = -\\frac{1}{2} + i\\frac{\\sqrt{3}}{2}$ et $j^2 = \\bar{j}$, avec $1 + j + j^2 = 0$ (triangle équilatéral)."
      },
      {
        "title": "6. Démonstrations : $|z|^2 = z\\bar{z}$, module d'un produit, d'une puissance ; ensemble $\\mathbb{U}$",
        "content": "• Pour $z = a + ib$ : $z\\bar{z} = (a + ib)(a - ib) = a^2 - (ib)^2 = a^2 + b^2 = |z|^2$.\n• **Produit** : $|zz'|^2 = zz'\\,\\overline{zz'} = zz'\\,\\bar{z}\\,\\bar{z'} = (z\\bar{z})(z'\\bar{z'}) = |z|^2|z'|^2$ (conjugué d'un produit, TX1). Les modules étant positifs, $|zz'| = |z| \\times |z'|$.\n• **Puissance** : par récurrence, $|z^0| = 1 = |z|^0$ et, si $|z^k| = |z|^k$, alors $|z^{k+1}| = |z^k \\times z| = |z^k| \\times |z| = |z|^{k+1}$.\n• **Ensemble $\\mathbb{U}$** des complexes de module $1$ : si $|z| = |z'| = 1$, alors $|zz'| = 1$ et $\\left|\\frac{1}{z}\\right| = \\frac{1}{|z|} = 1$ : $\\mathbb{U}$ est stable par produit et par passage à l'inverse. Ses éléments s'écrivent $e^{i\\theta}$, $\\theta \\in \\mathbb{R}$ ; leurs images forment le cercle trigonométrique."
      },
      {
        "title": "7. Démonstration : une formule d'addition (à partir du produit scalaire)",
        "content": "Dans un repère orthonormé $(O ; \\vec{i}, \\vec{j})$, soient $\\vec{u}(\\cos a ; \\sin a)$ et $\\vec{v}(\\cos b ; \\sin b)$ : ce sont des vecteurs unitaires tels que $(\\vec{i}, \\vec{u}) = a$ et $(\\vec{i}, \\vec{v}) = b$, donc $(\\vec{v}, \\vec{u}) = a - b$ (modulo $2\\pi$).\n• Avec les coordonnées : $\\vec{u} \\cdot \\vec{v} = \\cos a \\cos b + \\sin a \\sin b$.\n• Avec la définition géométrique : $\\vec{u} \\cdot \\vec{v} = \\|\\vec{u}\\| \\times \\|\\vec{v}\\| \\times \\cos(a - b) = \\cos(a - b)$.\n• Donc $\\cos(a - b) = \\cos a \\cos b + \\sin a \\sin b$.\n**Conséquences** : en remplaçant $b$ par $-b$, $\\cos(a + b) = \\cos a \\cos b - \\sin a \\sin b$ ; avec $\\sin(x) = \\cos\\left(\\frac{\\pi}{2} - x\\right)$, $\\sin(a + b) = \\cos\\left(\\left(\\frac{\\pi}{2} - a\\right) - b\\right) = \\sin a \\cos b + \\cos a \\sin b$. En développant $(\\cos a + i\\sin a)(\\cos b + i\\sin b)$, ces formules donnent la relation $e^{ia} \\times e^{ib} = e^{i(a + b)}$."
      },
      {
        "title": "8. Démonstration : ensemble $\\mathbb{U}_n$ des racines $n$-ièmes de l'unité",
        "content": "Soit $n \\ge 2$. Le nombre $0$ n'est pas solution de $z^n = 1$ ; on écrit donc $z = re^{i\\theta}$ avec $r > 0$.\n• $z^n = 1 \\iff r^n e^{in\\theta} = 1 \\times e^{i0} \\iff r^n = 1$ et $n\\theta = 2k\\pi$ ($k \\in \\mathbb{Z}$) $\\iff r = 1$ et $\\theta = \\dfrac{2k\\pi}{n}$, $k \\in \\mathbb{Z}$ (car $r > 0$).\n• Les complexes $\\omega_k = e^{\\frac{2ik\\pi}{n}}$ ne dépendent que du reste de $k$ modulo $n$, car $\\omega_{k+n} = \\omega_k \\times e^{2i\\pi} = \\omega_k$. De plus, pour $0 \\le k < k' \\le n - 1$, on a $0 < \\frac{2(k' - k)\\pi}{n} < 2\\pi$, donc $\\omega_k \\ne \\omega_{k'}$.\n• Ainsi $\\mathbb{U}_n = \\left\\{e^{\\frac{2ik\\pi}{n}},\\ k \\in \\{0, 1, \\dots, n - 1\\}\\right\\}$ compte exactement $n$ éléments. Cas particuliers : $\\mathbb{U}_2 = \\{1 ; -1\\}$, $\\mathbb{U}_3 = \\{1 ; j ; j^2\\}$ et $\\mathbb{U}_4 = \\{1 ; i ; -1 ; -i\\}$ (sommets d'un carré)."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Écrire sous forme exponentielle",
        "example": "Mettre $z = -1 + i\\sqrt{3}$ sous forme exponentielle.",
        "steps": [
          "**Étape 1 (Module)** : $|z| = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{1 + 3} = \\sqrt{4} = 2$.",
          "**Étape 2 (Argument)** : $\\cos\\theta = -\\frac{1}{2}$ et $\\sin\\theta = \\frac{\\sqrt{3}}{2}$. Donc $\\theta = \\frac{2\\pi}{3} \\pmod{2\\pi}$.",
          "**Conclusion** : $z = 2 e^{i\\frac{2\\pi}{3}}$."
        ]
      },
      {
        "title": "Méthode : Calculer une puissance grâce à la forme exponentielle",
        "example": "Calculer $(1 + i)^{10}$.",
        "steps": [
          "**Étape 1 (Forme exponentielle)** : $|1 + i| = \\sqrt{2}$ et $\\cos\\theta = \\sin\\theta = \\dfrac{\\sqrt{2}}{2}$, donc $1 + i = \\sqrt{2}\\,e^{i\\frac{\\pi}{4}}$.",
          "**Étape 2 (Puissance)** : $(1 + i)^{10} = \\left(\\sqrt{2}\\right)^{10} e^{i\\frac{10\\pi}{4}} = 32\\,e^{i\\frac{5\\pi}{2}}$.",
          "**Étape 3 (Réduction de l'argument)** : $\\dfrac{5\\pi}{2} = \\dfrac{\\pi}{2} + 2\\pi$, donc $e^{i\\frac{5\\pi}{2}} = e^{i\\frac{\\pi}{2}} = i$.",
          "**Conclusion** : $(1 + i)^{10} = 32i$. Contrôle : $(1 + i)^2 = 2i$, donc $(1 + i)^{10} = (2i)^5 = 32i^5 = 32i$."
        ]
      },
      {
        "title": "Méthode : Déterminer la nature d'un triangle avec les complexes",
        "example": "Soient $A$, $B$, $C$ d'affixes $z_A = 1 + i$, $z_B = 3 + 2i$ et $z_C = 3i$. Déterminer la nature du triangle $ABC$.",
        "steps": [
          "**Étape 1 (Quotient)** : $\\dfrac{z_C - z_A}{z_B - z_A} = \\dfrac{-1 + 2i}{2 + i}$.",
          "**Étape 2 (Forme algébrique)** : $\\dfrac{(-1 + 2i)(2 - i)}{(2 + i)(2 - i)} = \\dfrac{-2 + i + 4i - 2i^2}{5} = \\dfrac{-2 + 2 + 5i}{5} = i$.",
          "**Étape 3 (Interprétation)** : $\\left|\\dfrac{z_C - z_A}{z_B - z_A}\\right| = |i| = 1$, donc $AC = AB$ ; et $\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = \\arg(i) = \\dfrac{\\pi}{2} \\pmod{2\\pi}$.",
          "**Conclusion** : le triangle $ABC$ est **isocèle rectangle en $A$**."
        ]
      },
      {
        "title": "Méthode : Linéariser une puissance de cosinus avec les formules d'Euler",
        "example": "Exprimer $\\cos^3\\theta$ en fonction de $\\cos(3\\theta)$ et $\\cos\\theta$.",
        "steps": [
          "**Étape 1 (Euler)** : $\\cos^3\\theta = \\left(\\dfrac{e^{i\\theta} + e^{-i\\theta}}{2}\\right)^3 = \\dfrac{1}{8}\\left(e^{i\\theta} + e^{-i\\theta}\\right)^3$.",
          "**Étape 2 (Binôme)** : $\\left(e^{i\\theta} + e^{-i\\theta}\\right)^3 = e^{3i\\theta} + 3e^{i\\theta} + 3e^{-i\\theta} + e^{-3i\\theta}$, car $e^{2i\\theta} \\times e^{-i\\theta} = e^{i\\theta}$ et $e^{i\\theta} \\times e^{-2i\\theta} = e^{-i\\theta}$.",
          "**Étape 3 (Regroupement)** : $e^{3i\\theta} + e^{-3i\\theta} = 2\\cos(3\\theta)$ et $3\\left(e^{i\\theta} + e^{-i\\theta}\\right) = 6\\cos\\theta$.",
          "**Conclusion** : $\\cos^3\\theta = \\dfrac{2\\cos(3\\theta) + 6\\cos\\theta}{8} = \\dfrac{\\cos(3\\theta) + 3\\cos\\theta}{4}$. Cette forme permet par exemple de trouver une primitive de $\\cos^3$."
        ]
      }
    ],
    "traps": [
      "⚠️ Le nombre 0 n'a **pas d'argument** !",
      "⚠️ Ne jamais oublier le signe : $-e^{i\\theta} = e^{i(\\theta + \\pi)}$ car le rayon $r$ doit impérativement être strictement positif.",
      "⚠️ En général $|z + z'| \\ne |z| + |z'|$ et $\\arg(z + z') \\ne \\arg(z) + \\arg(z')$ : les règles sur le module et l'argument concernent les **produits** et **quotients**, pas les sommes.",
      "⚠️ Pour trouver un argument, utiliser **à la fois** $\\cos\\theta$ et $\\sin\\theta$ : $1 + i$ et $-1 - i$ ont le même rapport $\\frac{b}{a} = 1$ mais des arguments différents ($\\frac{\\pi}{4}$ et $-\\frac{3\\pi}{4}$).",
      "⚠️ $\\left|e^{i\\theta}\\right| = 1$ pour tout réel $\\theta$ : dans $r e^{i\\theta}$, c'est $r$ (et non $\\theta$) qui donne le module."
    ],
    "flashcards": [
      {
        "q": "Que signifie l'écriture $e^{i\\theta}$ et comment écrire la forme trigonométrique de $z \\ne 0$ ?",
        "a": "Pour tout réel $\\theta$, $e^{i\\theta} = \\cos\\theta + i\\sin\\theta$. Si $r = |z|$ et si $\\theta$ est un argument de $z$, alors $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$."
      },
      {
        "q": "Que vaut $e^{i\\pi}$ ?",
        "a": "$e^{i\\pi} = -1$ (Identité d'Euler : $e^{i\\pi} + 1 = 0$)."
      },
      {
        "q": "Comment s'exprime la distance $AB$ à l'aide des affixes $z_A$ et $z_B$ ?",
        "a": "$AB = |z_B - z_A|$."
      },
      {
        "q": "Quelles sont les racines cubiques de l'unité ?",
        "a": "$1$, $j = e^{\\frac{2i\\pi}{3}}$ et $j^2 = e^{\\frac{4i\\pi}{3}} = \\bar{j}$."
      },
      {
        "q": "Énoncer la formule de Moivre.",
        "a": "$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$."
      },
      {
        "q": "Calculer $|3 - 4i|$.",
        "a": "$\\sqrt{9 + 16} = 5$."
      },
      {
        "q": "Décrire l'ensemble $\\mathbb{U}_4$ des racines quatrièmes de l'unité.",
        "a": "$\\mathbb{U}_4 = \\{1 ; i ; -1 ; -i\\}$ : les sommets d'un carré inscrit dans le cercle unité."
      }
    ]
  },
  "TX3": {
    "title": "TX3 : Arithmétique dans Z et congruences",
    "domain": "Mathématiques Expertes",
    "objectives": [
      "Maîtriser la division euclidienne dans $\\mathbb{Z}$ et la notion de divisibilité.",
      "Manipuler la relation de congruence modulo $n$ et ses propriétés de compatibilité.",
      "Étudier les restes de puissances successives par périodicité.",
      "Démontrer une divisibilité pour tout entier $n$ à l'aide d'une table de congruences.",
      "Résoudre des équations du type $ax \\equiv b \\pmod{n}$ et utiliser les critères de divisibilité."
    ],
    "keyPoints": [
      {
        "title": "1. Division euclidienne et congruences",
        "content": "• **Division euclidienne** : Pour tout $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{N}^*$, il existe un unique couple $(q, r) \\in \\mathbb{Z} \\times \\mathbb{N}$ tel que $a = bq + r$ avec $0 \\le r < b$.\n• **Congruence** : $a \\equiv b \\pmod{n} \\iff n \\mid (a - b) \\iff a$ et $b$ ont le même reste dans la division euclidienne par $n$."
      },
      {
        "title": "2. Propriétés opératoires des congruences",
        "content": "Si $a \\equiv b \\pmod{n}$ et $c \\equiv d \\pmod{n}$, alors :\n• $a + c \\equiv b + d \\pmod{n}$\n• $a \\times c \\equiv b \\times d \\pmod{n}$\n• $a^k \\equiv b^k \\pmod{n}$ pour tout entier $k \\ge 1$.\n**Démonstration** : $(a + c) - (b + d) = (a - b) + (c - d)$ et $ac - bd = a(c - d) + d(a - b)$ ; comme $n$ divise $a - b$ et $c - d$, il divise ces combinaisons. La règle des puissances s'en déduit par récurrence sur $k$ (on multiplie $a^k \\equiv b^k$ par $a \\equiv b$)."
      },
      {
        "title": "3. Divisibilité dans $\\mathbb{Z}$",
        "content": "• $a$ **divise** $b$ (noté $a \\mid b$) s'il existe $k \\in \\mathbb{Z}$ tel que $b = ka$. Par exemple, $-4 \\mid 12$ et tout entier divise $0$.\n• **Transitivité** : si $a \\mid b$ et $b \\mid c$, alors $a \\mid c$.\n• **Combinaisons linéaires** : si $a \\mid b$ et $a \\mid c$, alors $a \\mid bu + cv$ pour tous entiers $u$ et $v$.\nExemple : si $d$ divise $n + 3$ et $n + 1$, alors $d$ divise leur différence $2$, donc $d \\in \\{-2 ; -1 ; 1 ; 2\\}$."
      },
      {
        "title": "4. Critères de divisibilité et congruences",
        "content": "• Comme $10 \\equiv 1 \\pmod{9}$, on a $10^k \\equiv 1 \\pmod{9}$ pour tout $k$ : un entier est **congru à la somme de ses chiffres modulo 9** (et modulo 3). D'où les critères de divisibilité par 3 et par 9.\n• Comme $10 \\equiv -1 \\pmod{11}$, un entier est congru modulo 11 à la **somme alternée** de ses chiffres (en partant des unités). Exemple : $918\\,082 \\equiv 2 - 8 + 0 - 8 + 1 - 9 = -22 \\equiv 0 \\pmod{11}$.\n• En Python, le reste de $a$ par $n$ s'obtient avec $a \\% n$, et $\\text{pow}(a, k, n)$ calcule directement le reste de $a^k$ modulo $n$ : `pow(3, 2024, 7)` renvoie $2$."
      },
      {
        "title": "5. Tables de congruences",
        "content": "Pour étudier une expression en $n$ modulo $m$, on remarque que $n$ est congru à l'un des restes $0, 1, \\dots, m - 1$ : on dresse une **table** donnant la valeur de l'expression pour chaque reste.\n• Exemple modulo 4 : $n^2 \\equiv 0$ ou $1 \\pmod{4}$ (restes $0, 1, 0, 1$ pour $n \\equiv 0, 1, 2, 3$). Donc un carré n'est jamais congru à $2$ ou $3$ modulo $4$.\n• **Attention** : on ne peut pas « simplifier » une congruence : $2x \\equiv 2 \\pmod{4}$ est vérifiée par $x = 3$, et pourtant $3 \\not\\equiv 1 \\pmod{4}$."
      },
      {
        "title": "6. Inverse de $a$ modulo $n$",
        "content": "• **Définition** : soit $n \\ge 2$. Un entier $a'$ est **un inverse de $a$ modulo $n$** si $aa' \\equiv 1 \\pmod{n}$. Exemple : $3 \\times 5 = 15 \\equiv 1 \\pmod{7}$, donc $5$ est un inverse de $3$ modulo $7$ ; les entiers $5 + 7k$, $k \\in \\mathbb{Z}$, le sont aussi.\n• **Recherche** : on dresse la table des restes de $a \\times x$ modulo $n$ pour $x = 1, 2, \\dots, n - 1$ et on lit la valeur de $x$ qui donne $1$.\n• **Existence** : $a$ admet un inverse modulo $n$ si et seulement si $\\text{PGCD}(a, n) = 1$ (conséquence du théorème de Bézout, chapitre TX4). Par exemple, $2$ n'a pas d'inverse modulo $4$ : pour tout entier $x$, $2x - 1$ est impair, donc n'est jamais un multiple de $4$.\n• **Utilisation** : si $a'$ est un inverse de $a$ modulo $n$, alors $ax \\equiv b \\pmod{n} \\iff x \\equiv a'b \\pmod{n}$ (on multiplie par $a'$ dans un sens, par $a$ dans l'autre). C'est ce qui remplace la division, interdite dans les congruences. Exemple : $4 \\times 7 = 28 \\equiv 1 \\pmod{9}$, donc $7$ est un inverse de $4$ modulo $9$ et $4x \\equiv 3 \\pmod{9} \\iff x \\equiv 7 \\times 3 = 21 \\equiv 3 \\pmod{9}$ ; on vérifie $4 \\times 3 = 12 \\equiv 3 \\pmod{9}$."
      },
      {
        "title": "7. Démonstration : existence et unicité de la division euclidienne",
        "content": "Soient $a \\in \\mathbb{Z}$ et $b \\in \\mathbb{N}^*$.\n• **Existence** : soit $q$ le plus grand entier tel que $bq \\le a$ (c'est la partie entière de $\\frac{a}{b}$). Alors $bq \\le a < b(q + 1)$, et $r = a - bq$ vérifie $0 \\le r < b$.\n• **Unicité** : si $a = bq + r = bq' + r'$ avec $0 \\le r < b$ et $0 \\le r' < b$, alors $b(q - q') = r' - r$ avec $-b < r' - r < b$. Le seul multiple de $b$ strictement compris entre $-b$ et $b$ est $0$, donc $r = r'$, puis $q = q'$.\nExemple : pour $a = -17$ et $b = 5$, $5 \\times (-4) = -20 \\le -17 < -15$, donc $q = -4$ et $r = 3$ : $-17 = 5 \\times (-4) + 3$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Trouver le reste d'une puissance modulo $n$",
        "example": "Déterminer le reste de la division euclidienne de $3^{2024}$ par 7.",
        "steps": [
          "**Étape 1 (Cycle des puissances)** : $3^1 \\equiv 3$, $3^2 \\equiv 9 \\equiv 2$, $3^3 \\equiv 6 \\equiv -1$, $3^6 \\equiv (-1)^2 \\equiv 1 \\pmod{7}$. La période est 6.",
          "**Étape 2 (Division euclidienne de l'exposant)** : $2024 = 6 \\times 337 + 2$.",
          "**Étape 3 (Calcul)** : $3^{2024} = (3^6)^{337} \\times 3^2 \\equiv 1^{337} \\times 9 \\equiv 2 \\pmod{7}$.",
          "**Conclusion** : Le reste de $3^{2024}$ par 7 est 2. (Lorsque le module est premier et ne divise pas la base, le petit théorème de Fermat, énoncé au chapitre TX4, donne directement une puissance congrue à 1 : ici $3^6 \\equiv 1 \\pmod{7}$.)"
        ]
      },
      {
        "title": "Méthode : Démontrer une divisibilité avec une table de congruences",
        "example": "Démontrer que pour tout entier $n$, $n^3 - n$ est divisible par $3$.",
        "steps": [
          "**Étape 1 (Restes possibles)** : modulo 3, tout entier $n$ vérifie $n \\equiv 0$, $n \\equiv 1$ ou $n \\equiv 2$.",
          "**Étape 2 (Table)** :\n• si $n \\equiv 0$ : $n^3 - n \\equiv 0 - 0 = 0$ ;\n• si $n \\equiv 1$ : $n^3 - n \\equiv 1 - 1 = 0$ ;\n• si $n \\equiv 2$ : $n^3 - n \\equiv 8 - 2 = 6 \\equiv 0 \\pmod{3}$.",
          "**Conclusion** : dans tous les cas $n^3 - n \\equiv 0 \\pmod{3}$, donc $3 \\mid n^3 - n$. (On peut aussi remarquer que $n^3 - n = (n - 1)n(n + 1)$ est un produit de trois entiers consécutifs.)"
        ]
      },
      {
        "title": "Méthode : Résoudre une équation de congruence",
        "example": "Résoudre dans $\\mathbb{Z}$ l'équation $5x \\equiv 3 \\pmod{7}$.",
        "steps": [
          "**Étape 1 (Table de $5x$ modulo 7)** : pour $x \\equiv 0, 1, 2, 3, 4, 5, 6$, on obtient $5x \\equiv 0, 5, 3, 1, 6, 4, 2 \\pmod{7}$ (par exemple $5 \\times 2 = 10 = 7 + 3$).",
          "**Étape 2 (Lecture)** : la seule valeur donnant $3$ est $x \\equiv 2 \\pmod{7}$.",
          "**Étape 3 (Vérification)** : $5 \\times 2 = 10 \\equiv 3 \\pmod{7}$.",
          "**Conclusion** : les solutions sont les entiers $x = 2 + 7k$, $k \\in \\mathbb{Z}$."
        ]
      },
      {
        "title": "Méthode : Démontrer une divisibilité avec les congruences",
        "example": "Démontrer que pour tout $n \\in \\mathbb{N}$, $3^{2n+1} + 2^{n+2}$ est divisible par $7$.",
        "steps": [
          "**Étape 1 (Réécriture)** : $3^{2n+1} = 3 \\times (3^2)^n = 3 \\times 9^n$ et $2^{n+2} = 4 \\times 2^n$.",
          "**Étape 2 (Congruences)** : $9 \\equiv 2 \\pmod{7}$, donc $9^n \\equiv 2^n \\pmod{7}$ et $3 \\times 9^n \\equiv 3 \\times 2^n \\pmod{7}$.",
          "**Étape 3 (Somme)** : $3^{2n+1} + 2^{n+2} \\equiv 3 \\times 2^n + 4 \\times 2^n = 7 \\times 2^n \\equiv 0 \\pmod{7}$.",
          "**Conclusion** : $7$ divise $3^{2n+1} + 2^{n+2}$ pour tout $n$ (exemple : $n = 0$ donne $3 + 4 = 7$, $n = 1$ donne $27 + 8 = 35$)."
        ]
      }
    ],
    "traps": [
      "⚠️ Dans la division euclidienne, le reste $r$ doit impérativement être **positif ou nul** ($0 \\le r < b$).",
      "⚠️ $ab \\equiv 0 \\pmod{n}$ n'implique pas $a \\equiv 0$ ou $b \\equiv 0$ : $2 \\times 3 \\equiv 0 \\pmod{6}$ alors que ni $2$ ni $3$ n'est divisible par $6$.",
      "⚠️ On peut élever une congruence à une puissance ($a \\equiv b \\Rightarrow a^k \\equiv b^k$), mais pas remplacer un **exposant** par un nombre congru : $1 \\equiv 4 \\pmod{3}$ et pourtant $2^1 = 2$ alors que $2^4 = 16 \\equiv 1 \\pmod{3}$.",
      "⚠️ Pas de division dans les congruences : $2x \\equiv 2 \\pmod{4}$ n'entraîne pas $x \\equiv 1 \\pmod{4}$.",
      "⚠️ Pour un entier négatif, attention au quotient : $-17 = 5 \\times (-3) - 2$ n'est **pas** la division euclidienne (reste négatif) ; la bonne écriture est $-17 = 5 \\times (-4) + 3$, de reste $3$."
    ],
    "flashcards": [
      {
        "q": "Que signifie la notation $a \\equiv b \\pmod{n}$ ?",
        "a": "$n$ divise $a - b$ (ou $a$ et $b$ ont le même reste modulo $n$)."
      },
      {
        "q": "Quel est le reste de $-13$ divisé par 5 ?",
        "a": "$2$, car $-13 = 5 \\times (-3) + 2$ avec $0 \\le 2 < 5$."
      },
      {
        "q": "Quel est le reste de $2^{100}$ dans la division par $3$ ?",
        "a": "$2 \\equiv -1 \\pmod{3}$, donc $2^{100} \\equiv (-1)^{100} = 1$ : le reste est $1$."
      },
      {
        "q": "Quel est le chiffre des unités de $7^{2026}$ ?",
        "a": "Modulo 10, les puissances de 7 valent $7, 9, 3, 1$ (période 4) ; $2026 = 4 \\times 506 + 2$, donc le chiffre des unités est $9$."
      },
      {
        "q": "Pourquoi un entier est-il congru à la somme de ses chiffres modulo 9 ?",
        "a": "Car $10 \\equiv 1 \\pmod{9}$, donc $10^k \\equiv 1 \\pmod{9}$ pour tout $k$."
      },
      {
        "q": "Qu'est-ce qu'un inverse de $a$ modulo $n$ ? Donner un inverse de $4$ modulo $9$.",
        "a": "Un entier $a'$ tel que $aa' \\equiv 1 \\pmod{n}$ (il existe si et seulement si $\\text{PGCD}(a, n) = 1$). Comme $4 \\times 7 = 28 = 3 \\times 9 + 1$, $7$ est un inverse de $4$ modulo $9$."
      }
    ]
  },
  "TX4": {
    "title": "TX4 : Théorèmes de Bézout et de Gauss, nombres premiers et chiffrement RSA",
    "domain": "Mathématiques Expertes",
    "objectives": [
      "Énoncer et appliquer le théorème de Bézout ($au + bv = 1$) et l'algorithme d'Euclide étendu.",
      "Résoudre dans $\\mathbb{Z}^2$ les équations diophantiennes $ax + by = c$.",
      "Énoncer le théorème de Gauss et comprendre le principe du chiffrement asymétrique RSA.",
      "Calculer un PGCD par l'algorithme d'Euclide (à la main et en Python).",
      "Connaître les propriétés des nombres premiers : infinité, décomposition, test de primalité.",
      "Démontrer le théorème de Bézout (écriture du PGCD), le théorème de Gauss et l'infinité des nombres premiers ; programmer Euclide étendu et le crible d'Ératosthène."
    ],
    "keyPoints": [
      {
        "title": "1. PGCD et algorithme d'Euclide",
        "content": "• Le **PGCD** de deux entiers $a$ et $b$ non tous deux nuls est le plus grand diviseur commun à $a$ et $b$. $a$ et $b$ sont **premiers entre eux** si $\\text{PGCD}(a, b) = 1$.\n• **Propriété clé** : si $a = bq + r$, alors $\\text{PGCD}(a, b) = \\text{PGCD}(b, r)$. L'**algorithme d'Euclide** enchaîne les divisions euclidiennes ; le PGCD est le **dernier reste non nul**.\n• Les diviseurs communs à $a$ et $b$ sont exactement les diviseurs de leur PGCD, et il existe des entiers $u$, $v$ tels que $au + bv = \\text{PGCD}(a, b)$.\n```python\ndef pgcd(a, b):\n    while b != 0:\n        a, b = b, a % b\n    return a\n```"
      },
      {
        "title": "2. Théorèmes de Bézout et de Gauss",
        "content": "• **Théorème de Bézout** : Deux entiers $a$ et $b$ sont premiers entre eux si et seulement s'il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$.\n• **Théorème de Gauss** : Soient $a, b, c \\in \\mathbb{Z}$. Si $a \\mid bc$ et si $\\text{PGCD}(a, b) = 1$, alors $a \\mid c$."
      },
      {
        "title": "3. Conséquences du théorème de Gauss",
        "content": "• Si $a \\mid n$, $b \\mid n$ et $\\text{PGCD}(a, b) = 1$, alors $ab \\mid n$. Exemple : un entier divisible par $4$ et par $9$ est divisible par $36$.\n• Si un nombre premier $p$ divise un produit $ab$, alors $p \\mid a$ ou $p \\mid b$.\n• **Solutions de $ax + by = c$** (avec $\\text{PGCD}(a, b) = 1$) : si $(x_0, y_0)$ est une solution particulière, toutes les solutions sont $x = x_0 - bk$, $y = y_0 + ak$, $k \\in \\mathbb{Z}$.\n• **Inverse modulo $n$** (défini au chapitre TX3 : $aa' \\equiv 1 \\pmod{n}$) : $a$ admet un inverse modulo $n$ si et seulement si $\\text{PGCD}(a, n) = 1$. En effet, si $\\text{PGCD}(a, n) = 1$, Bézout donne $au + nv = 1$, donc $au \\equiv 1 \\pmod{n}$ et $u$ est un inverse de $a$ ; réciproquement, si $aa' = 1 + kn$, alors $aa' + n(-k) = 1$ et Bézout donne $\\text{PGCD}(a, n) = 1$. Exemple : l'algorithme d'Euclide étendu ($40 = 7 \\times 5 + 5$, $7 = 5 \\times 1 + 2$, $5 = 2 \\times 2 + 1$) donne $7 \\times (-17) + 40 \\times 3 = 1$, donc $-17$, ou encore $23$ (car $-17 \\equiv 23 \\pmod{40}$), est un inverse de $7$ modulo $40$ : $7 \\times 23 = 161 = 4 \\times 40 + 1$."
      },
      {
        "title": "4. Nombres premiers",
        "content": "• Un entier $p \\ge 2$ est **premier** s'il admet exactement deux diviseurs positifs : $1$ et $p$. ($1$ n'est pas premier.)\n• **Test** : si $n \\ge 2$ n'est divisible par aucun nombre premier $p$ tel que $p^2 \\le n$, alors $n$ est premier.\n• **Il existe une infinité de nombres premiers** (démonstration rédigée ci-dessous).\n• **Décomposition (théorème admis)** : tout entier $n \\ge 2$ s'écrit de manière unique (à l'ordre près) comme produit de nombres premiers. Exemple : $360 = 2^3 \\times 3^2 \\times 5$.\n• **Pour aller plus loin** (le PPCM ne figure pas au programme d'expertes) : le **PPCM** de deux entiers strictement positifs $a$ et $b$ est leur plus petit multiple commun strictement positif ; les multiples communs à $a$ et $b$ sont exactement les multiples de leur PPCM. Avec les décompositions, le PGCD prend chaque facteur premier commun avec le plus petit exposant, le PPCM chaque facteur premier avec le plus grand exposant, et $\\text{PGCD}(a, b) \\times \\text{PPCM}(a, b) = ab$. Exemple : $24 = 2^3 \\times 3$ et $36 = 2^2 \\times 3^2$ ont pour PGCD $12$ et pour PPCM $72$, et $12 \\times 72 = 864 = 24 \\times 36$."
      },
      {
        "title": "5. Petit théorème de Fermat et cryptographie RSA",
        "content": "• **Petit théorème de Fermat** : Si $p$ est premier et si $p \\nmid a$, alors $a^{p-1} \\equiv 1 \\pmod{p}$. Conséquence : pour tout entier $a$, $a^p \\equiv a \\pmod{p}$.\n• **Chiffrement RSA** (problème d'approfondissement) : repose sur la difficulté algorithmique de factoriser un très grand entier $N = pq$ (produit de deux nombres premiers géants).\n• **RSA miniature** : $p = 5$, $q = 11$, $n = 55$, $(p - 1)(q - 1) = 40$ ; clé publique $e = 3$, clé privée $d = 27$, inverse de $e$ modulo $40$ car $3 \\times 27 = 81 \\equiv 1 \\pmod{40}$. Le message $m = 2$ est chiffré en $2^3 = 8$, et $8^{27} \\equiv 2 \\pmod{55}$ le déchiffre."
      },
      {
        "title": "6. Démonstration : le PGCD s'écrit $au + bv$ (théorème de Bézout)",
        "content": "Soient $a$ et $b$ deux entiers non tous deux nuls, et $E$ l'ensemble des entiers **strictement positifs** de la forme $au + bv$ avec $u, v \\in \\mathbb{Z}$.\n• $E$ est non vide (il contient $a^2 + b^2 = a \\times a + b \\times b > 0$) : il admet donc un plus petit élément $d = au_0 + bv_0$.\n• **$d$ divise $a$** : on écrit $a = dq + r$ avec $0 \\le r < d$. Alors $r = a - dq = a(1 - qu_0) + b(-qv_0)$ est de la forme $au + bv$. Si l'on avait $r > 0$, $r$ serait un élément de $E$ plus petit que $d$ : impossible. Donc $r = 0$ et $d \\mid a$. De même, $d \\mid b$.\n• **$d$ est le plus grand des diviseurs communs** : tout diviseur commun $c$ de $a$ et $b$ divise $au_0 + bv_0 = d$, donc $c \\le d$.\nAinsi $\\text{PGCD}(a, b) = au_0 + bv_0$.\n**Théorème de Bézout** : si $\\text{PGCD}(a, b) = 1$, on obtient $au + bv = 1$. Réciproquement, si $au + bv = 1$, tout diviseur commun positif de $a$ et $b$ divise $1$, donc $\\text{PGCD}(a, b) = 1$."
      },
      {
        "title": "7. Démonstration : théorème de Gauss",
        "content": "Hypothèses : $a \\mid bc$ et $\\text{PGCD}(a, b) = 1$.\n• D'après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $au + bv = 1$.\n• En multipliant par $c$ : $acu + bcv = c$.\n• $a$ divise $acu$, et $a$ divise $bcv$ car $a \\mid bc$. Donc $a$ divise la somme $acu + bcv$, c'est-à-dire $c$."
      },
      {
        "title": "8. Démonstration : l'ensemble des nombres premiers est infini",
        "content": "• **Lemme** : tout entier $N \\ge 2$ admet au moins un diviseur premier. En effet, le plus petit diviseur $p \\ge 2$ de $N$ est premier : s'il avait un diviseur $d$ avec $1 < d < p$, ce $d$ diviserait aussi $N$ et serait plus petit que $p$.\n• **Raisonnement par l'absurde** : supposons qu'il n'y ait qu'un nombre fini de nombres premiers $p_1, p_2, \\dots, p_k$, et posons $N = p_1 \\times p_2 \\times \\dots \\times p_k + 1 \\ge 3$.\n• D'après le lemme, $N$ admet un diviseur premier, qui est donc l'un des $p_i$. Ce $p_i$ divise $N$ et le produit $p_1 \\times \\dots \\times p_k$, donc il divise leur différence $1$ : c'est impossible car $p_i \\ge 2$.\n• **Conclusion** : il existe une infinité de nombres premiers."
      },
      {
        "title": "9. Pour aller plus loin : une démonstration du petit théorème de Fermat",
        "content": "Soit $p$ premier et $a$ un entier non divisible par $p$ (donc premier avec $p$).\n• Les $p - 1$ entiers $a, 2a, \\dots, (p-1)a$ ont des restes modulo $p$ non nuls (si $p \\mid ka$, Gauss donne $p \\mid k$, impossible pour $1 \\le k \\le p - 1$) et **deux à deux distincts** : si $ka \\equiv k'a \\pmod{p}$, alors $p \\mid (k - k')a$, donc $p \\mid k - k'$, d'où $k = k'$ puisque $|k - k'| < p$.\n• Leurs restes sont donc exactement $1, 2, \\dots, p - 1$, dans un certain ordre. En multipliant : $a \\times 2a \\times \\dots \\times (p-1)a \\equiv 1 \\times 2 \\times \\dots \\times (p-1) \\pmod{p}$, soit $(p-1)!\\,a^{p-1} \\equiv (p-1)! \\pmod{p}$.\n• $p$ divise donc $(p-1)!\\,(a^{p-1} - 1)$ et $p$ est premier avec $(p-1)!$ (aucun facteur n'est divisible par $p$) : d'après Gauss, $p \\mid a^{p-1} - 1$, c'est-à-dire $a^{p-1} \\equiv 1 \\pmod{p}$."
      },
      {
        "title": "10. Algorithmes : couple de Bézout, crible d'Ératosthène, décomposition en facteurs premiers",
        "content": "```python\ndef bezout(a, b):\n    # renvoie (d, u, v) avec d = PGCD(a, b) = a*u + b*v\n    u0, v0, u1, v1 = 1, 0, 0, 1\n    while b != 0:\n        q = a // b\n        a, b = b, a - q * b\n        u0, u1 = u1, u0 - q * u1\n        v0, v1 = v1, v0 - q * v1\n    return a, u0, v0\n\ndef crible(n):\n    est_premier = [True] * (n + 1)\n    est_premier[0] = False\n    est_premier[1] = False\n    for p in range(2, n + 1):\n        if p * p > n:\n            break\n        if est_premier[p]:\n            for m in range(p * p, n + 1, p):\n                est_premier[m] = False\n    return [k for k in range(n + 1) if est_premier[k]]\n\ndef decomposition(n):\n    facteurs = []\n    p = 2\n    while n > 1:\n        while n % p == 0:\n            facteurs.append(p)\n            n = n // p\n        p = p + 1\n    return facteurs\n```\n`bezout(37, 13)` renvoie `(1, 6, -17)`, `crible(30)` renvoie `[2, 3, 5, 7, 11, 13, 17, 19, 23, 29]` et `decomposition(360)` renvoie `[2, 2, 2, 3, 3, 5]`."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Trouver une solution particulière avec l'algorithme d'Euclide",
        "example": "Trouver un couple d'entiers $(u, v)$ tel que $37u + 13v = 1$.",
        "steps": [
          "**Étape 1 (Euclide)** : $37 = 13 \\times 2 + 11$, puis $13 = 11 \\times 1 + 2$, puis $11 = 2 \\times 5 + 1$. Le PGCD est 1.",
          "**Étape 2 (Remontée)** : $1 = 11 - 2 \\times 5 = 11 - (13 - 11 \\times 1) \\times 5 = 6 \\times 11 - 5 \\times 13$.",
          "**Étape 3 (Substitution finale)** : $1 = 6(37 - 13 \\times 2) - 5 \\times 13 = 6 \\times 37 - 17 \\times 13$.",
          "**Conclusion** : Le couple $(u ; v) = (6 ; -17)$ convient."
        ]
      },
      {
        "title": "Méthode : Résoudre une équation diophantienne $ax + by = c$",
        "example": "Résoudre dans $\\mathbb{Z}^2$ l'équation $(E) : 37x + 13y = 1$, sachant que $(6 ; -17)$ est une solution particulière.",
        "steps": [
          "**Étape 1 (Soustraction)** : si $(x ; y)$ est solution, $37x + 13y = 37 \\times 6 + 13 \\times (-17)$, donc $37(x - 6) = -13(y + 17) = 13(-17 - y)$.",
          "**Étape 2 (Gauss)** : $37$ divise $13(-17 - y)$ et $\\text{PGCD}(37, 13) = 1$, donc $37 \\mid -17 - y$ : il existe $k \\in \\mathbb{Z}$ tel que $-17 - y = 37k$, soit $y = -17 - 37k$. En reportant, $37(x - 6) = 13 \\times 37k$, d'où $x = 6 + 13k$.",
          "**Étape 3 (Réciproque)** : $37(6 + 13k) + 13(-17 - 37k) = 222 + 481k - 221 - 481k = 1$ : ces couples sont bien solutions.",
          "**Conclusion** : $\\mathcal{S} = \\{(6 + 13k ; -17 - 37k),\\ k \\in \\mathbb{Z}\\}$."
        ]
      },
      {
        "title": "Méthode : Tester si un entier est premier",
        "example": "Les nombres $391$ et $397$ sont-ils premiers ?",
        "steps": [
          "**Étape 1 (Borne)** : $19^2 = 361$ et $20^2 = 400$ ; pour $n \\le 399$, il suffit de tester les nombres premiers $2, 3, 5, 7, 11, 13, 17, 19$.",
          "**Étape 2 ($391$)** : $391$ est impair, la somme de ses chiffres $13$ n'est pas multiple de $3$, il ne finit ni par 0 ni par 5 ; $391 = 7 \\times 55 + 6$, $391 = 11 \\times 35 + 6$, $391 = 13 \\times 30 + 1$, puis $391 = 17 \\times 23$. Donc $391$ n'est **pas premier**.",
          "**Étape 3 ($397$)** : $397$ est impair, somme des chiffres $19$, ne finit ni par 0 ni par 5 ; restes : $397 = 7 \\times 56 + 5$, $11 \\times 36 + 1$, $13 \\times 30 + 7$, $17 \\times 23 + 6$, $19 \\times 20 + 17$. Aucun reste nul.",
          "**Conclusion** : $391 = 17 \\times 23$ n'est pas premier, $397$ est premier."
        ]
      },
      {
        "title": "Méthode : Démontrer que deux entiers sont premiers entre eux (Bézout)",
        "example": "Démontrer que pour tout entier naturel $n$, $2n + 1$ et $3n + 2$ sont premiers entre eux.",
        "steps": [
          "**Étape 1 (Éliminer $n$)** : on combine les deux nombres pour faire disparaître $n$ : $3(2n + 1) - 2(3n + 2) = 6n + 3 - 6n - 4 = -1$.",
          "**Étape 2 (Forme de Bézout)** : $(2n + 1) \\times (-3) + (3n + 2) \\times 2 = 1$, avec $u = -3$ et $v = 2$ entiers.",
          "**Conclusion** : d'après le théorème de Bézout, $\\text{PGCD}(2n + 1, 3n + 2) = 1$ pour tout $n$. Exemple : pour $n = 4$, $9$ et $14$ sont bien premiers entre eux."
        ]
      },
      {
        "title": "Méthode : Utiliser le petit théorème de Fermat",
        "example": "Démontrer que pour tout entier $n$, $n^7 - n$ est divisible par $7$.",
        "steps": [
          "**Étape 1 (Cas $7 \\mid n$)** : alors $n \\equiv 0$ et $n^7 \\equiv 0 \\pmod{7}$, donc $n^7 - n \\equiv 0 \\pmod{7}$.",
          "**Étape 2 (Cas $7 \\nmid n$)** : $7$ est premier et ne divise pas $n$, donc d'après le petit théorème de Fermat $n^6 \\equiv 1 \\pmod{7}$ ; en multipliant par $n$, $n^7 \\equiv n \\pmod{7}$.",
          "**Conclusion** : dans tous les cas, $7$ divise $n^7 - n$. Contrôle : $2^7 - 2 = 126 = 7 \\times 18$."
        ]
      }
    ],
    "traps": [
      "⚠️ L'équation $ax + by = c$ n'admet de solutions dans $\\mathbb{Z}^2$ que si $\\text{PGCD}(a, b)$ divise $c$ !",
      "⚠️ Le théorème de Gauss exige $\\text{PGCD}(a, b) = 1$ : $6$ divise $4 \\times 3 = 12$, mais $6$ ne divise ni $4$ ni $3$.",
      "⚠️ Trouver $u$, $v$ tels que $au + bv = d$ ne prouve pas que $d = \\text{PGCD}(a, b)$ (sauf si $d = 1$) : $4 \\times 1 + 6 \\times 1 = 10$, mais $\\text{PGCD}(4, 6) = 2$.",
      "⚠️ $1$ n'est pas un nombre premier (il n'a qu'un seul diviseur positif).",
      "⚠️ Le petit théorème de Fermat exige que $p$ soit **premier** (et ne divise pas $a$) : pour $n = 9$, non premier, $2^{8} = 256 \\equiv 4 \\pmod{9}$ et non $1$."
    ],
    "flashcards": [
      {
        "q": "Énoncer le théorème de Gauss.",
        "a": "Si $a$ divise $bc$ et si $\\text{PGCD}(a, b) = 1$, alors $a$ divise $c$."
      },
      {
        "q": "Quelle condition nécessaire et suffisante assure que $a$ et $b$ sont premiers entre eux (Bézout) ?",
        "a": "Il existe deux entiers $u$ et $v$ tels que $au + bv = 1$."
      },
      {
        "q": "Calculer $\\text{PGCD}(84, 36)$ par l'algorithme d'Euclide.",
        "a": "$84 = 36 \\times 2 + 12$, puis $36 = 12 \\times 3 + 0$ : le PGCD est $12$."
      },
      {
        "q": "Quel est le reste de $2^{100}$ modulo $13$ ?",
        "a": "Fermat : $2^{12} \\equiv 1 \\pmod{13}$ ; $100 = 12 \\times 8 + 4$, donc $2^{100} \\equiv 2^4 = 16 \\equiv 3 \\pmod{13}$."
      },
      {
        "q": "Pourquoi existe-t-il une infinité de nombres premiers ?",
        "a": "Si $p_1, \\dots, p_k$ étaient les seuls, $p_1 \\cdots p_k + 1$ n'aurait aucun diviseur premier, ce qui est impossible."
      },
      {
        "q": "Si $4 \\mid n$ et $9 \\mid n$, que peut-on en déduire ?",
        "a": "$\\text{PGCD}(4, 9) = 1$, donc $36 \\mid n$ (corollaire du théorème de Gauss)."
      },
      {
        "q": "Quelle est l'idée de la démonstration du théorème de Gauss ?",
        "a": "Écrire $au + bv = 1$ (Bézout), multiplier par $c$ pour obtenir $acu + bcv = c$, puis remarquer que $a$ divise les deux termes de la somme."
      }
    ]
  },
  "TX5": {
    "title": "TX5 : Calcul matriciel, graphes et chaînes de Markov",
    "domain": "Mathématiques Expertes",
    "objectives": [
      "Effectuer des additions, multiplications matricielles et inverser une matrice carrée d'ordre 2.",
      "Représenter un système d'équations sous la forme matricielle $AX = B$.",
      "Modéliser une situation d'évolution par un graphe probabiliste et déterminer sa distribution invariante.",
      "Modéliser une situation par un graphe et compter des chemins avec les puissances de la matrice d'adjacence.",
      "Étudier l'évolution d'une chaîne de Markov à l'aide de sa matrice de transition.",
      "Démontrer l'interprétation des coefficients de $A^n$ (chemins) et de $P^n$ (transitions) ; représenter une transformation du plan par une matrice."
    ],
    "keyPoints": [
      {
        "title": "1. Matrices : définition et opérations",
        "content": "• Une **matrice** de format $n \\times p$ est un tableau de réels à $n$ lignes et $p$ colonnes ; on note $a_{ij}$ le **coefficient** situé à la ligne $i$ et à la colonne $j$. Une matrice est **carrée** d'ordre $n$ si elle a $n$ lignes et $n$ colonnes ; une **matrice ligne** n'a qu'une ligne, une **matrice colonne** qu'une colonne.\n• **Addition** (matrices de même format) : on additionne les coefficients de même position, $A + B = (a_{ij} + b_{ij})$.\n• **Produit par un réel** : $kA = (k\\,a_{ij})$, chaque coefficient est multiplié par $k$.\n• **Produit de matrices** : le produit $A \\times B$ n'est possible que si le nombre de colonnes de $A$ égale le nombre de lignes de $B$. Si $A$ est de format $n \\times p$ et $B$ de format $p \\times q$, alors $AB$ est de format $n \\times q$ et son coefficient $(i, j)$ est le produit de la ligne $i$ de $A$ par la colonne $j$ de $B$ :\n$$c_{ij} = \\sum_{k=1}^{p} a_{ik}\\, b_{kj}$$\nExemple : $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\times 5 + 2 \\times 6 \\\\ 3 \\times 5 + 4 \\times 6 \\end{pmatrix} = \\begin{pmatrix} 17 \\\\ 39 \\end{pmatrix}$.\n• **Règles de calcul** (quand les produits existent) : $(AB)C = A(BC)$, $A(B + C) = AB + AC$ et $(A + B)C = AC + BC$. En général, $AB \\neq BA$ (non-commutativité)."
      },
      {
        "title": "2. Matrice identité, inverse et puissances",
        "content": "• La **matrice identité** d'ordre $n$, notée $I_n$, est la matrice carrée d'ordre $n$ dont les coefficients diagonaux valent $1$ et les autres $0$ ; par exemple $I_2 = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Pour toute matrice carrée $A$ d'ordre $n$, $AI_n = I_nA = A$.\n• Une matrice carrée $A$ d'ordre $n$ est **inversible** s'il existe une matrice carrée $B$ d'ordre $n$ telle que $AB = BA = I_n$. Cette matrice, unique, est l'**inverse** de $A$ ; on la note $A^{-1}$.\n• **Ordre 2** : pour $A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, on pose $\\det(A) = ad - bc$ (déterminant de $A$). La matrice $A$ est inversible si et seulement si $\\det(A) \\neq 0$, et alors :\n$$A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$$\n• **Puissances** d'une matrice carrée : $A^0 = I_n$ et, pour tout entier naturel $k$, $A^{k+1} = A^k \\times A$."
      },
      {
        "title": "3. Graphes et matrice d'adjacence",
        "content": "• Un **graphe** est formé de sommets reliés par des arêtes (orientées ou non). L'**ordre** est le nombre de sommets ; le **degré** d'un sommet est le nombre d'arêtes dont il est une extrémité (pour un graphe non orienté).\n• Une **chaîne** (ou chemin) de longueur $n$ est une suite de $n$ arêtes consécutives ; un graphe est **connexe** si deux sommets quelconques sont reliés par une chaîne ; il est **complet** si tous ses sommets sont adjacents deux à deux.\n• La **matrice d'adjacence** $A$ d'un graphe d'ordre $p$ est la matrice carrée dont le coefficient $a_{ij}$ est le nombre d'arêtes allant du sommet $i$ au sommet $j$.\n• **Théorème** : le coefficient $(i, j)$ de $A^n$ est le **nombre de chemins de longueur $n$** allant de $i$ à $j$."
      },
      {
        "title": "4. Chaînes de Markov et distributions invariantes",
        "content": "• Un **graphe probabiliste** est un graphe orienté dont chaque arête porte un poids égal à une probabilité, la somme des poids des arêtes issues d'un même sommet valant $1$. Les sommets sont les états, les poids sont les probabilités de transition d'un état à l'autre.\n• Une **chaîne de Markov** sur un ensemble fini d'états est une suite de variables aléatoires $(X_n)$ telle que la probabilité de passer de l'état $i$ à l'état $j$, $p_{ij} = P_{\\{X_n = i\\}}(X_{n+1} = j)$, ne dépend ni de $n$ ni des états antérieurs.\n• La **matrice de transition** $P = (p_{ij})$ est **stochastique** : coefficients positifs, somme de chaque ligne égale à $1$.\n• Si $\\pi_n$ est la matrice ligne de la loi de $X_n$ (et $\\pi_0$ la **distribution initiale**), alors $\\pi_{n+1} = \\pi_n P$ et $\\pi_n = \\pi_0 P^n$.\n• Une **distribution invariante** est une matrice ligne $\\pi$ à coefficients positifs et de somme $1$ telle que $\\pi P = \\pi$.\n• **Cas de deux états** : si $P = \\begin{pmatrix} 1 - a & a \\\\ b & 1 - b \\end{pmatrix}$ avec $0 < a + b < 2$, la suite $(\\pi_n)$ converge vers l'unique distribution invariante $\\pi = \\left(\\dfrac{b}{a + b} \\quad \\dfrac{a}{a + b}\\right)$, quelle que soit la loi initiale.\n• **Cas de trois états** : on pose $\\pi = (x \\quad y \\quad z)$ et l'on résout le système formé par les trois égalités de coordonnées de $\\pi P = \\pi$ et par $x + y + z = 1$ (voir la méthode ci-dessous)."
      },
      {
        "title": "5. Suites de matrices",
        "content": "• Si $U_{n+1} = AU_n$ (avec $U_n$ matrice colonne), alors $U_n = A^n U_0$ par récurrence.\n• Si $U_{n+1} = AU_n + B$ et si $C$ vérifie $C = AC + B$, alors $V_n = U_n - C$ vérifie $V_{n+1} = AV_n$, donc $U_n = A^n(U_0 - C) + C$.\n• Puissances d'une matrice **diagonale** : $\\begin{pmatrix} a & 0 \\\\ 0 & b \\end{pmatrix}^n = \\begin{pmatrix} a^n & 0 \\\\ 0 & b^n \\end{pmatrix}$. Si $A = QDQ^{-1}$ avec $D$ diagonale et $Q$ inversible (ces matrices sont données par l'énoncé), alors $A^n = QD^nQ^{-1}$."
      },
      {
        "title": "6. Démonstration : nombre de chemins de longueur $n$",
        "content": "On note $a_{ij}^{(n)}$ le coefficient $(i, j)$ de $A^n$ et on raisonne par récurrence sur $n \\ge 1$.\n• **Initialisation** : pour $n = 1$, $a_{ij}$ est le nombre d'arêtes, c'est-à-dire de chemins de longueur $1$, de $i$ à $j$.\n• **Hérédité** : supposons la propriété vraie au rang $n$. Un chemin de longueur $n + 1$ de $i$ à $j$ se décompose de façon unique en un chemin de longueur $n$ de $i$ à un sommet $k$, suivi d'une arête de $k$ à $j$. Pour $k$ fixé, il y en a $a_{ik}^{(n)} \\times a_{kj}$ (principe multiplicatif) ; en additionnant sur tous les sommets $k$ (cas disjoints), le nombre de chemins est\n$$\\sum_{k=1}^{p} a_{ik}^{(n)}\\, a_{kj}$$\nC'est exactement le coefficient $(i, j)$ du produit $A^n \\times A = A^{n+1}$.\n• **Conclusion** : pour tout $n \\ge 1$, le coefficient $(i, j)$ de $A^n$ est le nombre de chemins de longueur $n$ de $i$ à $j$."
      },
      {
        "title": "7. Démonstration : distribution après $n$ transitions d'une chaîne de Markov",
        "content": "• **Une transition** : d'après la formule des probabilités totales, pour chaque état $j$,\n$$P(X_{n+1} = j) = \\sum_{i} P(X_n = i) \\times p_{ij}$$\nce qui s'écrit matriciellement $\\pi_{n+1} = \\pi_n P$.\n• **Récurrence** : $\\pi_0 = \\pi_0 P^0$ et, si $\\pi_n = \\pi_0 P^n$, alors $\\pi_{n+1} = \\pi_n P = \\pi_0 P^{n+1}$. Donc $\\pi_n = \\pi_0 P^n$ pour tout $n \\in \\mathbb{N}$.\n• **Interprétation de $P^n$** : si l'on part de l'état $i$ (distribution initiale avec un $1$ en position $i$ et des $0$ ailleurs), $\\pi_n$ est la ligne $i$ de $P^n$. Le coefficient $(i, j)$ de $P^n$ est donc la probabilité de passer de l'état $i$ à l'état $j$ en $n$ transitions."
      },
      {
        "title": "8. Matrices et transformations du plan",
        "content": "Une transformation du plan qui s'écrit $\\begin{pmatrix} x' \\\\ y' \\end{pmatrix} = A\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ est représentée par la matrice $A$. Exemples :\n• rotation de centre $O$ et d'angle $\\theta$ : $A = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ ; pour $\\theta = \\frac{\\pi}{2}$, le point $(1 ; 0)$ a pour image $(0 ; 1)$ ;\n• homothétie de centre $O$ et de rapport $k$ : $A = \\begin{pmatrix} k & 0 \\\\ 0 & k \\end{pmatrix}$ ;\n• symétrie par rapport à l'axe des abscisses : $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$.\nAppliquer la transformation de matrice $A$, puis celle de matrice $B$, revient à appliquer la transformation de matrice $BA$."
      }
    ],
    "methods": [
      {
        "title": "Méthode : Résoudre un système linéaire par inversion matricielle",
        "example": "Résoudre le système $\\begin{cases} 3x + 2y = 7 \\\\ 5x + 4y = 11 \\end{cases}$.",
        "steps": [
          "**Étape 1 (Forme matricielle)** : $AX = B$ avec $A = \\begin{pmatrix} 3 & 2 \\\\ 5 & 4 \\end{pmatrix}$, $X = \\begin{pmatrix} x \\\\ y \\end{pmatrix}$ et $B = \\begin{pmatrix} 7 \\\\ 11 \\end{pmatrix}$.",
          "**Étape 2 (Inversion)** : $\\det(A) = 3(4) - 2(5) = 12 - 10 = 2 \\neq 0$. $A^{-1} = \\frac{1}{2} \\begin{pmatrix} 4 & -2 \\\\ -5 & 3 \\end{pmatrix}$.",
          "**Étape 3 (Calcul de $X$)** : $X = A^{-1} B = \\frac{1}{2} \\begin{pmatrix} 4(7) - 2(11) \\\\ -5(7) + 3(11) \\end{pmatrix} = \\frac{1}{2} \\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$.",
          "**Conclusion** : $x = 3$ et $y = -1$."
        ]
      },
      {
        "title": "Méthode : Compter des chemins dans un graphe",
        "example": "Un graphe non orienté a pour sommets $A$, $B$, $C$, $D$ et pour arêtes $A$–$B$, $A$–$C$, $A$–$D$, $B$–$C$, $C$–$D$. Combien y a-t-il de chemins de longueur 3 de $B$ à $D$ ?",
        "steps": [
          "**Étape 1 (Matrice d'adjacence)** : dans l'ordre $A, B, C, D$ :\n$$M = \\begin{pmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & 1 & 0 \\\\ 1 & 1 & 0 & 1 \\\\ 1 & 0 & 1 & 0 \\end{pmatrix}$$",
          "**Étape 2 (Puissances)** : à la calculatrice ou à la main,\n$$M^2 = \\begin{pmatrix} 3 & 1 & 2 & 1 \\\\ 1 & 2 & 1 & 2 \\\\ 2 & 1 & 3 & 1 \\\\ 1 & 2 & 1 & 2 \\end{pmatrix} \\qquad M^3 = \\begin{pmatrix} 4 & 5 & 5 & 5 \\\\ 5 & 2 & 5 & 2 \\\\ 5 & 5 & 4 & 5 \\\\ 5 & 2 & 5 & 2 \\end{pmatrix}$$",
          "**Étape 3 (Lecture)** : le coefficient ligne $B$, colonne $D$ de $M^3$ vaut $2$. Ce sont les chemins $B$–$A$–$C$–$D$ et $B$–$C$–$A$–$D$.",
          "**Conclusion** : il y a $2$ chemins de longueur 3 de $B$ à $D$. (Remarque : la diagonale de $M^2$ donne les degrés : $3, 2, 3, 2$.)"
        ]
      },
      {
        "title": "Méthode : Étudier une chaîne de Markov à deux états",
        "example": "Chaque jour, un abonné utilise le service $A$ ou le service $B$. S'il utilise $A$, il garde $A$ le lendemain avec probabilité $0{,}9$ ; s'il utilise $B$, il passe à $A$ avec probabilité $0{,}3$. Le jour $0$, $\\pi_0 = (0{,}5 \\quad 0{,}5)$. Calculer $\\pi_2$ puis la distribution invariante.",
        "steps": [
          "**Étape 1 (Matrice de transition)** : $P = \\begin{pmatrix} 0{,}9 & 0{,}1 \\\\ 0{,}3 & 0{,}7 \\end{pmatrix}$ (chaque ligne a pour somme $1$).",
          "**Étape 2 (Évolution)** : $\\pi_1 = \\pi_0 P = (0{,}45 + 0{,}15 \\quad 0{,}05 + 0{,}35) = (0{,}6 \\quad 0{,}4)$, puis $\\pi_2 = \\pi_1 P = (0{,}54 + 0{,}12 \\quad 0{,}06 + 0{,}28) = (0{,}66 \\quad 0{,}34)$.",
          "**Étape 3 (Distribution invariante)** : on cherche $\\pi = (x \\quad y)$ avec $\\pi P = \\pi$ et $x + y = 1$. La première coordonnée donne $0{,}9x + 0{,}3y = x$, soit $0{,}3y = 0{,}1x$, donc $x = 3y$. Avec $x + y = 1$ : $y = 0{,}25$ et $x = 0{,}75$.",
          "**Conclusion** : $\\pi_2 = (0{,}66 \\quad 0{,}34)$ et la distribution invariante est $\\pi = (0{,}75 \\quad 0{,}25)$ : à long terme, $75\\,\\%$ des jours se font avec le service $A$."
        ]
      },
      {
        "title": "Méthode : Déterminer une distribution invariante à trois états",
        "example": "Chaque minute, un robot se déplace entre trois zones $A$, $B$ et $C$ selon la matrice de transition $P = \\begin{pmatrix} 0{,}6 & 0{,}4 & 0 \\\\ 0{,}2 & 0{,}6 & 0{,}2 \\\\ 0 & 0{,}2 & 0{,}8 \\end{pmatrix}$ (états rangés dans l'ordre $A$, $B$, $C$). Déterminer la distribution invariante $\\pi$.",
        "steps": [
          "**Étape 1 (Système)** : on pose $\\pi = (x \\quad y \\quad z)$. L'égalité $\\pi P = \\pi$ donne, coordonnée par coordonnée, $0{,}6x + 0{,}2y = x$, puis $0{,}4x + 0{,}6y + 0{,}2z = y$, puis $0{,}2y + 0{,}8z = z$. On y ajoute $x + y + z = 1$.",
          "**Étape 2 (Réduction)** : la première équation donne $0{,}2y = 0{,}4x$, soit $y = 2x$. La troisième donne $0{,}2y = 0{,}2z$, soit $z = y = 2x$.",
          "**Étape 3 (Normalisation)** : $x + y + z = 1$ devient $x + 2x + 2x = 1$, donc $x = 0{,}2$ et $y = z = 0{,}4$.",
          "**Conclusion** : $\\pi = (0{,}2 \\quad 0{,}4 \\quad 0{,}4)$. Contrôle sur la deuxième équation : $0{,}4 \\times 0{,}2 + 0{,}6 \\times 0{,}4 + 0{,}2 \\times 0{,}4 = 0{,}08 + 0{,}24 + 0{,}08 = 0{,}4 = y$."
        ]
      },
      {
        "title": "Méthode : Calculer les puissances d'une matrice et en déduire une suite",
        "example": "Soit $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. Conjecturer puis démontrer l'expression de $A^n$, et en déduire $U_n$ si $U_{n+1} = AU_n$ et $U_0 = \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$.",
        "steps": [
          "**Étape 1 (Conjecture)** : $A^2 = \\begin{pmatrix} 1 & 4 \\\\ 0 & 1 \\end{pmatrix}$ et $A^3 = \\begin{pmatrix} 1 & 6 \\\\ 0 & 1 \\end{pmatrix}$ : on conjecture $A^n = \\begin{pmatrix} 1 & 2n \\\\ 0 & 1 \\end{pmatrix}$.",
          "**Étape 2 (Récurrence)** : c'est vrai pour $n = 0$ ($A^0 = I_2$). Si $A^k = \\begin{pmatrix} 1 & 2k \\\\ 0 & 1 \\end{pmatrix}$, alors $A^{k+1} = A^k A = \\begin{pmatrix} 1 & 2 + 2k \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 1 & 2(k+1) \\\\ 0 & 1 \\end{pmatrix}$.",
          "**Étape 3 (Suite)** : $U_n = A^n U_0 = \\begin{pmatrix} 1 \\times 1 + 2n \\times 3 \\\\ 0 \\times 1 + 1 \\times 3 \\end{pmatrix} = \\begin{pmatrix} 1 + 6n \\\\ 3 \\end{pmatrix}$.",
          "**Conclusion** : si $U_n = \\begin{pmatrix} u_n \\\\ v_n \\end{pmatrix}$, alors $u_n = 1 + 6n$ et $v_n = 3$. Contrôle : la relation $U_{n+1} = AU_n$ s'écrit $u_{n+1} = u_n + 2v_n = u_n + 6$."
        ]
      }
    ],
    "traps": [
      "⚠️ La multiplication matricielle n'est **pas commutative** : $AB \\neq BA$ en général !",
      "⚠️ Dans un graphe probabiliste, la somme des probabilités sur chaque ligne de la matrice de transition doit toujours être égale à 1.",
      "⚠️ Avec la convention « matrices lignes » (utilisée ici), on écrit $\\pi_{n+1} = \\pi_n P$ et **pas** $P\\pi_n$ ; avec des matrices colonnes, il faut transposer. Ne pas mélanger les deux conventions.",
      "⚠️ $(A + B)^2 = A^2 + AB + BA + B^2$, qui n'est égal à $A^2 + 2AB + B^2$ que si $AB = BA$.",
      "⚠️ $AB = 0$ n'implique pas $A = 0$ ou $B = 0$ : $\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 0 \\\\ 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & 0 \\\\ 0 & 0 \\end{pmatrix}$.",
      "⚠️ Une matrice carrée n'est pas toujours inversible : $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix}$ a un déterminant nul. On ne « divise » jamais par une matrice : on multiplie par son inverse, du bon côté."
    ],
    "flashcards": [
      {
        "q": "Quelle condition sur $\\det(A)$ assure l'inversibilité d'une matrice carrée d'ordre $2$ ?",
        "a": "Son déterminant doit être non nul : $\\det(A) \\neq 0$."
      },
      {
        "q": "Quelle équation définit une distribution invariante $\\pi$ d'une chaîne de Markov ?",
        "a": "$\\pi P = \\pi$ avec la somme des composantes égale à 1."
      },
      {
        "q": "Que représente le coefficient $(i, j)$ de $A^n$, où $A$ est la matrice d'adjacence d'un graphe ?",
        "a": "Le nombre de chemins de longueur $n$ allant du sommet $i$ au sommet $j$."
      },
      {
        "q": "Comment déterminer la distribution invariante d'une chaîne de Markov à trois états ?",
        "a": "On pose $\\pi = (x \\quad y \\quad z)$ et l'on résout le système formé par les égalités de coordonnées de $\\pi P = \\pi$ et par $x + y + z = 1$."
      },
      {
        "q": "Quand dit-on qu'une matrice carrée $A$ d'ordre $n$ est inversible ?",
        "a": "S'il existe une matrice carrée $B$ d'ordre $n$ telle que $AB = BA = I_n$ ; on note alors $B = A^{-1}$."
      },
      {
        "q": "Comment s'obtient le coefficient $(i, j)$ du produit $AB$ ?",
        "a": "C'est le produit de la ligne $i$ de $A$ par la colonne $j$ de $B$ : $c_{ij} = \\sum_{k} a_{ik}\\, b_{kj}$."
      },
      {
        "q": "Qu'est-ce qu'une matrice stochastique ?",
        "a": "Une matrice carrée à coefficients positifs dont la somme de chaque ligne vaut $1$."
      },
      {
        "q": "Donner l'inverse de $\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$.",
        "a": "Le déterminant vaut $1$, donc l'inverse est $\\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$."
      },
      {
        "q": "Pourquoi le coefficient $(i, j)$ de $A^2$ compte-t-il les chemins de longueur $2$ de $i$ à $j$ ?",
        "a": "Il vaut $\\sum_k a_{ik}a_{kj}$ : pour chaque sommet intermédiaire $k$, on multiplie le nombre d'arêtes de $i$ à $k$ par le nombre d'arêtes de $k$ à $j$."
      }
    ]
  },
  "TA8": { // cours : js/data/cours/TA8.js
    "flashcards": [
      {
        "q": "Donner la formule de dérivation de $g \\circ u$.",
        "a": "$(g \\circ u)' = u' \\times (g' \\circ u)$, c'est-à-dire $(g(u(x)))' = u'(x)\\,g'(u(x))$."
      },
      {
        "q": "Quelle est la dérivée de $x \\mapsto g(ax + b)$ ?",
        "a": "$x \\mapsto a\\,g'(ax + b)$."
      },
      {
        "q": "Dériver $e^{u}$ et $\\ln(u)$.",
        "a": "$(e^u)' = u'e^u$ et $(\\ln u)' = \\frac{u'}{u}$ (avec $u > 0$)."
      },
      {
        "q": "Dériver $\\sqrt{u}$ et $u^n$.",
        "a": "$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ (avec $u > 0$) et $(u^n)' = n\\,u'\\,u^{n-1}$."
      },
      {
        "q": "Que renseigne le signe de la dérivée seconde $f''$ ?",
        "a": "Les variations de $f'$ : $f'' \\ge 0$ sur $I$ signifie que $f'$ est croissante sur $I$."
      },
      {
        "q": "Calculer $f''(x)$ pour $f(x) = e^{2x}$.",
        "a": "$f'(x) = 2e^{2x}$, puis $f''(x) = 4e^{2x}$."
      }
    ]
  },
  "TA9": { // cours : js/data/cours/TA9.js
    "flashcards": [
      {
        "q": "Quelles sont les dérivées de $\\sin$ et de $\\cos$ ?",
        "a": "$\\sin' = \\cos$ et $\\cos' = -\\sin$."
      },
      {
        "q": "Dériver $x \\mapsto \\cos(ax + b)$.",
        "a": "$x \\mapsto -a\\sin(ax + b)$."
      },
      {
        "q": "Quelle est la parité de $\\cos$ et de $\\sin$ ?",
        "a": "$\\cos$ est paire ($\\cos(-x) = \\cos(x)$), $\\sin$ est impaire ($\\sin(-x) = -\\sin(x)$)."
      },
      {
        "q": "Quelle est la période de $x \\mapsto \\sin(4x)$ ?",
        "a": "$\\frac{2\\pi}{4} = \\frac{\\pi}{2}$."
      },
      {
        "q": "Pour aller plus loin : que vaut $\\lim_{x \\to 0} \\frac{\\sin(x)}{x}$ ?",
        "a": "$1$ : c'est le nombre dérivé de $\\sin$ en $0$, égal à $\\cos(0)$."
      },
      {
        "q": "Donner les solutions réelles de $\\sin(x) = \\sin(\\alpha)$.",
        "a": "$x = \\alpha + 2k\\pi$ ou $x = \\pi - \\alpha + 2k\\pi$, avec $k \\in \\mathbb{Z}$."
      }
    ]
  },
  "TS3": { // cours : js/data/cours/TS3.js
    "flashcards": [
      {
        "q": "Combien y a-t-il de $k$-uplets d'un ensemble à $n$ éléments ?",
        "a": "$n^k$ (ordre pris en compte, répétitions permises)."
      },
      {
        "q": "Combien y a-t-il d'arrangements de $k$ éléments parmi $n$ ?",
        "a": "$\\frac{n!}{(n-k)!} = n(n-1)\\dots(n-k+1)$."
      },
      {
        "q": "Donner la formule de $\\binom{n}{k}$ à l'aide de factorielles.",
        "a": "$\\binom{n}{k} = \\frac{n!}{k!\\,(n-k)!}$."
      },
      {
        "q": "Énoncer la relation de Pascal.",
        "a": "$\\binom{n-1}{k-1} + \\binom{n-1}{k} = \\binom{n}{k}$ pour $1 \\le k \\le n-1$."
      },
      {
        "q": "Combien de parties possède un ensemble à $n$ éléments ?",
        "a": "$2^n$, et $\\sum_{k=0}^{n} \\binom{n}{k} = 2^n$."
      },
      {
        "q": "Combien de façons de ranger $5$ objets distincts en ligne ?",
        "a": "$5! = 120$."
      },
      {
        "q": "Pourquoi un ensemble à $n$ éléments a-t-il $2^n$ parties ?",
        "a": "Une partie correspond à un $n$-uplet de $0$ et de $1$ (chaque élément est pris ou non) ; il y a $2^n$ tels $n$-uplets."
      }
    ]
  },
  "TS4": { // cours : js/data/cours/TS4.js
    "flashcards": [
      {
        "q": "Après $n$ étapes de dichotomie à partir de $[a ; b]$, quelle est la longueur de l'intervalle obtenu ?",
        "a": "$\\frac{b - a}{2^n}$."
      },
      {
        "q": "Combien d'étapes de dichotomie faut-il pour passer d'un intervalle de longueur $1$ à une longueur au plus $10^{-3}$ ?",
        "a": "$10$ étapes, car $2^9 = 512 < 1000 \\le 2^{10} = 1024$."
      },
      {
        "q": "Dans l'estimation de $\\pi$ par Monte-Carlo, de quoi la proportion de points vérifiant $x^2 + y^2 \\le 1$ est-elle proche ?",
        "a": "De $\\frac{\\pi}{4}$, l'aire du quart de disque de rayon $1$ (le carré $[0 ; 1]^2$ ayant pour aire $1$)."
      },
      {
        "q": "Que contient la liste `[k for k in range(1, 50) if k % 7 == 3]` ?",
        "a": "`[3, 10, 17, 24, 31, 38, 45]`."
      },
      {
        "q": "Pourquoi utilise-t-on une boucle `while` dans un algorithme de dichotomie avec précision donnée ?",
        "a": "Parce qu'on répète la division de l'intervalle tant que sa longueur dépasse la précision voulue (le nombre d'étapes n'est pas écrit explicitement)."
      },
      {
        "q": "Que vaut `a` après `a, b = 0, 1` puis dix exécutions de `a, b = b, a + b` ?",
        "a": "$55$ (dixième terme de la suite de Fibonacci)."
      }
    ]
  }};

window.MATHS_EXERCISES_TALE = {
  "TA1": [
    {
      "id": "TA1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Étape d'initialisation",
      "skill": "Raisonnement par récurrence",
      "statement": "On souhaite démontrer par récurrence pour tout $n \\ge 2$ la propriété $P(n) : 2^n > n+1$. Quelle est l'initialisation correcte ?",
      "options": [
        "Pour $n = 2 : 2^2 = 4$ et $2+1 = 3$. Comme $4 > 3$, $P(2)$ est vraie.",
        "Pour $n = 0 : 2^0 = 1$ et $0+1 = 1$, vrai.",
        "Pour $n = 1 : 2^1 = 2$ et $1+1 = 2$, vrai.",
        "Pour $n = 3 : 2^3 = 8$ et $3+1 = 4$, vrai."
      ],
      "correctIndex": 0,
      "answer": "Pour $n = 2 : 2^2 = 4$ et $2+1 = 3$. Comme $4 > 3$, $P(2)$ est vraie.",
      "hint1": "Le premier rang demandé est $n_0 = 2$.",
      "hint2": "Calcule $2^2$ et $2+1$.",
      "solution": "Comme l'inégalité doit être démontrée pour $n \\ge 2$, l'initialisation se fait au premier rang $n = 2$ : $2^2 = 4 > 3$."
    },
    {
      "id": "TA1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Étape d'hérédité : ce qu'il faut démontrer",
      "skill": "Rédiger l'hérédité d'une récurrence",
      "statement": "On considère la suite définie par $u_0 = 0$ et $u_{n+1} = 2u_n + 1$. On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, $P(n) : u_n = 2^n - 1$.\nDans l'étape d'hérédité, on suppose $P(n)$ vraie pour un entier $n$ fixé. Que doit-on alors démontrer ?",
      "options": [
        "$u_{n+1} = 2^{n+1} - 1$",
        "$u_n = 2^n - 1$ pour tout entier $n$",
        "$u_{n+1} = 2u_n + 1$",
        "$u_0 = 2^0 - 1$"
      ],
      "correctIndex": 0,
      "answer": "$u_{n+1} = 2^{n+1} - 1$",
      "hint1": "L'hérédité consiste à montrer : si $P(n)$ est vraie, alors $P(n+1)$ est vraie.",
      "hint2": "Écris $P(n+1)$ en remplaçant $n$ par $n+1$ dans $u_n = 2^n - 1$.",
      "solution": "Hérédité : on suppose $u_n = 2^n - 1$ (hypothèse de récurrence) et on doit montrer $P(n+1) : u_{n+1} = 2^{n+1} - 1$.\nPreuve : $u_{n+1} = 2u_n + 1 = 2(2^n - 1) + 1 = 2^{n+1} - 2 + 1 = 2^{n+1} - 1$.\nAttention : « $u_n = 2^n - 1$ pour tout $n$ » est la conclusion de toute la récurrence, pas ce qu'on démontre dans l'hérédité ; $u_{n+1} = 2u_n + 1$ est la définition de la suite et $u_0 = 2^0 - 1$ est l'initialisation."
    },
    {
      "id": "TA1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Récurrence sur une somme : 1 + 3 + … + (2n − 1) = n²",
      "skill": "Mener l'hérédité d'une récurrence sur une somme",
      "statement": "Pour $n \\ge 1$, on pose $S_n = 1 + 3 + 5 + \\dots + (2n - 1)$ (somme des $n$ premiers entiers impairs) et on veut prouver par récurrence que $S_n = n^2$.\nEn supposant $S_n = n^2$, que vaut $S_{n+1}$ ?",
      "options": [
        "$S_{n+1} = n^2 + 2n + 1 = (n+1)^2$",
        "$S_{n+1} = n^2 + 2n - 1$",
        "$S_{n+1} = n^2 + 2n + 3$",
        "$S_{n+1} = n^2 + 1$"
      ],
      "correctIndex": 0,
      "answer": "$S_{n+1} = n^2 + 2n + 1 = (n+1)^2$",
      "hint1": "$S_{n+1}$ s'obtient en ajoutant à $S_n$ le $(n+1)$-ième nombre impair, c'est-à-dire $2(n+1) - 1$.",
      "hint2": "$2(n+1) - 1 = 2n + 1$, donc $S_{n+1} = S_n + 2n + 1$.",
      "solution": "Initialisation : $S_1 = 1 = 1^2$.\nHérédité : supposons $S_n = n^2$. Le terme suivant de la somme est $2(n+1) - 1 = 2n + 1$, donc\n$$S_{n+1} = S_n + (2n + 1) = n^2 + 2n + 1 = (n+1)^2.$$\nConclusion : par récurrence, $S_n = n^2$ pour tout $n \\ge 1$.\nErreur fréquente : ajouter $2n - 1$ (le dernier terme de $S_n$, déjà compté) au lieu de $2n + 1$."
    },
    {
      "id": "TA1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Récurrence et divisibilité",
      "skill": "Démontrer une propriété de divisibilité par récurrence",
      "statement": "On veut démontrer par récurrence que, pour tout $n \\in \\mathbb{N}$, le nombre $4^n + 2$ est divisible par $3$.\nQuelle égalité permet de conclure l'étape d'hérédité à partir de l'hypothèse « $4^n + 2$ est divisible par 3 » ?",
      "options": [
        "$4^{n+1} + 2 = 4(4^n + 2) - 6$",
        "$4^{n+1} + 2 = 4(4^n + 2)$",
        "$4^{n+1} + 2 = (4^n + 2) + 3$",
        "$4^{n+1} + 2 = 4^n + 6$"
      ],
      "correctIndex": 0,
      "answer": "$4^{n+1} + 2 = 4(4^n + 2) - 6$",
      "hint1": "Fais apparaître $4^n + 2$ dans $4^{n+1} + 2 = 4 \\times 4^n + 2$.",
      "hint2": "$4(4^n + 2) = 4^{n+1} + 8$ : il faut donc retirer $6$.",
      "solution": "Initialisation : $4^0 + 2 = 3$, divisible par 3.\nHérédité : supposons $4^n + 2 = 3k$ avec $k \\in \\mathbb{Z}$. Alors\n$$4^{n+1} + 2 = 4 \\times 4^n + 8 - 6 = 4(4^n + 2) - 6 = 12k - 6 = 3(4k - 2),$$\nqui est divisible par 3.\nConclusion : pour tout $n \\in \\mathbb{N}$, $3$ divise $4^n + 2$.\nLes autres égalités sont fausses (par exemple $4(4^n + 2) = 4^{n+1} + 8 \\neq 4^{n+1} + 2$)."
    },
    {
      "id": "TA1-5",
      "tier": 2,
      "type": "mcq",
      "title": "Négation d'une proposition quantifiée",
      "skill": "Écrire la négation d'une proposition comportant « pour tout »",
      "statement": "Soit $(u_n)$ une suite. Quelle est la négation de la proposition « pour tout entier naturel $n$, $u_n \\le 4$ » ?",
      "options": [
        "Il existe un entier naturel $n$ tel que $u_n > 4$.",
        "Pour tout entier naturel $n$, $u_n > 4$.",
        "Il existe un entier naturel $n$ tel que $u_n \\le 4$.",
        "Pour tout entier naturel $n$, $u_n \\ge 4$."
      ],
      "correctIndex": 0,
      "answer": "Il existe un entier naturel $n$ tel que $u_n > 4$.",
      "hint1": "La négation de « pour tout $n$, $P(n)$ » est « il existe $n$ tel que $P(n)$ soit fausse ».",
      "hint2": "Un seul rang $n$ qui ne vérifie pas l'inégalité suffit à rendre la proposition fausse. Écris maintenant le contraire de $u_n \\le 4$.",
      "solution": "La négation de « pour tout $n$, $P(n)$ » est « il existe $n$ tel que non $P(n)$ ». Le contraire de $u_n \\le 4$ est $u_n > 4$. La négation est donc : « il existe un entier naturel $n$ tel que $u_n > 4$ ». La proposition « pour tout $n$, $u_n > 4$ » est plus forte : elle n'est pas la négation (une suite peut ne vérifier ni l'une ni l'autre)."
    },
    {
      "id": "TA1-6",
      "tier": 3,
      "type": "mcq",
      "title": "Raisonnement par contraposée",
      "skill": "Écrire et démontrer la contraposée d'une implication",
      "statement": "Soit $n$ un entier. On veut démontrer l'implication « si $n^2 - 1$ n'est pas divisible par $8$, alors $n$ est pair ». Quelle proposition est la contraposée de cette implication, accompagnée d'une justification correcte ?",
      "options": [
        "Si $n$ est impair, alors $n^2 - 1$ est divisible par $8$ ; vraie, car $n = 2k + 1$ donne $n^2 - 1 = 4k(k + 1)$, et $k(k + 1)$ est pair.",
        "Si $n$ est pair, alors $n^2 - 1$ n'est pas divisible par $8$ ; vraie, car $n^2 - 1$ est alors impair.",
        "Si $n$ est impair, alors $n^2 - 1$ est divisible par $8$ ; vraie, car $n = 2k + 1$ donne $n^2 - 1 = 4k^2 + 4k$, qui est un multiple de $4$.",
        "Si $n^2 - 1$ est divisible par $8$, alors $n$ est impair ; vraie, car $n^2 - 1$ est alors pair, donc $n^2$ et $n$ sont impairs."
      ],
      "correctIndex": 0,
      "answer": "Si $n$ est impair, alors $n^2 - 1$ est divisible par $8$ ; vraie, car $n = 2k + 1$ donne $n^2 - 1 = 4k(k + 1)$, et $k(k + 1)$ est pair.",
      "hint1": "La contraposée de « si $A$, alors $B$ » est « si non $B$, alors non $A$ ».",
      "hint2": "Ici, non $B$ s'écrit « $n$ est impair », c'est-à-dire $n = 2k + 1$ avec $k$ entier. Développe $n^2 - 1$ et factorise par $4$.",
      "solution": "La contraposée est « si $n$ est impair, alors $n^2 - 1$ est divisible par $8$ ». Si $n = 2k + 1$, alors $n^2 - 1 = 4k^2 + 4k = 4k(k + 1)$. Parmi les deux entiers consécutifs $k$ et $k + 1$, l'un est pair, donc $k(k + 1) = 2m$ et $n^2 - 1 = 8m$. La contraposée est vraie, donc l'implication de départ aussi.\n« Si $n$ est pair, alors $n^2 - 1$ n'est pas divisible par $8$ » est la réciproque. « Si $n^2 - 1$ est divisible par $8$, alors $n$ est impair » est la réciproque de la contraposée. Enfin, écrire seulement que $4k^2 + 4k$ est un multiple de $4$ ne suffit pas : un multiple de $4$ n'est pas forcément un multiple de $8$."
    },
    {
      "id": "TA1-7",
      "tier": 3,
      "type": "mcq",
      "title": "Négation avec deux quantificateurs",
      "skill": "Écrire la négation d'une proposition comportant deux quantificateurs",
      "statement": "Soit $f$ une fonction définie sur $\\mathbb{R}$. La proposition « $f$ est minorée » s'écrit : « il existe un réel $m$ tel que, pour tout réel $x$, $f(x) \\ge m$ ». Quelle est sa négation ?",
      "options": [
        "Pour tout réel $m$, il existe un réel $x$ tel que $f(x) < m$.",
        "Il existe un réel $m$ tel que, pour tout réel $x$, $f(x) < m$.",
        "Pour tout réel $m$ et pour tout réel $x$, $f(x) < m$.",
        "Il existe un réel $x$ tel que, pour tout réel $m$, $f(x) < m$."
      ],
      "correctIndex": 0,
      "answer": "Pour tout réel $m$, il existe un réel $x$ tel que $f(x) < m$.",
      "hint1": "Pour nier, on remplace chaque « il existe » par « pour tout » et chaque « pour tout » par « il existe », sans changer leur ordre, puis on nie la propriété finale.",
      "hint2": "Le premier quantificateur « il existe un réel $m$ » devient « pour tout réel $m$ ». Traite ensuite le second, puis écris le contraire de $f(x) \\ge m$.",
      "solution": "On échange les quantificateurs en gardant leur ordre : « il existe $m$ » devient « pour tout $m$ », « pour tout $x$ » devient « il existe $x$ », et le contraire de $f(x) \\ge m$ est $f(x) < m$. La négation est : « pour tout réel $m$, il existe un réel $x$ tel que $f(x) < m$ » : aucun réel $m$ n'est un minorant de $f$.\n« Il existe $m$ tel que, pour tout $x$, $f(x) < m$ » garde les quantificateurs de départ. « Pour tout $m$ et pour tout $x$ » ne change que le premier. « Il existe $x$ tel que, pour tout $m$ » inverse leur ordre : cette proposition est toujours fausse (il suffit de prendre $m = f(x)$)."
    },
    {
      "id": "TA1-8",
      "tier": 2,
      "type": "mcq",
      "title": "Raisonnement par équivalence",
      "skill": "Vérifier qu'un enchaînement d'équivalences est correct",
      "statement": "Pour un réel $x$ (non nul quand il apparaît au dénominateur, et tel que $x + 2 \\ge 0$ quand il apparaît sous une racine), lequel de ces enchaînements d'équivalences est correct ?",
      "options": [
        "$x^2 = 4x \\iff x(x - 4) = 0 \\iff x = 0$ ou $x = 4$",
        "$x^2 = 4x \\iff x = 4$",
        "$\\sqrt{x + 2} = x \\iff x + 2 = x^2$",
        "$\\dfrac{1}{x} < \\dfrac{1}{2} \\iff x > 2$"
      ],
      "correctIndex": 0,
      "answer": "$x^2 = 4x \\iff x(x - 4) = 0 \\iff x = 0$ ou $x = 4$",
      "hint1": "Chaque équivalence doit se lire dans les deux sens. Pour montrer qu'une équivalence est fausse, cherche une valeur de $x$ qui vérifie un membre et pas l'autre.",
      "hint2": "Essaie $x = 0$ dans l'équivalence avec $x^2 = 4x$, $x = -1$ dans celle avec une racine carrée, et un réel négatif dans celle avec $\\frac{1}{x}$.",
      "solution": "$x^2 = 4x \\iff x^2 - 4x = 0 \\iff x(x - 4) = 0$, et un produit est nul si et seulement si l'un de ses facteurs est nul : $x = 0$ ou $x = 4$. Chaque étape se lit dans les deux sens.\nLes autres sont fausses : $x = 0$ vérifie $x^2 = 4x$ mais pas $x = 4$ (diviser par $x$ suppose $x \\neq 0$) ; $x = -1$ vérifie $x + 2 = x^2$ (les deux membres valent $1$) mais $\\sqrt{-1 + 2} = 1 \\neq -1$ (élever au carré n'est qu'une implication) ; $x = -1$ vérifie $\\frac{1}{x} = -1 < \\frac{1}{2}$ mais pas $x > 2$ (on ne peut passer aux inverses que pour des réels de même signe)."
    }
  ],
  "TA2": [
    {
      "id": "TA2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Convergence d'une suite géométrique",
      "skill": "Déterminer la limite de q^n",
      "statement": "Quelle est la limite quand $n \\to +\\infty$ de la suite $u_n = 5 - 3\\left(\\frac{2}{3}\\right)^n$ ?",
      "options": [
        "$5$",
        "$2$",
        "$+\\infty$",
        "$-\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$5$",
      "hint1": "Comme $-1 < 2/3 < 1$, que vaut $\\lim (2/3)^n$ ?",
      "hint2": "$\\lim (2/3)^n = 0$ : que devient alors le terme $3\\left(\\frac{2}{3}\\right)^n$ ?",
      "solution": "Comme $|2/3| < 1$, $\\lim_{n \\to +\\infty} (2/3)^n = 0$. Donc $\\lim_{n \\to +\\infty} u_n = 5 - 0 = 5$."
    },
    {
      "id": "TA2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Limite d'une suite rationnelle",
      "skill": "Lever une forme indéterminée en factorisant par le terme dominant",
      "statement": "Déterminer la limite de la suite définie pour $n \\ge 0$ par $u_n = \\dfrac{3n^2 - n + 1}{n^2 + 2}$.",
      "options": [
        "$3$",
        "$+\\infty$",
        "$\\dfrac{1}{2}$",
        "$0$"
      ],
      "correctIndex": 0,
      "answer": "$3$",
      "hint1": "Le numérateur et le dénominateur tendent vers $+\\infty$ : forme indéterminée $\\frac{\\infty}{\\infty}$. Factorise par $n^2$.",
      "hint2": "$u_n = \\dfrac{n^2\\left(3 - \\frac{1}{n} + \\frac{1}{n^2}\\right)}{n^2\\left(1 + \\frac{2}{n^2}\\right)} = \\dfrac{3 - \\frac{1}{n} + \\frac{1}{n^2}}{1 + \\frac{2}{n^2}}$.",
      "solution": "Pour $n \\ge 1$ : $u_n = \\dfrac{3 - \\frac{1}{n} + \\frac{1}{n^2}}{1 + \\frac{2}{n^2}}$.\nOr $\\lim \\frac{1}{n} = \\lim \\frac{1}{n^2} = 0$, donc le numérateur tend vers $3$ et le dénominateur vers $1$.\nPar quotient : $\\lim_{n \\to +\\infty} u_n = 3$.\nLa réponse $\\frac{1}{2}$ provient du quotient des termes constants, qui ne sont pas dominants."
    },
    {
      "id": "TA2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Théorème des gendarmes sur une suite",
      "skill": "Encadrer et appliquer le théorème des gendarmes",
      "statement": "Quelle est la limite quand $n \\to +\\infty$ de $u_n = \\frac{(-1)^n + \\sin(n)}{n^2 + 1}$ ?",
      "options": [
        "$0$",
        "$1$",
        "N'admet pas de limite",
        "$+\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$0$",
      "hint1": "$-1 \\le (-1)^n \\le 1$ et $-1 \\le \\sin(n) \\le 1$.",
      "hint2": "$-2 \\le (-1)^n + \\sin(n) \\le 2$. On encadre par $\\frac{-2}{n^2+1} \\le u_n \\le \\frac{2}{n^2+1}$.",
      "solution": "Comme $|(-1)^n + \\sin(n)| \\le 2$, on a $|u_n| \\le \\frac{2}{n^2 + 1}$. Or $\\lim_{n \\to +\\infty} \\frac{2}{n^2+1} = 0$. D'après le théorème des gendarmes, $\\lim u_n = 0$."
    },
    {
      "id": "TA2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Théorème de convergence monotone",
      "skill": "Appliquer le théorème de convergence monotone",
      "statement": "Une suite $(u_n)$ vérifie $u_0 = 1$ et $u_{n+1} = \\sqrt{2 + u_n}$. On admet qu'elle est croissante et majorée par 2. Que peut-on en déduire ?",
      "options": [
        "Elle converge, et sa limite est $l = 2$",
        "Elle converge, et sa limite est $l = \\sqrt{2}$",
        "Elle converge, et sa limite est $l = 1$",
        "Elle diverge vers $+\\infty$ car elle est croissante"
      ],
      "correctIndex": 0,
      "answer": "Elle converge, et sa limite est $l = 2$",
      "hint1": "Par le théorème de convergence monotone, la suite converge vers $l$ qui vérifie $l = \\sqrt{2+l}$.",
      "hint2": "$l = \\sqrt{2+l}$ donne $l^2 - l - 2 = 0$. Résous cette équation, puis élimine la racine incompatible avec $l \\ge u_0 = 1$.",
      "solution": "1. La suite est croissante et majorée : d'après le théorème de convergence monotone, elle converge vers une limite $l$.\n2. La fonction $f(x) = \\sqrt{2+x}$ est continue sur $[-2 ; +\\infty[$, donc $l$ vérifie $l = f(l)$, soit $l = \\sqrt{2+l}$, d'où $l \\ge 0$ et $l^2 - l - 2 = 0 \\iff (l-2)(l+1) = 0$.\n3. Comme $l \\ge 0$ (et même $l \\ge u_0 = 1$), on obtient $l = 2$.\nErreur fréquente : une suite croissante ne tend pas forcément vers $+\\infty$ ; si elle est majorée, elle converge."
    }
  ],
  "TA3": [
    {
      "id": "TA3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Application du corollaire du TVI",
      "skill": "Vérifier les hypothèses du TVI pour une fonction strictement monotone",
      "statement": "Une fonction $f$ continue et strictement croissante sur $[1 ; 5]$ vérifie $f(1) = -3$ et $f(5) = 7$. Combien de solutions possède l'équation $f(x) = 0$ sur $[1 ; 5]$ ?",
      "options": [
        "Exactement 1 solution",
        "Au moins 2 solutions",
        "0 solution",
        "Une infinité de solutions"
      ],
      "correctIndex": 0,
      "answer": "Exactement 1 solution",
      "hint1": "Pense au corollaire du théorème des valeurs intermédiaires (fonction continue et strictement monotone).",
      "hint2": "Regarde si $0$ est compris entre $f(1) = -3$ et $f(5) = 7$.",
      "solution": "$f$ est continue et strictement monotone sur $[1 ; 5]$. Comme $0 \\in [f(1) ; f(5)]$, d'après le théorème des valeurs intermédiaires appliqué à une fonction strictement monotone (corollaire du TVI), l'équation $f(x) = 0$ admet une unique solution sur $[1 ; 5]$."
    },
    {
      "id": "TA3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Encadrement de la solution d'une équation",
      "skill": "Localiser une racine par changement de signe",
      "statement": "Soit $f(x) = x^3 + x - 3$. Dans quel intervalle se situe l'unique solution de $f(x) = 0$ ?",
      "options": [
        "$]1 ; 2[$",
        "$]0 ; 1[$",
        "$]2 ; 3[$",
        "$]-1 ; 0[$"
      ],
      "correctIndex": 0,
      "answer": "$]1 ; 2[$",
      "hint1": "Calcule $f(1)$ et $f(2)$.",
      "hint2": "$f(1) = 1 + 1 - 3 = -1 < 0$ et $f(2) = 8 + 2 - 3 = 7 > 0$.",
      "solution": "$f(1) = -1 < 0$ et $f(2) = 7 > 0$. Comme $f$ est continue et strictement croissante, l'unique zéro est dans $]1 ; 2[$."
    },
    {
      "id": "TA3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Nombre de solutions sur R",
      "skill": "Appliquer le TVI sur plusieurs intervalles de monotonie",
      "statement": "Soit $f(x) = 2x^3 - 3x^2 - 12x + 1$. Sachant que son maximum local vaut $8$ (en $x=-1$) et son minimum local vaut $-19$ (en $x=2$), combien de solutions l'équation $f(x) = 0$ possède-t-elle sur $\\mathbb{R}$ ?",
      "options": [
        "3 solutions",
        "1 solution",
        "2 solutions",
        "0 solution"
      ],
      "correctIndex": 0,
      "answer": "3 solutions",
      "hint1": "Dresse le tableau de variations complet avec les limites en $\\pm\\infty$.",
      "hint2": "Les intervalles de monotonie sont $]-\\infty ; -1]$, $[-1 ; 2]$ et $[2 ; +\\infty[$. Sur chacun, regarde si $0$ est compris entre les valeurs (ou limites) aux bornes.",
      "solution": "La fonction $f$ est continue, car c'est un polynôme. Elle tend vers $-\\infty$ en $-\\infty$ et vers $+\\infty$ en $+\\infty$.\n\nElle croît de $-\\infty$ à $8$ sur $]-\\infty ; -1]$, décroît de $8$ à $-19$ sur $[-1 ; 2]$, puis croît de $-19$ à $+\\infty$ sur $[2 ; +\\infty[$. Sur chacun de ces intervalles, elle est strictement monotone et $0$ est compris entre les deux valeurs extrêmes.\n\nD'après le corollaire du théorème des valeurs intermédiaires, l'équation $f(x) = 0$ a une solution dans chaque intervalle : **3 solutions** en tout."
    },
    {
      "id": "TA3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Pour aller plus loin : continuité et prolongement",
      "skill": "Prolonger une fonction par continuité",
      "statement": "**Pour aller plus loin** (le prolongement par continuité n'est pas un attendu du programme). Soit $g(x) = \\frac{\\sin(3x)}{x}$ pour $x \\ne 0$. Prolonger $g$ par continuité en $0$, c'est choisir $g(0)$ de sorte que la fonction obtenue soit continue en $0$. Quelle valeur de $g(0)$ convient ?",
      "options": [
        "$g(0) = 3$",
        "$g(0) = 1$",
        "$g(0) = 0$",
        "$g(0) = \\frac{1}{3}$"
      ],
      "correctIndex": 0,
      "answer": "$g(0) = 3$",
      "hint1": "On sait que $\\lim_{u \\to 0} \\frac{\\sin(u)}{u} = 1$ (limite de référence, voir le chapitre TA9).",
      "hint2": "Écris $\\frac{\\sin(3x)}{x} = 3 \\times \\frac{\\sin(3x)}{3x}$ et pose $u = 3x$.",
      "solution": "En posant $u = 3x \\to 0$, $\\lim_{x \\to 0} \\frac{\\sin(3x)}{x} = \\lim_{u \\to 0} 3\\frac{\\sin(u)}{u} = 3$. Le prolongement par continuité impose $g(0) = 3$."
    },
    {
      "id": "TA3-5",
      "tier": 1,
      "type": "mcq",
      "title": "Limite d'un quotient de polynômes",
      "skill": "Lever l'indétermination en l'infini pour une fraction rationnelle",
      "statement": "Calculer la limite : $\\lim_{x \\to +\\infty} \\frac{4x^3 - 5x + 1}{2x^3 + 7x^2 - 3}$.",
      "options": [
        "$2$",
        "$+\\infty$",
        "$0$",
        "$\\frac{4}{7}$"
      ],
      "correctIndex": 0,
      "answer": "$2$",
      "hint1": "En $\\pm\\infty$, la limite d'une fraction rationnelle est celle du quotient des monômes de plus haut degré.",
      "hint2": "Ici, il s'agit du quotient $\\frac{4x^3}{2x^3}$ : simplifie-le.",
      "solution": "Pour $x$ assez grand, on factorise par $x^3$ : $\\frac{4x^3 - 5x + 1}{2x^3 + 7x^2 - 3} = \\frac{x^3\\left(4 - \\frac{5}{x^2} + \\frac{1}{x^3}\\right)}{x^3\\left(2 + \\frac{7}{x} - \\frac{3}{x^3}\\right)} = \\frac{4 - \\frac{5}{x^2} + \\frac{1}{x^3}}{2 + \\frac{7}{x} - \\frac{3}{x^3}}$. Quand $x \\to +\\infty$, le numérateur tend vers $4$ et le dénominateur vers $2$ : la limite vaut $\\frac{4}{2} = 2$."
    },
    {
      "id": "TA3-6",
      "tier": 2,
      "type": "mcq",
      "title": "Asymptotes verticale et horizontale",
      "skill": "Identifier les asymptotes à partir des limites",
      "statement": "Soit $f(x) = \\frac{3x + 1}{x - 2}$. Quelles sont les équations de ses deux asymptotes ?",
      "options": [
        "$x = 2$ (verticale) et $y = 3$ (horizontale)",
        "$x = 3$ et $y = 2$",
        "$x = -2$ et $y = 3$",
        "$y = 3x$ et $x = 2$"
      ],
      "correctIndex": 0,
      "answer": "$x = 2$ (verticale) et $y = 3$ (horizontale)",
      "hint1": "Une asymptote verticale se trouve là où le dénominateur s'annule (sans que le numérateur s'annule).",
      "hint2": "Pour l'asymptote horizontale, calcule $\\lim_{x \\to \\pm\\infty} f(x)$ en ne gardant que les termes de plus haut degré : $\\frac{3x}{x}$.",
      "solution": "En $2$, le numérateur tend vers $7$ et le dénominateur vers $0$. Il est positif si $x > 2$, négatif si $x < 2$ : $\\lim\\limits_{x \\to 2^+} f(x) = +\\infty$ et $\\lim\\limits_{x \\to 2^-} f(x) = -\\infty$. La droite d'équation $x = 2$ est asymptote verticale.\n\nPour $x \\neq 0$, $f(x) = \\dfrac{3 + \\frac{1}{x}}{1 - \\frac{2}{x}}$, qui tend vers $3$ en $+\\infty$ et en $-\\infty$. La droite d'équation $y = 3$ est asymptote horizontale."
    },
    {
      "id": "TA3-7",
      "tier": 3,
      "type": "mcq",
      "title": "Limite avec radicaux et quantité conjuguée",
      "skill": "Lever une forme indéterminée infini moins infini",
      "statement": "Calculer $\\lim_{x \\to +\\infty} \\left(\\sqrt{x^2 + 4x} - x\\right)$.",
      "options": [
        "$2$",
        "$0$",
        "$+\\infty$",
        "$4$"
      ],
      "correctIndex": 0,
      "answer": "$2$",
      "hint1": "Multiplie et divise par l'expression conjuguée $\\sqrt{x^2+4x} + x$.",
      "hint2": "On obtient $\\frac{(x^2+4x) - x^2}{\\sqrt{x^2+4x} + x} = \\frac{4x}{x\\sqrt{1+4/x} + x} = \\frac{4}{\\sqrt{1+4/x} + 1}$. Passe à la limite.",
      "solution": "Par multiplication par la quantité conjuguée : $\\frac{4x}{\\sqrt{x^2+4x}+x} = \\frac{4}{\\sqrt{1+4/x}+1} \\xrightarrow[x \\to +\\infty]{} \\frac{4}{1+1} = 2$."
    },
    {
      "id": "TA3-8",
      "tier": 4,
      "type": "mcq",
      "title": "Croissances comparées usuelles",
      "skill": "Appliquer les croissances comparées de l'exponentielle",
      "statement": "Quelle est la limite de $f(x) = x^3 e^{-x}$ quand $x \\to +\\infty$ ?",
      "options": [
        "$0$",
        "$+\\infty$",
        "$1$",
        "$-\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$0$",
      "hint1": "$x^3 e^{-x} = \\frac{x^3}{e^x}$.",
      "hint2": "D'après les théorèmes de croissances comparées, l'exponentielle l'emporte sur toute puissance de $x$ en $+\\infty$.",
      "solution": "D'après le théorème des croissances comparées, pour tout entier $n \\in \\mathbb{N}$, $\\lim_{x \\to +\\infty} \\frac{x^n}{e^x} = 0$. Donc $\\lim_{x \\to +\\infty} x^3 e^{-x} = 0$."
    },
    {
      "id": "TA3-9",
      "tier": 1,
      "type": "mcq",
      "title": "Traduire une définition de limite",
      "skill": "Reconnaître une limite décrite à l'aide d'intervalles",
      "statement": "On sait que tout intervalle ouvert contenant $2$ contient toutes les valeurs $f(x)$ pour $x$ assez grand. Que peut-on en déduire ?",
      "options": [
        "$\\lim\\limits_{x \\to +\\infty} f(x) = 2$",
        "$\\lim\\limits_{x \\to 2} f(x) = +\\infty$",
        "$\\lim\\limits_{x \\to -\\infty} f(x) = 2$",
        "$f(x) = 2$ pour $x$ assez grand"
      ],
      "correctIndex": 0,
      "answer": "$\\lim\\limits_{x \\to +\\infty} f(x) = 2$",
      "hint1": "Repère ce qui est dit de $x$, puis ce qui est dit des valeurs $f(x)$.",
      "hint2": "« Pour $x$ assez grand » correspond à une limite en $+\\infty$ : il reste à identifier cette limite.",
      "solution": "« Pour $x$ assez grand » indique une limite en $+\\infty$, et « tout intervalle ouvert contenant $2$ » décrit une limite finie égale à $2$ : $\\lim\\limits_{x \\to +\\infty} f(x) = 2$. Cela n'impose pas $f(x) = 2$ : par exemple, $x \\mapsto 2 + \\frac{1}{x}$ vérifie cette propriété sans jamais prendre la valeur $2$."
    },
    {
      "id": "TA3-10",
      "tier": 2,
      "type": "mcq",
      "title": "Seuil à partir duquel les valeurs restent dans un intervalle",
      "skill": "Appliquer la définition d'une limite finie en l'infini",
      "statement": "Soit $f(x) = 3 + \\frac{1}{x}$ sur $]0 ; +\\infty[$. Quel est le plus petit réel $A > 0$ tel que, pour tout $x > A$, on ait $f(x) \\in \\, ]2{,}99 ; 3{,}01[$ ?",
      "options": [
        "$100$",
        "$10$",
        "$0{,}01$",
        "$1\\,000$"
      ],
      "correctIndex": 0,
      "answer": "$100$",
      "hint1": "Pour $x > 0$, on a déjà $f(x) > 3$ : seule l'inégalité $f(x) < 3{,}01$ reste à étudier.",
      "hint2": "Elle équivaut à $\\frac{1}{x} < 0{,}01$ : passe aux inverses, entre nombres strictement positifs.",
      "solution": "Pour $x > 0$, $f(x) > 3 > 2{,}99$. De plus, $f(x) < 3{,}01 \\iff \\frac{1}{x} < 0{,}01 \\iff x > 100$. Le plus petit réel $A$ convenable est donc $100$. Le même calcul avec $r > 0$ à la place de $0{,}01$ donne le seuil $\\frac{1}{r}$ : c'est ce qui prouve que $\\lim\\limits_{x \\to +\\infty} f(x) = 3$."
    },
    {
      "id": "TA3-11",
      "tier": 3,
      "type": "mcq",
      "title": "Limite infinie en un point et intervalles",
      "skill": "Appliquer la définition d'une limite infinie en un réel",
      "statement": "Soit $f(x) = \\frac{1}{(x - 2)^2}$ pour $x \\ne 2$. Pour quels réels $x$ a-t-on $f(x) > 10^4$ ?",
      "options": [
        "$]1{,}99 ; 2[ \\, \\cup \\, ]2 ; 2{,}01[$",
        "$]2 ; 2{,}01[$",
        "$]1{,}9 ; 2[ \\, \\cup \\, ]2 ; 2{,}1[$",
        "$]1{,}9999 ; 2[ \\, \\cup \\, ]2 ; 2{,}0001[$"
      ],
      "correctIndex": 0,
      "answer": "$]1{,}99 ; 2[ \\, \\cup \\, ]2 ; 2{,}01[$",
      "hint1": "Pour $x \\ne 2$, passe aux inverses dans l'inégalité : les deux membres sont strictement positifs.",
      "hint2": "On obtient $(x - 2)^2 < 10^{-4}$ : pense à la valeur absolue pour trouver les $x$ convenables, de part et d'autre de $2$.",
      "solution": "Pour $x \\ne 2$, $f(x) > 10^4 \\iff (x - 2)^2 < 10^{-4} \\iff |x - 2| < 0{,}01$, soit $x \\in \\, ]1{,}99 ; 2[ \\, \\cup \\, ]2 ; 2{,}01[$. En remplaçant $10^4$ par un réel $M > 0$, on obtient $|x - 2| < \\frac{1}{\\sqrt{M}}$ : tout intervalle $]M ; +\\infty[$ contient les valeurs $f(x)$ pour $x$ assez proche de $2$, donc $\\lim\\limits_{x \\to 2} f(x) = +\\infty$ et la droite d'équation $x = 2$ est asymptote verticale."
    },
    {
      "id": "TA3-12",
      "tier": 4,
      "type": "mcq",
      "title": "Limite infinie sans monotonie",
      "skill": "Revenir à la définition d'une limite infinie",
      "statement": "Soit $f(x) = x + 2\\sin(x)$ sur $\\mathbb{R}$. Laquelle de ces affirmations est vraie ?",
      "options": [
        "$\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$, bien que $f$ ne soit pas monotone sur $[0 ; +\\infty[$",
        "$f$ n'a pas de limite en $+\\infty$, car elle n'est pas monotone sur $[0 ; +\\infty[$",
        "$f$ n'a pas de limite en $+\\infty$, car $\\sin$ n'en a pas",
        "$f$ est croissante sur $[0 ; +\\infty[$, puisqu'elle tend vers $+\\infty$"
      ],
      "correctIndex": 0,
      "answer": "$\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$, bien que $f$ ne soit pas monotone sur $[0 ; +\\infty[$",
      "hint1": "Minore $f(x)$ par une expression simple, en utilisant un encadrement de $\\sin(x)$.",
      "hint2": "Pour tout réel $x$, $\\sin(x) \\ge -1$. Pour la monotonie, compare le signe de $f'(x) = 1 + 2\\cos(x)$ en $0$ et en $\\pi$.",
      "solution": "Pour tout réel $x$, $\\sin(x) \\ge -1$, donc $f(x) \\ge x - 2$. Pour tout réel $M$, si $x > M + 2$, alors $f(x) > M$ : tout intervalle $]M ; +\\infty[$ contient les valeurs $f(x)$ pour $x$ assez grand, donc $\\lim\\limits_{x \\to +\\infty} f(x) = +\\infty$. Pourtant, $f'(x) = 1 + 2\\cos(x)$ vérifie $f'(0) = 3 > 0$ et $f'(\\pi) = -1 < 0$ : $f$ n'est pas monotone sur $[0 ; +\\infty[$. Une limite infinie n'impose donc aucune monotonie."
    }
  ],
  "TA4": [
    {
      "id": "TA4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Convexité et signe de la dérivée seconde",
      "skill": "Relier le signe de f'' à la convexité",
      "statement": "Soit $f$ une fonction deux fois dérivable sur un intervalle $I$. Quelle condition équivaut à la convexité de $f$ sur $I$ ?",
      "options": [
        "$f''(x) \\ge 0$ pour tout $x \\in I$",
        "$f'(x) \\ge 0$ pour tout $x \\in I$",
        "$f''(x) \\le 0$ pour tout $x \\in I$",
        "$f(x) \\ge 0$ pour tout $x \\in I$"
      ],
      "correctIndex": 0,
      "answer": "$f''(x) \\ge 0$ pour tout $x \\in I$",
      "hint1": "Convexe signifie que la courbe est au-dessus de ses tangentes.",
      "hint2": "Cela équivaut à : $f'$ croissante sur $I$. Quelle condition sur la dérivée de $f'$ traduit cela ?",
      "solution": "Par théorème du cours, $f$ est convexe sur $I \\iff f'$ est croissante sur $I \\iff f''(x) \\ge 0$ pour tout $x \\in I$."
    },
    {
      "id": "TA4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Point d'inflexion d'une cubique",
      "skill": "Déterminer l'abscisse d'un point d'inflexion",
      "statement": "Quelle est l'abscisse du point d'inflexion de la courbe de $f(x) = x^3 - 6x^2 + 9x - 1$ ?",
      "options": [
        "$x = 2$",
        "$x = 1$",
        "$x = 3$",
        "$x = 0$"
      ],
      "correctIndex": 0,
      "answer": "$x = 2$",
      "hint1": "Un point d'inflexion correspond à une annulation de $f''$ avec changement de signe.",
      "hint2": "$f'(x) = 3x^2 - 12x + 9$, donc $f''(x) = 6x - 12$. Résous $f''(x) = 0$ et vérifie le changement de signe.",
      "solution": "$f'(x) = 3x^2 - 12x + 9$, $f''(x) = 6x - 12$. $f''$ s'annule et change de signe en $x = 2$. L'abscisse du point d'inflexion est 2."
    },
    {
      "id": "TA4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Intervalle de concavité avec exponentielle",
      "skill": "Calculer la dérivée seconde d'un produit avec exponentielle",
      "statement": "On considère la fonction $g$ définie sur $\\mathbb{R}$ par $g(x) = (x^2 - 1)e^x$. Sur quel intervalle la fonction $g$ est-elle concave ?",
      "options": [
        "$[-2-\\sqrt{3} \\, ; -2+\\sqrt{3}]$",
        "$]-\\infty \\, ; -2-\\sqrt{3}] \\cup [-2+\\sqrt{3} \\, ; +\\infty[$",
        "$[-3 \\, ; 1]$",
        "$[-1 \\, ; 1]$"
      ],
      "correctIndex": 0,
      "answer": "$[-2-\\sqrt{3} \\, ; -2+\\sqrt{3}]$",
      "hint1": "$g$ est concave là où $g''(x) \\leq 0$. Dérive deux fois avec la formule $(uv)' = u'v + uv'$ : on trouve $g'(x) = (x^2 + 2x - 1)e^x$.",
      "hint2": "$g''(x) = (2x + 2)e^x + (x^2 + 2x - 1)e^x = (x^2 + 4x + 1)e^x$. Comme $e^x > 0$, étudie le signe du trinôme $x^2 + 4x + 1$ (discriminant $\\Delta = 12$).",
      "solution": "1. $g'(x) = 2x\\,e^x + (x^2 - 1)e^x = (x^2 + 2x - 1)e^x$.\n2. $g''(x) = (2x + 2)e^x + (x^2 + 2x - 1)e^x = (x^2 + 4x + 1)e^x$.\n3. Comme $e^x > 0$, $g''(x)$ a le signe de $x^2 + 4x + 1$. Son discriminant vaut $\\Delta = 16 - 4 = 12$, d'où les racines $x_{1,2} = \\frac{-4 \\pm 2\\sqrt{3}}{2} = -2 \\pm \\sqrt{3}$.\n4. Le trinôme ($a = 1 > 0$) est négatif entre ses racines : $g''(x) \\leq 0 \\iff x \\in [-2-\\sqrt{3} \\, ; -2+\\sqrt{3}]$.\n\nConclusion : $g$ est concave sur $[-2-\\sqrt{3} \\, ; -2+\\sqrt{3}]$ (et convexe sur chacun des intervalles $]-\\infty \\, ; -2-\\sqrt{3}]$ et $[-2+\\sqrt{3} \\, ; +\\infty[$)."
    },
    {
      "id": "TA4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Position de la courbe par rapport à une tangente",
      "skill": "Utiliser la convexité pour positionner la courbe",
      "statement": "La fonction exponentielle $x \\mapsto e^x$ étant convexe sur $\\mathbb{R}$, que peut-on déduire de sa tangente en 0 d'équation $y = x + 1$ ?",
      "options": [
        "$e^x \\ge x + 1$ pour tout $x \\in \\mathbb{R}$",
        "$e^x \\le x + 1$ pour tout $x \\in \\mathbb{R}$",
        "$e^x \\ge x + 1$ uniquement pour $x \\ge 0$",
        "$e^x < x + 1$ pour tout $x \\ne 0$"
      ],
      "correctIndex": 0,
      "answer": "$e^x \\ge x + 1$ pour tout $x \\in \\mathbb{R}$",
      "hint1": "Une courbe convexe est située au-dessus de toutes ses tangentes.",
      "hint2": "La tangente en 0 a pour équation $y = e^0(x - 0) + e^0 = x + 1$.",
      "solution": "Par convexité, la courbe représentative de l'exponentielle est entièrement située au-dessus de chacune de ses tangentes. Pour la tangente en 0 ($y = x + 1$), on a donc $e^x \\ge x + 1$ pour tout $x \\in \\mathbb{R}$."
    },
    {
      "id": "TA4-5",
      "tier": 1,
      "type": "mcq",
      "title": "Lire la convexité sur la courbe de $f$",
      "skill": "Lire la convexité et un point d'inflexion sur la courbe de $f$",
      "statement": "La courbe ci-dessous représente une fonction $f$ deux fois dérivable sur $[-1 ; 3]$. Le point $A(1 ; 1)$ est son unique point d'inflexion.\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.6rem auto;\"><svg class=\"geo-svg-figure\" role=\"img\" aria-label=\"Courbe de f, d'abord concave puis convexe, avec le point d'inflexion A marqué en (1 ; 1), sur l'intervalle [-1 ; 3]. Elle passe par les points (-1 ; -1), (1 ; 1), (3 ; 3).\" viewBox=\"0 0 180 180\" width=\"180\" height=\"180\" style=\"max-width:330px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"18\" y1=\"162\" x2=\"18\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"42\" y1=\"162\" x2=\"42\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"66\" y1=\"162\" x2=\"66\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"90\" y1=\"162\" x2=\"90\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"114\" y1=\"162\" x2=\"114\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"138\" y1=\"162\" x2=\"138\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"162\" y1=\"162\" x2=\"162\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"162\" x2=\"162\" y2=\"162\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"138\" x2=\"162\" y2=\"138\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"114\" x2=\"162\" y2=\"114\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"90\" x2=\"162\" y2=\"90\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"66\" x2=\"162\" y2=\"66\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"42\" x2=\"162\" y2=\"42\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"18\" x2=\"162\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"114\" x2=\"172\" y2=\"114\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(174 114) rotate(0)\" fill=\"var(--text-main, #334155)\"/><line x1=\"66\" y1=\"162\" x2=\"66\" y2=\"8\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(66 6) rotate(-90)\" fill=\"var(--text-main, #334155)\"/><text x=\"18\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"42\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"90\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"114\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"138\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"162\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"61\" y=\"165.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"61\" y=\"141.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"61\" y=\"93.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"61\" y=\"69.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"61\" y=\"45.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"61\" y=\"21.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"60\" y=\"127\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">0</text><path d=\"M 42 138 C 44 128 46 119.5 48 112.31 C 50 105.13 52 99.25 54 94.5 C 56 89.75 58 86.13 60 83.44 C 62 80.75 64 79 66 78 C 68 77 70 76.75 72 77.06 C 74 77.38 76 78.25 78 79.5 C 80 80.75 82 82.38 84 84.19 C 86 86 88 88 90 90 C 92 92 94 94 96 95.81 C 98 97.63 100 99.25 102 100.5 C 104 101.75 106 102.63 108 102.94 C 110 103.25 112 103 114 102 C 116 101 118 99.25 120 96.56 C 122 93.88 124 90.25 126 85.5 C 128 80.75 130 74.88 132 67.69 C 134 60.5 136 52 138 42\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"90\" cy=\"90\" r=\"3.6\" fill=\"#dc2626\"/><text x=\"99\" y=\"83\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#dc2626\">A</text></svg></div>\nSur quel intervalle $f$ est-elle convexe ?",
      "options": [
        "$[1 ; 3]$",
        "$[-1 ; 1]$",
        "$[-1 ; 3]$",
        "$[0 ; 2]$"
      ],
      "correctIndex": 0,
      "answer": "$[1 ; 3]$",
      "hint1": "Une fonction est convexe là où sa courbe est au-dessus de ses tangentes, c'est-à-dire tournée vers le haut.",
      "hint2": "Regarde de chaque côté du point $A$ : où la courbe est-elle tournée vers le haut ?",
      "solution": "À gauche de $A$, la courbe est tournée vers le bas (en dessous de ses tangentes) ; à droite de $A$, elle est tournée vers le haut (au-dessus de ses tangentes). Donc $f$ est concave sur $[-1 ; 1]$ et convexe sur $[1 ; 3]$."
    },
    {
      "id": "TA4-6",
      "tier": 2,
      "type": "mcq",
      "title": "Lire la convexité sur la courbe de $f'$",
      "skill": "Déduire la convexité des variations de $f'$ lues sur un graphique",
      "statement": "La courbe ci-dessous représente la **dérivée** $f'$ d'une fonction $f$ deux fois dérivable sur $[-3 ; 3]$.\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.6rem auto;\"><svg class=\"geo-svg-figure\" role=\"img\" aria-label=\"Courbe de f', décroissante puis croissante, avec un minimum en (0 ; -2), sur l'intervalle [-3 ; 3]. Elle passe par les points (-2 ; 0), (0 ; -2), (2 ; 0).\" viewBox=\"0 0 228 204\" width=\"228\" height=\"204\" style=\"max-width:330px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"18\" y1=\"186\" x2=\"18\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"42\" y1=\"186\" x2=\"42\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"66\" y1=\"186\" x2=\"66\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"90\" y1=\"186\" x2=\"90\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"114\" y1=\"186\" x2=\"114\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"138\" y1=\"186\" x2=\"138\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"162\" y1=\"186\" x2=\"162\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"186\" y1=\"186\" x2=\"186\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"210\" y1=\"186\" x2=\"210\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"186\" x2=\"210\" y2=\"186\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"162\" x2=\"210\" y2=\"162\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"138\" x2=\"210\" y2=\"138\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"114\" x2=\"210\" y2=\"114\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"66\" x2=\"210\" y2=\"66\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"42\" x2=\"210\" y2=\"42\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"18\" x2=\"210\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"114\" x2=\"220\" y2=\"114\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(222 114) rotate(0)\" fill=\"var(--text-main, #334155)\"/><line x1=\"114\" y1=\"186\" x2=\"114\" y2=\"8\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(114 6) rotate(-90)\" fill=\"var(--text-main, #334155)\"/><text x=\"18\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−4</text><text x=\"42\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−3</text><text x=\"66\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"90\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"138\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"162\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"186\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"210\" y=\"127\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"109\" y=\"189.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−3</text><text x=\"109\" y=\"165.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"109\" y=\"141.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"109\" y=\"93.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"109\" y=\"69.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"109\" y=\"45.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"109\" y=\"21.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"108\" y=\"127\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">0</text><path d=\"M 42 54 C 44 60 46 65.75 48 71.25 C 50 76.75 52 82 54 87 C 56 92 58 96.75 60 101.25 C 62 105.75 64 110 66 114 C 68 118 70 121.75 72 125.25 C 74 128.75 76 132 78 135 C 80 138 82 140.75 84 143.25 C 86 145.75 88 148 90 150 C 92 152 94 153.75 96 155.25 C 98 156.75 100 158 102 159 C 104 160 106 160.75 108 161.25 C 110 161.75 112 162 114 162 C 116 162 118 161.75 120 161.25 C 122 160.75 124 160 126 159 C 128 158 130 156.75 132 155.25 C 134 153.75 136 152 138 150 C 140 148 142 145.75 144 143.25 C 146 140.75 148 138 150 135 C 152 132 154 128.75 156 125.25 C 158 121.75 160 118 162 114 C 164 110 166 105.75 168 101.25 C 170 96.75 172 92 174 87 C 176 82 178 76.75 180 71.25 C 182 65.75 184 60 186 54\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/></svg></div>\nSur quel intervalle $f$ est-elle convexe ?",
      "options": [
        "$[0 ; 3]$",
        "$[-3 ; 0]$",
        "$[-2 ; 2]$",
        "$[-3 ; 3]$"
      ],
      "correctIndex": 0,
      "answer": "$[0 ; 3]$",
      "hint1": "$f$ est convexe là où $f'$ est croissante. C'est le sens de variation de $f'$ qui compte, pas son signe.",
      "hint2": "Repère l'abscisse où la courbe de $f'$ passe de décroissante à croissante.",
      "solution": "La fonction $f'$ est décroissante sur $[-3 ; 0]$ et croissante sur $[0 ; 3]$. Donc $f$ est concave sur $[-3 ; 0]$ et convexe sur $[0 ; 3]$. Les abscisses $-2$ et $2$, où $f'$ s'annule, sont celles des extremums de $f$."
    },
    {
      "id": "TA4-7",
      "tier": 3,
      "type": "mcq",
      "title": "Points d'inflexion lus sur la courbe de $f''$",
      "skill": "Repérer les changements de signe de $f''$ sur un graphique",
      "statement": "La courbe ci-dessous représente la **dérivée seconde** $f''$ d'une fonction $f$ deux fois dérivable sur $[-2 ; 4]$.\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.6rem auto;\"><svg class=\"geo-svg-figure\" role=\"img\" aria-label=\"Courbe de f'', qui traverse l'axe des abscisses en 0 et en 2, avec un minimum en x = 1, sur l'intervalle [-2 ; 4]. Elle passe par les points (-2 ; 4), (0 ; 0), (2 ; 0), (4 ; 4).\" viewBox=\"0 0 228 204\" width=\"228\" height=\"204\" style=\"max-width:330px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"18\" y1=\"186\" x2=\"18\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"42\" y1=\"186\" x2=\"42\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"66\" y1=\"186\" x2=\"66\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"90\" y1=\"186\" x2=\"90\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"114\" y1=\"186\" x2=\"114\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"138\" y1=\"186\" x2=\"138\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"162\" y1=\"186\" x2=\"162\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"186\" y1=\"186\" x2=\"186\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"210\" y1=\"186\" x2=\"210\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"186\" x2=\"210\" y2=\"186\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"162\" x2=\"210\" y2=\"162\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"138\" x2=\"210\" y2=\"138\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"114\" x2=\"210\" y2=\"114\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"90\" x2=\"210\" y2=\"90\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"66\" x2=\"210\" y2=\"66\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"42\" x2=\"210\" y2=\"42\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"18\" x2=\"210\" y2=\"18\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><line x1=\"18\" y1=\"138\" x2=\"220\" y2=\"138\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(222 138) rotate(0)\" fill=\"var(--text-main, #334155)\"/><line x1=\"90\" y1=\"186\" x2=\"90\" y2=\"8\" stroke=\"var(--text-main, #334155)\" stroke-width=\"1.5\"/><polygon points=\"0,0 -8,-3.5 -8,3.5\" transform=\"translate(90 6) rotate(-90)\" fill=\"var(--text-main, #334155)\"/><text x=\"18\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−3</text><text x=\"42\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"66\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"114\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"138\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"162\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"186\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"210\" y=\"151\" text-anchor=\"middle\" font-size=\"10\" fill=\"var(--text-main, #334155)\">5</text><text x=\"85\" y=\"189.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−2</text><text x=\"85\" y=\"165.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">−1</text><text x=\"85\" y=\"117.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">1</text><text x=\"85\" y=\"93.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">2</text><text x=\"85\" y=\"69.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">3</text><text x=\"85\" y=\"45.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">4</text><text x=\"85\" y=\"21.5\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">5</text><text x=\"84\" y=\"151\" text-anchor=\"end\" font-size=\"10\" fill=\"var(--text-main, #334155)\">0</text><path d=\"M 42 42 C 44 48 46 53.75 48 59.25 C 50 64.75 52 70 54 75 C 56 80 58 84.75 60 89.25 C 62 93.75 64 98 66 102 C 68 106 70 109.75 72 113.25 C 74 116.75 76 120 78 123 C 80 126 82 128.75 84 131.25 C 86 133.75 88 136 90 138 C 92 140 94 141.75 96 143.25 C 98 144.75 100 146 102 147 C 104 148 106 148.75 108 149.25 C 110 149.75 112 150 114 150 C 116 150 118 149.75 120 149.25 C 122 148.75 124 148 126 147 C 128 146 130 144.75 132 143.25 C 134 141.75 136 140 138 138 C 140 136 142 133.75 144 131.25 C 146 128.75 148 126 150 123 C 152 120 154 116.75 156 113.25 C 158 109.75 160 106 162 102 C 164 98 166 93.75 168 89.25 C 170 84.75 172 80 174 75 C 176 70 178 64.75 180 59.25 C 182 53.75 184 48 186 42\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/></svg></div>\nQuelles sont les abscisses des points d'inflexion de la courbe de $f$ ?",
      "options": [
        "$0$ et $2$",
        "$1$ seulement",
        "$0$ seulement",
        "La courbe de $f$ n'a pas de point d'inflexion."
      ],
      "correctIndex": 0,
      "answer": "$0$ et $2$",
      "hint1": "Un point d'inflexion correspond à un changement de signe de $f''$.",
      "hint2": "Cherche où la courbe de $f''$ traverse l'axe des abscisses. Le minimum de $f''$ n'a pas d'importance ici.",
      "solution": "La courbe de $f''$ est au-dessus de l'axe sur $[-2 ; 0]$, en dessous sur $[0 ; 2]$ et au-dessus sur $[2 ; 4]$. Donc $f''$ s'annule en changeant de signe en $0$ et en $2$ : $f$ est convexe, puis concave, puis convexe, et les points d'abscisses $0$ et $2$ sont des points d'inflexion. En $1$, $f''$ atteint son minimum sans s'annuler."
    },
    {
      "id": "TA4-8",
      "tier": 4,
      "type": "mcq",
      "title": "Esquisser l'allure d'une courbe à partir du tableau de $f'$",
      "skill": "Déduire du tableau de $f'$ les variations et la convexité de $f$",
      "statement": "Une fonction $f$, deux fois dérivable sur $[-2 ; 2]$, a pour dérivée une fonction $f'$ dont voici le tableau de variations.\n\n| $x$ | $-2$ |  | $0$ |  | $2$ |\n|---|---|---|---|---|---|\n| variations de $f'$ | $3$ | ↘ | $1$ | ↗ | $3$ |\n\n<div class=\"geo-figure-wrapper\" style=\"text-align:center; margin:0.6rem auto;\"><svg class=\"geo-svg-figure\" role=\"img\" aria-label=\"Quatre courbes. Courbe A : décroissante, convexe puis concave. Courbe B : croissante, convexe puis concave. Courbe C : croissante, concave puis convexe. Courbe D : décroissante, concave puis convexe.\" viewBox=\"0 0 332 228\" width=\"332\" height=\"228\" style=\"max-width:340px; width:100%; height:auto;\" xmlns=\"http://www.w3.org/2000/svg\"><rect x=\"4\" y=\"4\" width=\"156\" height=\"104\" rx=\"4\" fill=\"none\" stroke=\"var(--border-color, #cbd5e1)\"/><line x1=\"10\" y1=\"56\" x2=\"154\" y2=\"56\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><path d=\"M 18 16 C 23.33 21 28.67 25.37 34 29.28 C 39.33 33.19 44.67 36.63 50 39.75 C 55.33 42.88 60.67 45.69 66 48.34 C 71.33 51 76.67 53.5 82 56 C 87.33 58.5 92.67 61 98 63.66 C 103.33 66.31 108.67 69.13 114 72.25 C 119.33 75.38 124.67 78.81 130 82.72 C 135.33 86.63 140.67 91 146 96\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"82\" cy=\"56\" r=\"3\" fill=\"#dc2626\"/><text x=\"12\" y=\"20\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">A</text><rect x=\"172\" y=\"4\" width=\"156\" height=\"104\" rx=\"4\" fill=\"none\" stroke=\"var(--border-color, #cbd5e1)\"/><line x1=\"178\" y1=\"56\" x2=\"322\" y2=\"56\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><path d=\"M 186 76 C 191.33 76 196.67 75.38 202 74.28 C 207.33 73.19 212.67 71.63 218 69.75 C 223.33 67.88 228.67 65.69 234 63.34 C 239.33 61 244.67 58.5 250 56 C 255.33 53.5 260.67 51 266 48.66 C 271.33 46.31 276.67 44.13 282 42.25 C 287.33 40.38 292.67 38.81 298 37.72 C 303.33 36.63 308.67 36 314 36\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"250\" cy=\"56\" r=\"3\" fill=\"#dc2626\"/><text x=\"180\" y=\"20\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">B</text><rect x=\"4\" y=\"120\" width=\"156\" height=\"104\" rx=\"4\" fill=\"none\" stroke=\"var(--border-color, #cbd5e1)\"/><line x1=\"10\" y1=\"172\" x2=\"154\" y2=\"172\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><path d=\"M 18 212 C 23.33 207 28.67 202.63 34 198.72 C 39.33 194.81 44.67 191.38 50 188.25 C 55.33 185.13 60.67 182.31 66 179.66 C 71.33 177 76.67 174.5 82 172 C 87.33 169.5 92.67 167 98 164.34 C 103.33 161.69 108.67 158.88 114 155.75 C 119.33 152.63 124.67 149.19 130 145.28 C 135.33 141.38 140.67 137 146 132\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"82\" cy=\"172\" r=\"3\" fill=\"#dc2626\"/><text x=\"12\" y=\"136\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">C</text><rect x=\"172\" y=\"120\" width=\"156\" height=\"104\" rx=\"4\" fill=\"none\" stroke=\"var(--border-color, #cbd5e1)\"/><line x1=\"178\" y1=\"172\" x2=\"322\" y2=\"172\" stroke=\"var(--border-color, #cbd5e1)\" stroke-width=\"1\"/><path d=\"M 186 152 C 191.33 152 196.67 152.63 202 153.72 C 207.33 154.81 212.67 156.38 218 158.25 C 223.33 160.13 228.67 162.31 234 164.66 C 239.33 167 244.67 169.5 250 172 C 255.33 174.5 260.67 177 266 179.34 C 271.33 181.69 276.67 183.88 282 185.75 C 287.33 187.63 292.67 189.19 298 190.28 C 303.33 191.38 308.67 192 314 192\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.2\"/><circle cx=\"250\" cy=\"172\" r=\"3\" fill=\"#dc2626\"/><text x=\"180\" y=\"136\" text-anchor=\"start\" font-size=\"13\" font-weight=\"700\" fill=\"var(--text-main, #334155)\">D</text></svg></div>\nParmi les quatre courbes ci-dessus (le point rouge est le point d'abscisse $0$), laquelle a la même allure que celle de $f$ ?",
      "options": [
        "Courbe C",
        "Courbe A",
        "Courbe B",
        "Courbe D"
      ],
      "correctIndex": 0,
      "answer": "Courbe C",
      "hint1": "Le signe de $f'$ donne les variations de $f$ ; les variations de $f'$ donnent sa convexité.",
      "hint2": "Le minimum de $f'$ vaut $1$ : quel est donc le signe de $f'$ sur tout l'intervalle ?",
      "solution": "Le minimum de $f'$ est $1 > 0$, donc $f'$ est strictement positive et $f$ est croissante sur $[-2 ; 2]$. De plus $f'$ est décroissante sur $[-2 ; 0]$ puis croissante sur $[0 ; 2]$ : $f$ est concave puis convexe, et le point d'abscisse $0$ est un point d'inflexion. La courbe C est la seule qui monte en étant tournée vers le bas puis vers le haut."
    }
  ],
  "TA5": [
    {
      "id": "TA5-1",
      "tier": 1,
      "type": "mcq",
      "title": "Propriété algébrique du logarithme",
      "skill": "Simplifier avec ln(ab) et ln(a/b)",
      "statement": "Simplifier l'expression $A = \\ln(24) - \\ln(8) + \\ln(2)$.",
      "options": [
        "$\\ln(6)$",
        "$\\ln(18)$",
        "$\\ln(3)$",
        "$\\ln(16)$"
      ],
      "correctIndex": 0,
      "answer": "$\\ln(6)$",
      "hint1": "$\\ln(24) - \\ln(8) = \\ln(24/8) = \\ln(3)$.",
      "hint2": "Utilise ensuite $\\ln(a) + \\ln(b) = \\ln(ab)$.",
      "solution": "$\\ln(24) - \\ln(8) + \\ln(2) = \\ln(24/8) + \\ln(2) = \\ln(3) + \\ln(2) = \\ln(3 \\times 2) = \\ln(6)$."
    },
    {
      "id": "TA5-2",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée de ln(u(x))",
      "skill": "Appliquer (ln u)' = u' / u",
      "statement": "Quelle est la dérivée de $f(x) = \\ln(3x^2 + 5)$ sur $\\mathbb{R}$ ?",
      "options": [
        "$\\frac{6x}{3x^2 + 5}$",
        "$\\frac{1}{3x^2 + 5}$",
        "$\\frac{6x}{x}$",
        "$\\frac{3x}{3x^2 + 5}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{6x}{3x^2 + 5}$",
      "hint1": "Formule : $(\\ln(u))' = \\frac{u'}{u}$.",
      "hint2": "Ici $u(x) = 3x^2 + 5 \\implies u'(x) = 6x$.",
      "solution": "Avec $u(x) = 3x^2 + 5$, $u'(x) = 6x$. D'où $f'(x) = \\frac{u'(x)}{u(x)} = \\frac{6x}{3x^2 + 5}$."
    },
    {
      "id": "TA5-3",
      "tier": 3,
      "type": "mcq",
      "title": "Inéquation avec logarithme et puissances",
      "skill": "Résoudre q^n <= a à l'aide du logarithme népérien",
      "statement": "Quel est le plus petit entier $n$ tel que $(0{,}85)^n \\le 0{,}10$ ?",
      "options": [
        "$n = 15$",
        "$n = 14$",
        "$n = 16$",
        "$n = 13$"
      ],
      "correctIndex": 0,
      "answer": "$n = 15$",
      "hint1": "Applique $\\ln$ : $n \\ln(0{,}85) \\le \\ln(0{,}10)$.",
      "hint2": "Attention : $\\ln(0{,}85) < 0$, donc l'inégalité change de sens : $n \\ge \\frac{\\ln(0{,}10)}{\\ln(0{,}85)} \\approx \\frac{-2{,}3026}{-0{,}1625} \\approx 14{,}17$.",
      "solution": "$n \\ln(0{,}85) \\le \\ln(0{,}10)$. Comme $\\ln(0{,}85) < 0$, on divise par un nombre négatif : $n \\ge \\frac{\\ln(0{,}10)}{\\ln(0{,}85)} \\approx 14{,}17$. Le plus petit entier est 15."
    },
    {
      "id": "TA5-4",
      "tier": 4,
      "type": "mcq",
      "title": "Croissance comparée en zéro",
      "skill": "Calculer la limite de x ln(x) en 0+",
      "statement": "Quelle est la limite de $f(x) = x^2 \\ln(x)$ quand $x \\to 0^+$ ?",
      "options": [
        "$0$",
        "$-\\infty$",
        "$+\\infty$",
        "$-1$"
      ],
      "correctIndex": 0,
      "answer": "$0$",
      "hint1": "C'est une limite fondamentale de croissances comparées.",
      "hint2": "Pour tout entier $n \\ge 1$, $\\lim_{x \\to 0^+} x^n \\ln(x) = 0$ : repère la valeur de $n$ dans cette limite.",
      "solution": "D'après les croissances comparées du cours, pour tout entier $n \\ge 1$, $\\lim_{x \\to 0^+} x^n \\ln(x) = 0$ ; ici $n = 2$, donc la limite vaut $0$."
    }
  ],
  "TA6": [
    {
      "id": "TA6-1",
      "tier": 1,
      "type": "mcq",
      "title": "Équation différentielle linéaire y' = ay",
      "skill": "Résoudre une équation différentielle homogène",
      "statement": "Quelles sont les solutions sur $\\mathbb{R}$ de l'équation différentielle $y' - 3y = 0$ ?\n\n($C$ désigne une constante réelle quelconque.)",
      "options": [
        "$y(x) = C e^{3x}$",
        "$y(x) = C e^{-3x}$",
        "$y(x) = 3e^x + C$",
        "$y(x) = e^{3x} + C$"
      ],
      "correctIndex": 0,
      "answer": "$y(x) = C e^{3x}$",
      "hint1": "L'équation s'écrit $y' = 3y$.",
      "hint2": "Les solutions de $y' = ay$ sont de la forme $C e^{ax}$.",
      "solution": "L'équation équivaut à $y' = 3y$. Les solutions générales sont $y(x) = C e^{3x}$ où $C$ est une constante réelle quelconque."
    },
    {
      "id": "TA6-2",
      "tier": 2,
      "type": "mcq",
      "title": "Condition initiale (problème de Cauchy)",
      "skill": "Déterminer la solution vérifiant y(x0) = y0",
      "statement": "Quelle est la solution de $y' = -2y$ vérifiant la condition initiale $y(0) = 7$ ?",
      "options": [
        "$y(x) = 7e^{-2x}$",
        "$y(x) = -2e^{7x}$",
        "$y(x) = 7e^{2x}$",
        "$y(x) = e^{-2x} + 6$"
      ],
      "correctIndex": 0,
      "answer": "$y(x) = 7e^{-2x}$",
      "hint1": "Forme générale : $y(x) = C e^{-2x}$.",
      "hint2": "En $x=0$, $y(0) = C e^0 = C = 7$.",
      "solution": "$y(x) = C e^{-2x}$. Avec $y(0) = 7 \\iff C = 7$, la solution unique est $y(x) = 7e^{-2x}$."
    },
    {
      "id": "TA6-3",
      "tier": 3,
      "type": "mcq",
      "title": "Équation avec second membre constant y' = ay + b",
      "skill": "Résoudre y' = ay + b",
      "statement": "Résoudre sur $\\mathbb{R}$ l'équation différentielle $2y' + 6y = 12$.",
      "options": [
        "$y(x) = C e^{-3x} + 2$",
        "$y(x) = C e^{3x} + 2$",
        "$y(x) = C e^{-3x} + 6$",
        "$y(x) = C e^{-6x} + 12$"
      ],
      "correctIndex": 0,
      "answer": "$y(x) = C e^{-3x} + 2$",
      "hint1": "Divise par 2 : $y' + 3y = 6 \\iff y' = -3y + 6$.",
      "hint2": "Cherche une solution constante : $y' = 0$ donne $-3y + 6 = 0$. Ajoute-la aux solutions $C e^{-3x}$ de $y' = -3y$.",
      "solution": "$y' = -3y + 6$. Les solutions sont $y(x) = C e^{-3x} - \\frac{6}{-3} = C e^{-3x} + 2$ avec $C \\in \\mathbb{R}$."
    },
    {
      "id": "TA6-4",
      "tier": 4,
      "type": "mcq",
      "title": "Modélisation de la loi de refroidissement de Newton",
      "skill": "Modéliser un phénomène thermique par une équation différentielle",
      "statement": "Un objet à $80^\\circ\\text{C}$ refroidit dans une pièce à $20^\\circ\\text{C}$ selon $T'(t) = -0{,}1(T(t) - 20)$. Quelle est l'expression de la température $T(t)$ ?",
      "options": [
        "$T(t) = 60e^{-0{,}1t} + 20$",
        "$T(t) = 80e^{-0{,}1t}$",
        "$T(t) = 20e^{-0{,}1t} + 60$",
        "$T(t) = 60e^{0{,}1t} + 20$"
      ],
      "correctIndex": 0,
      "answer": "$T(t) = 60e^{-0{,}1t} + 20$",
      "hint1": "Pose $u(t) = T(t) - 20$. Alors $u'(t) = -0{,}1 u(t)$.",
      "hint2": "$u(t) = C e^{-0{,}1t}$. Détermine $C$ avec $u(0) = T(0) - 20$, puis reviens à $T(t) = u(t) + 20$.",
      "solution": "Posons $\\theta(t) = T(t) - 20$. Alors $\\theta' = -0{,}1\\theta \\implies \\theta(t) = C e^{-0{,}1t}$. À $t=0$, $\\theta(0) = 80 - 20 = 60$, donc $T(t) = 60e^{-0{,}1t} + 20$."
    }
  ],
  "TA7": [
    {
      "id": "TA7-1",
      "tier": 1,
      "type": "mcq",
      "title": "Calcul d'intégrale élémentaire",
      "skill": "Calculer l'intégrale d'un polynôme",
      "statement": "Calculer l'intégrale $I = \\int_1^3 (3x^2 - 2x) \\, dx$.",
      "options": [
        "$18$",
        "$26$",
        "$16$",
        "$20$"
      ],
      "correctIndex": 0,
      "answer": "$18$",
      "hint1": "Une primitive de $3x^2 - 2x$ est $F(x) = x^3 - x^2$.",
      "hint2": "$I = F(3) - F(1)$, avec $F(1) = 1 - 1 = 0$.",
      "solution": "Primitive : $F(x) = x^3 - x^2$. $I = [x^3 - x^2]_1^3 = (27 - 9) - (1 - 1) = 18$."
    },
    {
      "id": "TA7-2",
      "tier": 2,
      "type": "mcq",
      "title": "Primitive de la forme u' e^u",
      "skill": "Reconnaître et intégrer u'(x) e^{u(x)}",
      "statement": "Calculer $J = \\int_0^1 2x e^{x^2} \\, dx$.",
      "options": [
        "$e - 1$",
        "$e$",
        "$e + 1$",
        "$2(e - 1)$"
      ],
      "correctIndex": 0,
      "answer": "$e - 1$",
      "hint1": "La fonction est exactement de la forme $u'(x) e^{u(x)}$ avec $u(x) = x^2$.",
      "hint2": "Une primitive est donc $e^{x^2}$. Calcule $e^{1^2} - e^{0^2}$.",
      "solution": "$J = \\left[e^{x^2}\\right]_0^1 = e^1 - e^0 = e - 1$."
    },
    {
      "id": "TA7-3",
      "tier": 3,
      "type": "mcq",
      "title": "Intégration par parties (IPP)",
      "skill": "Appliquer la formule d'intégration par parties",
      "statement": "Calculer l'intégrale $K = \\int_0^1 x e^x \\, dx$.",
      "options": [
        "$1$",
        "$e - 1$",
        "$e - 2$",
        "$2$"
      ],
      "correctIndex": 0,
      "answer": "$1$",
      "hint1": "Pose $v(x) = x \\implies v'(x) = 1$ et $u'(x) = e^x \\implies u(x) = e^x$.",
      "hint2": "$K = [x e^x]_0^1 - \\int_0^1 e^x \\, dx$. Calcule chacun des deux termes.",
      "solution": "IPP : $v(x) = x, u'(x) = e^x \\implies v'(x) = 1, u(x) = e^x$. $K = [x e^x]_0^1 - \\int_0^1 e^x dx = 1e^1 - 0 - (e^1 - e^0) = e - e + 1 = 1$."
    },
    {
      "id": "TA7-4",
      "tier": 4,
      "type": "mcq",
      "title": "Valeur moyenne et calcul d'aire",
      "skill": "Calculer la valeur moyenne d'une fonction continue",
      "statement": "Quelle est la valeur moyenne de $f(x) = \\frac{1}{x}$ sur l'intervalle $[1 ; e]$ ?",
      "options": [
        "$\\frac{1}{e - 1}$",
        "$1$",
        "$\\frac{1}{e}$",
        "$e - 1$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{e - 1}$",
      "hint1": "Formule : $\\mu = \\frac{1}{b - a} \\int_a^b f(x) \\, dx$.",
      "hint2": "$\\int_1^e \\frac{1}{x} dx = [\\ln(x)]_1^e = \\ln(e) - \\ln(1) = 1 - 0 = 1$.",
      "solution": "$\\mu = \\frac{1}{e - 1} \\int_1^e \\frac{1}{x} dx = \\frac{1}{e - 1} [\\ln(x)]_1^e = \\frac{1}{e - 1} (1 - 0) = \\frac{1}{e - 1}$."
    },
    {
      "id": "TA7-5",
      "tier": 3,
      "type": "mcq",
      "title": "Méthode de Brouncker pour ln 2",
      "skill": "Approcher une intégrale par des aires de rectangles",
      "statement": "On approche $\\ln 2 = \\int_1^2 \\frac{dt}{t}$ par la méthode de Brouncker, en plaçant sous la courbe de $t \\mapsto \\frac{1}{t}$ des rectangles successifs :\n• étape 1 : le rectangle de base $[1 ; 2]$ et de hauteur $\\frac{1}{2}$ ;\n• étape 2 : le rectangle de base $\\left[1 ; \\frac{3}{2}\\right]$ compris entre les hauteurs $\\frac{1}{2}$ et $\\frac{2}{3}$ ;\n• étape 3 : le rectangle de base $\\left[1 ; \\frac{5}{4}\\right]$ compris entre les hauteurs $\\frac{2}{3}$ et $\\frac{4}{5}$, et celui de base $\\left[\\frac{3}{2} ; \\frac{7}{4}\\right]$ compris entre les hauteurs $\\frac{1}{2}$ et $\\frac{4}{7}$.\nQuelle valeur approchée de $\\ln 2$ obtient-on en additionnant les aires de ces quatre rectangles ?",
      "options": [
        "$\\frac{533}{840}$",
        "$\\frac{7}{12}$",
        "$\\frac{61}{70}$",
        "$\\frac{319}{420}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{533}{840}$",
      "hint1": "L'aire d'un rectangle compris entre deux hauteurs est le produit de sa largeur par la différence des hauteurs.",
      "hint2": "Les deux premières aires valent $1 \\times \\frac{1}{2} = \\frac{1}{2}$ et $\\frac{1}{2} \\times \\left(\\frac{2}{3} - \\frac{1}{2}\\right) = \\frac{1}{12}$. Calcule de même les deux aires de l'étape 3, de largeur $\\frac{1}{4}$.",
      "solution": "Étape 1 : $1 \\times \\frac{1}{2} = \\frac{1}{2}$. Étape 2 : $\\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$. Étape 3 : $\\frac{1}{4} \\times \\left(\\frac{4}{5} - \\frac{2}{3}\\right) = \\frac{1}{4} \\times \\frac{2}{15} = \\frac{1}{30}$ et $\\frac{1}{4} \\times \\left(\\frac{4}{7} - \\frac{1}{2}\\right) = \\frac{1}{4} \\times \\frac{1}{14} = \\frac{1}{56}$. Total : $\\frac{1}{2} + \\frac{1}{12} + \\frac{1}{30} + \\frac{1}{56} = \\frac{420 + 70 + 28 + 15}{840} = \\frac{533}{840} \\approx 0{,}635$. C'est une valeur approchée par défaut de $\\ln 2 \\approx 0{,}693$, car les rectangles sont sous la courbe ; on retrouve d'ailleurs $\\frac{1}{5} + \\frac{1}{6} + \\frac{1}{7} + \\frac{1}{8}$, la méthode des rectangles « à droite » avec $4$ rectangles."
    }
  ],
  "TG1": [
    {
      "id": "TG1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Représentation paramétrique de droite 3D",
      "skill": "Identifier un vecteur directeur et un point d'une droite",
      "statement": "La droite $d$ a pour système : $\\begin{cases} x = 2 - 3t \\\\ y = 1 + 4t \\\\ z = -5t \\end{cases} (t \\in \\mathbb{R})$. Quel est un vecteur directeur de $d$ ?",
      "options": [
        "$\\vec{u}(-3 ; 4 ; -5)$",
        "$\\vec{u}(2 ; 1 ; 0)$",
        "$\\vec{u}(3 ; -4 ; 5)$",
        "$\\vec{u}(-3 ; 4 ; 0)$"
      ],
      "correctIndex": 0,
      "answer": "$\\vec{u}(-3 ; 4 ; -5)$",
      "hint1": "Les coefficients du paramètre $t$ correspondent aux composantes du vecteur directeur.",
      "hint2": "Attention à la troisième ligne : $z = -5t$ s'écrit $z = 0 + (-5)t$. Les termes constants donnent un point de la droite, pas le vecteur directeur.",
      "solution": "Dans une représentation paramétrique, le vecteur directeur est constitué des coefficients de $t$ : $\\vec{u}(-3 ; 4 ; -5)$."
    },
    {
      "id": "TG1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Appartenance d'un point à une droite 3D",
      "skill": "Vérifier si un point appartient à une droite dans l'espace",
      "statement": "Le point $A(-4 ; 9 ; -10)$ appartient-il à la droite $\\begin{cases} x = 2 - 3t \\\\ y = 1 + 4t \\\\ z = -5t \\end{cases}$ ?",
      "options": [
        "Oui, pour $t = 2$",
        "Non",
        "Oui, pour $t = -2$",
        "Oui, pour $t = 1$"
      ],
      "correctIndex": 0,
      "answer": "Oui, pour $t = 2$",
      "hint1": "Quelle valeur de $t$ donne l'abscisse de $A$ ? Résous $2 - 3t = -4$.",
      "hint2": "Vérifie que cette valeur de $t$ donne aussi $y = 9$ et $z = -10$ dans les deux autres équations.",
      "solution": "$2 - 3t = -4 \\iff t = 2$. Avec $t = 2$, $y = 1 + 4(2) = 9$ et $z = -5(2) = -10$. Les 3 coordonnées coïncident : le point appartient à la droite."
    },
    {
      "id": "TG1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Positions relatives de deux droites de l'espace",
      "skill": "Déterminer si deux droites sont sécantes, parallèles ou non coplanaires",
      "statement": "Dans l'espace, deux droites qui n'ont aucun point d'intersection sont nécessairement :",
      "options": [
        "Soit strictement parallèles, soit non coplanaires",
        "Strictement parallèles",
        "Confondues",
        "Perpendiculaires"
      ],
      "correctIndex": 0,
      "answer": "Soit strictement parallèles, soit non coplanaires",
      "hint1": "Contrairement au plan, deux droites de l'espace peuvent être disjointes sans être parallèles.",
      "hint2": "Elles sont alors dites non coplanaires.",
      "solution": "Dans l'espace, si deux droites ont une intersection vide, elles peuvent être soit parallèles (dans un même plan), soit non coplanaires (situées dans aucun plan commun)."
    },
    {
      "id": "TG1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Intersection d'une droite et d'un plan",
      "skill": "Calculer le point d'intersection d'une droite et d'un plan",
      "statement": "Quel est le point d'intersection de la droite $\\begin{cases} x = t \\\\ y = 2t \\\\ z = 1 - t \\end{cases}$ avec le plan $\\mathcal{P}$ passant par $A(0 ; 1 ; 2)$ et dirigé par les vecteurs $\\vec{u}(1 ; 2 ; 0)$ et $\\vec{v}(0 ; 3 ; 1)$ ?",
      "options": [
        "$(-2/3 ; -4/3 ; 5/3)$",
        "$(1 ; 2 ; 0)$",
        "$(2 ; 4 ; -1)$",
        "La droite est strictement parallèle au plan"
      ],
      "correctIndex": 0,
      "answer": "$(-2/3 ; -4/3 ; 5/3)$",
      "hint1": "Un point $M(t ; 2t ; 1 - t)$ de la droite appartient à $\\mathcal{P}$ si et seulement s'il existe deux réels $a$ et $b$ tels que $\\overrightarrow{AM} = a\\vec{u} + b\\vec{v}$.",
      "hint2": "On a $\\overrightarrow{AM}(t ; 2t - 1 ; -1 - t)$. Le système donne $a = t$ et $b = -1 - t$ : remplace $a$ et $b$ dans la deuxième équation pour trouver $t$.",
      "solution": "Soit $M(t ; 2t ; 1 - t)$ un point de la droite ; alors $\\overrightarrow{AM}(t ; 2t - 1 ; -1 - t)$. Le point $M$ appartient à $\\mathcal{P}$ si et seulement s'il existe deux réels $a$ et $b$ tels que $\\overrightarrow{AM} = a\\vec{u} + b\\vec{v}$, c'est-à-dire $t = a$, $2t - 1 = 2a + 3b$ et $-1 - t = b$. En remplaçant dans la deuxième équation : $2t - 1 = 2t + 3(-1 - t) \\iff 2t - 1 = -t - 3 \\iff 3t = -2 \\iff t = -\\frac{2}{3}$. Coordonnées : $x = -\\frac{2}{3}$, $y = -\\frac{4}{3}$, $z = 1 + \\frac{2}{3} = \\frac{5}{3}$."
    }
  ],
  "TG2": [
    {
      "id": "TG2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Équation cartésienne de plan",
      "skill": "Écrire l'équation d'un plan connaissant un vecteur normal",
      "statement": "Quelle est l'équation cartésienne du plan passant par $A(1 ; 2 ; 3)$ et de vecteur normal $\\vec{n}(2 ; -1 ; 4)$ ?",
      "options": [
        "$2x - y + 4z - 12 = 0$",
        "$2x - y + 4z + 12 = 0$",
        "$x + 2y + 3z - 14 = 0$",
        "$2x + y + 4z - 16 = 0$"
      ],
      "correctIndex": 0,
      "answer": "$2x - y + 4z - 12 = 0$",
      "hint1": "L'équation est $2x - y + 4z + d = 0$.",
      "hint2": "En $A(1 ; 2 ; 3)$ : $2(1) - 2 + 4(3) + d = 0 \\implies 12 + d = 0 \\implies d = -12$.",
      "solution": "$2x - y + 4z + d = 0$. Le point $A(1;2;3)$ vérifie : $2(1) - 2 + 4(3) + d = 0 \\iff 12 + d = 0 \\iff d = -12$. Donc $2x - y + 4z - 12 = 0$."
    },
    {
      "id": "TG2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Plans perpendiculaires",
      "skill": "Vérifier que deux plans sont perpendiculaires à l'aide de leurs vecteurs normaux",
      "statement": "Les plans $\\mathcal{P}_1 : 3x - 2y + z - 4 = 0$ et $\\mathcal{P}_2 : 2x + 4y + 2z + 7 = 0$ sont-ils perpendiculaires ?",
      "options": [
        "Oui, car $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$",
        "Non, car $\\vec{n}_1 \\cdot \\vec{n}_2 = 16 \\ne 0$",
        "Non, ils sont parallèles",
        "On ne peut pas conclure"
      ],
      "correctIndex": 0,
      "answer": "Oui, car $\\vec{n}_1 \\cdot \\vec{n}_2 = 0$",
      "hint1": "$\\vec{n}_1(3 ; -2 ; 1)$ et $\\vec{n}_2(2 ; 4 ; 2)$.",
      "hint2": "Calcule le produit scalaire $\\vec{n}_1 \\cdot \\vec{n}_2 = 3 \\times 2 + (-2) \\times 4 + 1 \\times 2$.",
      "solution": "$\\vec{n}_1 \\cdot \\vec{n}_2 = 3(2) + (-2)(4) + 1(2) = 6 - 8 + 2 = 0$. Les vecteurs normaux sont orthogonaux, donc les plans sont perpendiculaires."
    },
    {
      "id": "TG2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Distance d'un point à un plan",
      "skill": "Calculer la distance d'un point à un plan",
      "statement": "Quelle est la distance du point $A(1 ; 0 ; 2)$ au plan $\\mathcal{P} : 2x - 2y + z + 5 = 0$ ?",
      "options": [
        "$3$",
        "$9$",
        "$\\frac{9}{\\sqrt{3}}$",
        "$1$"
      ],
      "correctIndex": 0,
      "answer": "$3$",
      "hint1": "Détermine le projeté orthogonal $H$ de $A$ sur $\\mathcal{P}$ : c'est l'intersection de $\\mathcal{P}$ avec la droite passant par $A$ et dirigée par un vecteur normal au plan.",
      "hint2": "Avec $\\vec{n}(2 ; -2 ; 1)$, un point de cette droite s'écrit $(1 + 2t ; -2t ; 2 + t)$. Remplace dans l'équation du plan pour trouver $t$, puis calcule $AH$.",
      "solution": "$\\vec{n}(2 ; -2 ; 1)$ est normal à $\\mathcal{P}$. La droite passant par $A$ et dirigée par $\\vec{n}$ a pour représentation paramétrique $x = 1 + 2t$, $y = -2t$, $z = 2 + t$ ($t \\in \\mathbb{R}$). En remplaçant dans l'équation de $\\mathcal{P}$ : $2(1 + 2t) - 2(-2t) + (2 + t) + 5 = 0$, soit $9 + 9t = 0$, donc $t = -1$. Le projeté orthogonal de $A$ sur $\\mathcal{P}$ est $H(-1 ; 2 ; 1)$. Alors $\\overrightarrow{AH}(-2 ; 2 ; -1)$ et $AH = \\sqrt{4 + 4 + 1} = 3$."
    },
    {
      "id": "TG2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Projeté orthogonal sur un plan",
      "skill": "Déterminer les coordonnées du projeté orthogonal",
      "statement": "Soit $H$ le projeté orthogonal de l'origine $O(0;0;0)$ sur le plan $\\mathcal{P} : x + 2y - z - 6 = 0$. Quelles sont ses coordonnées ?",
      "options": [
        "$H(1 ; 2 ; -1)$",
        "$H(2 ; 4 ; -2)$",
        "$H(0 ; 0 ; -6)$",
        "$H(6 ; 3 ; -6)$"
      ],
      "correctIndex": 0,
      "answer": "$H(1 ; 2 ; -1)$",
      "hint1": "La droite $(OH)$ a pour vecteur directeur $\\vec{n}(1 ; 2 ; -1)$, donc $H(t ; 2t ; -t)$.",
      "hint2": "Comme $H \\in \\mathcal{P}$ : $t + 2(2t) - (-t) - 6 = 0 \\implies 6t = 6 \\implies t = 1$.",
      "solution": "La normale passant par l'origine est paramétrée par $x = t, y = 2t, z = -t$. Elle coupe le plan en $t + 4t + t - 6 = 0 \\iff 6t = 6 \\iff t = 1$. Donc $H(1 ; 2 ; -1)$."
    }
  ],
  "TS1": [
    {
      "id": "TS1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Espérance d'une loi binomiale",
      "skill": "Calculer l'espérance E(X) = np",
      "statement": "Une variable aléatoire $X$ suit la loi binomiale $\\mathcal{B}(100 ; 0{,}3)$. Quelle est son espérance $E(X)$ ?",
      "options": [
        "$30$",
        "$3$",
        "$21$",
        "$0{,}3$"
      ],
      "correctIndex": 0,
      "answer": "$30$",
      "hint1": "Formule : $E(X) = n \\times p$.",
      "hint2": "Ici $n = 100$ et $p = 0{,}3$.",
      "solution": "$E(X) = n \\times p = 100 \\times 0{,}3 = 30$."
    },
    {
      "id": "TS1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Variance d'une loi binomiale",
      "skill": "Calculer V(X) = np(1-p)",
      "statement": "Pour $X \\sim \\mathcal{B}(50 ; 0{,}4)$, quelle est sa variance $V(X)$ ?",
      "options": [
        "$12$",
        "$20$",
        "$8$",
        "$\\sqrt{12}$"
      ],
      "correctIndex": 0,
      "answer": "$12$",
      "hint1": "$V(X) = n \\times p \\times (1 - p)$.",
      "hint2": "Ici $n = 50$, $p = 0{,}4$ et donc $1 - p = 0{,}6$.",
      "solution": "$V(X) = n p (1 - p) = 50 \\times 0{,}4 \\times 0{,}6 = 12$."
    },
    {
      "id": "TS1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Calcul de probabilité avec coefficient binomial",
      "skill": "Calculer P(X = k) = binom(n, k) p^k (1-p)^{n-k}",
      "statement": "Soit $X \\sim \\mathcal{B}(4 ; 0{,}5)$. Que vaut $P(X = 2)$ ?",
      "options": [
        "$\\frac{3}{8}$",
        "$\\frac{1}{4}$",
        "$\\frac{1}{16}$",
        "$\\frac{1}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{3}{8}$",
      "hint1": "$\\binom{4}{2} = \\frac{4 \\times 3}{2} = 6$.",
      "hint2": "$P(X = 2) = \\binom{4}{2} (0{,}5)^2 (0{,}5)^{4-2}$, et $(0{,}5)^4 = \\frac{1}{16}$.",
      "solution": "$P(X = 2) = \\binom{4}{2}(0{,}5)^2 (0{,}5)^2 = 6 \\times \\frac{1}{16} = \\frac{3}{8}$."
    },
    {
      "id": "TS1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Probabilité « au moins un succès »",
      "skill": "Utiliser P(X >= 1) = 1 - P(X = 0)",
      "statement": "On répète $n$ fois de manière indépendante une épreuve de Bernoulli de paramètre $p = 0{,}1$. Quel est le nombre minimal $n$ de répétitions pour que la probabilité d'obtenir au moins un succès soit supérieure ou égale à $0{,}9$ ?",
      "options": [
        "$n = 22$",
        "$n = 10$",
        "$n = 30$",
        "$n = 15$"
      ],
      "correctIndex": 0,
      "answer": "$n = 22$",
      "hint1": "$P(X \\ge 1) = 1 - (1 - p)^n = 1 - (0{,}9)^n \\ge 0{,}90 \\iff (0{,}9)^n \\le 0{,}10$.",
      "hint2": "$n \\ge \\frac{\\ln(0{,}10)}{\\ln(0{,}90)} \\approx \\frac{-2{,}3026}{-0{,}10536} \\approx 21{,}85$.",
      "solution": "$1 - (0{,}9)^n \\ge 0{,}90 \\iff (0{,}9)^n \\le 0{,}10 \\iff n \\ge \\frac{\\ln(0{,}10)}{\\ln(0{,}90)} \\approx 21{,}85$. Le plus petit entier est 22."
    }
  ],
  "TS2": [
    {
      "id": "TS2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Inégalité de Bienaymé-Tchebychev",
      "skill": "Énoncer la borne de Bienaymé-Tchebychev",
      "statement": "Que majore l'inégalité de Bienaymé-Tchebychev pour tout $a > 0$ ?",
      "options": [
        "$P(|X - E(X)| \\ge a) \\le \\frac{V(X)}{a^2}$",
        "$P(|X - E(X)| \\le a) \\le \\frac{V(X)}{a^2}$",
        "$P(X \\ge a) \\le \\frac{E(X)}{a^2}$",
        "$P(|X| \\ge a) \\le \\frac{\\sigma(X)}{a}$"
      ],
      "correctIndex": 0,
      "answer": "$P(|X - E(X)| \\ge a) \\le \\frac{V(X)}{a^2}$",
      "hint1": "Elle majore la probabilité que la variable s'écarte de son espérance d'au moins $a$.",
      "hint2": "La borne fait intervenir la variance divisée par $a^2$.",
      "solution": "D'après le cours de Terminale, l'inégalité de Bienaymé-Tchebychev stipule que pour tout $a > 0$, $P(|X - E(X)| \\ge a) \\le \\frac{V(X)}{a^2}$."
    },
    {
      "id": "TS2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Application numérique de Bienaymé-Tchebychev",
      "skill": "Calculer une borne de probabilité",
      "statement": "Soit $X$ d'espérance $\\mu = 50$ et de variance $V(X) = 16$. Majorer $P(|X - 50| \\ge 8)$.",
      "options": [
        "$P(|X - 50| \\ge 8) \\le 0{,}25$",
        "$P(|X - 50| \\ge 8) \\le 0{,}50$",
        "$P(|X - 50| \\ge 8) \\le 0{,}125$",
        "$P(|X - 50| \\ge 8) \\le 0{,}04$"
      ],
      "correctIndex": 0,
      "answer": "$P(|X - 50| \\ge 8) \\le 0{,}25$",
      "hint1": "Applique avec $a = 8$ et $V(X) = 16$.",
      "hint2": "Calcule $\\frac{V(X)}{a^2} = \\frac{16}{8^2}$.",
      "solution": "$P(|X - 50| \\ge 8) \\le \\frac{V(X)}{8^2} = \\frac{16}{64} = \\frac{1}{4} = 0{,}25$."
    },
    {
      "id": "TS2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Moyenne empirique et variance",
      "skill": "Calculer l'espérance et la variance de M_n = S_n / n",
      "statement": "Soit $X_1, \\dots, X_n$ des variables indépendantes et de même loi d'espérance $\\mu$ et de variance $\\sigma^2$. Que valent l'espérance et la variance de la moyenne $M_n = \\frac{1}{n}\\sum X_i$ ?",
      "options": [
        "$E(M_n) = \\mu$ et $V(M_n) = \\frac{\\sigma^2}{n}$",
        "$E(M_n) = n\\mu$ et $V(M_n) = \\sigma^2$",
        "$E(M_n) = \\mu$ et $V(M_n) = \\frac{\\sigma^2}{n^2}$",
        "$E(M_n) = \\frac{\\mu}{n}$ et $V(M_n) = \\frac{\\sigma^2}{n}$"
      ],
      "correctIndex": 0,
      "answer": "$E(M_n) = \\mu$ et $V(M_n) = \\frac{\\sigma^2}{n}$",
      "hint1": "Par linéarité de l'espérance, $E(M_n) = \\frac{1}{n}\\left(E(X_1) + \\dots + E(X_n)\\right)$.",
      "hint2": "Par indépendance, $V(X_1 + \\dots + X_n) = V(X_1) + \\dots + V(X_n)$ ; et $V(aY) = a^2 V(Y)$ avec ici $a = \\frac{1}{n}$.",
      "solution": "Par linéarité de l'espérance, $E(M_n) = \\mu$. Par indépendance des $X_i$, $V(M_n) = \\frac{1}{n^2} \\sum V(X_i) = \\frac{n\\sigma^2}{n^2} = \\frac{\\sigma^2}{n}$."
    },
    {
      "id": "TS2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Inégalité de concentration et loi des grands nombres",
      "skill": "Déterminer la taille d'échantillon garantissant une précision",
      "statement": "On estime une proportion $p$ par une fréquence empirique $F_n$. On sait que $V(F_n) = \\frac{p(1-p)}{n} \\le \\frac{1}{4n}$. À partir de quelle taille $n$ l'inégalité de concentration permet-elle d'assurer que $P(|F_n - p| \\ge 0{,}05) \\le 0{,}01$ ?",
      "options": [
        "$n = 10\\,000$",
        "$n = 1\\,000$",
        "$n = 4\\,000$",
        "$n = 2\\,500$"
      ],
      "correctIndex": 0,
      "answer": "$n = 10\\,000$",
      "hint1": "Inégalité de concentration : $P(|F_n - p| \\ge \\epsilon) \\le \\frac{1}{4n\\epsilon^2}$.",
      "hint2": "Avec $\\epsilon = 0{,}05$ : $4n(0{,}05)^2 = 0{,}01n$, donc la majoration vaut $\\frac{1}{0{,}01n} = \\frac{100}{n}$. Résous $\\frac{100}{n} \\le 0{,}01$.",
      "solution": "$P(|F_n - p| \\ge 0{,}05) \\le \\frac{1}{4n(0{,}05)^2} = \\frac{1}{4n(0{,}0025)} = \\frac{1}{0{,}01 n} = \\frac{100}{n}$. On veut $\\frac{100}{n} \\le 0{,}01 \\iff n \\ge \\frac{100}{0{,}01} = 10\\,000$. Cette taille est **suffisante**, mais ce n'est pas la plus petite possible : la majoration est pessimiste. Pour $p = 0{,}5$, le calcul exact avec la loi binomiale donne déjà $P(|F_n - p| \\ge 0{,}05) \\le 0{,}01$ pour tout $n \\ge 681$, soit près de $15$ fois moins."
    },
    {
      "id": "TS2-5",
      "tier": 2,
      "type": "mcq",
      "title": "Position moyenne d'une marche aléatoire",
      "skill": "Modéliser une marche aléatoire à l'aide d'une loi binomiale",
      "statement": "Un pion part de $0$ sur une droite graduée. À chaque étape, il avance de $1$ avec la probabilité $0{,}7$ et recule de $1$ sinon, indépendamment des étapes précédentes. On note $X$ sa position après $50$ étapes. Que vaut $E(X)$ ?",
      "options": [
        "$20$",
        "$35$",
        "$-20$",
        "$0$"
      ],
      "correctIndex": 0,
      "answer": "$20$",
      "hint1": "Si $S$ est le nombre de pas en avant, alors $S \\sim \\mathcal{B}(50 ; 0{,}7)$ et le pion fait $50 - S$ pas en arrière.",
      "hint2": "La position vaut $X = S - (50 - S) = 2S - 50$ ; utilise $E(S) = np$ et la linéarité de l'espérance.",
      "solution": "Le nombre $S$ de pas en avant suit la loi $\\mathcal{B}(50 ; 0{,}7)$, donc $E(S) = 50 \\times 0{,}7 = 35$. La position est $X = S - (50 - S) = 2S - 50$, d'où $E(X) = 2 \\times 35 - 50 = 20$. (La valeur $35$ est l'espérance du nombre de pas en avant, pas celle de la position.)"
    },
    {
      "id": "TS2-6",
      "tier": 3,
      "type": "mcq",
      "title": "Lire un algorithme de calcul d'écart",
      "skill": "Interpréter un programme qui calcule P(|S_n - pn| > √n)",
      "statement": "On considère la fonction Python suivante, où `comb(n, k)` renvoie $\\binom{n}{k}$.\n```python\nfrom math import comb, sqrt\n\ndef proba_ecart(n, p):\n    total = 0\n    for k in range(n + 1):\n        if abs(k - n * p) > sqrt(n):\n            total = total + comb(n, k) * p**k * (1 - p)**(n - k)\n    return total\n```\nSi $S \\sim \\mathcal{B}(400 ; 0{,}5)$, `proba_ecart(400, 0.5)` renvoie la probabilité de quel événement ?",
      "options": [
        "$S \\le 179$ ou $S \\ge 221$",
        "$S \\le 180$ ou $S \\ge 220$",
        "$S \\le 199$ ou $S \\ge 201$",
        "$180 \\le S \\le 220$"
      ],
      "correctIndex": 0,
      "answer": "$S \\le 179$ ou $S \\ge 221$",
      "hint1": "La boucle additionne les probabilités $P(S = k)$ des entiers $k$ qui vérifient $|k - np| > \\sqrt{n}$.",
      "hint2": "Ici $np = 200$ et $\\sqrt{400} = 20$ : la condition est $|k - 200| > 20$, avec une inégalité stricte.",
      "solution": "Avec $n = 400$ et $p = 0{,}5$ : $np = 200$ et $\\sqrt{n} = 20$. La fonction additionne $P(S = k)$ pour les entiers $k$ tels que $|k - 200| > 20$, c'est-à-dire $k < 180$ ou $k > 220$, soit $k \\le 179$ ou $k \\ge 221$. Elle renvoie donc $P(|S - 200| > 20) = P(S \\le 179 \\text{ ou } S \\ge 221)$, environ $0{,}04$, alors que l'inégalité de Bienaymé-Tchebychev majore seulement cette probabilité par $\\frac{400 \\times 0{,}5 \\times 0{,}5}{20^2} = \\frac{1}{4}$."
    }
  ],
  "TX1": [
    {
      "id": "TX1-1",
      "tier": 1,
      "type": "mcq",
      "title": "Conjugué et partie réelle",
      "skill": "Manipuler la forme algébrique d'un nombre complexe",
      "statement": "Soit $z = 3 - 4i$. Que vaut le produit $z \\bar{z}$ ?",
      "options": [
        "$25$",
        "$-7$",
        "$7$",
        "$25 - 24i$"
      ],
      "correctIndex": 0,
      "answer": "$25$",
      "hint1": "$z \\bar{z} = a^2 + b^2$ avec $a=3$ et $b=-4$.",
      "hint2": "Calcule $3^2 + (-4)^2$.",
      "solution": "$z \\bar{z} = (3 - 4i)(3 + 4i) = 3^2 - (4i)^2 = 9 - (-16) = 25$."
    },
    {
      "id": "TX1-2",
      "tier": 2,
      "type": "mcq",
      "title": "Forme algébrique d'un quotient",
      "skill": "Écrire un quotient complexe sous forme algébrique",
      "statement": "Écrire sous forme algébrique le quotient $Z = \\frac{2 + 3i}{1 - i}$.",
      "options": [
        "$-\\frac{1}{2} + \\frac{5}{2}i$",
        "$\\frac{5}{2} + \\frac{1}{2}i$",
        "$2 - 3i$",
        "$-1 + 5i$"
      ],
      "correctIndex": 0,
      "answer": "$-\\frac{1}{2} + \\frac{5}{2}i$",
      "hint1": "Multiplie numérateur et dénominateur par le conjugué du dénominateur : $(1 + i)$.",
      "hint2": "$(2 + 3i)(1 + i) = 2 + 2i + 3i - 3 = -1 + 5i$. Dénominateur : $1^2 + (-1)^2 = 2$.",
      "solution": "$Z = \\frac{(2 + 3i)(1 + i)}{(1 - i)(1 + i)} = \\frac{2 + 2i + 3i - 3}{2} = \\frac{-1 + 5i}{2} = -\\frac{1}{2} + \\frac{5}{2}i$."
    },
    {
      "id": "TX1-3",
      "tier": 3,
      "type": "mcq",
      "title": "Équation du second degré dans C",
      "skill": "Résoudre une équation à coefficients réels de discriminant négatif",
      "statement": "Résoudre dans $\\mathbb{C}$ l'équation $z^2 - 4z + 13 = 0$.",
      "options": [
        "$S = \\{2 - 3i ; 2 + 3i\\}$",
        "$S = \\{-2 - 3i ; -2 + 3i\\}$",
        "$S = \\{4 - 6i ; 4 + 6i\\}$",
        "$S = \\{2 - 9i ; 2 + 9i\\}$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\{2 - 3i ; 2 + 3i\\}$",
      "hint1": "$\\Delta = (-4)^2 - 4(1)(13) = 16 - 52 = -36 = (6i)^2$.",
      "hint2": "Lorsque $\\Delta < 0$, les racines sont $z = \\frac{-b \\pm i\\sqrt{-\\Delta}}{2a}$, ici avec $\\sqrt{-\\Delta} = 6$.",
      "solution": "$\\Delta = 16 - 52 = -36 < 0$. Deux racines complexes conjuguées : $z = \\frac{4 \\pm 6i}{2} = 2 \\pm 3i$."
    },
    {
      "id": "TX1-4",
      "tier": 4,
      "type": "mcq",
      "title": "Ensemble de points dans le plan complexe",
      "skill": "Caractériser géométriquement |z - zA| = |z - zB|",
      "statement": "Quel est l'ensemble des points $M$ d'affixe $z$ tels que $|z - 2 + i| = |z - 4 - 3i|$ ?",
      "options": [
        "La médiatrice du segment $[AB]$ avec $A(2 ; -1)$ et $B(4 ; 3)$",
        "Le cercle de diamètre $[AB]$",
        "La droite $(AB)$",
        "Le cercle de centre $A$ et de rayon 4"
      ],
      "correctIndex": 0,
      "answer": "La médiatrice du segment $[AB]$ avec $A(2 ; -1)$ et $B(4 ; 3)$",
      "hint1": "$|z - z_A| = AM$ et $|z - z_B| = BM$.",
      "hint2": "$AM = BM$ caractérise l'ensemble des points équidistants de $A$ et $B$.",
      "solution": "Posons $z_A = 2 - i$ et $z_B = 4 + 3i$. L'égalité s'écrit $|z - z_A| = |z - z_B| \\iff AM = BM$. C'est la médiatrice du segment $[AB]$."
    },
    {
      "id": "TX1-5",
      "tier": 1,
      "type": "mcq",
      "title": "Affixe d'un vecteur",
      "skill": "Associer un point ou un vecteur du plan complexe à son affixe",
      "statement": "Dans le plan complexe, les points $A$ et $B$ sont les images des complexes $z_A = 1 - 2i$ et $z_B = 4 + 2i$. Quelle est l'affixe du vecteur $\\overrightarrow{AB}$ ?",
      "options": [
        "$3 + 4i$",
        "$-3 - 4i$",
        "$5$",
        "$3 - 4i$"
      ],
      "correctIndex": 0,
      "answer": "$3 + 4i$",
      "hint1": "Le vecteur $\\overrightarrow{AB}$ a pour affixe $z_B - z_A$ (extrémité moins origine).",
      "hint2": "Les parties réelles donnent $4 - 1$ ; fais de même avec les parties imaginaires $2$ et $-2$.",
      "solution": "$z_{\\overrightarrow{AB}} = z_B - z_A = (4 + 2i) - (1 - 2i) = 3 + 4i$. On retrouve les coordonnées $(3 ; 4)$ du vecteur $\\overrightarrow{AB}$, et $AB = |3 + 4i| = \\sqrt{9 + 16} = 5$."
    }
  ],
  "TX2": [
    {
      "id": "TX2-1",
      "tier": 1,
      "type": "mcq",
      "title": "Module d'un nombre complexe",
      "skill": "Calculer |z| = sqrt(a^2 + b^2)",
      "statement": "Quel est le module de $z = 1 - i\\sqrt{3}$ ?",
      "options": [
        "$2$",
        "$4$",
        "$\\sqrt{2}$",
        "$1 + \\sqrt{3}$"
      ],
      "correctIndex": 0,
      "answer": "$2$",
      "hint1": "$|z| = \\sqrt{a^2 + b^2}$.",
      "hint2": "Ici $a = 1$ et $b = -\\sqrt{3}$, avec $(-\\sqrt{3})^2 = 3$.",
      "solution": "$|z| = \\sqrt{1^2 + (-\\sqrt{3})^2} = \\sqrt{1 + 3} = 2$."
    },
    {
      "id": "TX2-2",
      "tier": 2,
      "type": "mcq",
      "title": "Forme trigonométrique et exponentielle",
      "skill": "Passer de la forme algébrique à la forme exponentielle",
      "statement": "Quelle est la forme exponentielle de $z = -2 + 2i$ ?",
      "options": [
        "$2\\sqrt{2} e^{i \\frac{3\\pi}{4}}$",
        "$2\\sqrt{2} e^{i \\frac{\\pi}{4}}$",
        "$4 e^{i \\frac{3\\pi}{4}}$",
        "$2 e^{-i \\frac{\\pi}{4}}$"
      ],
      "correctIndex": 0,
      "answer": "$2\\sqrt{2} e^{i \\frac{3\\pi}{4}}$",
      "hint1": "$|z| = \\sqrt{(-2)^2 + 2^2} = \\sqrt{8} = 2\\sqrt{2}$.",
      "hint2": "Cherche $\\theta$ tel que $\\cos(\\theta) = \\frac{-2}{2\\sqrt{2}} = -\\frac{\\sqrt{2}}{2}$ et $\\sin(\\theta) = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.",
      "solution": "$|z| = 2\\sqrt{2}$. $\\cos(\\theta) = -\\frac{\\sqrt{2}}{2}$ et $\\sin(\\theta) = \\frac{\\sqrt{2}}{2}$, donc $\\theta = \\frac{3\\pi}{4}$. D'où $z = 2\\sqrt{2}e^{i 3\\pi/4}$."
    },
    {
      "id": "TX2-3",
      "tier": 3,
      "type": "mcq",
      "title": "Formule de Moivre et puissances",
      "skill": "Calculer z^n avec la forme exponentielle",
      "statement": "Que vaut le complexe $(1 + i)^{12}$ ?",
      "options": [
        "$-64$",
        "$64$",
        "$64i$",
        "$-64i$"
      ],
      "correctIndex": 0,
      "answer": "$-64$",
      "hint1": "$1 + i = \\sqrt{2} e^{i \\pi/4}$.",
      "hint2": "Par la formule de Moivre, $(1+i)^{12} = (\\sqrt{2})^{12} e^{i\\,12\\pi/4}$. Simplifie le module et l'argument séparément.",
      "solution": "$1 + i = \\sqrt{2} e^{i\\pi/4}$. D'où $(1+i)^{12} = (\\sqrt{2})^{12} e^{i 3\\pi} = 2^6 (-1) = -64$."
    },
    {
      "id": "TX2-4",
      "tier": 4,
      "type": "mcq",
      "title": "Formules d'Euler et linéarisation",
      "skill": "Linéariser cos^3(x) avec les formules d'Euler",
      "statement": "Quelle est la linéarisation exacte de $\\cos^3(x)$ ?",
      "options": [
        "$\\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$",
        "$\\frac{1}{2}\\cos(3x) + \\frac{1}{2}\\cos(x)$",
        "$\\frac{1}{8}\\cos(3x) + \\frac{3}{8}\\cos(x)$",
        "$\\cos(3x) - 3\\cos(x)$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$",
      "hint1": "$\\cos(x) = \\frac{e^{ix} + e^{-ix}}{2}$. Développe au cube.",
      "hint2": "$\\cos^3(x) = \\frac{1}{8}(e^{3ix} + 3e^{ix} + 3e^{-ix} + e^{-3ix})$. Regroupe $e^{3ix} + e^{-3ix}$ et $e^{ix} + e^{-ix}$ grâce aux formules d'Euler.",
      "solution": "$\\cos^3(x) = \\left(\\frac{e^{ix}+e^{-ix}}{2}\\right)^3 = \\frac{e^{3ix}+3e^{ix}+3e^{-ix}+e^{-3ix}}{8} = \\frac{2\\cos(3x)+6\\cos(x)}{8} = \\frac{1}{4}\\cos(3x) + \\frac{3}{4}\\cos(x)$."
    }
  ],
  "TX3": [
    {
      "id": "TX3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Calcul de congruence",
      "skill": "Manipuler les congruences modulo n",
      "statement": "Quel est le reste de la division euclidienne de $3^{100}$ par $7$ ?",
      "options": [
        "$4$",
        "$2$",
        "$1$",
        "$6$"
      ],
      "correctIndex": 0,
      "answer": "$4$",
      "hint1": "Calcule les premières puissances de 3 modulo 7 : $3^1 \\equiv 3$, $3^2 \\equiv 2$, $3^3 \\equiv 6 \\equiv -1$, $3^6 \\equiv 1$.",
      "hint2": "$100 = 6 \\times 16 + 4$, donc $3^{100} = (3^6)^{16} \\times 3^4$. Il reste à réduire $3^4 = 81$ modulo 7.",
      "solution": "L'ordre de 3 modulo 7 est 6 car $3^6 = 729 = 7 \\times 104 + 1 \\equiv 1 [7]$. Comme $100 = 6 \\times 16 + 4$, on a $3^{100} \\equiv 3^4 = 81 \\equiv 4 [7]$."
    },
    {
      "id": "TX3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Carrés successifs modulo 17",
      "skill": "Calculer une puissance modulo n par carrés successifs",
      "statement": "Quel est le reste de la division euclidienne de $5^{16}$ par 17 ?",
      "options": [
        "$1$",
        "$5$",
        "$16$",
        "$0$"
      ],
      "correctIndex": 0,
      "answer": "$1$",
      "hint1": "Comme $16 = 2^4$, élève $5$ au carré quatre fois de suite en réduisant modulo 17 à chaque étape.",
      "hint2": "$5^2 = 25 \\equiv 8 \\pmod{17}$ et $5^4 \\equiv 8^2 = 64 \\equiv 13 \\pmod{17}$. Continue ainsi.",
      "solution": "Modulo 17 : $5^2 = 25 \\equiv 8$, $5^4 \\equiv 8^2 = 64 \\equiv 13$, $5^8 \\equiv 13^2 = 169 \\equiv 16$ et $5^{16} \\equiv 16^2 = 256 \\equiv 1$. Le reste est donc $1$. Renvoi : au chapitre TX4, le petit théorème de Fermat donnera ce résultat sans calcul, car 17 est premier et ne divise pas 5."
    },
    {
      "id": "TX3-3",
      "tier": 3,
      "type": "mcq",
      "title": "Résolution d'équation modulaire",
      "skill": "Résoudre ax = b [n]",
      "statement": "Résoudre dans $\\mathbb{Z}$ : $3x \\equiv 5 \\pmod{7}$.",
      "options": [
        "$x \\equiv 4 \\pmod{7}$",
        "$x \\equiv 2 \\pmod{7}$",
        "$x \\equiv 5 \\pmod{7}$",
        "$x \\equiv 1 \\pmod{7}$"
      ],
      "correctIndex": 0,
      "answer": "$x \\equiv 4 \\pmod{7}$",
      "hint1": "Multiplie par l'inverse de 3 modulo 7. Remarque que $3 \\times 5 = 15 \\equiv 1 [7]$.",
      "hint2": "Multiplie les deux membres par 5 : $15x \\equiv 25 \\pmod{7}$, puis réduis $15$ et $25$ modulo 7.",
      "solution": "Comme $3 \\times 5 = 15 \\equiv 1 [7]$, 5 est l'inverse de 3 modulo 7. On multiplie par 5 : $x \\equiv 5 \\times 5 = 25 \\equiv 4 [7]$."
    },
    {
      "id": "TX3-4",
      "tier": 4,
      "type": "mcq",
      "title": "Critère de divisibilité par congruence",
      "skill": "Démontrer une propriété de divisibilité pour tout n",
      "statement": "Pour tout entier $n \\ge 0$, le nombre $A_n = 4^{2n} - 1$ est toujours divisible par :",
      "options": [
        "$15$",
        "$7$",
        "$9$",
        "$17$"
      ],
      "correctIndex": 0,
      "answer": "$15$",
      "hint1": "$4^{2n} = (4^2)^n = 16^n$.",
      "hint2": "Comme $16 \\equiv 1 \\pmod{15}$, que vaut $16^n \\pmod{15}$ ?",
      "solution": "$4^{2n} = 16^n$. Comme $16 \\equiv 1 [15]$, $16^n \\equiv 1^n = 1 [15]$. Ainsi $4^{2n} - 1 \\equiv 1 - 1 = 0 [15]$, donc divisible par 15."
    }
  ],
  "TX4": [
    {
      "id": "TX4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Théorème de Bézout",
      "skill": "Caractériser des entiers premiers entre eux",
      "statement": "Deux entiers relatifs non nuls $a$ et $b$ sont premiers entre eux si et seulement si :",
      "options": [
        "Il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$",
        "Il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 0$",
        "$a$ et $b$ sont tous les deux des nombres premiers",
        "$a$ ne divise pas $b$"
      ],
      "correctIndex": 0,
      "answer": "Il existe $(u, v) \\in \\mathbb{Z}^2$ tel que $au + bv = 1$",
      "hint1": "« Premiers entre eux » signifie que $\\text{PGCD}(a, b) = 1$.",
      "hint2": "Le théorème de Bézout caractérise cette situation par l'existence d'une combinaison linéaire $au + bv$ particulière, à coefficients entiers.",
      "solution": "D'après le théorème de Bézout, $a$ et $b$ sont premiers entre eux si et seulement s'il existe des entiers relatifs $u$ et $v$ tels que $au + bv = 1$."
    },
    {
      "id": "TX4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Algorithme d'Euclide et coefficients de Bézout",
      "skill": "Trouver des coefficients de Bézout",
      "statement": "Un couple $(u, v)$ d'entiers vérifiant $31u + 13v = 1$ est :",
      "options": [
        "$(-5 ; 12)$",
        "$(5 ; -12)$",
        "$(1 ; -2)$",
        "$(3 ; -7)$"
      ],
      "correctIndex": 0,
      "answer": "$(-5 ; 12)$",
      "hint1": "Applique l'algorithme d'Euclide à $31$ et $13$, en commençant par $31 = 2 \\times 13 + 5$, jusqu'à obtenir le reste $1$, puis remonte les calculs.",
      "hint2": "Les divisions suivantes sont $13 = 2 \\times 5 + 3$, $5 = 1 \\times 3 + 2$ et $3 = 1 \\times 2 + 1$. Pars de $1 = 3 - 2$ et remplace d'abord $2$ par $5 - 3$.",
      "solution": "Algorithme d'Euclide : $31 = 2 \\times 13 + 5$ ; $13 = 2 \\times 5 + 3$ ; $5 = 1 \\times 3 + 2$ ; $3 = 1 \\times 2 + 1$. En remontant : $1 = 3 - 2 = 3 - (5 - 3) = 2 \\times 3 - 5 = 2(13 - 2 \\times 5) - 5 = 2 \\times 13 - 5 \\times 5 = 2 \\times 13 - 5(31 - 2 \\times 13) = 12 \\times 13 - 5 \\times 31$. Donc $31 \\times (-5) + 13 \\times 12 = -155 + 156 = 1$ : le couple est $(u ; v) = (-5 ; 12)$."
    },
    {
      "id": "TX4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Lemme de Gauss",
      "skill": "Appliquer le théorème de Gauss",
      "statement": "Quels sont les couples d'entiers relatifs $(x ; y)$ tels que $7(x - 3) = 4(y - 2)$ ? (Dans chaque proposition, $k$ décrit $\\mathbb{Z}$.)",
      "options": [
        "$(x ; y) = (3 + 4k ; 2 + 7k)$",
        "$(x ; y) = (3 + 7k ; 2 + 4k)$",
        "$(x ; y) = (4k ; 7k)$",
        "$(x ; y) = (3 + 28k ; 2 + 28k)$"
      ],
      "correctIndex": 0,
      "answer": "$(x ; y) = (3 + 4k ; 2 + 7k)$",
      "hint1": "Théorème de Gauss : si un entier divise un produit et est premier avec l'un des facteurs, il divise l'autre facteur.",
      "hint2": "$7$ divise $4(y - 2)$ et $7$ est premier avec $4$, donc $7$ divise $y - 2$ : $y = 2 + 7k$. Remplace dans l'équation pour obtenir $x$.",
      "solution": "Si $(x ; y)$ est solution, $7$ divise $4(y - 2)$ ; comme $\\mathrm{PGCD}(7 ; 4) = 1$, le théorème de Gauss donne : $7$ divise $y - 2$, donc $y = 2 + 7k$ avec $k \\in \\mathbb{Z}$. Alors $7(x - 3) = 4 \\times 7k$, d'où $x - 3 = 4k$ et $x = 3 + 4k$.\nRéciproquement, pour tout $k \\in \\mathbb{Z}$, $7(3 + 4k - 3) = 28k = 4(2 + 7k - 2)$ : ces couples sont bien solutions. Les solutions sont les couples $(3 + 4k ; 2 + 7k)$, $k \\in \\mathbb{Z}$."
    },
    {
      "id": "TX4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Résolution d'équation diophantienne",
      "skill": "Résoudre une équation ax + by = c dans Z x Z",
      "statement": "L'ensemble des solutions entières de $5x - 3y = 1$ est donné par (pour $k \\in \\mathbb{Z}$) :",
      "options": [
        "$x = 2 + 3k$ et $y = 3 + 5k$",
        "$x = 1 + 3k$ et $y = 1 + 5k$",
        "$x = 3 + 5k$ et $y = 2 + 3k$",
        "$x = 2 + 5k$ et $y = 3 + 3k$"
      ],
      "correctIndex": 0,
      "answer": "$x = 2 + 3k$ et $y = 3 + 5k$",
      "hint1": "Solution particulière : $5(2) - 3(3) = 10 - 9 = 1$, donc $(2 ; 3)$ est solution.",
      "hint2": "Par Gauss, $5(x - 2) = 3(y - 3) \\implies x - 2 = 3k$ et $y - 3 = 5k$.",
      "solution": "Une solution particulière est $(x_0, y_0) = (2, 3)$. Par différence : $5(x - 2) = 3(y - 3)$. Par le lemme de Gauss, $x - 2 = 3k$ et $y - 3 = 5k$, d'où $x = 2 + 3k, y = 3 + 5k$ ($k \\in \\mathbb{Z}$)."
    }
  ],
  "TX5": [
    {
      "id": "TX5-1",
      "tier": 1,
      "type": "mcq",
      "title": "Produit matriciel",
      "skill": "Calculer le produit de deux matrices 2x2",
      "statement": "Calculer le produit $A \\times B$ avec $A = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$ et $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$.",
      "options": [
        "$\\begin{pmatrix} 4 & 6 \\\\ 10 & 12 \\end{pmatrix}$",
        "$\\begin{pmatrix} 2 & 0 \\\\ 3 & 12 \\end{pmatrix}$",
        "$\\begin{pmatrix} 4 & 0 \\\\ 3 & 12 \\end{pmatrix}$",
        "$\\begin{pmatrix} 10 & 12 \\\\ 4 & 6 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\begin{pmatrix} 4 & 6 \\\\ 10 & 12 \\end{pmatrix}$",
      "hint1": "Le coefficient ligne $i$, colonne $j$ de $A \\times B$ s'obtient avec la ligne $i$ de $A$ et la colonne $j$ de $B$.",
      "hint2": "Par exemple, ligne 1 colonne 1 : $1 \\times 2 + 2 \\times 1 = 4$. Procède de même pour les trois autres coefficients.",
      "solution": "$c_{11} = 1(2)+2(1) = 4$, $c_{12} = 1(0)+2(3) = 6$, $c_{21} = 3(2)+4(1) = 10$, $c_{22} = 3(0)+4(3) = 12$."
    },
    {
      "id": "TX5-2",
      "tier": 2,
      "type": "mcq",
      "title": "Matrice de transition d'un graphe probabiliste",
      "skill": "Écrire la matrice de transition",
      "statement": "Un système a 2 états $A$ et $B$. De $A$, on va en $A$ avec proba 0,7 et en $B$ avec 0,3. De $B$, on va en $A$ avec 0,4 et en $B$ avec 0,6. Quelle est la matrice de transition $M$ ?",
      "options": [
        "$\\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$",
        "$\\begin{pmatrix} 0{,}7 & 0{,}4 \\\\ 0{,}3 & 0{,}6 \\end{pmatrix}$",
        "$\\begin{pmatrix} 0{,}3 & 0{,}7 \\\\ 0{,}6 & 0{,}4 \\end{pmatrix}$",
        "$\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$\\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$",
      "hint1": "Chaque ligne correspond à l'état de départ, la somme des coefficients de chaque ligne vaut 1.",
      "hint2": "La ligne 1 correspond au départ de $A$ : elle contient $P(A \\to A)$ puis $P(A \\to B)$. Même principe pour la ligne 2 depuis $B$.",
      "solution": "Les lignes représentent les probabilités de transition depuis l'état courant : ligne 1 $(0{,}7 ; 0{,}3)$ et ligne 2 $(0{,}4 ; 0{,}6)$."
    },
    {
      "id": "TX5-3",
      "tier": 3,
      "type": "mcq",
      "title": "Distribution invariante d'une chaîne de Markov",
      "skill": "Déterminer la distribution invariante : résoudre $\\pi P = \\pi$",
      "statement": "Pour la matrice de transition $P = \\begin{pmatrix} 0{,}7 & 0{,}3 \\\\ 0{,}4 & 0{,}6 \\end{pmatrix}$, quelle est la distribution invariante $\\pi = (x \\quad y)$ vérifiant $\\pi P = \\pi$ et $x + y = 1$ ?",
      "options": [
        "$\\pi = \\left(\\frac{4}{7} \\quad \\frac{3}{7}\\right)$",
        "$\\pi = (0{,}5 \\quad 0{,}5)$",
        "$\\pi = (0{,}7 \\quad 0{,}3)$",
        "$\\pi = \\left(\\frac{3}{7} \\quad \\frac{4}{7}\\right)$"
      ],
      "correctIndex": 0,
      "answer": "$\\pi = \\left(\\frac{4}{7} \\quad \\frac{3}{7}\\right)$",
      "hint1": "$0{,}7x + 0{,}4y = x \\iff 0{,}4y = 0{,}3x \\iff 3x = 4y$.",
      "hint2": "Remplace $y$ par $1 - x$ dans $3x = 4y$ et résous en $x$.",
      "solution": "$0{,}7x + 0{,}4y = x \\iff 0{,}4y = 0{,}3x \\iff y = \\frac{3}{4}x$. Avec $x + y = 1$, on obtient $x + \\frac{3}{4}x = 1 \\iff \\frac{7}{4}x = 1 \\iff x = \\frac{4}{7}$, d'où $y = \\frac{3}{7}$."
    },
    {
      "id": "TX5-4",
      "tier": 4,
      "type": "mcq",
      "title": "Puissance n-ième d'une matrice à partir de M = P D P^-1",
      "skill": "Calculer M^n à partir d'une écriture P D P^-1",
      "statement": "On admet que $M = P D P^{-1}$ avec $P = \\begin{pmatrix} 1 & 2 \\\\ 1 & -1 \\end{pmatrix}$, $D = \\begin{pmatrix} 1 & 0 \\\\ 0 & 0{,}5 \\end{pmatrix}$ et $P^{-1} = \\frac{1}{3}\\begin{pmatrix} 1 & 2 \\\\ 1 & -1 \\end{pmatrix}$. Pour tout entier naturel $n$, quelle est l'expression de $M^n$ ?",
      "options": [
        "$M^n = \\frac{1}{3}\\begin{pmatrix} 1 + 2 \\times (0{,}5)^n & 2 - 2 \\times (0{,}5)^n \\\\ 1 - (0{,}5)^n & 2 + (0{,}5)^n \\end{pmatrix}$",
        "$M^n = \\frac{1}{3}\\begin{pmatrix} 1 + 2 \\times (0{,}5)^n & 1 - (0{,}5)^n \\\\ 2 - 2 \\times (0{,}5)^n & 2 + (0{,}5)^n \\end{pmatrix}$",
        "$M^n = \\begin{pmatrix} 1 + 2 \\times (0{,}5)^n & 2 - 2 \\times (0{,}5)^n \\\\ 1 - (0{,}5)^n & 2 + (0{,}5)^n \\end{pmatrix}$",
        "$M^n = \\begin{pmatrix} 1 & 0 \\\\ 0 & (0{,}5)^n \\end{pmatrix}$"
      ],
      "correctIndex": 0,
      "answer": "$M^n = \\frac{1}{3}\\begin{pmatrix} 1 + 2 \\times (0{,}5)^n & 2 - 2 \\times (0{,}5)^n \\\\ 1 - (0{,}5)^n & 2 + (0{,}5)^n \\end{pmatrix}$",
      "hint1": "On a $M^n = P D^n P^{-1}$, et $D^n$ s'obtient en élevant chaque coefficient diagonal à la puissance $n$.",
      "hint2": "Calcule d'abord $P D^n = \\begin{pmatrix} 1 & 2 \\times (0{,}5)^n \\\\ 1 & -(0{,}5)^n \\end{pmatrix}$, puis multiplie à droite par $P^{-1}$.",
      "solution": "Les produits $P^{-1}P$ intermédiaires valent $I_2$, donc $M^n = P D^n P^{-1}$ avec $D^n = \\begin{pmatrix} 1 & 0 \\\\ 0 & (0{,}5)^n \\end{pmatrix}$. On a $P D^n = \\begin{pmatrix} 1 & 2 \\times (0{,}5)^n \\\\ 1 & -(0{,}5)^n \\end{pmatrix}$, puis, en multipliant à droite par $P^{-1}$, $M^n = \\frac{1}{3}\\begin{pmatrix} 1 + 2 \\times (0{,}5)^n & 2 - 2 \\times (0{,}5)^n \\\\ 1 - (0{,}5)^n & 2 + (0{,}5)^n \\end{pmatrix}$. Contrôle pour $n = 0$ : on retrouve $\\frac{1}{3}\\begin{pmatrix} 3 & 0 \\\\ 0 & 3 \\end{pmatrix} = I_2$."
    }
  ],
  "TA8": [
    {
      "id": "TA8-1",
      "tier": 1,
      "type": "mcq",
      "title": "Dérivée d'une puissance composée",
      "skill": "Dériver $x \\mapsto g(ax + b)$",
      "statement": "Soit $f(x) = (3x - 2)^4$ sur $\\mathbb{R}$. Que vaut $f'(x)$ ?",
      "options": [
        "$f'(x) = 12(3x - 2)^3$",
        "$f'(x) = 4(3x - 2)^3$",
        "$f'(x) = 12(3x - 2)^4$",
        "$f'(x) = 3(3x - 2)^3$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = 12(3x - 2)^3$",
      "hint1": "Écris $f = u^4$ avec $u(x) = 3x - 2$ et utilise $(u^n)' = n\\,u'\\,u^{n-1}$.",
      "hint2": "Ici $n = 4$ et $u'(x) = 3$.",
      "solution": "Avec $u(x) = 3x - 2$, $u'(x) = 3$ et $(u^4)' = 4u'u^3$ : $f'(x) = 4 \\times 3 \\times (3x - 2)^3 = 12(3x - 2)^3$."
    },
    {
      "id": "TA8-2",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée d'une exponentielle composée",
      "skill": "Dériver $e^{u}$",
      "statement": "Soit $f(x) = e^{x^2 - 5x}$ sur $\\mathbb{R}$. Que vaut $f'(x)$ ?",
      "options": [
        "$f'(x) = (2x - 5)e^{x^2 - 5x}$",
        "$f'(x) = e^{x^2 - 5x}$",
        "$f'(x) = (x^2 - 5x)e^{2x - 5}$",
        "$f'(x) = (2x - 5)e^{2x - 5}$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = (2x - 5)e^{x^2 - 5x}$",
      "hint1": "$(e^u)' = u'e^u$.",
      "hint2": "$u(x) = x^2 - 5x$ donc $u'(x) = 2x - 5$.",
      "solution": "$f = e^u$ avec $u(x) = x^2 - 5x$ et $u'(x) = 2x - 5$. Donc $f'(x) = u'(x)e^{u(x)} = (2x - 5)e^{x^2 - 5x}$."
    },
    {
      "id": "TA8-3",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée d'un logarithme composé",
      "skill": "Dériver $\\ln(u)$",
      "statement": "Soit $f(x) = \\ln(x^2 + 4)$ sur $\\mathbb{R}$. Que vaut $f'(x)$ ?",
      "options": [
        "$f'(x) = \\frac{2x}{x^2 + 4}$",
        "$f'(x) = \\frac{1}{x^2 + 4}$",
        "$f'(x) = \\frac{2x}{(x^2 + 4)^2}$",
        "$f'(x) = 2x\\ln(x^2 + 4)$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = \\frac{2x}{x^2 + 4}$",
      "hint1": "$(\\ln u)' = \\frac{u'}{u}$ lorsque $u > 0$.",
      "hint2": "Ici $u(x) = x^2 + 4 > 0$ et $u'(x) = 2x$.",
      "solution": "Pour tout réel $x$, $u(x) = x^2 + 4 > 0$ et $u'(x) = 2x$, donc $f'(x) = \\frac{u'(x)}{u(x)} = \\frac{2x}{x^2 + 4}$."
    },
    {
      "id": "TA8-4",
      "tier": 3,
      "type": "mcq",
      "title": "Calcul d'une dérivée seconde",
      "skill": "Dériver deux fois une fonction composée",
      "statement": "Soit $f(x) = e^{-2x + 1}$ sur $\\mathbb{R}$. Que vaut $f''(x)$ ?",
      "options": [
        "$f''(x) = 4e^{-2x + 1}$",
        "$f''(x) = -2e^{-2x + 1}$",
        "$f''(x) = -4e^{-2x + 1}$",
        "$f''(x) = e^{-2x + 1}$"
      ],
      "correctIndex": 0,
      "answer": "$f''(x) = 4e^{-2x + 1}$",
      "hint1": "Calcule d'abord $f'(x)$ avec $(e^u)' = u'e^u$.",
      "hint2": "$f'(x) = -2e^{-2x + 1}$ ; dérive à nouveau.",
      "solution": "$f'(x) = -2e^{-2x + 1}$, puis $f''(x) = -2 \\times (-2)e^{-2x + 1} = 4e^{-2x + 1}$."
    },
    {
      "id": "TA8-5",
      "tier": 4,
      "type": "mcq",
      "title": "Variations d'une racine composée",
      "skill": "Étudier les variations d'une composée",
      "statement": "Soit $f(x) = \\sqrt{x^2 - 6x + 10}$ sur $\\mathbb{R}$. Quel est le plus grand intervalle sur lequel $f$ est décroissante ?",
      "options": [
        "$]-\\infty ; 3]$",
        "$[3 ; +\\infty[$",
        "$]-\\infty ; -3]$",
        "$[-3 ; +\\infty[$"
      ],
      "correctIndex": 0,
      "answer": "$]-\\infty ; 3]$",
      "hint1": "$(\\sqrt{u})' = \\frac{u'}{2\\sqrt{u}}$ a le signe de $u'$.",
      "hint2": "$u(x) = x^2 - 6x + 10 = (x - 3)^2 + 1 > 0$ et $u'(x) = 2x - 6$.",
      "solution": "$u(x) = (x - 3)^2 + 1 > 0$, donc $f$ est dérivable sur $\\mathbb{R}$ et $f'(x) = \\frac{2x - 6}{2\\sqrt{x^2 - 6x + 10}} = \\frac{x - 3}{\\sqrt{x^2 - 6x + 10}}$, du signe de $x - 3$. Ainsi $f$ est décroissante sur $]-\\infty ; 3]$ et croissante sur $[3 ; +\\infty[$."
    }
  ],
  "TA9": [
    {
      "id": "TA9-1",
      "tier": 1,
      "type": "mcq",
      "title": "Dérivée de $\\cos(ax + b)$",
      "skill": "Dériver $x \\mapsto \\cos(ax + b)$",
      "statement": "Soit $f(x) = \\cos(3x - 1)$ sur $\\mathbb{R}$. Que vaut $f'(x)$ ?",
      "options": [
        "$f'(x) = -3\\sin(3x - 1)$",
        "$f'(x) = 3\\sin(3x - 1)$",
        "$f'(x) = -\\sin(3x - 1)$",
        "$f'(x) = -3\\cos(3x - 1)$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = -3\\sin(3x - 1)$",
      "hint1": "$\\cos' = -\\sin$.",
      "hint2": "$f$ est la composée de $\\cos$ et de $x \\mapsto 3x - 1$ : n'oublie pas le facteur $3$, dérivée de $3x - 1$.",
      "solution": "Avec $g = \\cos$, $g' = -\\sin$ et $a = 3$ : $f'(x) = 3 \\times (-\\sin(3x - 1)) = -3\\sin(3x - 1)$."
    },
    {
      "id": "TA9-2",
      "tier": 2,
      "type": "mcq",
      "title": "Équation $\\cos(x) = a$ sur $[0 ; 2\\pi[$",
      "skill": "Résoudre une équation trigonométrique",
      "statement": "Quel est l'ensemble des solutions dans $[0 ; 2\\pi[$ de l'équation $\\cos(x) = -\\frac{\\sqrt{2}}{2}$ ?",
      "options": [
        "$S = \\left\\{\\frac{3\\pi}{4} ; \\frac{5\\pi}{4}\\right\\}$",
        "$S = \\left\\{\\frac{\\pi}{4} ; \\frac{7\\pi}{4}\\right\\}$",
        "$S = \\left\\{\\frac{3\\pi}{4}\\right\\}$",
        "$S = \\left\\{\\frac{5\\pi}{4} ; \\frac{7\\pi}{4}\\right\\}$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\left\\{\\frac{3\\pi}{4} ; \\frac{5\\pi}{4}\\right\\}$",
      "hint1": "$\\cos\\left(\\frac{3\\pi}{4}\\right) = -\\frac{\\sqrt{2}}{2}$.",
      "hint2": "Les solutions de $\\cos(x) = \\cos(\\alpha)$ sont $\\alpha + 2k\\pi$ et $-\\alpha + 2k\\pi$.",
      "solution": "On a $\\cos\\left(\\frac{3\\pi}{4}\\right) = -\\frac{\\sqrt{2}}{2}$. Les solutions réelles sont $\\pm\\frac{3\\pi}{4} + 2k\\pi$. Dans $[0 ; 2\\pi[$ : $\\frac{3\\pi}{4}$ et $-\\frac{3\\pi}{4} + 2\\pi = \\frac{5\\pi}{4}$. ($\\frac{5\\pi}{4}$ et $\\frac{7\\pi}{4}$ sont les solutions de $\\sin(x) = -\\frac{\\sqrt{2}}{2}$.)"
    },
    {
      "id": "TA9-3",
      "tier": 2,
      "type": "mcq",
      "title": "Dérivée d'un produit",
      "skill": "Dériver $x \\mapsto x\\sin(x)$",
      "statement": "Soit $f(x) = x\\sin(x)$ sur $\\mathbb{R}$. Que vaut $f'(x)$ ?",
      "options": [
        "$f'(x) = \\sin(x) + x\\cos(x)$",
        "$f'(x) = \\cos(x)$",
        "$f'(x) = \\sin(x) - x\\cos(x)$",
        "$f'(x) = x\\cos(x)$"
      ],
      "correctIndex": 0,
      "answer": "$f'(x) = \\sin(x) + x\\cos(x)$",
      "hint1": "$(uv)' = u'v + uv'$.",
      "hint2": "$u(x) = x$, $u'(x) = 1$ ; $v(x) = \\sin(x)$, $v'(x) = \\cos(x)$.",
      "solution": "$f'(x) = 1 \\times \\sin(x) + x \\times \\cos(x) = \\sin(x) + x\\cos(x)$."
    },
    {
      "id": "TA9-4",
      "tier": 3,
      "type": "mcq",
      "title": "Pour aller plus loin : limite de référence",
      "skill": "Utiliser $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1$",
      "statement": "**Pour aller plus loin** (la limite $\\lim_{x \\to 0} \\frac{\\sin(x)}{x} = 1$ n'est pas un attendu du programme ; voir la dernière partie du cours). Que vaut $\\lim_{x \\to 0} \\frac{\\sin(6x)}{3x}$ ?",
      "options": [
        "$2$",
        "$\\frac{1}{2}$",
        "$1$",
        "$0$"
      ],
      "correctIndex": 0,
      "answer": "$2$",
      "hint1": "Fais apparaître $\\frac{\\sin(6x)}{6x}$.",
      "hint2": "$\\frac{\\sin(6x)}{3x} = 2 \\times \\frac{\\sin(6x)}{6x}$.",
      "solution": "Pour $x \\neq 0$, $\\frac{\\sin(6x)}{3x} = 2 \\times \\frac{\\sin(6x)}{6x}$. Quand $x \\to 0$, $X = 6x \\to 0$ et $\\frac{\\sin(X)}{X} \\to 1$. La limite vaut donc $2$."
    },
    {
      "id": "TA9-5",
      "tier": 4,
      "type": "mcq",
      "title": "Inéquation trigonométrique",
      "skill": "Résoudre $\\sin(x) \\ge a$ sur un intervalle",
      "statement": "Quel est l'ensemble des solutions dans $]-\\pi ; \\pi]$ de l'inéquation $\\sin(x) \\ge \\frac{1}{2}$ ?",
      "options": [
        "$S = \\left[\\frac{\\pi}{6} ; \\frac{5\\pi}{6}\\right]$",
        "$S = \\left[\\frac{\\pi}{6} ; \\pi\\right]$",
        "$S = \\left[-\\frac{\\pi}{3} ; \\frac{\\pi}{3}\\right]$",
        "$S = \\left]-\\pi ; \\frac{\\pi}{6}\\right] \\cup \\left[\\frac{5\\pi}{6} ; \\pi\\right]$"
      ],
      "correctIndex": 0,
      "answer": "$S = \\left[\\frac{\\pi}{6} ; \\frac{5\\pi}{6}\\right]$",
      "hint1": "Résous d'abord $\\sin(x) = \\frac{1}{2}$ dans $]-\\pi ; \\pi]$.",
      "hint2": "Les points du cercle d'ordonnée supérieure ou égale à $\\frac{1}{2}$ forment un arc « en haut » du cercle.",
      "solution": "Dans $]-\\pi ; \\pi]$, $\\sin(x) = \\frac{1}{2}$ pour $x = \\frac{\\pi}{6}$ et $x = \\frac{5\\pi}{6}$. Les points d'ordonnée au moins $\\frac{1}{2}$ sont sur l'arc qui joint ces deux points en passant par le point associé à $\\frac{\\pi}{2}$ : $S = \\left[\\frac{\\pi}{6} ; \\frac{5\\pi}{6}\\right]$. ($\\left[-\\frac{\\pi}{3} ; \\frac{\\pi}{3}\\right]$ est l'ensemble des solutions de $\\cos(x) \\ge \\frac{1}{2}$.)"
    }
  ],
  "TS3": [
    {
      "id": "TS3-1",
      "tier": 1,
      "type": "mcq",
      "title": "Codes à chiffres",
      "skill": "Dénombrer des $k$-uplets",
      "statement": "Un digicode demande un code de $4$ chiffres, chaque chiffre allant de $0$ à $9$ (les répétitions sont permises). Combien de codes différents existe-t-il ?",
      "options": [
        "$10\\,000$",
        "$5\\,040$",
        "$210$",
        "$40$"
      ],
      "correctIndex": 0,
      "answer": "$10\\,000$",
      "hint1": "L'ordre des chiffres compte et un chiffre peut être répété.",
      "hint2": "Il y a $10$ choix pour chacune des $4$ positions.",
      "solution": "Un code est un $4$-uplet de l'ensemble $\\{0 ; 1 ; \\dots ; 9\\}$ qui a $10$ éléments : il y a $10^4 = 10\\,000$ codes. ($5\\,040 = 10 \\times 9 \\times 8 \\times 7$ correspondrait à des chiffres distincts et $210 = \\binom{10}{4}$ à des choix sans ordre.)"
    },
    {
      "id": "TS3-2",
      "tier": 2,
      "type": "mcq",
      "title": "Podium d'une course",
      "skill": "Reconnaître un arrangement",
      "statement": "Une course oppose $12$ coureurs. Combien de podiums (premier, deuxième, troisième, sans ex æquo) sont possibles ?",
      "options": [
        "$1\\,320$",
        "$220$",
        "$1\\,728$",
        "$36$"
      ],
      "correctIndex": 0,
      "answer": "$1\\,320$",
      "hint1": "L'ordre compte (or, argent, bronze) et un coureur ne peut occuper deux places.",
      "hint2": "Il y a $12$ choix pour le premier, $11$ pour le deuxième, $10$ pour le troisième.",
      "solution": "Un podium est un arrangement de $3$ coureurs parmi $12$ : $\\frac{12!}{9!} = 12 \\times 11 \\times 10 = 1\\,320$. Le nombre $\\binom{12}{3} = 220$ compte les groupes de $3$ coureurs sans tenir compte de l'ordre."
    },
    {
      "id": "TS3-3",
      "tier": 2,
      "type": "mcq",
      "title": "Triangle de Pascal",
      "skill": "Utiliser la relation de Pascal",
      "statement": "On sait que $\\binom{9}{3} = 84$ et $\\binom{9}{4} = 126$. Que vaut $\\binom{10}{4}$ ?",
      "options": [
        "$210$",
        "$42$",
        "$252$",
        "$10\\,584$"
      ],
      "correctIndex": 0,
      "answer": "$210$",
      "hint1": "La relation de Pascal s'écrit $\\binom{n-1}{k-1} + \\binom{n-1}{k} = \\binom{n}{k}$.",
      "hint2": "Prends $n = 10$ et $k = 4$.",
      "solution": "D'après la relation de Pascal, $\\binom{10}{4} = \\binom{9}{3} + \\binom{9}{4} = 84 + 126 = 210$. On peut vérifier : $\\frac{10 \\times 9 \\times 8 \\times 7}{4 \\times 3 \\times 2 \\times 1} = \\frac{5\\,040}{24} = 210$."
    },
    {
      "id": "TS3-4",
      "tier": 3,
      "type": "mcq",
      "title": "Comité avec au moins une femme",
      "skill": "Dénombrer par passage au complémentaire",
      "statement": "Une entreprise compte $6$ femmes et $8$ hommes. On forme un comité de $3$ personnes. Combien de comités comportent au moins une femme ?",
      "options": [
        "$308$",
        "$364$",
        "$56$",
        "$168$"
      ],
      "correctIndex": 0,
      "answer": "$308$",
      "hint1": "Le contraire de « au moins une femme » est « aucune femme ».",
      "hint2": "Calcule $\\binom{14}{3}$ puis retire $\\binom{8}{3}$.",
      "solution": "Il y a $\\binom{14}{3} = \\frac{14 \\times 13 \\times 12}{6} = 364$ comités au total, dont $\\binom{8}{3} = 56$ sans aucune femme. Il y a donc $364 - 56 = 308$ comités comportant au moins une femme."
    },
    {
      "id": "TS3-5",
      "tier": 4,
      "type": "mcq",
      "title": "Probabilité d'une main",
      "skill": "Calculer une probabilité par dénombrement",
      "statement": "On tire simultanément $2$ cartes d'un jeu de $32$ cartes contenant $4$ as. Quelle est la probabilité d'obtenir deux as ?",
      "options": [
        "$\\frac{3}{248}$",
        "$\\frac{1}{64}$",
        "$\\frac{1}{8}$",
        "$\\frac{6}{31}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{3}{248}$",
      "hint1": "Les mains de $2$ cartes sont équiprobables : il y en a $\\binom{32}{2}$.",
      "hint2": "Les mains favorables sont formées de $2$ as parmi $4$ : $\\binom{4}{2} = 6$.",
      "solution": "Il y a $\\binom{32}{2} = \\frac{32 \\times 31}{2} = 496$ mains équiprobables, dont $\\binom{4}{2} = 6$ formées de deux as. La probabilité vaut $\\frac{6}{496} = \\frac{3}{248}$. (Le résultat $\\frac{1}{64} = \\left(\\frac{4}{32}\\right)^2$ correspondrait à un tirage avec remise.)"
    }
  ],
  "TS4": [
    {
      "id": "TS4-1",
      "tier": 1,
      "type": "mcq",
      "title": "Affectation simultanée",
      "skill": "Exécuter une affectation simultanée",
      "statement": "Qu'affiche le programme Python suivant ?\n```python\na, b = 1, 1\nfor k in range(5):\n    a, b = b, a + b\nprint(a)\n```",
      "options": [
        "$8$",
        "$5$",
        "$13$",
        "$32$"
      ],
      "correctIndex": 0,
      "answer": "$8$",
      "hint1": "Le membre de droite `b, a + b` est évalué avant les affectations.",
      "hint2": "Couples successifs : (1 ; 1), (1 ; 2), (2 ; 3)…",
      "solution": "Couples (`a` ; `b`) successifs : (1 ; 1) → (1 ; 2) → (2 ; 3) → (3 ; 5) → (5 ; 8) → (8 ; 13). Après $5$ tours, `a` vaut $8$."
    },
    {
      "id": "TS4-2",
      "tier": 2,
      "type": "mcq",
      "title": "Seuil et limite",
      "skill": "Déterminer un rang à partir duquel une suite approche sa limite",
      "statement": "La suite définie par $u_0 = 2$ et $u_{n+1} = 0{,}5u_n + 5$ converge vers $10$. Qu'affiche le programme suivant ?\n```python\nu = 2\nn = 0\nwhile abs(u - 10) > 0.01:\n    u = 0.5 * u + 5\n    n = n + 1\nprint(n)\n```",
      "options": [
        "$10$",
        "$9$",
        "$11$",
        "$800$"
      ],
      "correctIndex": 0,
      "answer": "$10$",
      "hint1": "Note $\\ell$ la valeur fixe de la relation ($\\ell = 0{,}5\\ell + 5$) : la suite $(u_n - \\ell)$ est géométrique de raison $0{,}5$ et de premier terme $u_0 - \\ell = -8$.",
      "hint2": "Cherche le premier $n$ tel que $8 \\times 0{,}5^n \\le 0{,}01$, c'est-à-dire $2^n \\ge 800$.",
      "solution": "$|u_n - 10| = 8 \\times 0{,}5^n = \\frac{8}{2^n}$. On veut $2^n \\ge 800$ : $2^9 = 512 < 800$ et $2^{10} = 1024 \\ge 800$. Le programme affiche $10$."
    },
    {
      "id": "TS4-3",
      "tier": 3,
      "type": "mcq",
      "title": "Dichotomie",
      "skill": "Exécuter un algorithme de dichotomie",
      "statement": "Qu'affiche le programme suivant, qui encadre $\\sqrt{3}$ ?\n```python\ndef f(x):\n    return x ** 2 - 3\n\na = 1\nb = 2\nfor k in range(3):\n    m = (a + b) / 2\n    if f(a) * f(m) <= 0:\n        b = m\n    else:\n        a = m\nprint(a, b)\n```",
      "options": [
        "« 1.625 1.75 »",
        "« 1.5 1.75 »",
        "« 1.75 1.875 »",
        "« 1.6875 1.75 »"
      ],
      "correctIndex": 0,
      "answer": "« 1.625 1.75 »",
      "hint1": "Le test `f(a) * f(m) <= 0` signifie que $\\sqrt{3}$ est dans $[a ; m]$.",
      "hint2": "Premier milieu : $1{,}5$, et $f(1{,}5) = -0{,}75 < 0$.",
      "solution": "Étape 1 : $m = 1{,}5$, $f(1{,}5) = -0{,}75$ est du signe de $f(1) = -2$ : $a = 1{,}5$. Étape 2 : $m = 1{,}75$, $f(1{,}75) = 0{,}0625 > 0$ : $b = 1{,}75$. Étape 3 : $m = 1{,}625$, $f(1{,}625) \\approx -0{,}36 < 0$ : $a = 1{,}625$. Le programme affiche « 1.625 1.75 », donc $1{,}625 \\le \\sqrt{3} \\le 1{,}75$."
    },
    {
      "id": "TS4-4",
      "tier": 4,
      "type": "mcq",
      "title": "Monte-Carlo et intégrale",
      "skill": "Interpréter une méthode de Monte-Carlo",
      "statement": "On exécute le programme suivant.\n```python\nfrom random import random\n\ndef mc(n):\n    c = 0\n    for i in range(n):\n        x = random()\n        y = random()\n        if y <= x ** 3:\n            c = c + 1\n    return c / n\n\nprint(mc(100000))\n```\nAutour de quelle valeur le nombre affiché fluctue-t-il ?",
      "options": [
        "$\\frac{1}{4}$",
        "$\\frac{3}{4}$",
        "$\\frac{1}{3}$",
        "$\\frac{1}{2}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{1}{4}$",
      "hint1": "Le point $(x ; y)$ est choisi uniformément dans le carré $[0 ; 1]^2$, d'aire $1$.",
      "hint2": "La proportion de points sous la courbe de $x \\mapsto x^3$ est proche de l'aire sous cette courbe.",
      "solution": "La proportion $\\frac{c}{n}$ est proche de l'aire du domaine $\\{0 \\le x \\le 1, 0 \\le y \\le x^3\\}$, c'est-à-dire de $\\int_0^1 x^3\\,\\mathrm{d}x = \\left[\\frac{x^4}{4}\\right]_0^1 = \\frac{1}{4}$."
    },
    {
      "id": "TS4-5",
      "tier": 4,
      "type": "mcq",
      "title": "Précision d'une dichotomie",
      "skill": "Déterminer le nombre d'étapes d'une dichotomie",
      "statement": "On applique la méthode de dichotomie à partir de l'intervalle $[0 ; 4]$. Combien d'étapes faut-il au minimum pour obtenir un intervalle de longueur inférieure ou égale à $10^{-2}$ ?",
      "options": [
        "$9$",
        "$8$",
        "$200$",
        "$400$"
      ],
      "correctIndex": 0,
      "answer": "$9$",
      "hint1": "Après $n$ étapes, la longueur vaut $\\frac{4}{2^n}$.",
      "hint2": "On veut $2^n \\ge 400$.",
      "solution": "$\\frac{4}{2^n} \\le 0{,}01 \\iff 2^n \\ge 400$. Or $2^8 = 256 < 400 \\le 2^9 = 512$ : il faut $9$ étapes."
    },
    {
      "id": "TS4-6",
      "tier": 4,
      "type": "mcq",
      "title": "Méthode de la sécante",
      "skill": "Calculer les itérés de la méthode de la sécante",
      "statement": "On approche $\\sqrt{2}$ par la méthode de la sécante appliquée à $f(x) = x^2 - 2$, avec $x_0 = 1$, $x_1 = 2$ et, pour $n \\ge 1$, $x_{n+1} = x_n - f(x_n) \\times \\dfrac{x_n - x_{n-1}}{f(x_n) - f(x_{n-1})}$. Quelle est la valeur de $x_3$ ?",
      "options": [
        "$\\frac{7}{5}$",
        "$\\frac{4}{3}$",
        "$\\frac{3}{2}$",
        "$\\frac{17}{12}$"
      ],
      "correctIndex": 0,
      "answer": "$\\frac{7}{5}$",
      "hint1": "Calcule d'abord $x_2$ à partir de $x_0$ et $x_1$, puis applique la formule à $x_1$ et $x_2$.",
      "hint2": "$f(1) = -1$ et $f(2) = 2$, donc $x_2 = 2 - 2 \\times \\frac{1}{3}$.",
      "solution": "$f(1) = -1$ et $f(2) = 2$, donc $x_2 = 2 - 2 \\times \\dfrac{2 - 1}{2 - (-1)} = 2 - \\dfrac{2}{3} = \\dfrac{4}{3}$. Puis $f\\left(\\dfrac{4}{3}\\right) = -\\dfrac{2}{9}$, d'où $x_3 = \\dfrac{4}{3} + \\dfrac{2}{9} \\times \\dfrac{\\frac{4}{3} - 2}{-\\frac{2}{9} - 2} = \\dfrac{4}{3} + \\dfrac{2}{9} \\times \\dfrac{3}{10} = \\dfrac{4}{3} + \\dfrac{1}{15} = \\dfrac{7}{5}$."
    }
  ]
};

window.MATHS_WORKSHEETS_TALE = {
  "TA1": [
    {
      "id": "TA1-fiche_td",
      "title": "Fiche Terminale : Raisonnement par récurrence et Suites",
      "filename": "Fiche_TA1_Recurrence.md",
      "statement": `## Fiche d'entraînement TA1 : Raisonnement par récurrence

### Exercice 1 : Récurrence sur une suite (4 points)
Soit la suite $(u_n)$ définie par $u_0 = 1$ et pour tout $n \\in \\mathbb{N}$ par $u_{n+1} = \\frac{1}{2}u_n + 3$.
1. Calculer $u_1$ et $u_2$.
2. Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $u_n \\le 6$.
3. Démontrer que la suite $(u_n)$ est croissante.`,
      "solution": `### Correction Exercice 1
1. $u_1 = \\frac{1}{2}(1) + 3 = 3{,}5$. $u_2 = \\frac{1}{2}(3{,}5) + 3 = 4{,}75$.
2. Initialisation : Pour $n = 0$, $u_0 = 1 \\le 6$. Vrai.
Hérédité : Soit $k \\in \\mathbb{N}$ tel que $u_k \\le 6$.
Alors $\\frac{1}{2}u_k \\le 3 \\implies \\frac{1}{2}u_k + 3 \\le 6 \\implies u_{k+1} \\le 6$. Héréditaire.
Conclusion : Par récurrence, pour tout $n \\in \\mathbb{N}$, $u_n \\le 6$.
3. $u_{n+1} - u_n = \\frac{1}{2}u_n + 3 - u_n = 3 - \\frac{1}{2}u_n = \\frac{1}{2}(6 - u_n)$.
Comme $u_n \\le 6$, $6 - u_n \\ge 0$, donc $u_{n+1} - u_n \\ge 0$. La suite $(u_n)$ est croissante.`
    }
  ],
  "TA2": [
    {
      "id": "TA2-fiche_td",
      "title": "Fiche Terminale : Limites de suites et convergence",
      "filename": "Fiche_TA2_Limites_Suites.md",
      "statement": `## Fiche d'entraînement TA2 : Limites de suites et théorèmes de convergence

### Exercice 1 : Calculs de limites (5 points)
Déterminer la limite de chacune des suites suivantes, définies pour tout entier $n \\ge 1$ :
1. $u_n = 3n^2 - 5n + 1$
2. $v_n = \\frac{2n + 1}{n + 3}$
3. $w_n = \\frac{2 + (-1)^n}{n}$
4. $t_n = 5 \\times 0{,}8^n - 2$
5. $s_n = 3^n - 2^n$

### Exercice 2 : Théorème de comparaison (3 points)
Soit $(a_n)$ la suite définie pour tout $n \\in \\mathbb{N}$ par $a_n = n^2 + (-1)^n n$.
1. Montrer que pour tout $n \\in \\mathbb{N}$, $a_n \\ge n^2 - n$.
2. En déduire la limite de $(a_n)$.

### Exercice 3 : Convergence monotone (7 points)
Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = \\sqrt{2u_n + 3}$. On note $f$ la fonction définie sur $[0 ; +\\infty[$ par $f(x) = \\sqrt{2x + 3}$, de sorte que $u_{n+1} = f(u_n)$.
1. Calculer $u_1$ et justifier que $f$ est croissante sur $[0 ; +\\infty[$.
2. Démontrer par récurrence que pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 3$.
3. En déduire que la suite $(u_n)$ converge.
4. Déterminer sa limite $\\ell$.

### Exercice 4 : Suite auxiliaire géométrique (5 points)
Soit $(u_n)$ la suite définie par $u_0 = 2$ et, pour tout $n \\in \\mathbb{N}$, $u_{n+1} = 0{,}6\\,u_n + 4$. On pose $v_n = u_n - 10$.
1. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.
2. En déduire $u_n$ en fonction de $n$, puis la limite de $(u_n)$.
3. Montrer que $(u_n)$ est croissante.
4. Compléter la fonction Python suivante pour qu'elle renvoie le plus petit entier $n$ tel que $u_n > 9{,}9$, puis donner la valeur renvoyée.
\`\`\`python
def seuil():
    u = 2
    n = 0
    while ...:
        u = ...
        n = n + 1
    return n
\`\`\``,
      "solution": `### Correction Exercice 1
1. Forme indéterminée « $+\\infty - \\infty$ » : on factorise par le terme prépondérant. $u_n = n^2\\left(3 - \\frac{5}{n} + \\frac{1}{n^2}\\right)$ ; la parenthèse tend vers $3$ et $n^2 \\to +\\infty$, donc $\\lim u_n = +\\infty$.
2. $v_n = \\frac{n\\left(2 + \\frac{1}{n}\\right)}{n\\left(1 + \\frac{3}{n}\\right)} = \\frac{2 + \\frac{1}{n}}{1 + \\frac{3}{n}}$, donc $\\lim v_n = \\frac{2}{1} = 2$.
3. Comme $-1 \\le (-1)^n \\le 1$, on a $1 \\le 2 + (-1)^n \\le 3$, donc pour $n \\ge 1$ : $\\frac{1}{n} \\le w_n \\le \\frac{3}{n}$. Les deux suites qui encadrent tendent vers $0$ ; d'après le théorème des gendarmes, $\\lim w_n = 0$.
4. $-1 < 0{,}8 < 1$, donc $\\lim 0{,}8^n = 0$ et $\\lim t_n = 5 \\times 0 - 2 = -2$.
5. Forme indéterminée : $s_n = 3^n\\left(1 - \\left(\\frac{2}{3}\\right)^n\\right)$. Comme $-1 < \\frac{2}{3} < 1$, la parenthèse tend vers $1$ ; comme $3 > 1$, $3^n \\to +\\infty$. Donc $\\lim s_n = +\\infty$.

### Correction Exercice 2
1. $(-1)^n \\ge -1$ et $n \\ge 0$, donc $(-1)^n n \\ge -n$ et $a_n \\ge n^2 - n$.
2. $n^2 - n = n^2\\left(1 - \\frac{1}{n}\\right)$ pour $n \\ge 1$, qui tend vers $+\\infty$. D'après le théorème de comparaison, $\\lim a_n = +\\infty$.

### Correction Exercice 3
1. $u_1 = \\sqrt{2 \\times 1 + 3} = \\sqrt{5} \\approx 2{,}24$. Si $0 \\le a \\le b$, alors $0 < 2a + 3 \\le 2b + 3$ et, la fonction racine carrée étant croissante, $f(a) \\le f(b)$ : $f$ est croissante sur $[0 ; +\\infty[$.
2. Soit $\\mathcal{P}(n)$ : « $0 \\le u_n \\le u_{n+1} \\le 3$ ».
Initialisation : $u_0 = 1$ et $u_1 = \\sqrt{5}$ ; comme $5 \\le 9$, $\\sqrt{5} \\le 3$. Donc $0 \\le 1 \\le \\sqrt{5} \\le 3$ : $\\mathcal{P}(0)$ est vraie.
Hérédité : supposons $\\mathcal{P}(k)$ vraie pour un entier $k$, soit $0 \\le u_k \\le u_{k+1} \\le 3$. Comme $f$ est croissante sur $[0 ; +\\infty[$ : $f(0) \\le f(u_k) \\le f(u_{k+1}) \\le f(3)$, soit $\\sqrt{3} \\le u_{k+1} \\le u_{k+2} \\le 3$. Comme $\\sqrt{3} \\ge 0$, $\\mathcal{P}(k + 1)$ est vraie.
Conclusion : par récurrence, pour tout $n \\in \\mathbb{N}$, $0 \\le u_n \\le u_{n+1} \\le 3$.
3. La suite $(u_n)$ est croissante et majorée par $3$ ; d'après le théorème de convergence monotone, elle converge vers un réel $\\ell$, et $1 = u_0 \\le \\ell \\le 3$.
4. $f$ est continue sur $[0 ; +\\infty[$, donc en passant à la limite dans $u_{n+1} = f(u_n)$ : $\\ell = f(\\ell) = \\sqrt{2\\ell + 3}$.
Comme $\\ell \\ge 0$, cela équivaut à $\\ell^2 = 2\\ell + 3$, soit $\\ell^2 - 2\\ell - 3 = (\\ell - 3)(\\ell + 1) = 0$. Comme $\\ell \\ge 1$, $\\ell = 3$.

### Correction Exercice 4
1. $v_{n+1} = u_{n+1} - 10 = 0{,}6\\,u_n + 4 - 10 = 0{,}6\\,u_n - 6 = 0{,}6(u_n - 10) = 0{,}6\\,v_n$.
$(v_n)$ est géométrique de raison $0{,}6$ et de premier terme $v_0 = 2 - 10 = -8$.
2. $v_n = -8 \\times 0{,}6^n$, donc $u_n = v_n + 10 = 10 - 8 \\times 0{,}6^n$. Comme $-1 < 0{,}6 < 1$, $\\lim 0{,}6^n = 0$, donc $\\lim u_n = 10$.
3. $u_{n+1} - u_n = -8 \\times 0{,}6^{n+1} + 8 \\times 0{,}6^n = 8 \\times 0{,}6^n(1 - 0{,}6) = 3{,}2 \\times 0{,}6^n > 0$ : $(u_n)$ est strictement croissante.
4. La boucle continue tant que $u_n \\le 9{,}9$ : on écrit \`while u <= 9.9:\` et \`u = 0.6 * u + 4\`.
$u_8 = 10 - 8 \\times 0{,}6^8 \\approx 9{,}866 \\le 9{,}9$ et $u_9 = 10 - 8 \\times 0{,}6^9 \\approx 9{,}919 > 9{,}9$. Comme $(u_n)$ est croissante, la fonction renvoie $9$.`
    }
  ]
};

// Fusion automatique dans les registres globaux
if (!window.MATHS_COURSES) window.MATHS_COURSES = {};
if (!window.MATHS_EXERCISES) window.MATHS_EXERCISES = {};
if (!window.MATHS_WORKSHEETS) window.MATHS_WORKSHEETS = {};

Object.assign(window.MATHS_COURSES, window.MATHS_COURSES_TALE);
Object.assign(window.MATHS_EXERCISES, window.MATHS_EXERCISES_TALE);
Object.assign(window.MATHS_WORKSHEETS, window.MATHS_WORKSHEETS_TALE);

