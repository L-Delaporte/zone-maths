// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate4D1(tier = 1, mastery = 0) {
    return this._h4_run('4D1', tier, mastery);
  },
_h4_figStat(W, H, label, inner, maxW = 360) {
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">${inner}</svg></div>\n`;
  },
_h4_svgPie(parts) {
    const W = 420, H = 236, cx = 210, cy = 118, r = 82, C = ['#2563eb', '#f59e0b', '#10b981', '#db2777', '#7c3aed'];
    const P = (a, R) => [cx + R * Math.sin(a * Math.PI / 180), cy - R * Math.cos(a * Math.PI / 180)];
    let inner = '', lab = '', a = 0;
    parts.forEach((p, i) => {
      const [x1, y1] = P(a, r), [x2, y2] = P(a + p.d, r), [lx, ly] = P(a + p.d / 2, r + 10), dx = lx - cx;
      inner += `<path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${p.d > 180 ? 1 : 0} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${C[i % C.length]}" fill-opacity="0.7" stroke="var(--text-main, #334155)" stroke-width="1.2"/>`;
      lab += this._h5_tx(lx, ly + 4, p.t, { anchor: Math.abs(dx) < 4 ? 'middle' : dx > 0 ? 'start' : 'end', size: 12 });
      a += p.d;
    });
    return this._h4_figStat(W, H, `Diagramme circulaire. ${parts.map(p => p.t).join(' ; ')}.`, inner + lab, 380);
  },
_h4_svgBatons(v, e, xLabel, yLabel = 'Effectif') {
    const W = 360, H = 240, ml = 40, mr = 16, mt = 26, mb = 46, top = Math.max(...e), y0 = H - mb;
    const Y = n => y0 - n * (H - mb - mt) / top, step = v.length > 1 ? (W - ml - mr - 52) / (v.length - 1) : 0, X = i => ml + 26 + i * step;
    let inner = '';
    for (let n = 0; n <= top; n++) inner += this._h5_ln(ml, Y(n), W - mr, Y(n), { stroke: 'var(--border-color, #cbd5e1)', w: 0.8 }) + this._h5_tx(ml - 6, Y(n) + 4, n, { anchor: 'end', size: 11, weight: 500 });
    inner += this._h5_ln(ml, y0, W - mr, y0) + this._h5_ln(ml, y0, ml, mt - 8);
    v.forEach((x, i) => { inner += this._h5_ln(X(i), y0, X(i), Y(e[i]), { stroke: '#2563eb', w: 6 }) + this._h5_ln(X(i), y0, X(i), y0 + 4, { w: 1.2 }) + this._h5_tx(X(i), y0 + 18, x, { size: 12 }); });
    inner += this._h5_tx(ml - 4, 14, yLabel, { anchor: 'start', size: 12 }) + this._h5_tx((ml + W - mr) / 2, H - 8, xLabel, { size: 12 });
    return this._h4_figStat(W, H, `Diagramme en bâtons. ${v.map((x, i) => `${x} : effectif ${e[i]}`).join(' ; ')}.`, inner);
  },
