// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generateG3(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    const f = (x, d = 6) => this._h3b_f(x, d), ft = (x) => this._h3b_ft(x, 4);
    const H2Dp = (P, O = 'O') => { const OP = O.startsWith('\\') ? O + ' ' + P : O + P; return `Rappel : pour placer l'image $${P}'$ de $${P}$ par l'homothétie de centre $${O}$ et de rapport $k$, on se place sur la droite $(${OP})$, à la distance $${OP}' = |k| \\times ${OP}$ de $${O}$ ; si $k > 0$, $${P}'$ est du même côté que $${P}$ par rapport à $${O}$, si $k < 0$, $${P}'$ est de l'autre côté.`; };
    const H2D = H2Dp('A');
    const H2E = "Rappel : dans une homothétie de rapport $k$ (ou un agrandissement / une réduction), les longueurs sont multipliées par $|k|$, les aires par $k^2$ et les volumes par $|k|^3$.";
    const longImg = () => {
      const k = this.randChoice([2, 3, 4, 5, 1.5, 2.5, 0.5, 0.25, 0.2, 0.75]); const AB = this.randChoice([2, 3, 4, 6, 8, 10, 12, 5]);
      const r = k * AB;
      return this._h3b_mk({
        title: "Longueur de l'image d'un segment",
        statement: `${this._h3b_figHomo(k)}L'homothétie de centre $O$ et de rapport $k = ${f(k)}$ transforme le triangle $ABC$ en le triangle $A'B'C'$. On sait que $AB = ${AB}\\text{ cm}$.\n**Calculer $A'B'$, en cm.**`,
        answer: this._h3b_num(r, 4),
        hint1: `Le rapport est ${k > 1 ? 'supérieur à 1 : c\'est un agrandissement' : 'compris entre 0 et 1 : c\'est une réduction'}. Par quoi les longueurs sont-elles multipliées ?`,
        hint2: H2E,
        solution: `Une homothétie de rapport $k$ multiplie les longueurs par $|k|$ :\n$$A'B' = ${f(k)} \\times ${AB} = ${f(r)}$$\nConclusion : $A'B' = ${f(r)}\\text{ cm}$ (${k > 1 ? 'agrandissement' : 'réduction'}).`,
        _v: { k: 'G3.longImg', kk: k, AB }
      });
    };
    const natureK = () => {
      const k = this.randInt(0, 7) === 0 ? -1 : this.randChoice([1, -1]) * this.randChoice([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.8, 0.9, 1.2, 1.25, 1.5, 2, 2.5, 3, 3.5, 4, 5, 10]);
      const good = k === -1 ? 'Une symétrie centrale de centre $O$' : Math.abs(k) > 1 ? 'Un agrandissement' : 'Une réduction';
      const opts = ['Un agrandissement', 'Une réduction', 'Une symétrie centrale de centre $O$', 'Une figure identique (superposée à la figure de départ)'];
      const fig = this.randChoice(['une figure', 'un triangle $ABC$', 'un carré $ABCD$', 'un cercle de centre $A$', 'un rectangle $EFGH$', 'un logo']);
      return this._h3b_mk({
        title: "Agrandissement, réduction ou symétrie ?", type: 'mcq',
        statement: `On applique à ${fig} l'homothétie de centre $O$ et de rapport $k = ${f(k)}$.\n**Qu'obtient-on ?**`,
        options: [good, ...opts.filter(o => o !== good)],
        hint1: "Ce n'est pas le signe de $k$ qui décide de l'agrandissement : compare la valeur absolue $|k|$ à 1.",
        hint2: "Rappel : si $|k| > 1$, l'homothétie est un agrandissement ; si $0 < |k| < 1$, c'est une réduction ; si $k = -1$, c'est la symétrie centrale de centre $O$ ; un rapport négatif « retourne » la figure de l'autre côté de $O$.",
        solution: `Ici $|k| = ${f(Math.abs(k))}$.\n` + (k === -1 ? `Le rapport $-1$ envoie chaque point $M$ sur le point $M'$ tel que $O$ soit le milieu de $[MM']$ : c'est la **symétrie centrale de centre $O$**.` : Math.abs(k) > 1 ? `$|k| > 1$ : les longueurs sont multipliées par $${f(Math.abs(k))}$, c'est un **agrandissement**${k < 0 ? " (la figure est de plus « retournée » de l'autre côté de $O$, car $k < 0$)" : ''}.` : `$|k| < 1$ : les longueurs sont multipliées par $${f(Math.abs(k))}$, c'est une **réduction**${k < 0 ? ' (la figure est de plus de l\'autre côté de $O$, car $k < 0$)' : ''}.`),
        _v: { k: 'G3.natureK', kk: k }
      });
    };
    const lireK = (neg) => () => {
      const OA = this.randChoice([1, 2, 3, 4]); const m = this.randChoice(neg ? [-3, -2, -1.5, -0.5, 2, 3] : [2, 3, 1.5, 0.5, 2.5]);
      const OA2 = Math.abs(m) * OA;
      const fig = this._h3b_figLine([{ x: 0, l: 'O', c: '#0f172a' }, { x: OA, l: 'A' }, { x: m * OA, l: "A'", c: '#e11d48' }],
        [{ a: 0, b: OA, t: OA + ' cm' }, { a: 0, b: m * OA, t: ft(OA2) + ' cm', lv: m > 0 ? 1 : 0 }]);
      return this._h3b_mk({
        title: neg ? 'Rapport d\'une homothétie (signe et valeur)' : 'Lire le rapport d\'une homothétie',
        statement: `${fig}Sur la figure, le point $A'$ est l'image du point $A$ par une homothétie de centre $O$. On a $OA = ${OA}\\text{ cm}$ et $OA' = ${f(OA2)}\\text{ cm}$, et les points $A$ et $A'$ sont ${m > 0 ? 'du même côté' : 'de part et d\'autre'} du point $O$.\n**Quel est le rapport $k$ de cette homothétie ?**`,
        answer: this._h3b_num(m, 4),
        hint1: "La valeur absolue du rapport est le quotient $\\frac{OA'}{OA}$ ; le signe dépend de la position de $A'$ par rapport à $O$.",
        hint2: H2D,
        solution: `Étape 1 : $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${OA}} = ${f(Math.abs(m))}$.\nÉtape 2 : $A$ et $A'$ sont ${m > 0 ? 'du même côté de $O$, donc $k > 0$' : 'de part et d\'autre de $O$, donc $k < 0$'}.\nConclusion : $k = ${f(m)}$.`,
        _v: { k: 'G3.lireK', OA, OA2, same: m > 0 }
      });
    };
    const distNeg = () => {
      const k = this.randChoice([-2, -3, -0.5, -1.5, -4, -2.5]); const OM = this.randChoice([2, 3, 4, 5, 6, 8]);
      return this._h3b_mk({
        title: 'Rapport négatif : distance au centre',
        statement: `Une homothétie a pour centre $O$ et pour rapport $k = ${f(k)}$. Le point $M$ est à $${OM}\\text{ cm}$ de $O$ et $M'$ est son image.\n**À quelle distance de $O$ se trouve $M'$, en cm ?**`,
        answer: this._h3b_num(Math.abs(k) * OM, 4),
        hint1: "Une distance est toujours positive : le signe du rapport indique seulement de quel côté de $O$ se trouve l'image.",
        hint2: H2Dp('M'),
        solution: `$OM' = |k| \\times OM = ${f(Math.abs(k))} \\times ${OM} = ${f(Math.abs(k) * OM)}$.\nComme $k < 0$, $M'$ est situé de l'autre côté de $O$ par rapport à $M$ (sur la droite $(OM)$).\nConclusion : $OM' = ${f(Math.abs(k) * OM)}\\text{ cm}$.`,
        _v: { k: 'G3.distNeg', kk: k, OM }
      });
    };
    const abscisse = () => {
      const o = this.randInt(-3, 3), a = this.randInt(-4, 6, [o]); const k = this.randChoice([-2, -1, -0.5, 2, 3, -3, 0.5]);
      const r = o + k * (a - o);
      return this._h3b_mk({
        title: "Homothétie sur une droite graduée",
        statement: `Sur une droite graduée, le point $O$ a pour abscisse $${o}$ et le point $A$ a pour abscisse $${a}$.\n**Quelle est l'abscisse du point $A'$, image de $A$ par l'homothétie de centre $O$ et de rapport $${f(k)}$ ?**`,
        answer: this._h3b_num(r, 4),
        hint1: "Calcule d'abord le « déplacement » de $O$ vers $A$ (abscisse de $A$ moins abscisse de $O$), multiplie-le par le rapport, puis repars de $O$.",
        hint2: H2D,
        solution: `Étape 1 : de $O$ à $A$, on se déplace de $${a} - (${o}) = ${a - o}$.\nÉtape 2 : l'homothétie multiplie ce déplacement par $${f(k)}$ : $${f(k)} \\times (${a - o}) = ${f(k * (a - o))}$.\nÉtape 3 : abscisse de $A'$ : $${o} + (${f(k * (a - o))}) = ${f(r)}$.\nConclusion : $A'$ a pour abscisse $${f(r)}$.`,
        _v: { k: 'G3.abscisse', o, a, kk: k }
      });
    };
    const aireK = (hard) => () => {
      const k = hard ? this.randChoice([-2, -3, 1.5, -0.5, 2.5, 0.4, -1.5]) : this.randChoice([2, 3, 4, 0.5]);
      const back = hard && Math.random() < 0.4;
      const A0 = this.randChoice([2, 3, 4, 5, 8]);
      const A = back ? +(A0 * k * k).toFixed(4) : (hard ? this.randChoice([4, 8, 12, 20, 6, 10]) : this.randChoice([3, 5, 6, 7, 10, 12]));
      const r = back ? A0 : A * k * k;
      const fig = hard ? '' : this._h3b_figHomo(k);
      return this._h3b_mk({
        title: back ? "Retrouver l'aire de départ" : 'Effet d\'une homothétie sur une aire',
        statement: back
          ? `L'image d'une figure $\\mathcal{F}$ par l'homothétie de centre $O$ et de rapport $${f(k)}$ a une aire de $${A}\\text{ cm}^2$.\n**Quelle est l'aire de la figure $\\mathcal{F}$, en $\\text{cm}^2$ ?**`
          : `${fig}Le triangle $ABC$ a une aire de $${A}\\text{ cm}^2$. On lui applique l'homothétie de centre $O$ et de rapport $${f(k)}$.\n**Quelle est l'aire du triangle image $A'B'C'$, en $\\text{cm}^2$ ?**`,
        answer: this._h3b_num(r, 4),
        hint1: back ? "L'aire de l'image s'obtient en multipliant l'aire de départ par un certain nombre : pour revenir en arrière, il faut diviser par ce nombre." : "Les aires ne sont pas multipliées par $k$ mais par un autre nombre, toujours positif.",
        hint2: H2E,
        solution: back
          ? `Les aires sont multipliées par $k^2 = (${f(k)})^2 = ${f(k * k)}$. Donc l'aire de départ vaut :\n$$\\frac{${A}}{${f(k * k)}} = ${f(r)}$$\nL'aire de $\\mathcal{F}$ est $${f(r)}\\text{ cm}^2$.`
          : `Une homothétie de rapport $k$ multiplie les aires par $k^2$ :\n$$k^2 = (${f(k)})^2 = ${f(k * k)} \\quad \\text{et} \\quad ${A} \\times ${f(k * k)} = ${f(r)}$$\nL'aire du triangle $A'B'C'$ est $${f(r)}\\text{ cm}^2$.`,
        _v: { k: 'G3.aire', kk: k, A, back }
      });
    };
    const volK = () => {
      const k = this.randChoice([2, 3, 0.5, -2, 1.5, 0.2]); const V = this.randChoice([8, 10, 16, 24, 40, 54]);
      const solid = this.randChoice(['un cône', 'une pyramide', 'un pavé droit', 'un cylindre']);
      const r = V * Math.abs(k) ** 3;
      return this._h3b_mk({
        title: 'Effet d\'une homothétie sur un volume',
        statement: `On applique à ${solid} de volume $${V}\\text{ cm}^3$ une homothétie de rapport $${f(k)}$.\n**Quel est le volume du solide obtenu, en $\\text{cm}^3$ ?**`,
        answer: this._h3b_num(r, 4),
        hint1: "Un volume a trois dimensions : chacune est multipliée par $|k|$.",
        hint2: H2E,
        solution: `Les volumes sont multipliés par $|k|^3 = ${f(Math.abs(k))}^3 = ${f(Math.abs(k) ** 3)}$.\n$$${V} \\times ${f(Math.abs(k) ** 3)} = ${f(r)}$$\nLe volume obtenu est $${f(r)}\\text{ cm}^3$.`,
        _v: { k: 'G3.vol', kk: k, V }
      });
    };
    const kFromArea = () => {
      const m = this.randChoice([2, 3, 4, 5, 0.5]); const neg = Math.random() < 0.5; const A = this.randChoice([2, 3, 4, 5, 6]);
      const A2 = A * m * m; const k = neg ? -m : m;
      return this._h3b_mk({
        title: "Retrouver le rapport d'une homothétie",
        statement: `Une figure d'aire $${A}\\text{ cm}^2$ a pour image, par une homothétie de centre $O$, une figure d'aire $${f(A2)}\\text{ cm}^2$. L'image est située ${neg ? 'de l\'autre côté du centre $O$ (figure « retournée »)' : 'du même côté que la figure de départ par rapport à $O$'}.\n**Quel est le rapport $k$ de l'homothétie ?**`,
        answer: this._h3b_num(k, 4),
        hint1: "Calcule par combien l'aire a été multipliée : ce nombre est le carré du rapport. Le signe se lit avec la position de l'image.",
        hint2: H2E + " Le signe de $k$ : si $k > 0$, l'image est du même côté du centre que la figure de départ ; si $k < 0$, elle est de l'autre côté.",
        solution: `Étape 1 : l'aire est multipliée par $\\frac{${f(A2)}}{${A}} = ${f(m * m)}$, donc $k^2 = ${f(m * m)}$ et $|k| = ${f(m)}$.\nÉtape 2 : l'image est ${neg ? "de l'autre côté de $O$, donc $k < 0$" : 'du même côté, donc $k > 0$'}.\nConclusion : $k = ${f(k)}$.`,
        _v: { k: 'G3.kFromArea', A, A2, neg }
      });
    };
    const coord = (centre) => () => {
      const xo = centre ? this.randInt(-2, 2) : 0, yo = centre ? this.randInt(-2, 2) : 0;
      const k = this.randChoice(centre ? [-2, -1, 2, -0.5, 3] : [2, -1, -2, 3, 0.5, -0.5]);
      let xa, ya, X, Y;
      for (let i = 0; i < 50; i++) {
        xa = this.randInt(-3, 3); ya = this.randInt(-3, 3);
        X = xo + k * (xa - xo); Y = yo + k * (ya - yo);
        if ((xa !== xo || ya !== yo) && Number.isInteger(X) && Number.isInteger(Y) && Math.abs(X) <= 6 && Math.abs(Y) <= 6) break;
      }
      if (!(Number.isInteger(X) && Number.isInteger(Y) && Math.abs(X) <= 6 && Math.abs(Y) <= 6 && (xa !== xo || ya !== yo))) { xa = xo + 1; ya = yo + 1; X = xo + k; Y = yo + k; if (!Number.isInteger(X)) return coord(centre)(); }
      const lim = (v) => Math.max(...v.map(Math.abs)) + 1;
      const R = Math.min(7, Math.max(4, lim([xa, ya, X, Y, xo, yo])));
      const fig = this._h3b_grid({ xmin: -R, xmax: R, ymin: -R, ymax: R, u: R > 5 ? 17 : 21, pts: [{ x: xa, y: ya, l: 'A' }, ...(centre ? [{ x: xo, y: yo, l: 'Ω', c: '#0f172a' }] : [])] });
      const nm = centre ? '\\Omega' : 'O';
      return this._h3b_mk({
        title: centre ? 'Problème type brevet : image par une homothétie (repère)' : "Coordonnées de l'image par une homothétie de centre O",
        statement: `${fig}Dans un repère orthonormé, on considère le point $A(${xa} ; ${ya})$${centre ? ` et le point $\\Omega(${xo} ; ${yo})$` : ''}.\n**Quelles sont les coordonnées du point $A'$, image de $A$ par l'homothétie de centre $${nm}$${centre ? '' : ' (origine du repère)'} et de rapport $${f(k)}$ ?** (réponse sous la forme $(x ; y)$)`,
        answer: `(${X};${Y})`,
        hint1: centre ? `Lis sur le quadrillage le déplacement pour aller de $\\Omega$ à $A$ (horizontal et vertical), multiplie chaque déplacement par le rapport, puis repars de $\\Omega$.` : "Avec le centre à l'origine, chaque coordonnée de $A$ est multipliée par le rapport.",
        hint2: H2Dp('A', nm),
        solution: centre
          ? `Étape 1 : de $\\Omega$ à $A$ : déplacement horizontal $${xa} - (${xo}) = ${xa - xo}$, vertical $${ya} - (${yo}) = ${ya - yo}$.\nÉtape 2 : on multiplie par $${f(k)}$ : $${f(k * (xa - xo))}$ et $${f(k * (ya - yo))}$.\nÉtape 3 : on repart de $\\Omega$ : $x = ${xo} + (${f(k * (xa - xo))}) = ${X}$ et $y = ${yo} + (${f(k * (ya - yo))}) = ${Y}$.\nConclusion : $A'(${X} ; ${Y})$.`
          : `Le centre est l'origine : on multiplie chaque coordonnée par $${f(k)}$.\n$x' = ${f(k)} \\times (${xa}) = ${X}$ et $y' = ${f(k)} \\times (${ya}) = ${Y}$.\nConclusion : $A'(${X} ; ${Y})$.`,
        _v: { k: 'G3.coord', xo, yo, xa, ya, kk: k }
      });
    };
    const posK = () => {
      const OA = this.randChoice([2, 3, 4, 5]); const beyond = Math.random() < 0.5;
      const AA = beyond ? OA * this.randChoice([1, 2, 3, 0.5]) : OA * this.randChoice([2, 3, 4, 1.5]);
      const k = beyond ? (OA + AA) / OA : -(AA - OA) / OA;
      const fig = this._h3b_figLine([{ x: 0, l: 'O', c: '#0f172a' }, { x: OA, l: 'A' }, { x: beyond ? OA + AA : OA - AA, l: "A'", c: '#e11d48' }],
        [{ a: 0, b: OA, t: OA + ' cm' }, { a: OA, b: beyond ? OA + AA : OA - AA, t: ft(AA) + ' cm', lv: 1 }]);
      return this._h3b_mk({
        title: "Retrouver le rapport à partir d'une figure",
        statement: `${fig}Les points $O$, $A$ et $A'$ sont alignés ; $A'$ est l'image de $A$ par une homothétie de centre $O$. On donne $OA = ${OA}\\text{ cm}$ et $AA' = ${f(AA)}\\text{ cm}$, ${beyond ? "$A$ étant situé entre $O$ et $A'$" : "$O$ étant situé entre $A$ et $A'$"}.\n**Quel est le rapport $k$ de l'homothétie ?**`,
        answer: this._h3b_num(k, 4),
        hint1: "Commence par calculer la distance $OA'$ à l'aide de la position des trois points, puis le quotient $\\frac{OA'}{OA}$ ; le signe vient de la position de $A'$.",
        hint2: H2D,
        solution: `Étape 1 : ${beyond ? `$A$ est entre $O$ et $A'$, donc $OA' = OA + AA' = ${OA} + ${f(AA)} = ${f(OA + AA)}$` : `$O$ est entre $A$ et $A'$, donc $OA' = AA' - OA = ${f(AA)} - ${OA} = ${f(AA - OA)}$`}.\nÉtape 2 : $|k| = \\frac{OA'}{OA} = ${f(Math.abs(k))}$.\nÉtape 3 : ${beyond ? "$A$ et $A'$ sont du même côté de $O$, donc $k > 0$" : "$A$ et $A'$ sont de part et d'autre de $O$, donc $k < 0$"}.\nConclusion : $k = ${f(k)}$.`,
        _v: { k: 'G3.posK', OA, AA, beyond }
      });
    };
    const tronc = () => {
      const solid = this.randChoice([['pyramide', 'une pyramide'], ['cône', 'un cône']]);
      const k = this.randChoice([0.5, 0.25, 0.4, 0.6, 0.75]); const V = ({ 0.5: 8, 0.25: 64, 0.75: 64, 0.4: 125, 0.6: 125 })[k] * this.randChoice([1, 2, 3, 4, 5]);
      const v = V * k ** 3; const tr = V - v;
      return this._h3b_mk({
        title: `Problème type brevet : volume d'un tronc de ${solid[0]}`,
        statement: `On coupe ${solid[1]} de volume $${V}\\text{ cm}^3$ par un plan parallèle à sa base. La petite ${solid[0] === 'cône' ? 'partie (un petit cône)' : 'pyramide'} obtenue au sommet est une réduction de rapport $${f(k)}$ du solide initial.\n**Calculer le volume du tronc restant, en $\\text{cm}^3$.**`,
        answer: this._h3b_num(tr, 4),
        hint1: "Calcule d'abord le volume du petit solide du sommet (effet d'une réduction sur un volume), puis retire-le du volume initial.",
        hint2: H2E,
        solution: `Étape 1 : les volumes sont multipliés par $k^3 = ${f(k)}^3 = ${f(k ** 3)}$ : le petit solide a pour volume $${V} \\times ${f(k ** 3)} = ${f(v)}\\text{ cm}^3$.\nÉtape 2 : volume du tronc : $${V} - ${f(v)} = ${f(tr)}$.\nLe tronc a un volume de $${f(tr)}\\text{ cm}^3$.`,
        _v: { k: 'G3.tronc', kk: k, V }
      });
    };
    const maquette = () => {
      const n = this.randChoice([20, 25, 50, 100]); const mode = this.randChoice(['vol', 'aire']);
      if (mode === 'vol') {
        const v = n === 25 ? this.randChoice([64, 128, 256]) : this.randChoice([40, 64, 80, 120, 200, 250]);
        const Vr = v * n ** 3 / 1e6;
        return this._h3b_mk({
          title: "Problème type brevet : maquette et volume réel",
          statement: `La maquette d'un bâtiment est réalisée à l'échelle $\\frac{1}{${n}}$. Le volume intérieur de la maquette est $${v}\\text{ cm}^3$.\n**Quel est le volume intérieur du bâtiment réel, en $\\text{m}^3$ ?** (rappel : $1\\text{ m}^3 = 1\\,000\\,000\\text{ cm}^3$)`,
          answer: this._h3b_num(Vr, 4),
          hint1: "Le bâtiment réel est un agrandissement de la maquette : quel est le coefficient ? Applique-le à un volume, puis convertis les $\\text{cm}^3$ en $\\text{m}^3$.",
          hint2: H2E,
          solution: `Étape 1 : le réel est un agrandissement de rapport $${n}$ de la maquette ; les volumes sont multipliés par $${n}^3 = ${this.formatThousands(n ** 3)}$.\nÉtape 2 : $${v} \\times ${this.formatThousands(n ** 3)} = ${this.formatThousands(v * n ** 3)}\\text{ cm}^3$.\nÉtape 3 : on divise par $1\\,000\\,000$ : $${f(Vr)}\\text{ m}^3$.\nLe volume réel est $${f(Vr)}\\text{ m}^3$.`,
          _v: { k: 'G3.maqVol', n, v }
        });
      }
      const Ar = this.randChoice([50, 75, 100, 120, 150, 200]);
      const am = Ar * 10000 / (n * n);
      return this._h3b_mk({
        title: "Problème type brevet : plan à l'échelle et aire",
        statement: `Un appartement a une surface au sol de $${Ar}\\text{ m}^2$. On en dessine le plan à l'échelle $\\frac{1}{${n}}$.\n**Quelle est l'aire du plan, en $\\text{cm}^2$ ?** (rappel : $1\\text{ m}^2 = 10\\,000\\text{ cm}^2$)`,
        answer: this._h3b_num(am, 4),
        hint1: "Le plan est une réduction de l'appartement : par quel nombre une réduction multiplie-t-elle les aires ? Pense aussi à convertir les unités.",
        hint2: H2E,
        solution: `Étape 1 : conversion : $${Ar}\\text{ m}^2 = ${this.formatThousands(Ar * 10000)}\\text{ cm}^2$.\nÉtape 2 : réduction de rapport $\\frac{1}{${n}}$ : les aires sont multipliées par $\\left(\\frac{1}{${n}}\\right)^2 = \\frac{1}{${this.formatThousands(n * n)}}$.\nÉtape 3 : $\\frac{${this.formatThousands(Ar * 10000)}}{${this.formatThousands(n * n)}} = ${f(am)}$.\nL'aire du plan est $${f(am)}\\text{ cm}^2$.`,
        _v: { k: 'G3.maqAire', n, Ar }
      });
    };
    const chain = () => {
      const k1 = this.randChoice([2, -2, 3, -0.5, 0.5]); const k2 = this.randChoice([-1, 1.5, -2, 0.5, 3, -3]);
      const A = this.randChoice([2, 3, 4, 5]); const k = k1 * k2; const r = A * k * k;
      return this._h3b_mk({
        title: 'Défi : deux homothéties successives',
        statement: `On applique à une figure d'aire $${A}\\text{ cm}^2$ l'homothétie de centre $O$ et de rapport $${f(k1)}$, puis, à la figure obtenue, l'homothétie de même centre $O$ et de rapport $${f(k2)}$.\n**Quelle est l'aire de la figure finale, en $\\text{cm}^2$ ?**`,
        answer: this._h3b_num(r, 4),
        hint1: "Chaque homothétie multiplie les aires par le carré de son rapport : enchaîne les deux multiplications (ou trouve d'abord le rapport global).",
        hint2: H2E,
        solution: `Méthode : deux homothéties de même centre s'enchaînent en une homothétie de rapport $${f(k1)} \\times (${f(k2)}) = ${f(k)}$.\nLes aires sont multipliées par $(${f(k)})^2 = ${f(k * k)}$ :\n$$${A} \\times ${f(k * k)} = ${f(r)}$$\nL'aire finale est $${f(r)}\\text{ cm}^2$.`,
        _v: { k: 'G3.chain', k1, k2, A }
      });
    };
    const thalesK = () => {
      const k = this.randChoice([1.5, 2, 2.5, 3, 4]); const OA = this.randChoice([2, 3, 4, 5, 6]); const AB = this.randChoice([1.5, 2, 2.5, 3, 3.5, 4]);
      const same = Math.random() < 0.5; const OA2 = k * OA; const r = k * AB; const askLong = Math.random() < 0.5;
      const conf = same ? "$A$ appartient au segment $[OA']$ et $B$ au segment $[OB']$" : "$O$ appartient aux segments $[AA']$ et $[BB']$";
      const intro = `Les droites $(AA')$ et $(BB')$ sont sécantes en $O$ ; ${conf}. Les droites $(AB)$ et $(A'B')$ sont parallèles. On passe du triangle $OAB$ au triangle $OA'B'$ par une homothétie de centre $O$. On donne $OA = ${f(OA)}\\text{ cm}$ et $OA' = ${f(OA2)}\\text{ cm}$`;
      const nomConf = same ? 'emboîtés' : 'en configuration papillon';
      if (askLong) {
        return this._h3b_mk({
          title: "Homothétie et Thalès : longueur de l'image",
          statement: `${intro}, ainsi que $AB = ${f(AB)}\\text{ cm}$.\n**Calculer $A'B'$, en cm.**`,
          answer: this._h3b_num(r, 4),
          hint1: "Cherche d'abord par quel nombre les longueurs sont multipliées, en comparant deux longueurs connues sur une même droite passant par $O$.",
          hint2: "Rappel : dans cette configuration de Thalès, $\\frac{OA'}{OA} = \\frac{A'B'}{AB} = |k|$.",
          solution: `Étape 1 : les triangles sont ${nomConf} ; d'après le théorème de Thalès, $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${f(OA)}} = ${f(k)}$.\nÉtape 2 : $A'B' = ${f(k)} \\times ${f(AB)} = ${f(r)}$.\nConclusion : $A'B' = ${f(r)}\\text{ cm}$.`,
          _v: { k: 'G3.longImg', kk: k, AB }
        });
      }
      const sg = same ? k : -k;
      return this._h3b_mk({
        title: "Homothétie et Thalès : rapport (signe et valeur)",
        statement: `${intro}.\n**Quel est le rapport $k$ de cette homothétie ?**`,
        answer: this._h3b_num(sg, 4),
        hint1: "Le signe de $k$ se lit sur la configuration (emboîtés ou papillon) ; sa valeur absolue est un rapport de Thalès.",
        hint2: "Rappel : dans cette configuration de Thalès, $\\frac{OA'}{OA} = |k|$ ; $k > 0$ si $A$ et $A'$ sont du même côté de $O$, $k < 0$ sinon.",
        solution: `Étape 1 : d'après le théorème de Thalès, $|k| = \\frac{OA'}{OA} = \\frac{${f(OA2)}}{${f(OA)}} = ${f(k)}$.\nÉtape 2 : les triangles sont ${nomConf}, donc $k ${same ? '>' : '<'} 0$.\nConclusion : $k = ${f(sg)}$.`,
        _v: { k: 'G3.lireK', OA, OA2, same }
      });
    };
    const fam = {
      1: [longImg, natureK, lireK(false), aireK(false)],
      2: [distNeg, lireK(true), abscisse, aireK(false), coord(false)],
      3: [aireK(true), volK, kFromArea, coord(false), posK, thalesK],
      4: [tronc, maquette, coord(true), chain, kFromArea]
    };
    const q = this._h3b_pick(fam[t]);
    q.chapterId = 'G3'; q.tier = t;
    return q;
  },
