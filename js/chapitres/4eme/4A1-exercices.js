// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4A1(tier = 1, mastery = 0) {
    return this._h4_run('4A1', tier, mastery);
  },
_h4_base4A1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      if (Math.random() < 0.5) {
        const x = this.randInt(2, 24);
        const m = this.randInt(2, 9);
        const a = this.randInt(3, 35);
        const res = x * m + a;
        return {
          chapterId: '4A1',
          tier: 1,
          title: "Programme de calcul Scratch avec variables (4ème)",
          statement: `On donne le script Scratch suivant :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [N] à réponse\nmettre [R] à (N * ${m})\nmettre [R] à (R + ${a})\ndire (R)\n\`\`\`\n**Si le nombre entré au départ est $${x}$, quel résultat affiche le lutin ?**`,
          type: "exact",
          answer: String(res),
          hint1: `Évalue les variables dans l'ordre : d'abord $N = ${x}$, puis $R = ${x} \\times ${m}$, puis ajoute $${a}$.`,
          hint2: `Étape 1 : $${x} \\times ${m} = ${x * m}$. Étape 2 : $${x * m} + ${a} = ${res}$.`,
          solution: `$$R = (${x} \\times ${m}) + ${a} = ${x * m} + ${a} = ${res}$$`
        };
      }
      const init = this.randInt(5, 60);
      const add = this.randInt(4, 35);
      return {
        chapterId: '4A1',
        tier: 1,
        title: "Affectation d'une variable dans Scratch (4ème)",
        statement: `Un script contient : « mettre V à ${init} », puis « ajouter ${add} à V ».\n**Quelle est la valeur finale de la variable V ?**`,
        type: "exact",
        answer: String(init + add),
        hint1: `La variable commence à ${init} et augmente de ${add}.`,
        hint2: `Calcul simple : $${init} + ${add} = ${init + add}$.`,
        solution: `$$V = ${init} + ${add} = ${init + add}$$`
      };
    } else if (t === 2) {
      if (Math.random() < 0.5) {
        const x = this.randChoice([-24, -18, -13, -9, -5, -2, 2, 3, 7, 11, 16, 23]);
        const a = this.randInt(2, 12);
        const b = this.randInt(3, 35);
        const res = (x * a) - b;
        return {
          chapterId: '4A1',
          tier: 2,
          title: "Programme de calcul Scratch avec un nombre relatif (4ème)",
          statement: `Un script Scratch contient :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [X] à réponse\nmettre [Résultat] à (X * ${a})\nmettre [Résultat] à (Résultat - ${b})\ndire (Résultat)\n\`\`\`\n**Si l'on choisit le nombre relatif $${x}$ au départ, quel est le résultat final ?**`,
          type: "exact",
          answer: String(res),
          hint1: `Multiplie d'abord $${x}$ par $${a}$ (attention à la règle des signes !), puis soustrais $${b}$.`,
          hint2: `Étape 1 : $${x} \\times ${a} = ${x * a}$. Étape 2 : $${x * a} - ${b} = ${res}$.`,
          solution: `$$(${x} \\times ${a}) - ${b} = ${x * a} - ${b} = ${res}$$`
        };
      }
      const limit = this.randInt(8, 45);
      const n = this.randInt(3, limit + 18);
      const thenValue = this.randInt(12, 90);
      const elseValue = this.randInt(2, 55);
      const result = n > limit ? thenValue : elseValue;
      return {
        chapterId: '4A1',
        tier: 2,
        title: "Test conditionnel Si / Sinon dans Scratch (4ème)",
        statement: `Bloc Scratch : « Si N > ${limit} alors mettre R à ${thenValue} sinon mettre R à ${elseValue} ».\nSi la variable N vaut $${n}$, quelle sera la valeur de R ?`,
        type: "exact",
        answer: String(result),
        hint1: `Teste la condition $${n} > ${limit}$, puis choisis la valeur de R dans la branche exécutée.`,
        hint2: `Comme $${n} ${n > limit ? '>' : '\\le'} ${limit}$, c'est la branche « ${n > limit ? 'alors' : 'sinon'} » qui s'exécute.`,
        solution: `Comme $${n} ${n > limit ? '>' : '\\le'} ${limit}$, la branche ${n > limit ? '« alors »' : '« sinon »'} s'exécute et $R = ${result}$.`
      };
    } else if (t === 3) {
      if (Math.random() < 0.5) {
        const start = this.randChoice([-18, -11, -7, -4, -2, 2, 3, 6, 9, 14, 21]);
        const a = this.randInt(2, 9);
        const b = this.randInt(2, 30);
        const finalVal = (start + b) * a;
        return {
          chapterId: '4A1',
          tier: 3,
          title: "Retrouver le nombre de départ avec Scratch (4ème)",
          statement: `On considère ce script Scratch :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [x] à réponse\nmettre [x] à (x + ${b})\nmettre [x] à (x * ${a})\ndire (x)\n\`\`\`\nLe lutin annonce le résultat final : **$${finalVal}$**.\n**Quel nombre $x$ avait été choisi au départ ?**`,
          type: "exact",
          answer: String(start),
          hint1: `Remonte les étapes à l'envers : commence par diviser $${finalVal}$ par $${a}$, puis soustrais $${b}$.`,
          hint2: `$(${finalVal} \\div ${a}) - ${b} = ${finalVal / a} - ${b} = ${start}$.`,
          solution: `En remontant à l'envers : on divise d'abord par $${a}$ ($${finalVal} \\div ${a} = ${finalVal / a}$), puis on soustrait $${b}$ ($${finalVal / a} - ${b} = ${start}$). Le nombre de départ était bien **$${start}$**.`
        };
      }
      const x = this.randInt(-18, 28);
      const threshold = this.randInt(-8, 14);
      const multiplier = this.randInt(2, 9);
      const increment = this.randInt(6, 35);
      const result = x > threshold ? multiplier * x : x + increment;
      return {
        chapterId: '4A1',
        tier: 3,
        title: "Programme avec variable et condition (4ème)",
        statement: `Un script demande un nombre $x$. Si $x > ${threshold}$, il affiche $${multiplier} \\times x$, sinon il affiche $x + ${increment}$.\nPour $x = ${x}$, qu'affiche le lutin ?`,
        type: "exact",
        answer: String(result),
        hint1: `Teste la condition $${x} > ${threshold}$ pour déterminer la branche à suivre.`,
        hint2: x > threshold ? `La condition est vraie : calcule $${multiplier} \\times ${x} = ${result}$.` : `La condition est fausse : calcule $${x} + ${increment} = ${result}$.`,
        solution: `La condition $${x} > ${threshold}$ est ${x > threshold ? 'vraie' : 'fausse'} ; le lutin affiche ${x > threshold ? `$${multiplier} \\times ${x < 0 ? `(${x})` : x} = ${result}$` : `$${x} + ${increment} = ${result}$`}.`
      };
    } else {
      if (Math.random() < 0.5) {
        const x = this.randInt(2, 28);
        const a = this.randInt(1, 18);
        const res = (x + a) * (x + a);
        return {
          chapterId: '4A1',
          tier: 4,
          title: "Défi Scratch : Programme avec mise au carré (4ème)",
          statement: `Script Scratch :\n\`\`\`text\nquand drapeau cliqué\ndemander [Choisir un nombre] et attendre\nmettre [x] à réponse\nmettre [x] à (x + ${a})\nmettre [x] à (x * x)\ndire (x)\n\`\`\`\n**Si le nombre choisi au départ est $${x}$, quel résultat affiche le lutin ?**`,
          type: "exact",
          answer: String(res),
          hint1: `Calcule d'abord $(x + ${a})$ avec $x = ${x}$, puis élève ce résultat au carré.`,
          hint2: `$${x} + ${a} = ${x + a}$, puis $(${x + a})^2 = ${res}$.`,
          solution: `Étape 1 : $${x} + ${a} = ${x + a}$. Étape 2 : $(${x + a})^2 = ${res}$.`
        };
      }
      const pas = this.randInt(3, 16);
      const seuil = this.randInt(18, 95);
      let val = 0;
      while (!(val > seuil)) {
        val += pas;
      }
      return {
        chapterId: '4A1',
        tier: 4,
        title: "Pour aller plus loin : Boucle répéter jusqu'à dans Scratch (4ème)",
        statement: `**Pour aller plus loin** (boucle « répéter jusqu'à ce que », travaillée en 3e).\nCompteur démarre à 0. Script : « répéter jusqu'à ce que Compteur > ${seuil} : ajouter ${pas} à Compteur ».\nQuelle est la valeur finale de Compteur ?`,
        type: "exact",
        answer: String(val),
        hint1: "La boucle s'arrête dès que Compteur dépasse strictement " + seuil + ".",
        hint2: `À chaque tour, on ajoute ${pas} au compteur jusqu'à dépasser ${seuil}.`,
        solution: `Compteur augmente de ${pas} en ${pas} jusqu'à dépasser ${seuil} : valeur finale = ${val}.`
      };
    }
  },