_h4_base4D1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      const subType = this.randChoice(['moyenne_4', 'moyenne_5', 'note_cible']);
      if (subType === 'moyenne_4') {
        const avg = this.randInt(10, 15);
        const vals = [avg - 3, avg - 1, avg + 1, avg + 3];
        return {
          chapterId: '4D1',
          tier: 1,
          title: "Calcul de la moyenne d'une série",
          statement: `Calculer la moyenne de la série statistique suivante :\n$$${vals.join('~;~')}$$`,
          type: "exact",
          answer: String(avg),
          hint1: "Additionne les 4 valeurs puis divise le résultat par 4.",
          solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{4} = \\frac{${vals.reduce((a,b)=>a+b,0)}}{4} = ${avg}$$`
        };
      } else if (subType === 'moyenne_5') {
        const avg = this.randInt(8, 16);
        const vals = [avg - 4, avg - 2, avg, avg + 1, avg + 5];
        return {
          chapterId: '4D1',
          tier: 1,
          title: "Moyenne de 5 notes",
          statement: `Calculer la moyenne des 5 notes suivantes :\n$$${vals.join('~;~')}$$`,
          type: "exact",
          answer: String(avg),
          hint1: "Fais la somme des 5 notes puis divise par 5.",
          solution: `$$\\bar{x} = \\frac{${vals.join(' + ')}}{5} = \\frac{${vals.reduce((a,b)=>a+b,0)}}{5} = ${avg}$$`
        };
      } else {
        let target, n1, n2, n3, x;
        do {
          target = this.randInt(10, 15);
          n1 = this.randInt(target - 4, target - 1);
          n2 = this.randInt(target, target + 3);
          n3 = this.randInt(target - 3, target + 2);
          x = 4 * target - (n1 + n2 + n3);
        } while (x < 0 || x > 20 || Math.max(n1, n2, n3) > 20);
        return {
          chapterId: '4D1',
          tier: 1,
          title: "Note manquante pour une moyenne cible",
          statement: `Un élève a obtenu les notes $${n1}$, $${n2}$ et $${n3}$ aux trois premiers devoirs.\n**Quelle note doit-il obtenir au 4ème devoir pour avoir exactement $${target}$ de moyenne ?**`,
          type: "exact",
          answer: String(x),
          hint1: `Le total des 4 notes doit être de $4 \\times ${target} = ${4 * target}$. Calcule ce total moins la somme des 3 premières notes.`,
          solution: `Total requis : $4 \\times ${target} = ${4 * target}$.\nSomme actuelle : $${n1} + ${n2} + ${n3} = ${n1 + n2 + n3}$.\nNote nécessaire : $${4 * target} - ${n1 + n2 + n3} = ${x}$.`
        };
      }
    } else if (t === 2) {
      const subType = this.randChoice(['ponderee_effectifs', 'coefficients']);
      if (subType === 'ponderee_effectifs') {
        const n1 = this.randInt(8, 11);
        const n2 = this.randInt(12, 14);
        const n3 = this.randInt(15, 18);
        const e1 = this.randInt(2, 3);
        const e2 = this.randInt(3, 4);
        const e3 = 10 - (e1 + e2);
        const totalPoints = n1 * e1 + n2 * e2 + n3 * e3;
        const avg = (totalPoints / 10).toFixed(1).replace('.0', '');
        return {
          chapterId: '4D1',
          tier: 2,
          title: "Moyenne pondérée par les effectifs",
          statement: `Dans une classe, les notes à un devoir sont réparties ainsi :\n- Note ${n1} : ${e1} élèves\n- Note ${n2} : ${e2} élèves\n- Note ${n3} : ${e3} élèves\n\n**Calculer la moyenne de la classe à ce devoir.**`,
          type: "exact",
          answer: this.formatDecimal(avg, { text: true }),
          hint1: `Calcule l'effectif total ($${e1} + ${e2} + ${e3} = 10$), puis la somme pondérée des notes divisée par 10.`,
          solution: `$$\\bar{x} = \\frac{${n1} \\times ${e1} + ${n2} \\times ${e2} + ${n3} \\times ${e3}}{${e1} + ${e2} + ${e3}} = \\frac{${totalPoints}}{10} = ${avg}$$`
        };
      } else {
        const note1 = this.randInt(8, 14);
        const note2 = this.randInt(10, 16);
        const note3 = this.randInt(12, 18);
        const c1 = 1;
        const c2 = 2;
        const c3 = 2;
        const totalPoints = note1 * c1 + note2 * c2 + note3 * c3;
        const avg = (totalPoints / 5).toFixed(1).replace('.0', '');
        return {
          chapterId: '4D1',
          tier: 2,
          title: "Moyenne avec coefficients d'évaluation",
          statement: `Un élève a obtenu les notes suivantes :\n- Devoir maison (coef 1) : $${note1}$\n- Interrogation (coef 2) : $${note2}$\n- Contrôle bilan (coef 2) : $${note3}$\n\n**Calculer sa moyenne pondérée (somme des coefficients = 5).**`,
          type: "exact",
          answer: this.formatDecimal(avg, { text: true }),
          hint1: `Multiplie chaque note par son coefficient : $(${note1} \\times 1 + ${note2} \\times 2 + ${note3} \\times 2)$, puis divise par 5.`,
          solution: `$$\\bar{x} = \\frac{${note1} \\times 1 + ${note2} \\times 2 + ${note3} \\times 2}{1 + 2 + 2} = \\frac{${totalPoints}}{5} = ${avg}$$`
        };
      }
    } else if (t === 3) {
      const subType = this.randChoice(['urne', 'de_6', 'cartes']);
      if (subType === 'urne') {
        const r = this.randInt(3, 7);
        const b = this.randInt(4, 8);
        const v = this.randInt(2, 5);
        const tot = r + b + v;
        const [sN, sD] = this.simplifyFraction(r, tot);
        return {
          chapterId: '4D1',
          tier: 3,
          title: "Probabilité dans une urne opaque",
          statement: `Une urne contient $${r}$ boules rouges, $${b}$ boules bleues et $${v}$ boules vertes.\nOn tire une boule au hasard.\n**Quelle est la probabilité de tirer une boule rouge ?** (Réponse sous forme de fraction)`,
          type: "exact",
          answer: `${sN}/${sD}`,
          placeholder: "Ex: 1/4",
          hint1: `Nombre d'issues favorables : $${r}$. Nombre total d'issues : $${r} + ${b} + ${v} = ${tot}$.`,
          solution: `$$P = \\frac{${r}}{${tot}} = ${this.formatFraction(r, tot)}$$`
        };
      } else if (subType === 'de_6') {
        const cases = [
          { q: "d'obtenir un nombre pair", num: 3, den: 6, fav: "\\{2~;~4~;~6\\}" },
          { q: "d'obtenir un multiple de 3", num: 2, den: 6, fav: "\\{3~;~6\\}" },
          { q: "d'obtenir un nombre strictement supérieur à 4", num: 2, den: 6, fav: "\\{5~;~6\\}" },
          { q: "d'obtenir un diviseur de 6", num: 4, den: 6, fav: "\\{1~;~2~;~3~;~6\\}" }
        ];
        const c = this.randChoice(cases);
        const [sN, sD] = this.simplifyFraction(c.num, c.den);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: '4D1',
          tier: 3,
          title: "Probabilité au lancer de dé équilibré",
          statement: `On lance un dé équilibré à 6 faces numérotées de 1 à 6.\n**Quelle est la probabilité ${c.q} ?** (Réponse sous forme de fraction)`,
          type: "exact",
          answer: ansStr,
          placeholder: "Ex: 1/2",
          hint1: `Identifie les faces favorables : $${c.fav}$. Il y en a $${c.num}$ sur $6$.`,
          solution: `Issues favorables : $${c.fav}$, soit $${c.num}$ issues sur $6$ :\n$$P = \\frac{${c.num}}{6} = ${ansStr}$$`
        };
      } else {
        const cases = [
          { q: "de tirer un Cœur", num: 8, den: 32, label: "8 cœurs sur 32 cartes" },
          { q: "de tirer un As", num: 4, den: 32, label: "4 as sur 32 cartes" },
          { q: "de tirer une figure (Valet, Dame ou Roi)", num: 12, den: 32, label: "12 figures sur 32 cartes" },
          { q: "de tirer une carte rouge (Cœur ou Carreau)", num: 16, den: 32, label: "16 cartes rouges sur 32 cartes" }
        ];
        const c = this.randChoice(cases);
        const [sN, sD] = this.simplifyFraction(c.num, c.den);
        const ansStr = sD === 1 ? `${sN}` : `${sN}/${sD}`;
        return {
          chapterId: '4D1',
          tier: 3,
          title: "Probabilité dans un jeu de 32 cartes",
          statement: `Dans un jeu standard de 32 cartes bien mélangé, on tire une carte au hasard.\n**Quelle est la probabilité ${c.q} ?** (Réponse sous forme de fraction)`,
          type: "exact",
          answer: ansStr,
          placeholder: "Ex: 1/4",
          hint1: `Compte le nombre d'issues favorables dans un jeu de 32 cartes (${c.label}).`,
          solution: `Il y a ${c.label} :\n$$P = \\frac{${c.num}}{32} = ${ansStr}$$`
        };
      }
    } else {
      let N, P;
      do {
        P = this.randChoice([5, 10, 12, 15, 20, 25, 30, 35, 40, 45, 60, 75]);
        N = 20 * this.randInt(2, 20);
      } while ((N * P) % 100 !== 0);
      const E = (N * P) / 100;
      const club = this.randChoice(['natation', 'football', 'basket', 'judo', 'tennis de table', 'athlétisme', 'escalade', 'handball']);
      return {
        chapterId: '4D1',
        tier: 4,
        title: "Défi : Rétro-calcul de l'effectif total à partir d'un pourcentage",
        statement: `Dans une association sportive, il y a $${E}$ adhérents inscrits à la section ${club}.\nCe nombre représente exactement $${P}\\%$ de l'ensemble des adhérents de l'association.\n\n**Quel est le nombre total d'adhérents de l'association ?**`,
        type: "exact",
        answer: String(N),
        hint1: `Si $${P}\\%$ correspond à $${E}$ personnes, alors $100\\%$ correspond à : $\\frac{${E} \\times 100}{${P}}$.`,
        solution: `Par proportionnalité :\n$$N = \\frac{${E} \\times 100}{${P}} = ${N}\\text{ adhérents}$$`
      };
    }
  },
