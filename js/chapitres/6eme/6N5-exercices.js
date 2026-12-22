// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const PRENOMS6 = ['Léa', 'Hugo', 'Inès', 'Noah', 'Jade', 'Adam', 'Chloé', 'Rayan', 'Lina', 'Tom', 'Zoé', 'Malo', 'Sacha', 'Nina', 'Yanis', 'Emma'];
const JOURS6 = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
generate6N5(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const id = '6N5';
      const sk = 'Calculer';
      const tx = v => this._6tex(v);
      const euclide = (a, b, ask, title) => {
        const q0 = Math.floor(a / b), r = a % b;
        return this._6A_q(id, t, sk, {
          title,
          statement: `Effectuer la division euclidienne de $${tx(a)}$ par $${b}$.\n**Quel est le ${ask === 'q' ? 'quotient' : 'reste'} ?**`,
          type: 'exact', answer: String(ask === 'q' ? q0 : r), placeholder: PH_INT,
          hint1: `Cherche le plus grand multiple de $${b}$ inférieur ou égal à $${tx(a)}$.`,
          hint2: 'Le reste doit être strictement inférieur au diviseur.',
          solution: `$$${tx(a)} = ${b} \\times ${tx(q0)} + ${r} \\quad \\text{avec} \\quad ${r} < ${b}$$ Le quotient est $${tx(q0)}$ et le reste est $${r}$.`,
          _v: { k: '6N5.euclide', a, b, ask }
        });
      };
      if (t === 1) {
        const sub = this.randChoice(['euclide', 'diviseur', 'critere']);
        if (sub === 'euclide') {
          const b = this.randInt(2, 12), q0 = this.randInt(3, 60), r = this.randInt(0, b - 1);
          return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne');
        }
        if (sub === 'diviseur') {
          const d = this.randInt(2, 12);
          const yes = Math.random() < 0.5;
          let n = d * this.randInt(3, 25);
          if (!yes) n += this.randInt(1, d - 1);
          const correct = n % d === 0 ? 'Oui' : 'Non';
          const word = this.randChoice(['diviseur', 'multiple']);
          const st = word === 'diviseur' ? `Le nombre $${d}$ est-il un diviseur de $${n}$ ?` : `Le nombre $${n}$ est-il un multiple de $${d}$ ?`;
          const q = this._6A_q(id, t, 'Raisonner', {
            title: word === 'diviseur' ? 'Reconnaître un diviseur' : 'Reconnaître un multiple',
            statement: st,
            hint1: `Effectue la division euclidienne de $${n}$ par $${d}$ et regarde le reste.`,
            hint2: 'Si le reste est nul, alors la réponse est oui.',
            solution: `$${n} = ${d} \\times ${Math.floor(n / d)} + ${n % d}$. Le reste ${n % d === 0 ? 'est nul' : 'n\'est pas nul'} : la réponse est **${correct.toLowerCase()}**.`,
            _v: { k: '6N5.diviseur', n, d }
          });
          return this._6mcq(q, correct, ['Oui', 'Non']);
        }
        const k = this.randChoice([2, 5, 10]);
        const good = k * this.randInt(12, 1111);
        const nums = [good];
        const sumDig = c => String(c).split('').reduce((a, b) => a + +b, 0);
        const trap = {
          2: c => c % 2 === 1 && +String(c)[0] % 2 === 0,
          5: c => sumDig(c) % 5 === 0 || String(c).includes('5'),
          10: c => c % 5 === 0
        }[k];
        for (let tries = 0; nums.length < 3 && tries < 500; tries++) {
          const c = this.randInt(100, 9999);
          if (c % k !== 0 && trap(c) && !nums.includes(c)) nums.push(c);
        }
        while (nums.length < 4) {
          const c = this.randInt(100, 9999);
          if (c % k !== 0 && !nums.includes(c)) nums.push(c);
        }
        const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
        const q = this._6A_q(id, t, 'Raisonner', {
          title: `Critère de divisibilité par ${k}`,
          statement: this.randChoice([
            `Parmi ces nombres, lequel est divisible par $${k}$ ?`,
            `Lequel de ces nombres est un multiple de $${k}$ ?`,
            `Pour lequel de ces nombres la division euclidienne par $${k}$ a-t-elle un reste nul ?`,
            `Lequel de ces nombres admet $${k}$ comme diviseur ?`,
            `${this.randChoice(PRENOMS6)} veut répartir des ${this.randChoice(['billes', 'cartes', 'bonbons', 'images', 'perles'])} en $${k}$ paquets identiques, sans qu'il en reste. Quel nombre d'objets le permet ?`,
            `${this.randChoice(PRENOMS6)} veut coller sa collection de timbres dans $${k}$ albums, avec le même nombre de timbres dans chacun. Quel nombre de timbres le permet ?`
          ]),
          hint1: `Un nombre entier est divisible par ${k} si ${crit}.`,
          hint2: 'Teste le critère sur chacun des nombres.',
          solution: `Un nombre est divisible par ${k} si ${crit}. Seul **$${tx(good)}$** vérifie ce critère.`,
          _v: { k: '6N5.critere', k6: k, nums }
        });
        return this._6mcq(q, `$${tx(good)}$`, nums.slice(1).map(n => `$${tx(n)}$`));
      }
      if (t === 2) {
        const sub = this.randChoice(['div_dec', 'euclide_grand', 'boites']);
        if (sub === 'div_dec') {
          const d = this.randInt(2, 9), qv = this.randInt(11, 999);
          const scale = this.randChoice([10, 100]);
          const x = qv * d;
          return this._6A_q(id, t, sk, {
            title: 'Diviser un décimal par un entier',
            statement: `Calculer :\n$$${tx(x / scale)} \\div ${d}$$`,
            type: 'exact', answer: this._6ans(qv / scale), placeholder: PH_DEC,
            hint1: 'Pose la division : quand tu « abaisses » le premier chiffre après la virgule, place la virgule au quotient.',
            hint2: `Vérifie en multipliant ton résultat par $${d}$.`,
            solution: `$$${tx(x / scale)} \\div ${d} = ${tx(qv / scale)} \\quad \\text{car} \\quad ${d} \\times ${tx(qv / scale)} = ${tx(x / scale)}$$`,
            _v: { k: '6N5.div', num: x, den: d * scale }
          });
        }
        if (sub === 'euclide_grand') {
          const b = this.randInt(11, 99), q0 = this.randInt(12, 99), r = this.randInt(0, b - 1);
          return euclide(b * q0 + r, b, this.randChoice(['q', 'r']), 'Division euclidienne par un nombre à deux chiffres');
        }
        const b = this.randChoice([6, 8, 10, 12, 15, 20, 24, 25, 30]);
        let n = this.randInt(40, 600);
        if (n % b === 0) n += this.randInt(1, b - 1);
        const ask = this.randChoice(['min', 'pleines']);
        const obj = this.randChoice([['œufs', 'boîtes', 'une boîte', 'complètement remplies'], ['balles', 'caisses', 'une caisse', 'complètement remplies'], ['bouteilles', 'cartons', 'un carton', 'complètement remplis'], ['photos', 'pages d\'album', 'une page', 'complètement remplies']]);
        const ans = ask === 'min' ? Math.ceil(n / b) : Math.floor(n / b);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème de rangement',
          statement: `On range ${n} ${obj[0]} dans des ${obj[1]} de ${b}.\n**${ask === 'min' ? `Combien faut-il de ${obj[1]} au minimum pour tout ranger ?` : `Combien de ${obj[1]} seront ${obj[3]} ?`}**`,
          type: 'exact', answer: String(ans), placeholder: PH_INT,
          hint1: `Effectue la division euclidienne de ${n} par ${b}.`,
          hint2: ask === 'min' ? `S'il y a un reste, il faut ${obj[2]} de plus pour ce qui n'est pas encore rangé.` : `Le quotient donne le nombre de ${obj[1]} ${obj[3]}.`,
          solution: `$${n} = ${b} \\times ${Math.floor(n / b)} + ${n % b}$.\n${ask === 'min' ? `Le reste n'est pas nul : il faut ${obj[2]} de plus pour finir de ranger. Il faut donc **${ans}** ${obj[1]}.` : `**${ans}** ${obj[1]} seront ${obj[3]}.`}`,
          _v: { k: '6N5.boites', n, b, ask }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['egalite', 'nb_div', 'div_term', 'partage']);
        if (sub === 'egalite') {
          const b = this.randInt(3, 25), q0 = this.randInt(5, 150), r = this.randInt(1, b - 1);
          return this._6A_q(id, t, 'Raisonner', {
            title: 'Retrouver le dividende',
            statement: `Dans une division euclidienne, le diviseur est $${b}$, le quotient est $${q0}$ et le reste est $${r}$.\n**Quel est le dividende ?**`,
            type: 'exact', answer: String(b * q0 + r), placeholder: PH_INT,
            hint1: 'Dividende = diviseur × quotient + reste.',
            hint2: `Calcule $${b} \\times ${q0} + ${r}$.`,
            solution: `L'égalité de la division euclidienne s'écrit : dividende = diviseur × quotient + reste (avec reste < diviseur).\n$$${b} \\times ${q0} + ${r} = ${b * q0} + ${r} = ${tx(b * q0 + r)}$$\nLe dividende est **${b * q0 + r}**.`,
            _v: { k: '6N5.dividende', b, q0, r }
          });
        }
        if (sub === 'nb_div') {
          const n = this.randInt(12, 100);
          const divs = [];
          for (let i = 1; i <= n; i++) if (n % i === 0) divs.push(i);
          return this._6A_q(id, t, 'Chercher', {
            title: 'Liste des diviseurs',
            statement: `Combien le nombre $${n}$ a-t-il de diviseurs ? *(1 et ${n} compris)*`,
            type: 'exact', answer: String(divs.length), placeholder: PH_INT,
            hint1: 'Cherche les diviseurs par paires : si $a \\times b = ' + n + '$, alors $a$ et $b$ sont deux diviseurs.',
            hint2: 'Un diviseur d\'un nombre est un entier par lequel la division tombe juste (reste nul). Teste les entiers dans l\'ordre croissant jusqu\'à ce que les paires se répètent.',
            solution: `Les diviseurs de $${n}$ sont : ${divs.join(' ; ')}. Il y en a **${divs.length}**.`,
            _v: { k: '6N5.nbdiv', n }
          });
        }
        if (sub === 'div_term') {
          const d = this.randChoice([2, 4, 5, 8]);
          let n = this.randInt(3, 99);
          if (n % d === 0) n += 1;
          return this._6A_q(id, t, sk, {
            title: 'Quotient décimal exact',
            statement: `Calculer le quotient décimal exact :\n$$${n} \\div ${d}$$`,
            type: 'exact', answer: this._6ans(n / d), placeholder: PH_DEC,
            hint1: `Écris $${n}$ sous la forme $${n}{,}000$ et continue la division après la virgule.`,
            hint2: 'Arrête-toi lorsque le reste devient nul.',
            solution: `On pose la division de $${n}$ par $${d}$ ; quand il reste un reste non nul après les unités, on place la virgule au quotient et on continue avec des zéros ($${n} = ${n}{,}000$) jusqu'à obtenir un reste nul.\n$$${n} \\div ${d} = ${tx(n / d)} \\quad \\text{car} \\quad ${d} \\times ${tx(n / d)} = ${n}$$`,
            _v: { k: '6N5.div', num: n, den: d }
          });
        }
        const d = this.randInt(3, 9), part = this.randInt(105, 2500);
        const total = part * d;
        const names = this.shuffle(PRENOMS6).slice(0, 2);
        return this._6A_q(id, t, 'Modéliser', {
          title: 'Problème de partage équitable',
          statement: `${names[0]}, ${names[1]} et ${d - 2} autre${d - 2 > 1 ? 's' : ''} ami${d - 2 > 1 ? 's' : ''} se partagent équitablement ${this._6A_money(total)} €, soit ${d} personnes en tout.\n**Quelle somme reçoit chacun ?** (en euros)`,
          type: 'exact', answer: this._6ans(part / 100), placeholder: PH_DEC,
          hint1: `Partager équitablement entre ${d} personnes, c'est diviser par ${d}.`,
          hint2: `Calcule $${tx(total / 100)} \\div ${d}$.`,
          solution: `Partager équitablement entre ${d} personnes revient à diviser par ${d} :\n$$${tx(total / 100)} \\div ${d} = ${tx(part / 100)}$$\nVérification : $${d} \\times ${tx(part / 100)} = ${tx(total / 100)}$. Chacun reçoit **${this._6A_money(part)} €**.`,
          _v: { k: '6N5.div', num: total, den: d * 100 }
        });
      }
      const sub = this.randChoice(['ppcm', 'commun', 'chiffre9', 'jour']);
      if (sub === 'ppcm') {
        const L = [4, 6, 8, 9, 10, 12, 15, 18, 20];
        const a = this.randChoice(L), b = this.randChoice(L.filter(x => x !== a));
        const g = this.gcd(a, b), l = a * b / g;
        const listeM = x => Array.from({ length: l / x }, (_, i) => x * (i + 1)).map(v => (v === l ? `**${v}**` : v)).join(', ');
        const ctx = this.randChoice([
          ['Deux bus partent ensemble du terminus à 7 h. Le premier repasse toutes les', 'minutes et le second toutes les', 'Dans combien de minutes repartiront-ils de nouveau ensemble pour la première fois ?'],
          ['Deux phares s\'allument en même temps. Le premier s\'allume toutes les', 'secondes et le second toutes les', 'Au bout de combien de secondes s\'allumeront-ils de nouveau ensemble pour la première fois ?'],
          ['Deux coureurs partent ensemble de la ligne de départ. L\'un fait un tour de piste en', 'minutes, l\'autre en', 'Au bout de combien de minutes se retrouveront-ils ensemble sur la ligne pour la première fois ?']
        ]);
        return this._6A_q(id, t, 'Chercher', {
          title: 'Premier multiple commun',
          statement: `${ctx[0]} ${a} ${ctx[1]} ${b}.\n**${ctx[2]}**`,
          type: 'exact', answer: String(l), placeholder: PH_INT,
          hint1: `Écris la liste des multiples de ${a} et celle des multiples de ${b}.`,
          hint2: 'Cherche le plus petit nombre (non nul) présent dans les deux listes.',
          solution: `Multiples de ${a} : ${listeM(a)}…\nMultiples de ${b} : ${listeM(b)}…\nLe premier nombre présent dans les deux listes est **${l}** : c'est le premier multiple commun ($${l} = ${a} \\times ${l / a} = ${b} \\times ${l / b}$).`,
          _v: { k: '6N5.ppcm', a, b }
        });
      }
      if (sub === 'commun') {
        const pairs = [[2, 5], [4, 5], [2, 7], [5, 7], [4, 7], [5, 6], [5, 8], [7, 8]];
        const [a, b] = this.randChoice(pairs);
        const N = this.randInt(100, 999);
        const l = a * b;
        const ans = (Math.floor(N / l) + 1) * l;
        return this._6A_q(id, t, 'Raisonner', {
          title: 'Divisible par deux nombres',
          statement: `Quel est le plus petit nombre entier **strictement supérieur à $${N}$** qui est divisible à la fois par $${a}$ et par $${b}$ ?`,
          type: 'exact', answer: String(ans), placeholder: PH_INT,
          hint1: `Calcule d'abord le plus petit nombre non nul divisible à la fois par ${a} et par ${b}, puis cherche ses multiples après ${N}.`,
          hint2: `Comme ${a} et ${b} n'ont pas d'autre diviseur commun que 1, un nombre divisible par les deux est un multiple de leur produit.`,
          solution: `Les nombres divisibles par ${a} et par ${b} sont les multiples de ${l}. $${N} = ${l} \\times ${Math.floor(N / l)} + ${N % l}$, donc le suivant est $${l} \\times ${Math.floor(N / l) + 1} = ${ans}$.`,
          _v: { k: '6N5.commun', a, b, N }
        });
      }
      if (sub === 'chiffre9') {
        let digits, pos, missing;
        do {
          const len = this.randInt(3, 5);
          digits = [this.randInt(1, 9)];
          for (let i = 1; i < len; i++) digits.push(this.randInt(0, 9));
          pos = this.randInt(1, len - 1);
          const s = digits.reduce((acc, d, i) => acc + (i === pos ? 0 : d), 0);
          missing = (9 - (s % 9)) % 9;
        } while (missing === 0);
        const shown = digits.map((d, i) => (i === pos ? '\\square' : String(d))).join('');
        const known = digits.reduce((a2, d, i) => a2 + (i === pos ? 0 : d), 0);
        return this._6A_q(id, t, 'Raisonner', {
          title: 'Chiffre manquant et divisibilité par 9',
          statement: `**Pour aller plus loin** (critère étudié en 5e) : un nombre est divisible par $9$ si la somme de ses chiffres est un multiple de $9$.\nQuel chiffre faut-il écrire à la place de $\\square$ pour que le nombre $${shown}$ soit divisible par $9$ ?`,
          type: 'exact', answer: String(missing), placeholder: 'Ex : 4',
          hint1: 'Calcule la somme des chiffres connus, puis cherche ce qu\'il manque pour atteindre un multiple de 9.',
          hint2: `Les chiffres connus donnent l'addition $${digits.filter((d, i) => i !== pos).join(' + ')}$. Calcule-la, puis cherche le multiple de $9$ immédiatement supérieur.`,
          solution: `Somme des chiffres connus : $${digits.filter((d, i) => i !== pos).join(' + ')} = ${known}$. Le multiple de $9$ suivant est $${known + missing}$ : il faut ajouter **${missing}**.`,
          _hintLeakOk: true,
          _v: { k: '6N5.chiffre9', digits, pos }
        });
      }
      const start = this.randInt(0, 6), N = this.randInt(10, 400);
      const correct = JOURS6[(start + N) % 7];
      const q = this._6A_q(id, t, 'Modéliser', {
        title: 'Calendrier et division euclidienne',
        statement: `Aujourd'hui, nous sommes ${JOURS6[start]}.\n**Quel jour de la semaine serons-nous dans ${N} jours ?**`,
        hint1: 'Une semaine compte 7 jours : tous les 7 jours, on retombe sur le même jour.',
        hint2: `Effectue la division euclidienne de ${N} par 7 et utilise le reste.`,
        solution: `$${N} = 7 \\times ${Math.floor(N / 7)} + ${N % 7}$. Après ${Math.floor(N / 7)} semaines complètes, on est encore ${JOURS6[start]} ; on avance ensuite de ${N % 7} jour${N % 7 > 1 ? 's' : ''} : ce sera **${correct}**.`,
        _v: { k: '6N5.jour', start, N }
      });
      return this._6mcq(q, correct, this.shuffle(JOURS6.filter(j => j !== correct)));
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6N5'];
const REG = G._6X_reg = G._6X_reg || {};
for (const id of IDS6) {
    delete REG[id];
    const orig = G['generate' + id];
    if (typeof orig !== 'function') continue;
    G['generate' + id] = function (tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const s = REG[id] && REG[id][t];
      if (!s || !s.fams.length) return orig.call(this, t, mastery);
      const r = Math.random() * (s.w + s.fams.length);
      if (r >= s.w) {
        const q = s.fams[Math.floor(r - s.w)].call(this, mastery);
        if (q) return q;
      }
      for (let i = 0; i < 40; i++) {
        const q = orig.call(this, t, mastery);
        if (!q || !q._v || !s.drop.has(q._v.k)) return q;
      }
      return s.fams[Math.floor(Math.random() * s.fams.length)].call(this, mastery);
    };
  }
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators || !window.MathsGenerators._6X_add) return;
const G = window.MathsGenerators;
const PH_DEC = 'Ex : 12,5';
const PH_INT = 'Ex : 24';
G._6X_add('6N5', 1, function () {
    const d = this.randInt(2, 9), q0 = this.randInt(2, 12);
    const n = d * q0;
    const form = this.randChoice(['div', 'trou']);
    return this._6A_q('6N5', 1, 'Calculer', {
      title: form === 'div' ? 'Quotient exact (tables de multiplication)' : 'Facteur manquant',
      statement: form === 'div' ? `Calculer mentalement :\n$$${n} \\div ${d}$$` : `Compléter :\n$$${d} \\times \\dots = ${n}$$`,
      type: 'exact', answer: String(q0), placeholder: PH_INT,
      hint1: `Cherche dans la table de ${d} le nombre qui donne $${n}$.`,
      hint2: `Diviser $${n}$ par $${d}$, c'est chercher le nombre qui, multiplié par $${d}$, donne $${n}$.`,
      solution: `Dans la table de ${d} : $${d} \\times ${q0} = ${n}$.\n${form === 'div' ? `Donc $${n} \\div ${d} = ${q0}$.` : `Le facteur manquant est **${q0}**.`}`,
      _v: { k: '6N5.tables', n, d }
    });
  });