_h4_fams4A1(t) {
    const Q = o => this._h4_Q('4A1', t, o);
    const code = lines => `\n\`\`\`text\n${lines.join('\n')}\n\`\`\`\n`;
    const VAR = 'Une **variable** est une « boîte » qui contient une valeur. L\'instruction « mettre [V] à … » remplace son contenu ; « ajouter … à [V] » augmente son contenu. Les instructions s\'exécutent dans l\'ordre, de haut en bas.';
    const SI = 'Instruction conditionnelle « si … alors … sinon … » : on teste la condition ; si elle est vraie, seules les instructions du bloc « alors » s\'exécutent, sinon seules celles du bloc « sinon ».';
    const BOUCLE = 'Boucle « répéter $n$ fois » : les instructions du bloc sont exécutées $n$ fois de suite.';
    const JUSQUA = 'Boucle « répéter jusqu\'à ce que condition » : la condition est testée avant chaque tour ; dès qu\'elle est vraie, on sort de la boucle.';
    const PAL = '**Pour aller plus loin** (boucle « répéter jusqu\'à ce que », travaillée en 3e).\n';
    const TOUCHES = ['espace', 'flèche droite', 'flèche gauche', 'flèche haut', 'flèche bas', 'a', 'j', 'p'];
    const chapeauT = k => `quand la touche [${k}] est pressée`;
    const CLIC = 'quand ce lutin est cliqué', DRAPEAU = 'quand drapeau cliqué';
    const bl = s => '`' + s + '`';
    const melange = blocs => {
      const ord = this.shuffle(blocs.map((_, i) => i)), L = {};
      ord.forEach((b, pos) => { L[b] = 'ABCDEFGH'[pos]; });
      return { L, liste: ord.map((b, pos) => `Bloc ${'ABCDEFGH'[pos]} : ${blocs[b]}`) };
    };
    const T = {
      1: [
        () => {
          const a = this.randInt(2, 15), b = this.randInt(2, 9), c = this.randInt(2, 5);
          const B = a + b, A2 = B * c;
          return Q({
            title: 'Suivre des affectations successives',
            statement: `On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [A] à ${a}`, `mettre [B] à (A + ${b})`, `mettre [A] à (B * ${c})`, 'dire (A)'])}**Quelle valeur le lutin dit-il ?**`,
            answer: String(A2),
            hint1: 'Fais un tableau avec une colonne par variable et note leur contenu après chaque instruction : attention, la dernière affectation remplace l\'ancienne valeur de A.',
            hint2: VAR,
            solution: `| Instruction | A | B |\n|---|---|---|\n| mettre A à ${a} | ${a} | — |\n| mettre B à A + ${b} | ${a} | ${B} |\n| mettre A à B * ${c} | ${A2} | ${B} |\n\n**Conclusion :** le lutin dit $${A2}$ (l'ancienne valeur $${a}$ de A a été remplacée).`,
            _v: { k: '4A1.affect', a, b, c }
          });
        },
        () => {
          const L = this.randInt(5, 30), n = this.randInt(1, 40), p = this.randInt(2, 9), m = this.randInt(2, 9);
          const r = n > L ? n - p : n + m;
          return Q({
            title: 'Exécuter une instruction conditionnelle',
            statement: `On exécute le script suivant avec la réponse $${n}$ :${code(['quand drapeau cliqué', 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `si (N > ${L}) alors`, `    mettre [N] à (N - ${p})`, 'sinon', `    mettre [N] à (N + ${m})`, 'dire (N)'])}**Quelle valeur le lutin dit-il ?**`,
            answer: String(r),
            hint1: `Commence par décider si la condition « $N > ${L}$ » est vraie ou fausse pour $N = ${n}$ ; une seule des deux branches est exécutée.`,
            hint2: SI,
            solution: `La condition $${n} > ${L}$ est **${n > L ? 'vraie' : 'fausse'}** : on exécute la branche « ${n > L ? 'alors' : 'sinon'} ».\n$$N = ${n} ${n > L ? `- ${p}` : `+ ${m}`} = ${r}$$\n**Conclusion :** le lutin dit $${r}$.`,
            _v: { k: '4A1.si', L, n, p, m }
          });
        },
        () => {
          const m = this.randInt(2, 9), a = this.randInt(2, 9), mulFirst = this.randChoice([true, false]);
          const blocs = ['demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `mettre [N] à (N * ${m})`, `ajouter ${a} à [N]`, 'dire (N)'];
          const { L, liste } = melange(blocs);
          const seq = s => s.map(i => L[i]).join(', ');
          const [c1, c2] = mulFirst ? [2, 3] : [3, 2];
          const consigne = mulFirst ? `multiplie ce nombre par $${m}$, ajoute $${a}$ au résultat` : `ajoute $${a}$ à ce nombre, multiplie le résultat par $${m}$`;
          return this._h4_mcq('4A1', t, {
            title: 'Remettre des blocs dans l\'ordre',
            statement: `Léa veut un script qui demande un nombre, ${consigne}, puis dit le résultat. Ses blocs sont mélangés :${code(liste)}**Dans quel ordre faut-il les placer sous le bloc « quand drapeau cliqué » ?**`,
            hint1: 'Cherche d\'abord le bloc qui doit venir en premier : le bloc « réponse » n\'a de valeur qu\'une fois la question posée. Suis ensuite la consigne dans l\'ordre.',
            hint2: `Le bloc ${L[0]} vient en premier et le bloc ${L[4]} en dernier. Il reste à placer les calculs dans l'ordre de la consigne.`,
            solution: `Le script correct est :${code([DRAPEAU, ...[0, 1, c1, c2, 4].map(i => blocs[i])])}On pose d'abord la question (bloc ${L[0]}), puis on range la réponse dans N (bloc ${L[1]}). Les calculs se font dans l'ordre de la consigne (blocs ${L[c1]} puis ${L[c2]}). Le lutin ne dit le résultat qu'à la fin (bloc ${L[4]}).\n**Conclusion :** l'ordre est ${seq([0, 1, c1, c2, 4])}.`,
            _v: { k: '4A1.ordre', L, mulFirst }
          }, seq([0, 1, c1, c2, 4]), [seq([0, 1, c2, c1, 4]), seq([1, 0, c1, c2, 4]), seq([0, 1, 4, c1, c2])]);
        },
        () => {
          const s0 = this.randInt(3, 20), a = this.randInt(2, 15), k = this.randInt(2, 5), g = this.randChoice(['add', 'mul', 'set']);
          const cible = g === 'add' ? s0 + a : g === 'mul' ? s0 * k : s0 + this.randInt(2, 20);
          const [good, ...bad] = g === 'add'
            ? [`ajouter ${a} à [score]`, `mettre [score] à ${a}`, `ajouter ${cible} à [score]`, `mettre [score] à (score - ${a})`]
            : g === 'mul'
              ? [`mettre [score] à (score * ${k})`, `ajouter ${k} à [score]`, `mettre [score] à ${k}`, `ajouter ${cible} à [score]`]
              : [`mettre [score] à ${cible}`, `ajouter ${cible} à [score]`, `mettre [score] à (score + ${cible})`, `mettre [score] à (score - ${cible})`];
          const bilan = g === 'add' ? `$${s0} + ${a} = ${cible}$` : g === 'mul' ? `$${s0} \\times ${k} = ${cible}$` : `$${cible}$, quelle que soit la valeur précédente`;
          return this._h4_mcq('4A1', t, {
            title: 'Compléter un script avec le bon bloc',
            statement: `On veut que le lutin dise $${cible}$. Il manque un bloc dans ce script :${code([DRAPEAU, `mettre [score] à ${s0}`, '???', 'dire (score)'])}**Quel bloc faut-il mettre à la place de « ??? » ?**`,
            hint1: 'Note la valeur de score juste avant le bloc manquant, puis celle qu\'elle doit avoir juste après : quelle instruction fait passer de l\'une à l\'autre ?',
            hint2: `score vaut $${s0}$ et doit valoir $${cible}$. Rappel : « mettre … à » remplace la valeur, alors que « ajouter … à » l'augmente.`,
            solution: `Avant le bloc manquant, score vaut $${s0}$. Avec ${bl(good)}, score vaut ${bilan}, ce qui est la valeur voulue.\n**Conclusion :** il faut choisir ce bloc.`,
            _v: { k: '4A1.bloc', s0, cible, opts: [good, ...bad] }
          }, good, bad);
        }
      ],
      2: [
        () => {
          const x = this.randInt(5, 60);
          const r = x % 2 === 0 ? x / 2 : 3 * x + 1;
          return Q({
            title: 'Condition avec un reste (pair ou impair)',
            statement: `On exécute ce script avec la réponse $${x}$ :${code(['quand drapeau cliqué', 'demander [Choisis un entier] et attendre', 'mettre [x] à réponse', 'si ((x modulo 2) = 0) alors', '    mettre [x] à (x / 2)', 'sinon', '    mettre [x] à ((3 * x) + 1)', 'dire (x)'])}**Quelle valeur le lutin dit-il ?** (« x modulo 2 » est le reste de la division euclidienne de x par 2.)`,
            answer: String(r),
            hint1: `Calcule le reste de la division de $${x}$ par 2 : la condition teste si ce reste est nul, c'est-à-dire si le nombre est pair.`,
            hint2: SI,
            solution: `Le reste de la division de $${x}$ par 2 est $${x % 2}$, donc la condition est **${x % 2 === 0 ? 'vraie' : 'fausse'}** (${x} est ${x % 2 === 0 ? 'pair' : 'impair'}).\n$$x = ${x % 2 === 0 ? `${x} \\div 2` : `3 \\times ${x} + 1`} = ${r}$$\n**Conclusion :** le lutin dit $${r}$.`,
            _v: { k: '4A1.mod', x }
          });
        },
        () => {
          const s0 = this.randInt(0, 20), a = this.randInt(2, 12), n = this.randInt(3, 9);
          return Q({
            title: 'Boucle « répéter n fois » et variable',
            statement: `On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [S] à ${s0}`, `répéter ${n} fois`, `    ajouter ${a} à [S]`, 'dire (S)'])}**Quelle valeur le lutin dit-il ?**`,
            answer: String(s0 + n * a),
            hint1: `La variable part de $${s0}$ et l'instruction de la boucle est exécutée $${n}$ fois : de combien augmente S au total ?`,
            hint2: `${BOUCLE} ${VAR}`,
            solution: `S vaut $${s0}$ au départ, puis augmente de $${a}$ à chacun des $${n}$ tours.\n$$S = ${s0} + ${n} \\times ${a} = ${s0 + n * a}$$\n**Conclusion :** le lutin dit $${s0 + n * a}$.`,
            _v: { k: '4A1.rep', s0, a, n }
          });
        },
        () => {
          const ks = this.shuffle(TOUCHES).slice(0, 2), ev = this.randChoice(['t', 't', 't', 'l', 'd']);
          const act = this.randChoice(['dise « Bonjour ! »', 'avance de $10$ pas', 'ajoute $1$ à la variable score', 'change de costume']);
          const moment = ev === 't' ? `chaque fois qu'on appuie sur la touche « ${ks[0]} »` : ev === 'l' ? 'chaque fois qu\'on clique sur lui' : 'au lancement du programme, quand on clique sur le drapeau vert';
          const good = ev === 't' ? chapeauT(ks[0]) : ev === 'l' ? CLIC : DRAPEAU;
          const bad = ev === 't' ? [chapeauT(ks[1]), CLIC, DRAPEAU] : ev === 'l' ? [DRAPEAU, chapeauT(ks[0]), chapeauT(ks[1])] : [CLIC, chapeauT(ks[0]), chapeauT(ks[1])];
          return this._h4_mcq('4A1', t, {
            title: 'Choisir l\'événement qui lance un script',
            statement: `On veut que le lutin ${act} ${moment}.\n**Quel bloc faut-il placer tout en haut du script ?**`,
            hint1: 'Repère dans la consigne l\'action qui doit lancer le script : c\'est elle qui détermine le bloc placé tout en haut.',
            hint2: ev === 't' ? 'Ici, le script démarre avec un appui sur une touche : le bloc doit nommer exactement cette touche.' : ev === 'l' ? 'Ici, le script démarre quand on agit avec la souris sur le lutin lui-même.' : 'Ici, le script démarre au tout début du programme, avant toute action sur le clavier ou sur le lutin.',
            solution: `Le script doit démarrer ${ev === 'l' ? 'chaque fois qu\'on clique sur le lutin' : moment}. Le bloc qui correspond est ${bl(good)}.\nLes autres blocs lanceraient le script à un autre moment.\n**Conclusion :** il faut placer ce bloc en haut du script.`,
            _v: { k: '4A1.chapeau', ev, key: ks[0] }
          }, good, bad);
        },
        () => {
          const [kA, kB] = this.shuffle(TOUCHES).slice(0, 2);
          const s0 = this.randInt(0, 12), g = this.randInt(2, 9), p = this.randInt(1, 5), mode = this.randChoice(['reset', 'moins']), n = this.randInt(5, 8);
          let seq, vals;
          do {
            seq = Array.from({ length: n }, () => this.randChoice(['A', 'A', 'B']));
            vals = [s0];
            seq.forEach(c => { const v = vals[vals.length - 1]; vals.push(c === 'A' ? v + g : mode === 'reset' ? 0 : v - p); });
          } while (!seq.includes('B') || vals[n] === vals[1]);
          const nom = c => (c === 'A' ? kA : kB);
          return Q({
            title: 'Scripts déclenchés par des touches',
            statement: `Un lutin possède ces trois scripts :${code([DRAPEAU, `mettre [score] à ${s0}`, '', chapeauT(kA), `ajouter ${g} à [score]`, '', chapeauT(kB), mode === 'reset' ? 'mettre [score] à 0' : `ajouter -${p} à [score]`])}On clique sur le drapeau vert, puis on appuie successivement sur les touches : ${seq.map(c => `« ${nom(c)} »`).join(', ')}.\n**Quelle est la valeur finale de score ?**`,
            answer: String(vals[n]),
            hint1: 'Chaque appui sur une touche lance une fois le script de cette touche. Note la valeur de score après chaque appui.',
            hint2: `Le drapeau met score à $${s0}$. Après le premier appui (« ${nom(seq[0])} »), score vaut $${vals[1]}$.`,
            solution: `| Action | score |\n|---|---|\n| Drapeau | $${s0}$ |\n${seq.map((c, i) => `| « ${nom(c)} » | $${vals[i + 1]}$ |`).join('\n')}\n\n**Conclusion :** la valeur finale de score est $${vals[n]}$.`,
            _v: { k: '4A1.clavier', s0, g, p, mode, seq }
          });
        },
        () => {
          const L = this.randInt(8, 25), mode = this.randChoice(['gt', 'lt', 'eq']);
          const desc = { gt: 'strictement supérieur à', lt: 'strictement inférieur à', eq: 'égal à' }[mode];
          const [good, ...bad] = mode === 'gt' ? [`N > ${L}`, `N < ${L}`, `N = ${L}`, `N > ${L - 1}`]
            : mode === 'lt' ? [`N < ${L}`, `N > ${L}`, `N = ${L}`, `N < ${L + 1}`]
              : [`N = ${L}`, `N > ${L}`, `N < ${L}`, `N > ${L - 1}`];
          const attendu = x => (mode === 'gt' ? x > L : mode === 'lt' ? x < L : x === L);
          return this._h4_mcq('4A1', t, {
            title: 'Compléter une condition',
            statement: `Le lutin doit dire « Oui » si le nombre choisi est ${desc} $${L}$, et « Non » sinon. Il manque la condition :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', 'si (???) alors', '    dire [Oui]', 'sinon', '    dire [Non]'])}**Quelle condition faut-il écrire à la place de « ??? » ?**`,
            hint1: 'Teste chaque condition avec un nombre plus petit que le seuil, avec le seuil lui-même, puis avec un nombre plus grand.',
            hint2: mode === 'eq' ? `Si le nombre choisi vaut exactement $${L}$, la condition doit être vraie ; pour tout autre nombre, elle doit être fausse.` : `Si le nombre choisi vaut exactement $${L}$, le lutin doit dire « Non » : la condition doit donc être fausse dans ce cas.`,
            solution: `On regarde ce que le lutin doit dire pour trois nombres :\n\n| Nombre choisi | Le lutin doit dire |\n|---|---|\n${[L - 1, L, L + 1].map(x => `| $${x}$ | ${attendu(x) ? 'Oui' : 'Non'} |`).join('\n')}\n\nSeule la condition ${bl(good)} est vraie exactement pour les nombres qui doivent donner « Oui ».\n**Conclusion :** il faut écrire cette condition.`,
            _v: { k: '4A1.cond', L, mode, opts: [good, ...bad] }
          }, good, bad);
        }
      ],
      3: [
        () => {
          const n = this.randInt(4, 10);
          const S = n * (n + 1) / 2;
          return Q({
            title: 'Boucle avec deux variables',
            statement: `On exécute le script suivant :${code(['quand drapeau cliqué', 'mettre [i] à 0', 'mettre [S] à 0', `répéter ${n} fois`, '    ajouter 1 à [i]', '    ajouter i à [S]', 'dire (S)'])}**Quelle valeur le lutin dit-il ?**`,
            answer: String(S),
            hint1: 'Fais un tableau des valeurs de i et de S à la fin de chaque tour de boucle : au premier tour, i devient 1 puis on l\'ajoute à S.',
            hint2: `${BOUCLE} Dans une boucle, une variable peut servir de compteur (i) et une autre d'accumulateur (S).`,
            solution: `À chaque tour, i augmente de 1 puis on ajoute sa nouvelle valeur à S : S reçoit successivement $${Array.from({ length: n }, (_, k) => k + 1).join(', ')}$.\n$$S = ${Array.from({ length: n }, (_, k) => k + 1).join(' + ')} = ${S}$$\n**Conclusion :** le lutin dit $${S}$.`,
            _v: { k: '4A1.somme', n }
          });
        },
        () => {
          const k = this.randInt(2, 5), a = this.randInt(2, 9), N = this.randInt(2, 15);
          const expected = (N + a) * k, got = N + a * k;
          return Q({
            title: 'Déboguer un programme de calcul',
            statement: `Léo veut un script qui calcule « le ${k === 2 ? 'double' : k === 3 ? 'triple' : k === 4 ? 'quadruple' : 'quintuple'} de la somme du nombre choisi et de $${a}$ ». Il écrit :${code(['quand drapeau cliqué', 'demander [Choisis un nombre] et attendre', `mettre [R] à (réponse + (${a} * ${k}))`, 'dire (R)'])}Le script ne donne pas le bon résultat.\n**Pour la réponse $${N}$, de combien le résultat affiché est-il inférieur au résultat attendu ?**`,
            answer: String(expected - got),
            hint1: 'Regarde comment les blocs sont emboîtés : dans Scratch, le bloc le plus à l\'intérieur est calculé en premier. Calcule ce que le script dit réellement, puis le résultat attendu, et compare.',
            hint2: 'Dans le script de Léo, le produit est à l\'intérieur du bloc d\'addition : il est donc calculé en premier. Pour multiplier une somme, c\'est le bloc d\'addition qu\'il faut placer à l\'intérieur du bloc de multiplication, ce qui correspond à $(a + b) \\times k$.',
            solution: `Dans Scratch, l'ordre des calculs est donné par l'emboîtement des blocs : le bloc le plus à l'intérieur est calculé en premier.\n**Étape 1 (script de Léo).** Le produit est à l'intérieur de l'addition : $${N} + (${a} \\times ${k}) = ${N} + ${a * k} = ${got}$.\n**Étape 2 (résultat attendu).** $(${N} + ${a}) \\times ${k} = ${N + a} \\times ${k} = ${expected}$.\n**Étape 3.** $${expected} - ${got} = ${expected - got}$.\n**Correction du bug :** il faut emboîter l'addition dans la multiplication : ${bl(`mettre [R] à ((réponse + ${a}) * ${k})`)}.\n**Conclusion :** le résultat affiché est inférieur de $${expected - got}$.`,
            _v: { k: '4A1.bug', N, a, k2: k }
          });
        },
        () => {
          const n = this.randChoice([3, 5, 6, 8, 9, 10, 12]), c = this.randChoice([40, 50, 60, 80, 100]), ext = 360 / n, inter = 180 - ext;
          const ev = this.randChoice([DRAPEAU, chapeauT('espace'), CLIC]);
          return this._h4_mcq('4A1', t, {
            title: 'Compléter un script de tracé',
            statement: `Ce script doit tracer un polygone régulier à $${n}$ côtés, mais il y manque une valeur :${code([ev, 'stylo en position d\'écriture', `répéter ${n} fois`, `    avancer de ${c} pas`, '    tourner à droite de ??? degrés'])}**Quel nombre faut-il écrire à la place de « ??? » ?**`,
            hint1: 'En parcourant tout le polygone, le lutin effectue exactement un tour complet sur lui-même.',
            hint2: `Il tourne $${n}$ fois du même angle, et la somme de ces rotations vaut $360^\\circ$. Attention : ce n'est pas l'angle intérieur du polygone.`,
            solution: `À chaque sommet, le lutin tourne de l'angle extérieur du polygone, et ses $${n}$ rotations font un tour complet :\n$$360 \\div ${n} = ${ext}$$\nL'angle intérieur vaut $180 - ${ext} = ${inter}$ degrés, mais ce n'est pas de cet angle que tourne le lutin.\n**Conclusion :** il faut écrire $${ext}$.`,
            _v: { k: '4A1.angle', n }
          }, String(ext), [String(inter), '360', '180']);
        },
        () => {
          const sc = this.randChoice(['init', 'emboit', 'cond', 'angle']), nom = this.randChoice(['Noé', 'Inès', 'Théo', 'Lina']);
          let statement, good, bad, h2, sol, v;
          if (sc === 'init') {
            const n = this.randInt(3, 9), a = n + this.randInt(1, 6);
            statement = `${nom} veut que le lutin dise le produit $${n} \\times ${a}$, c'est-à-dire $${n * a}$. Voici le script écrit :${code([DRAPEAU, `répéter ${n} fois`, '    mettre [S] à 0', `    ajouter ${a} à [S]`, 'dire (S)'])}Le lutin dit $${a}$.`;
            good = 'Placer le bloc « mettre [S] à 0 » avant la boucle';
            bad = [`Remplacer « ajouter ${a} à [S] » par « mettre [S] à ${a} »`, 'Placer le bloc « dire (S) » dans la boucle', `Remplacer « répéter ${n} fois » par « répéter ${a} fois »`];
            h2 = 'Regarde la valeur de S juste avant l\'ajout, à chaque tour : ce qui a été accumulé aux tours précédents est-il conservé ?';
            sol = `À chaque tour, le bloc ${bl('mettre [S] à 0')} efface ce qui a été accumulé : S ne dépasse jamais $${a}$. Il faut initialiser S une seule fois, avant la boucle :${code([DRAPEAU, 'mettre [S] à 0', `répéter ${n} fois`, `    ajouter ${a} à [S]`, 'dire (S)'])}Le lutin dit alors $${n} \\times ${a} = ${n * a}$.`;
            v = { n, a };
          } else if (sc === 'emboit') {
            const k = this.randInt(2, 5), a = this.randChoice([2, 3, 4, 5, 6, 7, 8, 9].filter(x => x !== k));
            statement = `${nom} veut un script qui calcule le ${k === 2 ? 'double' : k === 3 ? 'triple' : k === 4 ? 'quadruple' : 'quintuple'} de la somme du nombre choisi et de $${a}$. Voici le script écrit :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', `mettre [R] à (réponse + (${a} * ${k}))`, 'dire (R)'])}Le résultat n'est pas le bon.`;
            good = `Écrire « mettre [R] à ((réponse + ${a}) * ${k}) »`;
            bad = [`Écrire « mettre [R] à ((réponse + ${k}) * ${a}) »`, `Écrire « mettre [R] à ((réponse * ${a}) + ${k}) »`, `Écrire « mettre [R] à (réponse + (${k} * ${a})) »`];
            h2 = 'Dans Scratch, le bloc le plus à l\'intérieur est calculé en premier. D\'après la consigne, quelle opération doit être effectuée en premier ?';
            sol = `D'après la consigne, il faut d'abord calculer la somme, puis la multiplier : le bloc d'addition doit se trouver à l'intérieur du bloc de multiplication. Dans le script écrit, c'est le produit qui est à l'intérieur.${code([`mettre [R] à ((réponse + ${a}) * ${k})`])}`;
            v = { k2: k, a };
          } else if (sc === 'cond') {
            const L = this.randInt(8, 25);
            statement = `${nom} veut que le lutin dise « Gagné » si le nombre choisi est strictement supérieur à $${L}$, et « Perdu » sinon. Voici le script écrit :${code([DRAPEAU, 'demander [Choisis un nombre] et attendre', 'mettre [N] à réponse', `si (N < ${L}) alors`, '    dire [Gagné]', 'sinon', '    dire [Perdu]'])}Le lutin ne dit pas ce qui est attendu.`;
            good = `Remplacer la condition par (N > ${L})`;
            bad = [`Remplacer la condition par (N = ${L})`, `Remplacer la condition par (N < ${L + 1})`, 'Placer le bloc « mettre [N] à réponse » avant le bloc « demander »'];
            h2 = `Teste le script avec un nombre plus grand que $${L}$ : le lutin dit-il ce qu'il faut ?`;
            sol = `Le lutin doit dire « Gagné » pour les nombres strictement supérieurs à $${L}$ : c'est cette comparaison qu'il faut tester.`;
            v = { L };
          } else {
            const n = this.randChoice([5, 6, 8, 9, 10, 12]), c = this.randChoice([40, 50, 60, 80]), ext = 360 / n, inter = 180 - ext;
            statement = `${nom} veut tracer un polygone régulier à $${n}$ côtés. Voici le script écrit :${code([DRAPEAU, 'stylo en position d\'écriture', `répéter ${n} fois`, `    avancer de ${c} pas`, `    tourner à droite de ${inter} degrés`])}Le dessin obtenu n'est pas le polygone voulu.`;
            good = `Remplacer ${inter} par ${ext}`;
            bad = [`Remplacer ${inter} par 360`, `Remplacer « répéter ${n} fois » par « répéter ${2 * n} fois »`, `Remplacer « avancer de ${c} pas » par « avancer de ${2 * c} pas »`];
            h2 = `Les $${n}$ rotations du lutin doivent faire, à elles toutes, un tour complet.`;
            sol = `À chaque sommet, le lutin doit tourner de l'angle extérieur du polygone, soit $360 \\div ${n} = ${ext}$ degrés. ${nom} a utilisé l'angle intérieur, qui vaut $180 - ${ext} = ${inter}$ degrés.`;
            v = { inter, ext };
          }
          return this._h4_mcq('4A1', t, {
            title: 'Corriger un script',
            statement: `${statement}\n**Quelle correction faut-il faire ?**`,
            hint1: 'Exécute le script sur un exemple, repère ce qui ne va pas, puis cherche la modification qui donne exactement ce que demande la consigne.',
            hint2: h2,
            solution: `${sol}\n**Conclusion :** la bonne correction est celle-ci : ${good.charAt(0).toLowerCase()}${good.slice(1)}.`,
            _v: Object.assign({ k: '4A1.corrige', sc }, v)
          }, good, bad);
        },
        () => {
          const B = this.randChoice([20, 24, 30, 36, 40, 50]), d = this.randInt(Math.ceil(B / 3), Math.ceil(B / 2)), x0 = this.randInt(-5, 5), n = this.randInt(6, 9);
          let seq, vals, butee;
          do {
            seq = Array.from({ length: n }, () => this.randChoice(['D', 'G']));
            vals = [x0]; butee = 0;
            seq.forEach(c => {
              let v = vals[vals.length - 1] + (c === 'D' ? d : -d);
              if (v > B) { v = B; butee++; } else if (v < -B) { v = -B; butee++; }
              vals.push(v);
            });
          } while (butee === 0 || Math.abs(vals[n]) === Math.abs(vals[1]));
          const nom = c => (c === 'D' ? 'flèche droite' : 'flèche gauche');
          return Q({
            title: 'Déplacement au clavier avec une limite',
            statement: `Un lutin se déplace sur une ligne ; sa position est rangée dans la variable pos. Il possède ces trois scripts :${code([DRAPEAU, `mettre [pos] à ${x0}`, '', chapeauT('flèche droite'), `ajouter ${d} à [pos]`, `si (pos > ${B}) alors`, `    mettre [pos] à ${B}`, '', chapeauT('flèche gauche'), `ajouter -${d} à [pos]`, `si (pos < -${B}) alors`, `    mettre [pos] à -${B}`])}On clique sur le drapeau vert, puis on appuie successivement sur : ${seq.map(c => `« ${nom(c)} »`).join(', ')}.\n**Quelle est la valeur finale de pos ?**`,
            answer: String(vals[n]),
            hint1: 'Chaque appui lance une fois le script de la touche. Note pos après chaque appui, sans oublier le test qui suit le déplacement.',
            hint2: `Si pos dépasse $${B}$, ou passe sous $-${B}$, elle est ramenée à cette limite. Après le premier appui, pos vaut $${vals[1]}$.`,
            solution: `| Action | pos |\n|---|---|\n| Drapeau | $${x0}$ |\n${seq.map((c, i) => `| « ${nom(c)} » | $${vals[i + 1]}$${Math.abs(vals[i] + (c === 'D' ? d : -d)) > B ? ' (limite)' : ''} |`).join('\n')}\n\n**Conclusion :** la valeur finale de pos est $${vals[n]}$.`,
            _v: { k: '4A1.butee', x0, d, B, seq }
          });
        },
        () => {
          const k = this.randInt(2, 4), c = this.randInt(5, 15), a = this.randInt(1, 5), b = this.randInt(6, 12);
          const mult = Array.from({ length: c }, (_, i) => i + 1).filter(i => i % k === 0), S = mult.length * b + (c - mult.length) * a;
          return Q({
            title: 'Compter les clics sur un lutin',
            statement: `Un lutin possède ces deux scripts :${code([DRAPEAU, 'mettre [clics] à 0', 'mettre [score] à 0', '', CLIC, 'ajouter 1 à [clics]', `si ((clics modulo ${k}) = 0) alors`, `    ajouter ${b} à [score]`, 'sinon', `    ajouter ${a} à [score]`])}On clique sur le drapeau vert, puis on clique $${c}$ fois sur le lutin.\n**Quelle est la valeur finale de score ?** (« clics modulo ${k} » est le reste de la division euclidienne de clics par $${k}$.)`,
            answer: String(S),
            hint1: 'Chaque clic lance le script une fois. Repère les numéros de clic pour lesquels la condition est vraie.',
            hint2: `La condition est vraie quand clics est un multiple de $${k}$ : compte les multiples de $${k}$ entre $1$ et $${c}$.`,
            solution: `Les clics dont le numéro est un multiple de $${k}$ sont : $${mult.join('$, $')}$, soit $${mult.length}$ clic${mult.length > 1 ? 's' : ''} qui rapporte${mult.length > 1 ? 'nt' : ''} $${b}$${mult.length > 1 ? ' chacun' : ''}. Les $${c - mult.length}$ autres rapportent $${a}$ chacun.\n$$\\text{score} = ${mult.length} \\times ${b} + ${c - mult.length} \\times ${a} = ${S}$$\n**Conclusion :** la valeur finale de score est $${S}$.`,
            _v: { k: '4A1.clics', k2: k, c, a, b }
          });
        }
      ],
      4: [
        () => {
          const x0 = this.randInt(1, 6), m = this.randChoice([2, 3]), L = this.randInt(30, 400);
          let x = x0, c = 0; const seq = [x0]; while (!(x > L)) { x *= m; c++; seq.push(x); }
          const ask = this.randChoice(['x', 'c']);
          return Q({
            title: 'Pour aller plus loin : boucle « répéter jusqu\'à ce que »',
            statement: `${PAL}On exécute le script suivant :${code(['quand drapeau cliqué', `mettre [x] à ${x0}`, 'mettre [tours] à 0', `répéter jusqu'à ce que (x > ${L})`, `    mettre [x] à (x * ${m})`, '    ajouter 1 à [tours]', ask === 'x' ? 'dire (x)' : 'dire (tours)'])}**Quelle valeur le lutin dit-il ?**`,
            answer: String(ask === 'x' ? x : c),
            hint1: `Écris la suite des valeurs de x tour après tour (multiplication par $${m}$) et arrête-toi dès que x dépasse $${L}$${ask === 'c' ? ' ; compte les tours effectués' : ''}.`,
            hint2: JUSQUA,
            solution: `Valeurs successives de x : $${seq.join(' \\to ')}$.\nLa condition « x > ${L} » devient vraie pour x = $${x}$, après $${c}$ tour${c > 1 ? 's' : ''}.\n**Conclusion :** le lutin dit $${ask === 'x' ? x : c}$.`,
            _v: { k: '4A1.jusqua', x0, m, L, ask }
          });
        },
        () => {
          const ages = Array.from({ length: 4 }, () => this.randChoice([this.randInt(4, 11), this.randInt(12, 64), this.randInt(65, 80)]));
          const [pe, pr, ps] = [this.randInt(4, 6), this.randInt(8, 11), this.randInt(6, 7)];
          const price = a => (a < 12 ? pe : a >= 65 ? ps : pr);
          const tot = ages.reduce((s, a) => s + price(a), 0);
          return Q({
            title: 'Défi : conditions imbriquées',
            statement: `Un cinéma calcule le prix d'une place avec ce script :${code(['demander [Âge ?] et attendre', 'mettre [âge] à réponse', 'si (âge < 12) alors', `    mettre [prix] à ${pe}`, 'sinon', '    si (âge > 64) alors', `        mettre [prix] à ${ps}`, '    sinon', `        mettre [prix] à ${pr}`])}Une famille compte quatre personnes âgées de $${ages.join('$, $')}$ ans.\n**Quel est le prix total (en €) payé par la famille ?**`,
            answer: String(tot),
            hint1: 'Exécute le script une fois par personne : teste d\'abord la première condition, et seulement si elle est fausse, teste la seconde.',
            hint2: `${SI} Quand un « si » est placé dans le « sinon » d'un autre, il n'est testé que si la première condition est fausse.`,
            solution: `${ages.map(a => `- $${a}$ ans : ${a < 12 ? `$${a} < 12$` : a > 64 ? `$${a} \\geq 12$ et $${a} > 64$` : `$${a} \\geq 12$ et $${a} \\leq 64$`}, prix $${price(a)}$ €`).join('\n')}\nTotal : $${ages.map(price).join(' + ')} = ${tot}$.\n**Conclusion :** la famille paie $${tot}$ €.`,
            _v: { k: '4A1.cinema', ages, pe, pr, ps }
          });
        },
        () => {
          const sc = this.randChoice(['somme', 'pas', 'prod']), pas = sc === 'pas' ? this.randChoice([2, 3, 5]) : 1, n = sc === 'prod' ? this.randInt(4, 6) : this.randInt(4, 10);
          const blocs = sc === 'prod'
            ? ['mettre [P] à 1', 'mettre [i] à 0', `répéter ${n} fois`, 'ajouter 1 à [i]', 'mettre [P] à (P * i)', 'dire (P)']
            : ['mettre [S] à 0', 'mettre [i] à 0', `répéter ${n} fois`, `ajouter ${pas} à [i]`, 'ajouter i à [S]', 'dire (S)'];
          const { L, liste } = melange(blocs);
          const s = (av, dans, ap) => [...av.map(i => L[i]), `${L[2]} [${dans.map(i => L[i]).join(', ')}]`, ...ap.map(i => L[i])].join(', ');
          const good = s([0, 1], [3, 4], [5]);
          const calcul = sc === 'somme' ? `$1 + 2 + \\dots + ${n}$` : sc === 'pas' ? `$${pas} + ${2 * pas} + \\dots + ${n * pas}$` : `$1 \\times 2 \\times \\dots \\times ${n}$`;
          return this._h4_mcq('4A1', t, {
            title: 'Défi : remettre un script avec boucle dans l\'ordre',
            statement: `Un script doit calculer ${calcul}, puis dire le résultat. Ses blocs sont mélangés :${code(liste)}Dans les propositions, les crochets contiennent les blocs placés à l'intérieur de la boucle.\n**Quelle proposition donne un script correct, sous le bloc « quand drapeau cliqué » ?**`,
            hint1: 'Repère ce qui ne doit être fait qu\'une seule fois (avant ou après la boucle) et ce qui doit être répété. Les variables reçoivent leur valeur de départ avant la boucle.',
            hint2: `Les blocs ${L[0]} et ${L[1]} se placent avant la boucle ${L[2]}. Exécute le premier tour à la main pour décider de l'ordre des deux blocs répétés.`,
            solution: `Le script correct est :${code([DRAPEAU, blocs[0], blocs[1], blocs[2], `    ${blocs[3]}`, `    ${blocs[4]}`, blocs[5]])}Les initialisations (blocs ${L[0]} et ${L[1]}) ne se font qu'une fois, avant la boucle. À chaque tour, on change d'abord la valeur de i (bloc ${L[3]}), puis on l'utilise (bloc ${L[4]}). Le lutin ne dit le résultat qu'après la boucle (bloc ${L[5]}).\n**Conclusion :** la bonne proposition est ${good}.`,
            _v: { k: '4A1.ordreB', L }
          }, good, [s([0, 1], [4, 3], [5]), s([0], [1, 3, 4], [5]), s([0, 1], [3], [4, 5])]);
        },
        () => {
          const clic = this.randChoice([true, false]), key = this.randChoice(TOUCHES), g = this.randInt(2, 9), L = this.randInt(10, 40);
          const ev = clic ? CLIC : chapeauT(key), autre = clic ? chapeauT(key) : CLIC, ajout = `ajouter ${g} à [score]`;
          const init = [DRAPEAU, 'mettre [score] à 0', ''];
          const corps = (e, op, cmp) => [e, op, `si (score ${cmp} ${L}) alors`, '    dire [Gagné !]'];
          const V = {
            bon: [...init, ...corps(ev, ajout, '>')],
            raz: corps(ev, 'mettre [score] à 0', '>').slice(0, 2).concat([ajout, `si (score > ${L}) alors`, '    dire [Gagné !]']),
            met: [...init, ...corps(ev, `mettre [score] à ${g}`, '>')],
            inv: [...init, ...corps(ev, ajout, '<')],
            aut: [...init, ...corps(autre, ajout, '>')]
          };
          const faux = this.shuffle(['raz', 'met', 'inv', 'aut']).slice(0, 3), ord = this.shuffle(['bon', ...faux]);
          const lettre = id => 'ABCD'[ord.indexOf(id)];
          const lignes = ord.flatMap((id, i) => [`--- Programme ${'ABCD'[i]} ---`, ...V[id], '']).slice(0, -1);
          const pourquoi = {
            raz: 'score est remis à $0$ à chaque déclenchement : il ne peut pas s\'accumuler',
            met: 'score reçoit toujours la même valeur au lieu d\'augmenter',
            inv: `la condition est inversée : le lutin dit « Gagné ! » tant que score est inférieur à $${L}$`,
            aut: 'l\'augmentation n\'est pas lancée par le bon événement'
          };
          return this._h4_mcq('4A1', t, {
            title: 'Défi : choisir le programme correct',
            statement: `On veut programmer ce jeu : au lancement, score vaut $0$ ; à chaque ${clic ? 'clic sur le lutin' : `appui sur la touche « ${key} »`}, score augmente de $${g}$ ; quand score dépasse strictement $${L}$, le lutin dit « Gagné ! ».${code(lignes)}**Quel programme réalise exactement ce jeu ?**`,
            hint1: 'Vérifie pour chaque programme : la valeur de départ, l\'événement qui lance l\'augmentation, le bloc qui augmente score, puis la condition de victoire.',
            hint2: `Après deux déclenchements, score doit valoir $${2 * g}$, et le lutin ne doit rien dire tant que score n'a pas dépassé $${L}$.`,
            solution: `${faux.map(id => `- Programme ${lettre(id)} : ${pourquoi[id]}.`).join('\n')}\n- Programme ${lettre('bon')} : score est initialisé une seule fois, augmente de $${g}$ à chaque déclenchement, et la condition est la bonne.\n\n**Conclusion :** il faut choisir le programme ${lettre('bon')}.`,
            _v: { k: '4A1.script', bon: lettre('bon') }
          }, `Programme ${lettre('bon')}`, ord.filter(id => id !== 'bon').map(id => `Programme ${lettre(id)}`));
        },
        () => {
          const x0 = this.randInt(0, 10), p = this.randInt(2, 9), L = this.randInt(20, 80), ev = this.randChoice([chapeauT('espace'), CLIC, DRAPEAU]);
          const n = Math.floor((L - x0) / p) + 1;
          return Q({
            title: 'Défi : compléter une boucle pour gagner',
            statement: `Il manque le nombre de répétitions dans ce script :${code([ev, `mettre [x] à ${x0}`, 'répéter ??? fois', `    ajouter ${p} à [x]`, `si (x > ${L}) alors`, '    dire [Gagné !]', 'sinon', '    dire [Perdu !]'])}**Quel est le plus petit nombre entier à écrire à la place de « ??? » pour que le lutin dise « Gagné ! » ?**`,
            answer: String(n),
            hint1: 'Après la boucle, x vaut sa valeur de départ augmentée autant de fois que la boucle a tourné : cherche à partir de quand cette valeur dépasse strictement le seuil.',
            hint2: `Chaque tour ajoute $${p}$ à x. Attention : x doit dépasser strictement $${L}$ ; si x tombe exactement sur $${L}$, le lutin dit encore « Perdu ! ».`,
            solution: `Après $n$ tours, x vaut $${x0} + n \\times ${p}$. On cherche le plus petit entier $n$ tel que $${x0} + n \\times ${p} > ${L}$.\n- Avec $${n - 1}$ tours : x vaut $${x0} + ${n - 1} \\times ${p} = ${x0 + (n - 1) * p}$, qui ne dépasse pas $${L}$ : le lutin dit « Perdu ! ».\n- Avec $${n}$ tours : x vaut $${x0} + ${n} \\times ${p} = ${x0 + n * p}$, qui dépasse $${L}$ : le lutin dit « Gagné ! ».\n\n**Conclusion :** il faut écrire $${n}$.`,
            _v: { k: '4A1.seuil', x0, p, L }
          });
        }
      ]
    };
    return T[t];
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
erreur_4A1() {
      const d = rnd(2, 5), p = rnd(1, 4), t1 = 2 * d + p, t2 = 2 * t1 + p;
      return {
        type: 'relations', sujet: 'boucle avec calcul', intro: `La variable n vaut $${d}$. Le script répète $2$ fois : « mettre n à $2 \\times n + ${p}$ ». Voici le raisonnement ${de(nom())}.`, fausse: 2,
        lignes: [{ t: `Premier tour : n vaut $2 \\times ${d} + ${p} = ${t1}$.`, c: `2*${d}+${p} = ${t1}` }, { t: `Second tour : n vaut $2 \\times ${t1 + p} = ${2 * (t1 + p)}$.`, c: `${2 * (t1 + p)} = ${t2}` }, { t: `À la fin, n vaut $${2 * (t1 + p)}$.`, c: `${2 * (t1 + p)} = ${t2}` }],
        pourquoi: `Le script multiplie d'abord n par $2$, **puis** ajoute $${p}$ : $2 \\times ${t1} + ${p}$.`,
        correction: `Second tour : $2 \\times ${t1} + ${p} = ${t2}$.`,
        demande: 'Combien vaut n à la fin ?', reponse: t2, cible: `2*(2*${d}+${p})+${p}`,
        indice: 'Applique exactement la même instruction aux deux tours.', indice2: 'Remplace n par sa valeur actuelle dans $2 \\times n + ' + p + '$.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4A1"] = "004ebf";