_h4_fams4D1(t) {
    const Q = o => this._h4_Q('4D1', t, o);
    const fd = v => this.formatDecimal(v);
    const rep = v => this.formatDecimal(v, { text: true });
    const L = a => a.map(x => fd(x)).join(' ~;~ ');
    const sorted = a => [...a].sort((x, y) => x - y);
    const med = a => { const s = sorted(a), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
    const MED = 'La **médiane** d\'une série rangée dans l\'ordre croissant partage la série en deux groupes de même effectif : au moins la moitié des valeurs lui sont inférieures ou égales, au moins la moitié lui sont supérieures ou égales. Effectif impair : c\'est la valeur du milieu ; effectif pair : la moyenne des deux valeurs du milieu.';
    const ETE = 'L\'**étendue** d\'une série est la différence entre la plus grande et la plus petite valeur : elle mesure la dispersion des valeurs.';
    const POND = 'Moyenne pondérée : $\\bar{x} = \\frac{\\text{somme des (valeur} \\times \\text{coefficient)}}{\\text{somme des coefficients}}$.';
    const ctxs = [['temps (en min) mis par des élèves pour rentrer chez eux', 'min'], ['nombres de SMS envoyés dans la journée par des amis', ''], ['tailles (en cm) de plants de tomates', 'cm'], ['points marqués par une équipe de basket lors de ses derniers matchs', '']];
    const SEC = [
      { h: 'Moyen de transport', t: 'leur moyen de transport pour venir au collège', c: ['Bus', 'Vélo', 'À pied', 'Voiture'] },
      { h: 'Sport préféré', t: 'leur sport préféré', c: ['Football', 'Natation', 'Danse', 'Judo'] },
      { h: 'Dessert préféré', t: 'leur dessert préféré', c: ['Fruit', 'Yaourt', 'Gâteau', 'Glace'] },
      { h: 'Style de musique', t: 'leur style de musique préféré', c: ['Rap', 'Pop', 'Rock', 'Classique'] },
      { h: 'Animal préféré', t: 'leur animal préféré', c: ['Chat', 'Chien', 'Lapin', 'Cheval'] },
      { h: 'Loisir préféré', t: 'leur loisir préféré', c: ['Lecture', 'Jeux vidéo', 'Cinéma', 'Musique'] }
    ];
    const secteurs = Ns => {
      const s = this.randChoice(SEC), k = this.randChoice([3, 4]), N = this.randChoice(Ns), c = this.shuffle([...s.c]).slice(0, k), mini = Math.ceil(N / 10);
      let e; do { e = Array.from({ length: k - 1 }, () => this.randInt(mini, Math.floor(N / 2))); e.push(N - e.reduce((a, x) => a + x, 0)); } while (e[k - 1] < mini);
      return { s, N, c, e, d: e.map(x => x * 360 / N) };
    };
    const disque = (c, d, masque = -1) => this._h4_svgPie(c.map((x, i) => ({ t: `${x} : ${i === masque ? '?' : `${d[i]}°`}`, d: d[i] })));
    const BAT = [
      { q: 'la pointure des', x: 'Pointure', v0: () => this.randInt(36, 38) },
      { q: 'la note sur 10 obtenue à une interrogation par les', x: 'Note sur 10', v0: () => this.randInt(3, 5) },
      { q: 'le nombre de livres lus pendant les vacances par les', x: 'Nombre de livres', v0: () => this.randInt(0, 1) },
      { q: 'le nombre de frères et sœurs des', x: 'Nombre de frères et sœurs', v0: () => 0 },
      { q: 'le nombre de buts marqués lors d\'un tournoi par les', x: 'Nombre de buts', v0: () => 0 }
    ];
    const deplie = (v, e) => { const f = []; v.forEach((x, i) => { for (let j = 0; j < e[i]; j++) f.push(x); }); return f; };
    const batons = (k, eMax, ok) => {
      const c = this.randChoice(BAT), a = c.v0(), v = Array.from({ length: k }, (_, i) => a + i);
      let e, N, f;
      do { e = v.map(() => this.randInt(1, eMax)); N = e.reduce((s, x) => s + x, 0); f = deplie(v, e); } while (!ok(N, f));
      return { c, v, e, N, m: med(f) };
    };
    const premierBaton = (v, e) => (e[0] === 1 ? `La valeur $${v[0]}$ occupe le rang $1$` : `La valeur $${v[0]}$ occupe les rangs $1$ à $${e[0]}$`) + `, et la valeur suivante commence au rang $${e[0] + 1}$.`;
    const batSol = (v, e, titre = 'Étape 1 (lecture).') => {
      const N = e.reduce((s, x) => s + x, 0), f = deplie(v, e), m = med(f); let cum = 0; const cu = e.map(x => (cum += x));
      const rang = N % 2 ? `Cet effectif est impair : la médiane est la $${(N + 1) / 2}$e valeur.` : `Cet effectif est pair : la médiane est la moyenne des $${N / 2}$e et $${N / 2 + 1}$e valeurs.`;
      const fin = N % 2 ? `La $${(N + 1) / 2}$e valeur est $${fd(m)}$.` : f[N / 2 - 1] === f[N / 2] ? `Les $${N / 2}$e et $${N / 2 + 1}$e valeurs sont toutes les deux égales à $${fd(m)}$.` : `La $${N / 2}$e valeur est $${f[N / 2 - 1]}$ et la $${N / 2 + 1}$e est $${f[N / 2]}$, d'où $\\frac{${f[N / 2 - 1]} + ${f[N / 2]}}{2} = ${fd(m)}$.`;
      return `**${titre}** ${v.map((x, i) => `$${x}$ (effectif $${e[i]}$)`).join(' ; ')}.\n**Étape 2 (effectif total).** $${e.join(' + ')} = ${N}$. ${rang}\n**Étape 3 (effectifs cumulés : dernier rang atteint par chaque valeur).** $${cu.join(' ~;~ ')}$.\n${fin}\n**Conclusion :** la médiane est $${fd(m)}$.`;
    };
    const T = {
      1: [
        () => {
          const { s, N, c, d } = secteurs([20, 24, 30, 36, 40, 60]);
          const i = this.randInt(0, c.length - 1), rep = d[i] * N / 360;
          return Q({
            title: 'Lire un diagramme circulaire',
            statement: `On a demandé à $${N}$ élèves ${s.t}. Le diagramme circulaire ci-dessous représente leurs réponses.\n${disque(c, d)}\n**Combien d'élèves ont répondu « ${c[i]} » ?**`,
            answer: String(rep),
            hint1: 'Le disque entier ($360^\\circ$) représente tous les élèves interrogés : l\'effectif d\'une réponse est proportionnel à l\'angle de son secteur.',
            hint2: `Le secteur « ${c[i]} » occupe $\\frac{${d[i]}}{360}$ du disque : il représente la même fraction des $${N}$ élèves.`,
            solution: `**Étape 1 (fraction du disque).** Le secteur « ${c[i]} » a un angle de $${d[i]}^\\circ$ : il occupe $\\frac{${d[i]}}{360} = ${this.formatFraction(d[i], 360)}$ du disque.\n**Étape 2 (effectif).** $\\frac{${d[i]}}{360} \\times ${N} = ${rep}$.\n**Conclusion :** $${rep}$ élèves ont répondu « ${c[i]} ».`,
            _v: { k: '4D1.pieEff', d: d[i], N }
          });
        },
        () => {
          const { c, v, e, N, m } = batons(this.randChoice([4, 5]), 4, n => n % 2 === 1 && n >= 7);
          return Q({
            title: 'Médiane sur un diagramme en bâtons',
            statement: `Le diagramme en bâtons ci-dessous donne ${c.q} $${N}$ élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
            answer: String(m),
            hint1: 'La hauteur d\'un bâton indique combien de fois la valeur apparaît. L\'effectif total est impair : cherche le rang du milieu, puis additionne les hauteurs des bâtons de gauche à droite jusqu\'à l\'atteindre.',
            hint2: `${premierBaton(v, e)} Continue ainsi jusqu'au rang du milieu.`,
            solution: batSol(v, e),
            _v: { k: '4D1.medTab', v, e }
          });
        },
        () => {
          const n = this.randInt(6, 9); const a = Array.from({ length: n }, () => this.randInt(3, 60));
          const mx = Math.max(...a), mn = Math.min(...a); if (mx === mn) return null;
          const c = this.randChoice(ctxs);
          return Q({
            title: 'Pour aller plus loin : étendue d\'une série',
            statement: `**Pour aller plus loin** (notion étudiée en 3e).\nVoici les ${c[0]} :\n$$${L(a)}$$\n**Calculer l'étendue de cette série.**`,
            answer: String(mx - mn),
            hint1: 'Repère la plus grande valeur et la plus petite valeur de la série (la série n\'est pas rangée : parcours-la entièrement).',
            hint2: ETE,
            solution: `Plus grande valeur : $${mx}$ ; plus petite valeur : $${mn}$.\n$$\\text{Étendue} = ${mx} - ${mn} = ${mx - mn}$$\n**Conclusion :** l'étendue est $${mx - mn}$${c[1] ? ` ${c[1]}` : ''}.`,
            _v: { k: '4D1.etendue', a }
          });
        },
        () => {
          const n = this.randChoice([5, 7, 9]); const a = Array.from({ length: n }, () => this.randInt(2, 40));
          const s = sorted(a), m = med(a), c = this.randChoice(ctxs);
          return Q({
            title: 'Médiane d\'une série d\'effectif impair',
            statement: `Voici les ${c[0]} :\n$$${L(a)}$$\n**Déterminer la médiane de cette série.**`,
            answer: String(m),
            hint1: `Commence par ranger les valeurs dans l'ordre croissant, puis cherche la valeur qui a autant de valeurs avant elle qu'après elle.`,
            hint2: MED,
            solution: `**Étape 1 (rangement).** $${L(s)}$.\n**Étape 2 (position).** L'effectif est $${n}$ (impair) : la médiane est la $${(n + 1) / 2}$e valeur, car $${(n - 1) / 2}$ valeurs sont avant et $${(n - 1) / 2}$ après.\n**Conclusion :** la médiane est $${m}$.`,
            _v: { k: '4D1.med', a }
          });
        }
      ],
      2: [
        () => {
          const { s, N, c, e, d } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90]);
          const i = this.randInt(0, c.length - 1);
          return Q({
            title: 'Calculer l\'angle d\'un secteur',
            statement: `On a demandé à $${N}$ élèves ${s.t} :\n\n| ${s.h} | ${c.join(' | ')} |\n|---|${c.map(() => '---').join('|')}|\n| Effectif | ${e.join(' | ')} |\n\nOn veut représenter ces données par un diagramme circulaire.\n**Calculer, en degrés, l'angle du secteur « ${c[i]} ».**`,
            answer: String(d[i]),
            hint1: 'L\'angle d\'un secteur est proportionnel à l\'effectif : l\'effectif total correspond au disque entier, soit $360^\\circ$.',
            hint2: `La fréquence de la réponse « ${c[i]} » est $\\frac{${e[i]}}{${N}}$. Multiplie cette fréquence par l'angle du disque entier.`,
            solution: `**Étape 1 (fréquence).** La réponse « ${c[i]} » a pour fréquence $\\frac{${e[i]}}{${N}}$.\n**Étape 2 (angle).** $\\frac{${e[i]}}{${N}} \\times 360 = ${d[i]}$.\n**Conclusion :** le secteur « ${c[i]} » a un angle de $${d[i]}^\\circ$.`,
            _v: { k: '4D1.pieAng', e: e[i], N }
          });
        },
        () => {
          const { c, v, e, m } = batons(5, 5, n => n >= 8 && n <= 20);
          return Q({
            title: 'Médiane à partir d\'un diagramme en bâtons',
            statement: `Le diagramme en bâtons ci-dessous donne ${c.q} élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
            answer: rep(m),
            hint1: 'Lis l\'effectif de chaque bâton : leur somme donne l\'effectif total, donc le rang (ou les deux rangs) de la médiane.',
            hint2: `${premierBaton(v, e)} En cumulant les hauteurs, tu sais jusqu'à quel rang va chaque valeur.`,
            solution: batSol(v, e),
            _v: { k: '4D1.medTab', v, e }
          });
        },
        () => {
          const n = this.randChoice([6, 8, 10]); const a = Array.from({ length: n }, () => this.randInt(2, 40));
          const s = sorted(a), m = med(a), c = this.randChoice(ctxs);
          return Q({
            title: 'Médiane d\'une série d\'effectif pair',
            statement: `Voici les ${c[0]} :\n$$${L(a)}$$\n**Déterminer la médiane de cette série.**`,
            answer: rep(m),
            hint1: `Range les valeurs dans l'ordre croissant : avec un effectif pair, il y a deux valeurs « au milieu ».`,
            hint2: MED,
            solution: `**Étape 1 (rangement).** $${L(s)}$.\n**Étape 2 (position).** L'effectif $${n}$ est pair : la médiane est la moyenne de la $${n / 2}$e et de la $${n / 2 + 1}$e valeur, soit $${s[n / 2 - 1]}$ et $${s[n / 2]}$.\n**Étape 3.** $\\frac{${s[n / 2 - 1]} + ${s[n / 2]}}{2} = ${fd(m)}$.\n**Conclusion :** la médiane est $${fd(m)}$.`,
            _v: { k: '4D1.med', a }
          });
        },
        () => {
          const vals = this.shuffle([8, 9, 10, 11, 12, 13, 14, 15, 16, 17]).slice(0, 3).sort((x, y) => x - y);
          const co = [this.randInt(1, 4), this.randInt(1, 4), this.randInt(1, 4)];
          const S = vals.reduce((s, v, i) => s + v * co[i], 0), N = co.reduce((s, x) => s + x, 0);
          const m = Math.round(S / N * 100) / 100;
          const exact = Math.abs(m - S / N) < 1e-9;
          return Q({
            title: 'Moyenne pondérée par des coefficients',
            statement: `Au trimestre, Sami a obtenu : $${vals[0]}$ (coefficient $${co[0]}$), $${vals[1]}$ (coefficient $${co[1]}$) et $${vals[2]}$ (coefficient $${co[2]}$).\n**Calculer sa moyenne${exact ? '' : ', arrondie au centième'}.**`,
            answer: rep(m),
            hint1: 'Une note de coefficient 3 compte comme trois notes identiques : multiplie chaque note par son coefficient, additionne, puis divise par la somme des coefficients (et non par le nombre de notes).',
            hint2: POND,
            solution: `**Étape 1 (numérateur).** $${vals.map((v, i) => `${v} \\times ${co[i]}`).join(' + ')} = ${S}$.\n**Étape 2 (dénominateur).** $${co.join(' + ')} = ${N}$.\n**Étape 3.** $\\bar{x} = \\frac{${S}}{${N}} ${exact ? '=' : '\\approx'} ${fd(m)}$.\n**Conclusion :** la moyenne de Sami est ${exact ? '' : 'environ '}$${fd(m)}$.`,
            _v: { k: '4D1.pond', vals, co }
          });
        }
      ],
      3: [
        () => {
          const coupe = this.randInt(0, 1) === 0;
          const { c, v, e, m } = batons(this.randChoice([5, 6]), 8, (n, f) => n >= 20 && n <= 30 && (!coupe || (n % 2 === 0 && f[n / 2 - 1] !== f[n / 2])));
          return Q({
            title: 'Médiane sur un diagramme en bâtons : effectifs cumulés',
            statement: `Le diagramme en bâtons ci-dessous donne ${c.q} élèves d'un groupe.\n${this._h4_svgBatons(v, e, c.x)}\n**Déterminer la médiane de cette série.**`,
            answer: rep(m),
            hint1: 'Lis l\'effectif de chaque bâton et calcule l\'effectif total. S\'il est pair, la médiane est la moyenne des deux valeurs centrales, qui peuvent se trouver dans deux bâtons différents.',
            hint2: `${premierBaton(v, e)} Cumule les effectifs de la même façon pour situer le ou les rangs centraux.`,
            solution: batSol(v, e),
            _v: { k: '4D1.medTab', v, e }
          });
        },
        () => {
          const { s, c, e, d, N } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
          const i = this.randInt(0, c.length - 1), autres = c.map((_, x) => x).filter(x => d[x] !== d[i]);
          const total = !autres.length || this.randInt(0, 1) === 0, j = total ? i : this.randChoice(autres);
          const intro = `Ce diagramme circulaire représente les réponses d'élèves interrogés sur ${s.t}.\n${disque(c, d)}\nLe secteur « ${c[i]} » correspond à $${e[i]}$ élèves.`;
          if (total) return Q({
            title: 'Retrouver l\'effectif total sur un diagramme circulaire',
            statement: `${intro}\n**Combien d'élèves ont été interrogés au total ?**`,
            answer: String(N),
            hint1: 'Le secteur occupe une certaine fraction du disque : la même fraction de l\'effectif total est égale à l\'effectif de ce secteur.',
            hint2: `Les $\\frac{${d[i]}}{360}$ de l'effectif total correspondent à $${e[i]}$ élèves.`,
            solution: `**Étape 1.** Le secteur « ${c[i]} » occupe $\\frac{${d[i]}}{360}$ du disque : $\\frac{${d[i]}}{360}$ de l'effectif total correspondent à $${e[i]}$ élèves.\n**Étape 2.** Effectif total : $${e[i]} \\times \\frac{360}{${d[i]}} = ${N}$.\n**Conclusion :** $${N}$ élèves ont été interrogés.`,
            _v: { k: '4D1.pieInv', total: true, e: e[i], d: d[i] }
          });
          return Q({
            title: 'Comparer deux secteurs d\'un diagramme circulaire',
            statement: `${intro}\n**Combien d'élèves ont répondu « ${c[j]} » ?**`,
            answer: String(e[j]),
            hint1: 'Les effectifs sont proportionnels aux angles des secteurs : compare l\'angle demandé à l\'angle dont tu connais l\'effectif.',
            hint2: `Un angle de $${d[i]}^\\circ$ correspond à $${e[i]}$ élèves : cherche ce que devient cet effectif pour un angle de $${d[j]}^\\circ$.`,
            solution: `**Étape 1 (proportionnalité).** Les effectifs sont proportionnels aux angles : $${d[i]}^\\circ$ correspondent à $${e[i]}$ élèves.\n**Étape 2.** Le secteur « ${c[j]} » a un angle de $${d[j]}^\\circ$, d'où $\\frac{${d[j]} \\times ${e[i]}}{${d[i]}} = ${e[j]}$.\n**Conclusion :** $${e[j]}$ élèves ont répondu « ${c[j]} ».`,
            _v: { k: '4D1.pieInv', total: false, e: e[i], d: d[i], dj: d[j] }
          });
        },
        () => {
          const v = [this.randInt(0, 2)]; for (let i = 0; i < 4; i++) v.push(v[i] + this.randInt(1, 2));
          let e, N; do { e = v.map(() => this.randInt(1, 9)); N = e.reduce((s, x) => s + x, 0); } while (N < 15 || N > 30);
          const flat = []; v.forEach((x, i) => { for (let k = 0; k < e[i]; k++) flat.push(x); });
          const m = med(flat);
          const p1 = N % 2 ? [(N + 1) / 2] : [N / 2, N / 2 + 1];
          let cum = 0; const cums = e.map(x => (cum += x));
          const fin = N % 2 ? `La $${p1[0]}$e valeur est $${fd(m)}$.` : flat[N / 2 - 1] === flat[N / 2] ? `Les $${p1[0]}$e et $${p1[1]}$e valeurs sont toutes les deux égales à $${fd(m)}$.` : `La $${p1[0]}$e valeur est $${flat[N / 2 - 1]}$ et la $${p1[1]}$e est $${flat[N / 2]}$, d'où $\\frac{${flat[N / 2 - 1]} + ${flat[N / 2]}}{2} = ${fd(m)}$.`;
          return Q({
            title: 'Médiane à partir d\'un tableau d\'effectifs',
            statement: `On a demandé aux élèves d'une classe combien de frères et sœurs ils ont :\n\n| Nombre de frères et sœurs | ${v.join(' | ')} |\n|---|${v.map(() => '---').join('|')}|\n| Effectif | ${e.join(' | ')} |\n\n**Déterminer la médiane de cette série.**`,
            answer: rep(m),
            hint1: 'Calcule l\'effectif total pour savoir quel(s) rang(s) occupe(nt) la médiane, puis utilise les effectifs cumulés pour trouver la valeur correspondante.',
            hint2: `${MED} Les effectifs cumulés indiquent jusqu'à quel rang va chaque valeur.`,
            solution: `**Étape 1 (effectif total).** $${e.join(' + ')} = ${N}$.\n**Étape 2 (rang).** ${N % 2 ? `$${N}$ est impair : la médiane est la $${p1[0]}$e valeur.` : `$${N}$ est pair : la médiane est la moyenne des $${p1[0]}$e et $${p1[1]}$e valeurs.`}\n**Étape 3 (effectifs cumulés).** $${cums.join(' ~;~ ')}$.\n${fin}\n**Conclusion :** la médiane est $${fd(m)}$.`,
            _v: { k: '4D1.medTab', v, e }
          });
        },
        () => {
          const N = this.randChoice([19, 21, 23, 25, 27, 29]), m = this.randInt(9, 15);
          return Q({
            title: 'Interpréter une médiane',
            statement: `Dans une classe de $${N}$ élèves, la médiane des notes d'un contrôle est $${m}$.\n**Au minimum, combien d'élèves ont obtenu une note supérieure ou égale à $${m}$ ?**`,
            answer: String((N + 1) / 2),
            hint1: 'Imagine les notes rangées dans l\'ordre croissant : quel est le rang de la médiane ? Combien de notes sont placées à partir de ce rang ?',
            hint2: MED,
            solution: `**Étape 1.** L'effectif $${N}$ est impair : la médiane est la $${(N + 1) / 2}$e note dans l'ordre croissant.\n**Étape 2.** Cette note et toutes les suivantes sont supérieures ou égales à $${m}$ : il y en a $${N} - ${(N + 1) / 2} + 1 = ${(N + 1) / 2}$.\n**Conclusion :** au moins $${(N + 1) / 2}$ élèves ont une note supérieure ou égale à $${m}$.`,
            _v: { k: '4D1.interp', N }
          });
        },
        () => {
          const s1 = Array.from({ length: 7 }, () => this.randInt(5, 18)), s2 = Array.from({ length: 7 }, () => this.randInt(8, 15));
          const [a, b] = this.randChoice([[s1, s2], [s2, s1]]);
          const eA = Math.max(...a) - Math.min(...a), eB = Math.max(...b) - Math.min(...b);
          if (eA === eB) return null;
          const reg = eA < eB ? 'Lina' : 'Malo', irr = eA < eB ? 'Malo' : 'Lina', eP = Math.min(eA, eB), eG = Math.max(eA, eB), maxIrr = Math.max(...(eA < eB ? b : a));
          const good = `${reg}, car l'étendue de ses notes ($${eP}$) est plus petite que celle de ${irr} ($${eG}$) : ses notes sont moins dispersées.`;
          return this._h4_mcq('4D1', t, {
            title: 'Pour aller plus loin : comparer la dispersion de deux séries',
            statement: `**Pour aller plus loin** (notion étudiée en 3e).\nNotes de deux élèves sur les sept derniers contrôles :\n- Lina : $${L(a)}$\n- Malo : $${L(b)}$\n**Qui a les résultats les plus réguliers ? Choisir la réponse correctement justifiée.**`,
            hint1: 'Calcule l\'étendue de chaque série (plus grande valeur moins plus petite valeur), puis compare les deux étendues.',
            hint2: `${ETE} Plus l'étendue est petite, plus les valeurs sont regroupées (résultats réguliers).`,
            solution: `**Étape 1.** Étendue des notes de Lina : $${Math.max(...a)} - ${Math.min(...a)} = ${eA}$.\n**Étape 2.** Étendue des notes de Malo : $${Math.max(...b)} - ${Math.min(...b)} = ${eB}$.\n**Étape 3 (comparaison).** $${eP} < ${eG}$ : plus l'étendue est petite, moins les notes sont dispersées.\n**Conclusion :** ${reg} a les résultats les plus réguliers.`,
            _v: { k: '4D1.compEt', a, b }
          }, good, [
            `${irr}, car l'étendue de ses notes ($${eG}$) est plus grande que celle de ${reg} ($${eP}$) : une grande étendue indique des résultats réguliers.`,
            `${irr}, car seule la meilleure note compte et la sienne vaut $${maxIrr}$.`,
            'On ne peut pas conclure : il faudrait que les deux séries aient la même moyenne.'
          ]);
        },
        () => {
          const v = this.shuffle([1, 2, 3, 4, 5, 6]).slice(0, 3).sort((x, y) => x - y);
          let f; do { f = [this.randChoice([10, 20, 25, 30, 40, 50]), this.randChoice([10, 20, 25, 30, 40])]; } while (f[0] + f[1] >= 100);
          f.push(100 - f[0] - f[1]);
          const m = this.roundNum(v.reduce((s, x, i) => s + x * f[i], 0) / 100);
          return Q({
            title: 'Moyenne à partir de fréquences',
            statement: `Lors d'une enquête sur le nombre de livres lus pendant les vacances, on a obtenu :\n\n| Nombre de livres | ${v.join(' | ')} |\n|---|---|---|---|\n| Fréquence (%) | ${f.join(' | ')} |\n\n**Calculer le nombre moyen de livres lus.**`,
            answer: rep(m),
            hint1: 'Les fréquences jouent le rôle de coefficients : multiplie chaque valeur par sa fréquence, additionne, puis divise par la somme des fréquences.',
            hint2: `${POND} La somme des fréquences en pourcentage vaut 100.`,
            solution: `**Étape 1.** $${v.map((x, i) => `${x} \\times ${f[i]}`).join(' + ')} = ${v.reduce((s, x, i) => s + x * f[i], 0)}$.\n**Étape 2.** $\\frac{${v.reduce((s, x, i) => s + x * f[i], 0)}}{100} = ${fd(m)}$.\n**Conclusion :** en moyenne, $${fd(m)}$ livres ont été lus.`,
            _v: { k: '4D1.freq', v, f }
          });
        }
      ],
      4: [
        () => {
          const c = this.randChoice([
            { t: 'le nombre de livres lus pendant les vacances par les élèves d\'une classe', a: 'livre', p: 'livres' },
            { t: 'le nombre d\'enfants des familles d\'un immeuble', a: 'enfant', p: 'enfants' },
            { t: 'le nombre de buts marqués par une équipe au cours de ses matchs', a: 'but', p: 'buts' },
            { t: 'le nombre d\'animaux des foyers d\'un village', a: 'animal', p: 'animaux' }
          ]);
          const k = this.randChoice([3, 4]), u = this.randChoice([18, 36, 45]), tot = 360 / u, mini = Math.ceil(36 / u), a0 = this.randInt(0, 1), v = Array.from({ length: k }, (_, i) => a0 + i);
          let un, S;
          do { un = Array.from({ length: k - 1 }, () => this.randInt(mini, Math.floor(tot / 2))); un.push(tot - un.reduce((s, x) => s + x, 0)); S = v.reduce((s, x, i) => s + x * un[i] * u, 0); } while (un[k - 1] < mini || (S * 100) % 360 !== 0);
          const d = un.map(x => x * u), m = S / 360;
          return Q({
            title: 'Défi : moyenne à partir d\'un diagramme circulaire',
            statement: `Ce diagramme circulaire représente ${c.t}.\n${this._h4_svgPie(v.map((x, i) => ({ t: `${x} ${x >= 2 ? c.p : c.a} : ${d[i]}°`, d: d[i] })))}\n**Calculer la moyenne de cette série.**`,
            answer: rep(m),
            hint1: 'Les angles des secteurs sont proportionnels aux effectifs : ils peuvent jouer le rôle de coefficients dans une moyenne pondérée.',
            hint2: `${POND} Ici, les coefficients sont les angles : leur somme vaut $360$.`,
            solution: `**Étape 1 (idée).** Les angles sont proportionnels aux effectifs : on les utilise comme coefficients, et leur somme vaut $360$.\n**Étape 2 (somme pondérée).** $${v.map((x, i) => `${x} \\times ${d[i]}`).join(' + ')} = ${S}$.\n**Étape 3.** $\\frac{${S}}{360} = ${fd(m)}$.\n**Conclusion :** la moyenne de cette série est $${fd(m)}$.`,
            _v: { k: '4D1.pieMoy', v, d }
          });
        },
        () => {
          const { s, N, c, e, d } = secteurs([20, 24, 30, 36, 40, 45, 60, 72, 90, 120]);
          const i = this.randInt(0, c.length - 1), connus = d.filter((_, x) => x !== i);
          return Q({
            title: 'Défi : secteur dont l\'angle n\'est pas indiqué',
            statement: `On a demandé à $${N}$ élèves ${s.t}. Le diagramme circulaire ci-dessous représente leurs réponses, mais l'angle du secteur « ${c[i]} » n'est pas indiqué.\n${disque(c, d, i)}\n**Combien d'élèves ont répondu « ${c[i]} » ?**`,
            answer: String(e[i]),
            hint1: 'La somme des angles des secteurs vaut $360^\\circ$ : commence par trouver l\'angle manquant.',
            hint2: `Une fois l'angle manquant connu, le secteur représente la même fraction des $${N}$ élèves que cet angle représente de $360^\\circ$.`,
            solution: `**Étape 1 (angle manquant).** $360 - (${connus.join(' + ')}) = ${d[i]}$, donc le secteur a un angle de $${d[i]}^\\circ$.\n**Étape 2 (effectif).** $\\frac{${d[i]}}{360} \\times ${N} = ${e[i]}$.\n**Conclusion :** $${e[i]}$ élèves ont répondu « ${c[i]} ».`,
            _v: { k: '4D1.pieManq', d: connus, N }
          });
        },
        () => {
          const a0 = this.randInt(7, 10), v = Array.from({ length: 6 }, (_, i) => a0 + i);
          let e, N; do { e = v.map(() => this.randInt(1, 7)); N = e.reduce((s, x) => s + x, 0); } while (N < 16 || N > 28);
          const x = this.randInt(a0 - 2, a0 + 7); let y; do { y = this.randInt(a0 - 2, a0 + 7); } while (y === x);
          const f = sorted([...deplie(v, e), x, y]), vv = [...new Set(f)], ee = vv.map(w => f.filter(z => z === w).length), m = med(f);
          return Q({
            title: 'Défi : médiane sur un diagramme en bâtons complété',
            statement: `Le diagramme en bâtons ci-dessous donne les notes sur 20 obtenues à un contrôle par $${N}$ élèves d'une classe.\n${this._h4_svgBatons(v, e, 'Note sur 20')}\nDeux élèves absents passent ensuite le contrôle et obtiennent $${x}$ et $${y}$.\n**Quelle est la médiane des notes de la classe entière ?**`,
            answer: rep(m),
            hint1: 'Ajoute les deux nouvelles notes aux effectifs lus sur le diagramme, puis repère le ou les rangs de la médiane dans la série complète.',
            hint2: `La série complète comporte $${N + 2}$ notes. Cumule les effectifs à partir de la plus petite note pour situer le milieu.`,
            solution: batSol(vv, ee, `Étape 1 (série complète, avec les notes ${x} et ${y}).`),
            _v: { k: '4D1.medBatAjout', v, e, x, y }
          });
        },
        () => {
          let co, n1, n2, x, M; do { co = [1, 2, this.randChoice([2, 3])]; n1 = this.randInt(8, 16); n2 = this.randInt(8, 16); x = this.randInt(6, 20); M = (n1 * co[0] + n2 * co[1] + x * co[2]) / (co[0] + co[1] + co[2]); } while (!Number.isInteger(M * 2));
          const W = co[0] + co[1] + co[2];
          return Q({
            title: 'Défi : note nécessaire pour une moyenne visée',
            statement: `Maé a obtenu $${n1}$ (coefficient $${co[0]}$) et $${n2}$ (coefficient $${co[1]}$). Il reste un contrôle de coefficient $${co[2]}$.\n**Quelle note doit-elle obtenir pour avoir exactement $${fd(M)}$ de moyenne ?**`,
            answer: String(x),
            hint1: 'Note $x$ la note cherchée et écris la moyenne pondérée en fonction de $x$ : tu obtiens une équation.',
            hint2: `${POND} Si la moyenne est $M$ et la somme des coefficients $S$, alors la somme pondérée des notes vaut $M \\times S$.`,
            solution: `**Étape 1 (total nécessaire).** Somme des coefficients : $${co.join(' + ')} = ${W}$, donc la somme pondérée doit être $${fd(M)} \\times ${W} = ${fd(M * W)}$.\n**Étape 2 (déjà obtenu).** $${n1} \\times ${co[0]} + ${n2} \\times ${co[1]} = ${n1 * co[0] + n2 * co[1]}$.\n**Étape 3.** $${co[2]}x = ${fd(M * W)} - ${n1 * co[0] + n2 * co[1]} = ${x * co[2]}$, donc $x = ${x}$.\n**Conclusion :** Maé doit obtenir $${x}$.`,
            _v: { k: '4D1.manq', n1, n2, co, M }
          });
        },
        () => {
          let g1, g2, m1, m2, M;
          do { g1 = this.randInt(10, 30); g2 = this.randInt(10, 30); m1 = this.randInt(8, 16); m2 = this.randInt(8, 16); M = (g1 * m1 + g2 * m2) / (g1 + g2); } while (m1 === m2 || Math.abs(Math.round(M * 100) / 100 - M) > 1e-9);
          return Q({
            title: 'Défi : moyenne de deux groupes réunis',
            statement: `Au collège, les $${g1}$ élèves de 4e A ont $${m1}$ de moyenne à un devoir commun, et les $${g2}$ élèves de 4e B ont $${m2}$.\n**Quelle est la moyenne des deux classes réunies ?**`,
            answer: rep(M),
            hint1: 'La moyenne des deux classes n\'est pas la moyenne des deux moyennes : les classes n\'ont pas le même effectif. Calcule d\'abord le total des points de chaque classe.',
            hint2: `${POND} Ici, les coefficients sont les effectifs des classes.`,
            solution: `**Étape 1 (totaux).** 4e A : $${g1} \\times ${m1} = ${g1 * m1}$ ; 4e B : $${g2} \\times ${m2} = ${g2 * m2}$.\n**Étape 2 (moyenne).** $\\frac{${g1 * m1} + ${g2 * m2}}{${g1} + ${g2}} = \\frac{${g1 * m1 + g2 * m2}}{${g1 + g2}} = ${fd(M)}$.\n**Conclusion :** la moyenne des deux classes est $${fd(M)}$.`,
            _v: { k: '4D1.fusion', g1, g2, m1, m2 }
          });
        },
        () => {
          const n = this.randInt(4, 9), m = this.randInt(8, 15); let x, M;
          do { x = this.randInt(2, 20); M = (n * m + x) / (n + 1); } while (x === m || Math.abs(Math.round(M * 100) / 100 - M) > 1e-9);
          return Q({
            title: 'Défi : moyenne après une note supplémentaire',
            statement: `Après $${n}$ contrôles, la moyenne de Yanis est exactement $${m}$. Il obtient $${x}$ au contrôle suivant (même coefficient).\n**Quelle est sa nouvelle moyenne ?**`,
            answer: rep(M),
            hint1: 'Retrouve d\'abord le total des points obtenus aux premiers contrôles grâce à la moyenne, puis ajoute la nouvelle note et divise par le nouveau nombre de contrôles.',
            hint2: 'Moyenne $= \\frac{\\text{total des points}}{\\text{nombre de notes}}$, donc total des points $=$ moyenne $\\times$ nombre de notes.',
            solution: `**Étape 1 (total initial).** $${n} \\times ${m} = ${n * m}$ points.\n**Étape 2 (nouveau total).** $${n * m} + ${x} = ${n * m + x}$ points pour $${n + 1}$ contrôles.\n**Étape 3.** $\\frac{${n * m + x}}{${n + 1}} = ${fd(M)}$.\n**Conclusion :** sa nouvelle moyenne est $${fd(M)}$.`,
            _v: { k: '4D1.ajoutMoy', n, m, x }
          });
        },
        () => {
          const a = Array.from({ length: 7 }, () => this.randInt(5, 40)); const x = this.randInt(1, 50);
          const m0 = med(a), m1 = med([...a, x]);
          return Q({
            title: 'Défi : médiane après ajout d\'une valeur',
            statement: `Une série comporte les sept valeurs suivantes :\n$$${L(a)}$$\nOn ajoute la valeur $${x}$ à la série.\n**Quelle est la médiane de la nouvelle série ?**`,
            answer: rep(m1),
            hint1: 'Range la nouvelle série (huit valeurs) dans l\'ordre croissant : l\'effectif est maintenant pair.',
            hint2: MED,
            solution: `**Étape 1 (rangement).** $${L(sorted([...a, x]))}$.\n**Étape 2.** Huit valeurs : la médiane est la moyenne des 4e et 5e valeurs, $${sorted([...a, x])[3]}$ et $${sorted([...a, x])[4]}$.\n**Étape 3.** $\\frac{${sorted([...a, x])[3]} + ${sorted([...a, x])[4]}}{2} = ${fd(m1)}$.\n**Remarque :** avant l'ajout, la médiane était $${m0}$.\n**Conclusion :** la nouvelle médiane est $${fd(m1)}$.`,
            _v: { k: '4D1.medAjout', a, x }
          });
        }
      ]
    };
    return T[t];
  },