G._6X_origWeight('6N5', 1, 3);
G._6X_add('6N5', 2, function () {
    const d = this.randInt(3, 15), N = this.randInt(40, 300);
    const ans = Math.floor(N / d);
    return this._6A_q('6N5', 2, 'Raisonner', {
      title: 'Compter des multiples',
      statement: `Combien y a-t-il de multiples de $${d}$ compris entre $1$ et $${N}$ (inclus) ?`,
      type: 'exact', answer: String(ans), placeholder: PH_INT,
      hint1: `Écris les multiples de $${d}$ dans l'ordre : jusqu'à quel facteur peut-on aller sans dépasser $${N}$ ?`,
      hint2: 'Dans une division euclidienne, le quotient indique combien de fois le diviseur « rentre » dans le dividende.',
      solution: `Division euclidienne : $${N} = ${d} \\times ${ans} + ${N % d}$ avec $${N % d} < ${d}$.\nLes multiples cherchés sont $${d} \\times 1$, …, $${d} \\times ${ans} = ${d * ans}$ : il y en a **${ans}**.`,
      _v: { k: '6N5.nbmult', d, N }
    });
  });
G._6X_add('6N5', 2, function () {
    const k = this.randChoice([2, 5, 10]);
    const want = this.randInt(1, 5);
    const list = [];
    while (list.length < want) { const c = k * this.randInt(12, Math.floor(9999 / k)); if (!list.includes(c)) list.push(c); }
    while (list.length < 6) { const c = this.randInt(100, 9999); if (c % k !== 0 && !list.includes(c)) list.push(c); }
    const nums = this.shuffle(list);
    const tx = v => this._6tex(v);
    const crit = { 2: 'son chiffre des unités est 0, 2, 4, 6 ou 8', 5: 'son chiffre des unités est 0 ou 5', 10: 'son chiffre des unités est 0' }[k];
    return this._6A_q('6N5', 2, 'Raisonner', {
      title: 'Critères de divisibilité',
      statement: `On considère les nombres : ${nums.map(c => `$${tx(c)}$`).join(' ; ')}.\n**Combien de ces nombres sont divisibles par $${k}$ ?**`,
      type: 'exact', answer: String(want), placeholder: PH_INT,
      hint1: `Un nombre est divisible par ${k} si ${crit}.`,
      hint2: `Regarde le chiffre des unités de chaque nombre : pour $${tx(nums[0])}$, c'est $${nums[0] % 10}$, donc ce nombre ${nums[0] % k === 0 ? 'est' : 'n\'est pas'} divisible par ${k}.`,
      solution: `Un nombre est divisible par ${k} si ${crit}.\n${nums.map(c => `• $${tx(c)}$ : chiffre des unités $${c % 10}$, ${c % k === 0 ? 'divisible' : 'non divisible'} par ${k}`).join('\n')}\nIl y en a **${want}**.`,
      _hintLeakOk: true,
      _v: { k: '6N5.criteres', k6: k, nums }
    });
  });