_h3b_grid(o) {
    const u = o.u || 22, pad = 18;
    const W = (o.xmax - o.xmin) * u + 2 * pad, H = (o.ymax - o.ymin) * u + 2 * pad;
    const P = (x, y) => ({ x: pad + (x - o.xmin) * u, y: H - pad - (y - o.ymin) * u });
    let s = '';
    for (let x = o.xmin; x <= o.xmax; x++) s += this._h3b_ln(P(x, o.ymin), P(x, o.ymax), { c: '#cbd5e1', w: x === 0 ? 1.6 : 0.8 });
    for (let y = o.ymin; y <= o.ymax; y++) s += this._h3b_ln(P(o.xmin, y), P(o.xmax, y), { c: '#cbd5e1', w: y === 0 ? 1.6 : 0.8 });
    if (o.axes !== false && o.xmin <= 0 && o.xmax >= 0 && o.ymin <= 0 && o.ymax >= 0) {
      s += this._h3b_ln(P(o.xmin, 0), P(o.xmax, 0), { c: '#64748b', w: 1.4 }) + this._h3b_ln(P(0, o.ymin), P(0, o.ymax), { c: '#64748b', w: 1.4 });
      s += this._h3b_tx(P(1, 0).x, P(1, 0).y + 14, '1', { fs: 11, fw: 600, c: '#64748b' }) + this._h3b_tx(P(0, 1).x - 9, P(0, 1).y + 4, '1', { fs: 11, fw: 600, c: '#64748b' });
    }
    for (const pl of (o.polys || [])) s += this._h3b_pg(pl.pts.map(p => P(p[0], p[1])), { c: pl.c || 'var(--primary, #2563eb)', fill: pl.fill || 'rgba(37, 99, 235, 0.15)', w: 2, dash: pl.dash });
    for (const sg of (o.segs || [])) s += this._h3b_ln(P(sg[0][0], sg[0][1]), P(sg[1][0], sg[1][1]), { c: sg[2] || '#94a3b8', w: 1.4, dash: '4,3' });
    for (const p of (o.pts || [])) {
      const q = P(p.x, p.y);
      s += this._h3b_dot(q, { c: p.c || '#e11d48', r: 3.5 }) + this._h3b_tx(q.x + (p.dx || 9), q.y - (p.dy || 7), p.l, { a: 'start', c: p.c || '#e11d48', fs: 13 });
    }
    return this._h3b_svg(Math.round(W), Math.round(H), s, Math.min(320, Math.round(W)));
  },