_h5_tx(x, y, s, o = {}) {
    return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
  },
_h5_ln(x1, y1, x2, y2, o = {}) {
    return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  }
});
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const dec = (x) => G.formatDecimal(x);
const txt = (x) => G.formatDecimal(x, { text: true });
const par = (n) => (n < 0 ? `(${n})` : String(n));
const nom = () => pick(['Lina', 'Sami', 'Inès', 'Hugo', 'Jade', 'Nolan', 'Maya', 'Yanis', 'Rose', 'Adam', 'Zoé', 'Malo']);
const de = (n) => (/^[AEIOUHÉ]/.test(n) ? `d'${n}` : `de ${n}`);
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
erreur_4D1() {
      if (Math.random() < 0.5) {
        const n1 = rnd(2, 6), n2 = rnd(1, 4, [n1]), a = rnd(4, 9), b = a + (n1 + n2) * rnd(1, 2);
        const S = n1 * a + n2 * b, N = n1 + n2;
        return {
          type: 'relations', sujet: 'moyenne pondérée', intro: `$${n1}$ élèves ont eu $${a}$ et $${n2}$ ${n2 > 1 ? 'élèves ont' : 'élève a'} eu $${b}$. ${nom()} calcule la moyenne.`, fausse: 2,
          lignes: [`$${n1} \\times ${a} + ${n2} \\times ${b} = ${S}$`, { t: 'Il y a deux notes différentes, donc on divise par $2$.', c: `2 = ${N}` }, { t: `La moyenne est $${S} \\div 2 = ${dec(S / 2)}$.`, c: `${S / 2} = ${S / N}` }],
          pourquoi: `On divise par l'effectif **total** : il y a $${n1} + ${n2} = ${N}$ élèves.`,
          correction: `La moyenne est $${S} \\div ${N} = ${dec(S / N)}$.`,
          demande: 'Quelle est la moyenne ?', reponse: txt(S / N), cible: `${S}/${N}`,
          indice: 'Le résultat final est-il compris entre les deux notes ?', indice2: 'Combien d\'élèves ont composé ?'
        };
      }
      const s = G.shuffle([rnd(3, 6), rnd(7, 9), rnd(10, 12), rnd(13, 15), rnd(16, 19)]);
      const tri = [...s].sort((x, y) => x - y);
      if (s[2] === tri[2]) [s[2], s[0]] = [s[0], s[2]];
      return {
        type: 'relations', sujet: 'médiane', intro: `Voici cinq valeurs : $${s.join('$ ; $')}$. ${nom()} cherche la médiane.`, fausse: 2, v: { m: tri[2] },
        lignes: [{ t: 'Il y a $5$ valeurs, la médiane est la troisième de la série ordonnée.', c: '5 = 2*2+1' }, { t: `La valeur du milieu est $${s[2]}$, donc la médiane est $${s[2]}$.`, c: `m = ${s[2]}` }],
        pourquoi: 'La série doit d\'abord être rangée dans l\'ordre croissant.',
        correction: `Dans l'ordre : $${tri.join('$ ; $')}$. La médiane est $${tri[2]}$.`,
        demande: 'Quelle est la médiane ?', reponse: tri[2], cible: 'm',
        indice: 'Combien de valeurs sont plus petites que la réponse proposée ? Et plus grandes ?', indice2: 'Range les valeurs avant de chercher celle du milieu.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["4D1"] = "004ebf";