G._6X_origWeight('6N5', 2, 3);
G._6X_add('6N5', 3, function () {
    let n, d;
    do { n = this.randInt(10, 400); d = this.randChoice([3, 6, 7, 9, 11, 12]); } while ((n * 1000) % d === 0);
    const prec = this.randChoice([['au dixième', 10], ['au centième', 100]]);
    const ans = Math.round(n / d * prec[1]) / prec[1];
    const tr = Math.floor(n / d * prec[1] * 10) / (prec[1] * 10);
    return this._6A_q('6N5', 3, 'Calculer', {
      title: 'Valeur approchée d\'un quotient',
      statement: `Donner l'arrondi ${prec[0]} du quotient :\n$$${n} \\div ${d}$$`,
      type: 'exact', answer: this._6ans(ans), placeholder: PH_DEC,
      hint1: `Pose la division et calcule un chiffre de plus que la précision demandée.`,
      hint2: `Pour arrondir ${prec[0]}, on regarde le chiffre suivant : de 0 à 4 on garde, de 5 à 9 on augmente d'un.`,
      solution: `**Étape 1 :** la division ne s'arrête pas ; on calcule $${n} \\div ${d} \\approx ${this._6tex(tr)}\\dots$\n**Étape 2 :** on regarde le chiffre ${prec[1] === 10 ? 'des centièmes' : 'des millièmes'} pour arrondir ${prec[0]}.\nL'arrondi ${prec[0]} est **$${this._6tex(ans)}$**.`,
      _v: { k: '6N5.approche', n, d, p: prec[1] }
    });
  });