_h3b_figLine(pts, pills) {
    const xs = pts.map(p => p.x); const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const W = 300, Hh = pills.some(p => p.lv) ? 118 : 90, pad = 30; const sc = (W - 2 * pad) / ((x1 - x0) || 1);
    const X = x => pad + (x - x0) * sc; const y = 50;
    let s = this._h3b_ln({ x: 8, y }, { x: W - 8, y }, { c: '#94a3b8', w: 1.4 });
    for (const pl of pills) {
      const a = X(pl.a), b = X(pl.b);
      const dy = 16 + 28 * (pl.lv || 0);
      s += this._h3b_ln({ x: a, y: y + dy }, { x: b, y: y + dy }, { c: 'var(--primary, #2563eb)', w: 1.2, dash: '2,2' }) + this.buildSvgPill(Math.round((a + b) / 2), y + dy + 12, pl.t, !!pl.unk);
    }
    for (const p of pts) s += this._h3b_dot({ x: X(p.x), y }, { c: p.c || 'var(--primary, #2563eb)', r: 3.5 }) + this._h3b_tx(X(p.x), y - 12, p.l, { c: p.c });
    return this._h3b_svg(W, Hh, s, 300);
  },
_h3b_figHomo(k) {
    const T = [{ x: 1, y: 0.4 }, { x: 2.6, y: 0.6 }, { x: 1.6, y: 1.8 }];
    const I = T.map(p => ({ x: k * p.x, y: k * p.y }));
    const all = [{ x: 0, y: 0 }, ...T, ...I];
    const fit = this._h3b_fit(all, 300, 200, 26); const P = T.map(p => fit(p.x, p.y)), Q = I.map(p => fit(p.x, p.y)), O = fit(0, 0);
    let s = '';
    for (let i = 0; i < 3; i++) s += this._h3b_ln(Q[i], P[i], { c: '#cbd5e1', w: 1, dash: '3,3' }) + this._h3b_ln(O, P[i], { c: '#cbd5e1', w: 1, dash: '3,3' });
    s += this._h3b_pg(P, { fill: 'rgba(37, 99, 235, 0.12)' }) + this._h3b_pg(Q, { c: '#e11d48', fill: 'rgba(225, 29, 72, 0.10)' });
    const gP = { x: (P[0].x + P[1].x + P[2].x) / 3, y: (P[0].y + P[1].y + P[2].y) / 3 }, gQ = { x: (Q[0].x + Q[1].x + Q[2].x) / 3, y: (Q[0].y + Q[1].y + Q[2].y) / 3 };
    ['A', 'B', 'C'].forEach((l, i) => { s += this._h3b_lbl(P[i], gP, l, { fs: 12 }) + this._h3b_lbl(Q[i], gQ, l + "'", { fs: 12, c: '#e11d48' }); });
    s += this._h3b_dot(O, { c: '#0f172a', r: 3.5 }) + this._h3b_tx(O.x - 10, O.y + 16, 'O');
    return this._h3b_svg(300, 200, s, 300);
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_G3() {
      const k = rnd(2, 5), P = rnd(8, 20), S = rnd(3, 15);
      return {
        type: 'relations', sujet: 'homothétie et aire', intro: `Une figure a un périmètre de $${P}$ cm et une aire de $${S}$ cm². On lui applique une homothétie de rapport $${k}$. Voici les calculs ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Le nouveau périmètre est $${k} \\times ${P} = ${k * P}$ cm.`, c: `${k}*${P} = ${k * P}` }, { t: `La nouvelle aire est $${k} \\times ${S} = ${k * S}$ cm².`, c: `${k * S} = ${k * k * S}` }],
        pourquoi: `La longueur **et** la largeur sont multipliées par $${k}$ : l'aire est multipliée par $${k}^2 = ${k * k}$.`,
        correction: `La nouvelle aire est $${k * k} \\times ${S} = ${k * k * S}$ cm².`,
        demande: 'Quelle est la nouvelle aire, en cm² ?', reponse: k * k * S, cible: `${k}^2*${S}`,
        indice: 'Dessine un petit carré, puis le même agrandi ' + k + ' fois : combien de petits carrés contient-il ?', indice2: 'Dans un agrandissement de rapport $k$, les aires sont multipliées par $k^2$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["G3"] = "16bca6";