G._6X_origWeight('6N5', 3, 4);
G._6X_add('6N5', 4, function () {
    const pairs = [[3, 4], [4, 5], [3, 5], [5, 6], [4, 7], [3, 7], [5, 7], [2, 9]];
    const [a, b] = this.randChoice(pairs);
    const L = a * b;
    const lo = this.randInt(2, 8) * 10;
    let n;
    do { n = this.randInt(lo, lo + L - 1); } while (n % a === 0 || n % b === 0);
    const ra = n % a, rb = n % b;
    const obj = this.randChoice(['billes', 'cartes', 'perles', 'timbres']);
    return this._6A_q('6N5', 4, 'Chercher', {
      title: 'Énigme des restes',
      statement: `Une collection compte entre $${lo}$ et $${lo + L - 1}$ ${obj}.\n• Si on les range par paquets de $${a}$, il en reste $${ra}$.\n• Si on les range par paquets de $${b}$, il en reste $${rb}$.\n**Combien y a-t-il de ${obj} ?**`,
      type: 'exact', answer: String(n), placeholder: PH_INT,
      hint1: `Écris les nombres de l'intervalle dont le reste dans la division par $${b}$ est $${rb}$, puis teste-les avec $${a}$.`,
      hint2: 'Dans une division euclidienne : dividende = diviseur × quotient + reste, avec reste < diviseur.',
      solution: `**Étape 1 :** nombres entre $${lo}$ et $${lo + L - 1}$ de la forme $${b} \\times q + ${rb}$ : ${(() => { const l = []; for (let m = lo; m < lo + L; m++) if (m % b === rb) l.push(m); return l.join(' ; '); })()}.\n**Étape 2 :** parmi eux, seul $${n}$ a pour reste $${ra}$ dans la division par $${a}$ : $${n} = ${a} \\times ${Math.floor(n / a)} + ${ra}$.\nIl y a **${n}** ${obj}.`,
      _v: { k: '6N5.restes', a, b, lo, ra, rb }
    });
  });
G._6X_origWeight('6N5', 4, 4);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_6N5() {
      const d = rnd(3, 9), q = rnd(1, 9), h = rnd(1, 3);
      const n = d * (100 * h + q);
      return {
        type: 'relations', sujet: 'diviser en décomposant', intro: `${nom()} calcule $${n} \\div ${d}$.`, fausse: 4,
        lignes: [`$${n} = ${d * h * 100} + ${d * q}$`, `$${d * h * 100} \\div ${d} = ${h}00$`, `$${d * q} \\div ${d} = ${q}$`, `$${n} \\div ${d} = ${h}${q}$`],
        pourquoi: `Il faut ajouter $${h}00$ et $${q}$ : le résultat a un zéro au rang des dizaines.`,
        correction: `$${n} \\div ${d} = ${h}00 + ${q} = ${h * 100 + q}$. On vérifie : $${h * 100 + q} \\times ${d} = ${n}$.`,
        demande: `Combien vaut $${n} \\div ${d}$ ?`, reponse: h * 100 + q, cible: `${n}/${d}`,
        indice: 'Cherche un ordre de grandeur du résultat.', indice2: 'Vérifie le dernier résultat par une multiplication.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6N5"] = "e3afbc";
