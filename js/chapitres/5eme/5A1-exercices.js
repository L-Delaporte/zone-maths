// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
window.MathsGenerators.registerCollege({
generate5A1(tier = 1, mastery = 0) {
    return this._h5_run('5A1', tier, mastery);
  },
_h5_old5A1(tier = 1, mastery = 0) {
    const t = this.resolveTier(tier);
    if (t === 1) {
      if (Math.random() < 0.5) {
        const x = this.randInt(2, 9);
        const a = this.randInt(3, 8);
        const scratchHtml = this.renderScratch([
          "quand drapeau cliqué",
          "demander [Choisir un nombre] et attendre",
          `dire (réponse + ${a})`
        ]);
        return {
          chapterId: '5A1',
          tier: 1,
          title: "Programme de calcul Scratch",
          statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si le nombre entré au départ est $${x}$, quel nombre affiche le lutin ?**`,
          type: "exact",
          answer: String(x + a),
          hint1: `Le script ajoute $${a}$ au nombre de départ : $${x} + ${a}$.`,
          hint2: `Calcul simple : $${x} + ${a} = ${x + a}$.`,
          solution: `$$${x} + ${a} = ${x + a}$$`
        };
      }
      const polys = [
        { name: "un carré", reps: 4, angle: 90 },
        { name: "un triangle équilatéral", reps: 3, angle: 120 },
        { name: "un hexagone régulier", reps: 6, angle: 60 },
        { name: "un octogone régulier", reps: 8, angle: 45 }
      ];
      const p = this.randChoice(polys);
      const step = this.randChoice([30, 40, 50, 60]);
      return {
        chapterId: '5A1',
        tier: 1,
        title: `Angle pour tracer ${p.name} dans Scratch`,
        statement: `Le stylo du lutin est en position d'écriture. On veut tracer ${p.name} avec le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, '    tourner de ? degrés'])}\n**Par quel angle, en degrés, faut-il remplacer le point d'interrogation ?**`,
        type: "exact",
        answer: String(p.angle),
        hint1: `La somme des angles extérieurs pour un tour complet est de 360°. Divise 360 par le nombre de côtés (${p.reps}).`,
        hint2: `Calcul : $\\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$.`,
        solution: `$$\\text{Angle} = \\frac{360^\\circ}{${p.reps}} = ${p.angle}^\\circ$$`
      };
    } else if (t === 2) {
      if (Math.random() < 1 / 3) {
        const allPolys = [
          { name: "Un hexagone régulier", reps: 6, angle: 60 },
          { name: "Un octogone régulier", reps: 8, angle: 45 },
          { name: "Un pentagone régulier", reps: 5, angle: 72 },
          { name: "Un carré", reps: 4, angle: 90 },
          { name: "Un triangle équilatéral", reps: 3, angle: 120 }
        ];
        const p = this.randChoice(allPolys);
        const step = this.randChoice([30, 40, 50, 70]);
        const otherNames = allPolys.filter(x => x.name !== p.name).map(x => x.name);
        const shuffledOthers = this.shuffle(otherNames).slice(0, 3);
        const opts = this.shuffle([p.name, ...shuffledOthers]);
        return {
          chapterId: '5A1',
          tier: 2,
          title: "Reconnaissance de figure Scratch",
          statement: `Le stylo du lutin est en position d'écriture. On exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${p.reps} fois`, `    avancer de ${step}`, `    tourner de ${p.angle} degrés`])}\n**Quel polygone régulier le lutin trace-t-il ?**`,
          type: "mcq",
          options: opts,
          answer: p.name,
          correctIndex: opts.indexOf(p.name),
          hint1: `La boucle comporte ${p.reps} répétitions et tourne de ${p.angle}° (${p.reps} × ${p.angle}° = 360°).`,
          hint2: 'Chaque répétition trace un côté : compte les côtés de la figure, puis cherche le nom du polygone régulier qui en a autant.',
          solution: `$${p.reps}$ répétitions d'angle $${p.angle}°$ font un tour complet : ${p.reps} × ${p.angle}° = 360°. La figure fermée a $${p.reps}$ côtés égaux.\n**Conclusion** : ${p.name[0].toLowerCase()}${p.name.slice(1)}.`
        };
      }
      if (Math.random() < 0.5) {
        const x = this.randInt(2, 8);
        const a = this.randInt(2, 5);
        const b = this.randInt(2, 9);
        const scratchHtml = this.renderScratch([
          "quand drapeau cliqué",
          "demander [Choisir un nombre] et attendre",
          `dire ((réponse * ${a}) + ${b})`
        ]);
        return {
          chapterId: '5A1',
          tier: 2,
          title: "Programme de calcul à 2 étapes Scratch",
          statement: `Un lutin exécute le script suivant :\n${scratchHtml}\n**Si l'on choisit le nombre $${x}$ au départ, quel est le résultat final affiché ?**`,
          type: "exact",
          answer: String(x * a + b),
          hint1: `Effectue d'abord la multiplication par $${a}$, puis ajoute $${b}$.`,
          hint2: `Étape 1 : $${x} \\times ${a} = ${x * a}$. Étape 2 : $${x * a} + ${b} = ${x * a + b}$.`,
          solution: `$$(${x} \\times ${a}) + ${b} = ${x * a} + ${b} = ${x * a + b}$$`
        };
      }
      const reps = this.randInt(4, 8);
      const pas = this.randChoice([10, 15, 20, 25]);
      const total = reps * pas;
      return {
        chapterId: '5A1',
        tier: 2,
        title: "Distance totale dans une boucle Scratch",
        statement: `Un lutin exécute le script suivant :\n${this.renderScratch(['quand drapeau cliqué', `répéter ${reps} fois`, `    avancer de ${pas}`])}\n**Quelle distance totale, en pas, a-t-il parcourue ?**`,
        type: "exact",
        answer: String(total),
        hint1: `Multiplie le nombre de répétitions par le nombre de pas : $${reps} \\times ${pas}$.`,
        hint2: `Calcul : $${reps} \\times ${pas} = ${total}$.`,
        solution: `$$${reps} \\times ${pas} = ${total}\\text{ pas}$$`
      };
    } else if (t === 3) {
      if (Math.random() < 0.5) {
        const start = this.randInt(2, 9);
        const a = this.randInt(2, 4);
        const b = this.randInt(3, 10);
        const finalVal = start * a + b;
        const scratchHtml = this.renderScratch([
          "quand drapeau cliqué",
          "demander [Choisir un nombre] et attendre",
          `dire ((réponse * ${a}) + ${b})`
        ]);
        return {
          chapterId: '5A1',
          tier: 3,
          title: "Retrouver le nombre de départ dans Scratch",
          statement: `Un lutin exécute le script suivant :\n${scratchHtml}\nÀ la fin, **le lutin annonce $${finalVal}$**.\n**Quel nombre de départ avait été choisi ?**`,
          type: "exact",
          answer: String(start),
          hint1: `Remonte les opérations à l'envers : commence par soustraire $${b}$ à $${finalVal}$, puis divise par $${a}$.`,
          hint2: `$(${finalVal} - ${b}) \\div ${a} = ${finalVal - b} \\div ${a} = ${start}$.`,
          solution: `À l'envers : on soustrait $${b}$ ($${finalVal} - ${b} = ${finalVal - b}$), puis on divise par $${a}$ ($${finalVal - b} \\div ${a} = ${start}$).`
        };
      }
      const polys = [
        { name: "pentagone régulier (5 côtés)", n: 5, angle: 72 },
        { name: "décagone régulier (10 côtés)", n: 10, angle: 36 },
        { name: "octogone régulier (8 côtés)", n: 8, angle: 45 },
        { name: "hexagone régulier (6 côtés)", n: 6, angle: 60 }
      ];
      const p = this.randChoice(polys);
      return {
        chapterId: '5A1',
        tier: 3,
        title: `Angle de rotation pour un ${p.name}`,
        statement: `Pour faire tracer un ${p.name} dans Scratch avec une boucle répéter ${p.n} fois, de quel angle extérieur en degrés doit-on tourner à chaque étape ?`,
        type: "exact",
        answer: String(p.angle),
        hint1: `Tour complet : 360° divisé par ${p.n} côtés.`,
        hint2: `Calcul : $\\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$.`,
        solution: `$$\\text{Angle} = \\frac{360^\\circ}{${p.n}} = ${p.angle}^\\circ$$`
      };
    } else {
      const x = this.randInt(2, 6);
      const add = this.randInt(1, 9);
      const res = x * x + add;
      const scratchHtml = this.renderScratch([
        "quand drapeau cliqué",
        "demander [Choisir un nombre] et attendre",
        `dire ((réponse * réponse) + ${add})`
      ]);
      return {
        chapterId: '5A1',
        tier: 4,
        title: "Défi Scratch : programme avec le carré",
        statement: `Soit le script Scratch :\n${scratchHtml}\n**Si le nombre de départ est $${x}$, quel résultat affiche le lutin ?**`,
        type: "exact",
        answer: String(res),
        hint1: `Calcule le carré du nombre de départ ($${x} \\times ${x}$), puis ajoute $${add}$.`,
        hint2: `$${x}^2 + ${add} = ${x * x} + ${add} = ${res}$.`,
        solution: `$$${x} \\times ${x} + ${add} = ${x * x} + ${add} = ${res}$$`
      };
    }
  },
_scratchPolyFig(n = 5) {
    n = Math.max(3, Math.min(20, Math.round(+n) || 5));
    const NAMES = { 3: 'un triangle équilatéral', 4: 'un carré', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 7: 'un heptagone régulier', 8: 'un octogone régulier', 9: 'un ennéagone régulier', 10: 'un décagone régulier', 12: 'un dodécagone régulier' };
    const ext = 2 * Math.PI / n, u = (a) => [Math.cos(a), Math.sin(a)];
    const pts = [[0, 0]];
    for (let k = 0; k < n - 1; k++) { const [x, y] = pts[k], [c, d] = u(Math.PI + k * ext); pts.push([x + c, y + d]); }
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
    const minx = Math.min(...xs), miny = Math.min(...ys), bw = Math.max(...xs) - minx, bh = Math.max(...ys) - miny;
    const k = Math.min(190 / bw, 160 / bh), e = Math.min(40, 0.45 * k), r = Math.min(26, 0.28 * k), a = Math.min(6, 0.16 * k);
    const left = e + 74, top = e + 8, right = e + 62, bottom = e + (n > 6 ? 26 : 8);
    const W = bw * k + left + right, H = bh * k + top + bottom;
    const P = pts.map(([x, y]) => [(x - minx) * k + left, (y - miny) * k + top]);
    const f = (v) => (Math.round(v * 10) / 10).toFixed(1);
    const pt = ([x, y]) => `${f(x)},${f(y)}`;
    const add = ([x, y], t, m) => { const [c, d] = u(t); return [x + c * m, y + d * m]; };
    const tri = (tip, t) => { const base = add(tip, t, -a * 1.6); return [tip, add(base, t + Math.PI / 2, a), add(base, t - Math.PI / 2, a)].map(pt).join(' '); };
    let svg = `<polygon points="${P.map(pt).join(' ')}" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/>`;
    for (let i = 0; i < n; i++) {
      const h = Math.PI + i * ext, A = P[i], B = P[(i + 1) % n];
      if (n <= 8 || i === 0) svg += `<polygon points="${tri(add([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], h, a), h)}" fill="var(--primary, #2563eb)"/>`;
      const E = add(B, h, e), S = add(B, h, r), T = add(B, h + ext, r);
      svg += `<line x1="${f(B[0])}" y1="${f(B[1])}" x2="${f(E[0])}" y2="${f(E[1])}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/>`;
      svg += `<path d="M${pt(S)} A${f(r)} ${f(r)} 0 0 1 ${pt(T)}" fill="none" stroke="#ef4444" stroke-width="${n > 10 ? 2 : 3}"/>`;
      svg += `<polygon points="${tri(add(T, h + ext + Math.PI / 2, a * 0.8), h + ext + Math.PI / 2)}" fill="#ef4444"/>`;
    }
    const lbl = add(P[1], Math.PI, e + 4);
    svg += `<circle cx="${f(P[0][0])}" cy="${f(P[0][1])}" r="4.5" fill="#16a34a"/>`;
    svg += `<text x="${f(P[0][0] + (n > 6 ? 4 : 9))}" y="${f(P[0][1] + (n > 6 ? 22 : -9))}" text-anchor="start" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text>`;
    svg += `<text x="${f(lbl[0])}" y="${f(lbl[1] + 5)}" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text>`;
    const name = NAMES[n] || `un polygone régulier à ${n} côtés`;
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 ${f(W)} ${f(H)}" width="${Math.round(W)}" height="${Math.round(H)}" style="max-width:${Math.round(W)}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace ${name} : à chaque sommet, il tourne du même angle.">${svg}</svg></div>`;
  },
_scratchPolyN(q, hide) {
    const txt = `${q.title || ''} ${String(q.statement || '').replace(/<[^>]*>/g, ' ')}`;
    const NAMES = [[/triangle/i, 3], [/carré/i, 4], [/pentagone/i, 5], [/hexagone/i, 6], [/heptagone/i, 7], [/octogone/i, 8], [/ennéagone/i, 9], [/dodécagone/i, 12], [/décagone/i, 10]];
    const rep = /répéter\s*\$?(\d+)\$?\s*fois/.exec(txt);
    const byName = NAMES.find(([re]) => re.test(txt));
    const n = rep ? +rep[1] : byName ? byName[1] : 5;
    return hide ? (n === 5 ? 6 : 5) : n;
  },
_h5_cfg5A1() {
    const SEQ = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
    const POLY = (q) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin tourne $n$ fois d'un même angle et fait un tour complet ; l'angle de rotation vaut donc $360° \\div n$.\n" + this._scratchPolyFig(this._scratchPolyN(q, /Reconnaissance/.test(q.title || ''))) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
    return {
      old: [3, 2, 1, 1],
      forceH2: true,
      force1: /./,
      ban: /^Angle de rotation pour un/,
      h1: [
        [/Programme de calcul à 2 étapes/, "Commence par le bloc le plus à l'intérieur, puis effectue le calcul qui l'entoure."],
        [/Programme de calcul/, "Remplace la réponse par le nombre de départ, puis applique l'instruction de calcul."],
        [/Angle pour tracer/, q => { const m = /tracer (.+?) dans/.exec(q.title); return `Pour tracer ${m ? m[1] : 'ce polygone'}, le lutin doit faire un tour complet en tournant autant de fois que la figure a de côtés.`; }],
        [/Distance totale/, "Le lutin avance de la même distance à chaque répétition."],
        [/Retrouver le nombre de départ/, "Remonte les calculs, du bloc le plus à l'extérieur vers le plus à l'intérieur, avec les opérations inverses."],
        [/Angle de rotation pour un/, q => { const m = /pour un (.+?) \(/.exec(q.title); return `Pour un ${m ? m[1] : 'polygone régulier'}, un tour complet est partagé en autant d'angles égaux que la figure a de côtés.`; }],
        [/Programme avec le carré/, "Multiplie la réponse par elle-même, puis termine le script."],
        [/Reconnaissance de figure/, "Compte le nombre de répétitions et vérifie que les rotations font un tour complet."]
      ],
      h2: [
        [/Angle|figure/, POLY],
        [/Distance/, "**Boucle « répéter »** : les blocs placés à l'intérieur sont exécutés autant de fois que le nombre indiqué."]
      ],
      h2def: [SEQ, SEQ, SEQ, SEQ],
      f: {
        1: ['ordre_instructions', 'boucle_simple'],
        2: ['perimetre_dessin', 'nb_repetitions', 'apres_boucle'],
        3: ['formule_blocs', 'erreur_script', 'perimetre_angle'],
        4: ['deux_figures', 'escalier', 'formule_inverse']
      }
    };
  },
_h5_gen5A1(t, fam) {
    const R = (a, b, ex) => this.randInt(a, b, ex);
    const LOOP = "**Boucle « répéter $n$ fois »** : les blocs placés à l'intérieur de la boucle sont exécutés $n$ fois de suite, dans l'ordre.";
    const POLY = (n) => "**Polygone régulier dans Scratch** : pour tracer un polygone régulier à $n$ côtés, le lutin avance et tourne $n$ fois du même angle ; il fait un tour complet, donc l'angle de rotation vaut $360° \\div n$.\n" + this._scratchPolyFig(n) + "\nÀ chaque sommet, le lutin tourne du même angle (en rouge) ; toutes ces rotations mises bout à bout font un tour complet.";
    const FORM = "**Programme de calcul en blocs** : le bloc « réponse » contient le nombre saisi ; dans un calcul imbriqué, le bloc le plus à l'intérieur est calculé en premier.";
    const APL = '**Pour aller plus loin** (notion étudiée en 4e).';
    if (fam === 'variable_modifiee') fam = this.randChoice(['boucle_compteur', 'boucle_mult', 'boucle_somme']);
    if (fam === 'ordre_instructions') {
      const ang = R(3, 17) * 10;
      const ask = this.randChoice(['Nombre de pas ?', 'Combien de pas ?', 'Longueur du trait ?']);
      const msg = this.randChoice(['Terminé !', 'Fini !', 'Voilà !', "J'ai fini !"]);
      const txt = { ask: `demander [${ask}] et attendre`, pen: "stylo en position d'écriture", move: 'avancer de (réponse)', turn: `tourner de ${ang} degrés`, say: `dire [${msg}]` };
      const L = {};
      this.shuffle(['A', 'B', 'C', 'D', 'E']).forEach((k, i) => { L[Object.keys(txt)[i]] = k; });
      const blocs = Object.fromEntries(Object.keys(txt).map((r) => [L[r], txt[r]]).sort(([a], [b]) => a.localeCompare(b)));
      const seq = (...roles) => roles.map((r) => L[r]).join(', ');
      const good = seq('ask', 'pen', 'move', 'turn', 'say');
      return this._h5_mcq({
        title: 'Ordonner les instructions d\'un script',
        statement: `On veut écrire un script qui **demande une longueur**, **baisse le stylo**, **trace un trait de cette longueur**, **tourne de $${ang}$ degrés**, puis annonce que c'est fini. On dispose des blocs :\n${Object.entries(blocs).map(([k, v]) => `- **${k}** : « ${v} »`).join('\n')}\n**Dans quel ordre faut-il les placer sous le drapeau vert ?**`,
        hint1: 'Le bloc « réponse » ne contient le nombre saisi qu\'une fois la question posée, et le stylo doit être baissé avant de tracer.',
        hint2: "**Séquence d'instructions** : les blocs s'exécutent de haut en bas, dans l'ordre de l'énoncé ; le premier bloc à placer est donc celui qui pose la question.",
        solution: `On pose d'abord la question (**${L.ask}**), on baisse le stylo (**${L.pen}**), on trace le trait de la longueur saisie (**${L.move}**), on tourne de $${ang}$ degrés (**${L.turn}**), puis on annonce la fin (**${L.say}**).\n**Conclusion** : l'ordre est ${good}. (Inverser ${L.move} et ${L.turn} ferait tourner le lutin avant de tracer : le trait ne partirait pas dans la même direction.)`,
        _v: { k: '5A1.ord', blocs }
      }, good, [seq('ask', 'pen', 'turn', 'move', 'say'), seq('move', 'ask', 'pen', 'turn', 'say'), seq('ask', 'move', 'pen', 'turn', 'say')]);
    }
    if (fam === 'boucle_simple') {
      const n = R(3, 9), isDist = R(0, 1) === 1;
      const u = isDist ? R(5, 12) * 10 : R(2, 5);
      const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, isDist ? `    avancer de ${u}` : `    attendre ${u} secondes`]);
      const res = n * u;
      return this._h5_q({
        title: 'Prévoir l\'effet d\'une boucle',
        statement: `On exécute le script suivant :\n${html}\n**${isDist ? 'De combien de pas le lutin a-t-il avancé au total ?' : 'Combien de secondes ce script dure-t-il au total ?'}**`,
        answer: String(res),
        hint1: 'Repère combien de fois le bloc placé dans la boucle est exécuté, et ce qu\'il fait à chaque passage.',
        hint2: LOOP + (isDist ? ` Ici, à chaque passage, le lutin avance de $${u}$ pas.` : ` Ici, chaque passage dure $${u}$ secondes.`),
        solution: `Le bloc placé dans la boucle est exécuté $${n}$ fois : $${n} \\times ${u} = ${res}$.\n**Conclusion** : ${isDist ? `le lutin a avancé de $${res}$ pas` : `le script dure $${res}$ secondes`}.`,
        _v: { k: '5A1.simple', n, u }
      });
    }
    if (fam === 'apres_boucle') {
      const n = R(3, 8), L = R(2, 9) * 5;
      let M = R(1, 9) * 10;
      if (M === L) M += 10;
      const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `avancer de ${M}`]);
      const res = n * L + M;
      return this._h5_q({
        title: 'Instruction placée après une boucle',
        statement: `On exécute le script suivant :\n${html}\n**De combien de pas le lutin a-t-il avancé au total ?**`,
        answer: String(res),
        hint1: 'Regarde bien quel bloc « avancer » est à l\'intérieur de la boucle et lequel est placé en dessous.',
        hint2: LOOP + ` Ici, la boucle fait avancer le lutin de $${n} \\times ${L}$ pas ; le dernier bloc, placé après la boucle, n'est exécuté qu'une fois.`,
        solution: `**Étape 1** : dans la boucle, le lutin avance de $${n} \\times ${L} = ${n * L}$ pas.\n**Étape 2** : le bloc placé après la boucle n'est exécuté qu'une seule fois : $${M}$ pas de plus.\n**Étape 3** : $${n * L} + ${M} = ${res}$.\n**Conclusion** : le lutin a avancé de $${res}$ pas.`,
        _v: { k: '5A1.apres', n, L, M }
      });
    }
    if (fam === 'formule_blocs') {
      const a = R(2, 9);
      let b = R(2, 9);
      if (b === a) b = b === 9 ? 2 : b + 1;
      const form = R(1, 4);
      const V = {
        1: { bloc: `((réponse + ${a}) * ${b})`, first: `x + ${a}`, then: `multiplié par $${b}$`, ok: `$(x + ${a}) \\times ${b}$`, bad: [`$x + ${a} \\times ${b}$`, `$x \\times ${b} + ${a}$`, `$(x + ${b}) \\times ${a}$`] },
        2: { bloc: `((réponse * ${b}) + ${a})`, first: `x \\times ${b}`, then: `augmenté de $${a}$`, ok: `$x \\times ${b} + ${a}$`, bad: [`$(x + ${a}) \\times ${b}$`, `$x \\times (${b} + ${a})$`, `$x \\times ${a} + ${b}$`] },
        3: { bloc: `((réponse - ${a}) * ${b})`, first: `x - ${a}`, then: `multiplié par $${b}$`, ok: `$(x - ${a}) \\times ${b}$`, bad: [`$x - ${a} \\times ${b}$`, `$x \\times ${b} - ${a}$`, `$(x - ${b}) \\times ${a}$`] },
        4: { bloc: `((réponse * ${b}) - ${a})`, first: `x \\times ${b}`, then: `diminué de $${a}$`, ok: `$x \\times ${b} - ${a}$`, bad: [`$(x - ${a}) \\times ${b}$`, `$${a} - x \\times ${b}$`, `$x \\times ${a} - ${b}$`] }
      }[form];
      const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', `dire ${V.bloc}`]);
      return this._h5_mcq({
        title: 'Du script à l\'expression',
        statement: `On exécute le script suivant :\n${html}\nOn note $x$ le nombre saisi.\n**Quelle expression donne le nombre dit par le lutin ?**`,
        hint1: 'Repère le bloc le plus à l\'intérieur : c\'est le calcul effectué en premier.',
        hint2: FORM + ` Ici, le premier calcul est $${V.first}$.`,
        solution: `Le bloc le plus à l'intérieur donne $${V.first}$. Ce résultat est ensuite ${V.then}.\n**Conclusion** : le lutin dit ${V.ok}.`,
        _v: { k: '5A1.frm', form, a, b }
      }, V.ok, V.bad);
    }
    if (fam === 'formule_inverse') {
      const x = R(2, 12), form = R(1, 2), a = R(2, 9), b = R(2, 6);
      const c = form === 1 ? R(1, Math.min(15, (x + a) * b - 1)) : R(2, 5);
      const F = form === 1 ? (x + a) * b - c : (x * b + a) * c;
      const html = this.renderScratch(['quand drapeau vert pressé', 'demander [Choisir un nombre] et attendre', form === 1 ? `dire (((réponse + ${a}) * ${b}) - ${c})` : `dire (((réponse * ${b}) + ${a}) * ${c})`]);
      const s1 = form === 1 ? F + c : F / c, s2 = form === 1 ? s1 / b : s1 - a;
      return this._h5_q({
        title: 'Défi : retrouver le nombre saisi',
        statement: `Un lutin exécute le script suivant :\n${html}\nÀ la fin, **le lutin dit $${F}$**.\n**Quel nombre a été saisi ?**`,
        answer: String(x),
        hint1: 'Pars du résultat et remonte les calculs, du bloc le plus à l\'extérieur vers le plus à l\'intérieur, avec les opérations inverses.',
        hint2: FORM + (form === 1 ? ` Le dernier calcul effectué retire $${c}$ : commence donc par ajouter $${c}$ au nombre dit.` : ` Le dernier calcul effectué multiplie par $${c}$ : commence donc par diviser le nombre dit par $${c}$.`),
        solution: form === 1
          ? `On remonte les calculs avec les opérations inverses :\n$${F} + ${c} = ${s1}$, puis $${s1} \\div ${b} = ${s2}$, puis $${s2} - ${a} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`
          : `On remonte les calculs avec les opérations inverses :\n$${F} \\div ${c} = ${s1}$, puis $${s1} - ${a} = ${s2}$, puis $${s2} \\div ${b} = ${x}$.\n**Conclusion** : le nombre saisi est $${x}$.`,
        _v: { k: '5A1.inv', form, F, a, b, c }
      });
    }
    if (fam === 'boucle_compteur') {
      const x0 = R(1, 20), n = R(3, 9), k = R(2, 12);
      const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    ajouter ${k} à [X]`, 'dire (X)']);
      return this._h5_q({
        title: 'Pour aller plus loin : variable modifiée dans une boucle',
        statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
        answer: String(x0 + n * k),
        hint1: 'Suis l\'évolution de la variable tour de boucle après tour de boucle (tu peux faire un tableau).',
        hint2: LOOP + ' « ajouter $k$ à [X] » augmente la valeur de X de $k$.',
        solution: `**Étape 1** : au départ, $X = ${x0}$.\n**Étape 2** : la boucle ajoute $${k}$ à $X$, $${n}$ fois : $${n} \\times ${k} = ${n * k}$.\n**Étape 3** : $X = ${x0} + ${n * k} = ${x0 + n * k}$.\n**Conclusion** : le lutin affiche $${x0 + n * k}$.`,
        _v: { k: '5A1.cnt', x0, n, kk: k }
      });
    }
    if (fam === 'perimetre_angle') {
      const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12]), L = R(2, 12) * 10, a = 360 / n;
      return this._h5_q({
        title: 'Polygone qui se referme : longueur tracée',
        statement: `Stylo baissé, un lutin répète « avancer de ${L}, tourner de $${a}$ degrés » jusqu'à ce que la figure se referme exactement pour la première fois.\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
        answer: String(n * L),
        hint1: "Trouve d'abord le nombre de côtés de la figure à partir de l'angle de rotation, puis pense à la longueur de chaque côté.",
        hint2: `Au total, le lutin tourne de $360°$ : pose $360 \\div ${a}$ pour obtenir le nombre de côtés ; chacun mesure $${L}$ pas.`,
        solution: `**Étape 1** : le lutin fait un tour complet, donc il tourne $360 \\div ${a} = ${n}$ fois : la figure a $${n}$ côtés.\n**Étape 2** : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : le lutin a tracé $${n * L}$ pas.`,
        _v: { k: '5A1.pa', n, L }
      });
    }
    if (fam === 'deux_figures') {
      const NS = [3, 4, 5, 6, 8], n1 = this.randChoice(NS), n2 = this.randChoice(NS.filter(x => x !== n1)), L1 = R(2, 8) * 10, L2 = R(2, 8) * 10;
      const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n1} fois`, `    avancer de ${L1}`, `    tourner de ${360 / n1} degrés`, `répéter ${n2} fois`, `    avancer de ${L2}`, `    tourner de ${360 / n2} degrés`]);
      return this._h5_q({
        title: 'Défi : deux polygones à la suite',
        statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${html}\n**Quelle distance totale (en pas) le lutin parcourt-il, stylo baissé ?** (Un segment parcouru deux fois compte deux fois.)`,
        answer: String(n1 * L1 + n2 * L2),
        hint1: "Traite les deux boucles l'une après l'autre : chacune trace son propre polygone.",
        hint2: LOOP + ` Ici, la première boucle trace $${n1} \\times ${L1}$ pas ; calcule de même pour la seconde, puis ajoute.`,
        solution: `**Étape 1** : pendant la première boucle, le lutin parcourt $${n1} \\times ${L1} = ${n1 * L1}$ pas.\n**Étape 2** : pendant la seconde boucle, il parcourt $${n2} \\times ${L2} = ${n2 * L2}$ pas.\n**Étape 3** : $${n1 * L1} + ${n2 * L2} = ${n1 * L1 + n2 * L2}$.\n**Conclusion** : le lutin parcourt $${n1 * L1 + n2 * L2}$ pas. (Les deux polygones partent du même point dans la même direction : leurs premiers côtés se superposent en partie, mais la question porte sur la distance parcourue.)`,
        _v: { k: '5A1.2f', n1, n2, L1, L2 }
      });
    }
    if (fam === 'perimetre_dessin') {
      const n = this.randChoice([3, 4, 5, 6, 8, 10]), L = R(2, 12) * 10;
      const lines = ['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${L}`, `    tourner de ${360 / n} degrés`];
      return this._h5_q({
        title: 'Longueur totale tracée par le lutin',
        statement: `Le stylo du lutin est en position d'écriture. On exécute le script :\n${this.renderScratch(lines)}\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
        answer: String(n * L),
        hint1: 'Compte combien de fois le bloc « avancer » est exécuté, et de combien de pas à chaque fois.',
        hint2: LOOP + ` Ici, à chaque passage, le lutin trace $${L}$ pas.`,
        solution: `Le bloc « avancer de $${L}$ » est exécuté $${n}$ fois : $${n} \\times ${L} = ${n * L}$ pas.\n**Conclusion** : $${n * L}$ pas.`,
        _v: { k: '5A1.per', n, L }
      });
    }
    if (fam === 'nb_repetitions') {
      const n = this.randChoice([3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20]), a = 360 / n;
      return this._h5_q({
        title: 'Nombre de côtés d\'après l\'angle de rotation',
        statement: `Un lutin trace un polygone régulier avec le script : « répéter $n$ fois : avancer de 40, tourner de $${a}$ degrés ».\n**Quelle doit être la valeur de $n$ pour que la figure se referme exactement ?**`,
        answer: String(n),
        hint1: 'Au total, le lutin doit tourner d\'un tour complet : combien de rotations de cet angle faut-il ?',
        hint2: POLY(n === 5 ? 6 : 5) + ` Ici, chaque rotation vaut $${a}°$.`,
        solution: `Le lutin doit tourner de $360°$ au total : $360 \\div ${a} = ${n}$.\n**Conclusion** : $n = ${n}$ (polygone régulier à $${n}$ côtés).`,
        _v: { k: '5A1.rep', a }
      });
    }
    if (fam === 'boucle_mult') {
      const x0 = R(1, 5), n = R(3, 6), m = this.randChoice([2, 3]);
      const html = this.renderScratch(['quand drapeau vert pressé', `mettre [X] à ${x0}`, `répéter ${n} fois`, `    mettre [X] à (X * ${m})`, 'dire (X)']);
      return this._h5_q({
        title: 'Pour aller plus loin : boucle et multiplications successives',
        statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
        answer: String(x0 * Math.pow(m, n)),
        hint1: 'À chaque tour, la nouvelle valeur de X est calculée à partir de l\'ancienne : fais un tableau tour par tour.',
        hint2: LOOP + ' « mettre [X] à (X * m) » remplace X par son produit par $m$.',
        solution: `Valeurs successives de $X$ : $${Array.from({ length: n + 1 }, (_, i) => x0 * Math.pow(m, i)).join(' \\to ')}$.\nAutrement dit $X = ${x0} \\times ${m}^{${n}}$.\n**Conclusion** : le lutin affiche $${x0 * Math.pow(m, n)}$.`,
        _v: { k: '5A1.mul', x0, n, m }
      });
    }
    if (fam === 'erreur_script') {
      const n = this.randChoice([3, 5, 6, 8]), wrong = this.randChoice([60, 90, 120, 45].filter(x => x !== 360 / n && x !== 180 - 360 / n));
      const NM = { 3: 'un triangle équilatéral', 5: 'un pentagone régulier', 6: 'un hexagone régulier', 8: 'un octogone régulier' };
      return this._h5_mcq({
        title: 'Corriger un script de dessin',
        statement: `Pour tracer ${NM[n]}, Noé écrit : « répéter $${n}$ fois : avancer de 50, tourner de $${wrong}$ degrés ». La figure ne se referme pas correctement.\n**Quelle correction faut-il faire ?**`,
        hint1: 'Combien de degrés le lutin tourne-t-il au total avec ce script ? Combien devrait-il tourner pour revenir à son point de départ dans la bonne direction ?',
        hint2: POLY(n) + ` Ici, le polygone a $${n}$ côtés.`,
        solution: `Avec ce script, le lutin tourne au total de $${n} \\times ${wrong} = ${n * wrong}°$ au lieu de $360°$.\nIl faut tourner de $360 \\div ${n} = ${360 / n}°$ à chaque fois.\n**Conclusion** : remplacer $${wrong}$ par $${360 / n}$.`,
        _v: { k: '5A1.err', n, wrong }
      }, `Remplacer ${wrong} par ${360 / n}`, [`Remplacer ${wrong} par ${180 - 360 / n}`, `Répéter ${n + 1} fois au lieu de ${n}`, `Remplacer « avancer de 50 » par « avancer de ${50 * n} »`]);
    }
    if (fam === 'boucle_somme') {
      const n = R(4, 10);
      const html = this.renderScratch(['quand drapeau vert pressé', 'mettre [i] à 0', 'mettre [S] à 0', `répéter ${n} fois`, '    ajouter 1 à [i]', '    ajouter (i) à [S]', 'dire (S)']);
      return this._h5_q({
        title: 'Pour aller plus loin : boucle avec deux variables',
        statement: `${APL} On exécute le script suivant :\n${html}\n**Quelle valeur le lutin affiche-t-il ?**`,
        answer: String(n * (n + 1) / 2),
        hint1: 'Fais un tableau avec une ligne par tour de boucle : valeur de i, puis valeur de S après l\'ajout.',
        hint2: LOOP + " L'ordre des blocs dans la boucle compte : ici, i augmente avant d'être ajouté à S.",
        solution: `À chaque tour, $i$ prend les valeurs $1, 2, \\dots, ${n}$ et on les ajoute à $S$ :\n$S = ${Array.from({ length: n }, (_, i) => i + 1).join(' + ')} = ${n * (n + 1) / 2}$.\n**Conclusion** : le lutin affiche $${n * (n + 1) / 2}$.`,
        _v: { k: '5A1.sum', n }
      });
    }
    const n = R(3, 8), h = R(2, 6) * 10, l = R(2, 6) * 10;
    const html = this.renderScratch(['quand drapeau vert pressé', `répéter ${n} fois`, `    avancer de ${h}`, '    tourner de 90 degrés', `    avancer de ${l}`, '    tourner à gauche de 90 degrés']);
    return this._h5_q({
      title: 'Défi : prévoir un dessin (escalier)',
      statement: `Le lutin, stylo baissé, est orienté vers le haut. On exécute le script :\n${html}\n(« tourner ↻ » fait tourner dans le sens des aiguilles d'une montre, « tourner ↺ » dans l'autre sens.)\n**Quelle longueur totale (en pas) le lutin a-t-il tracée ?**`,
      answer: String(n * (h + l)),
      hint1: 'Décris le dessin obtenu après un tour de boucle (une « marche »), puis compte les marches.',
      hint2: LOOP + ' Seuls les blocs « avancer » tracent un trait ; les rotations ne changent que la direction.',
      solution: `Un tour de boucle trace une marche : $${h}$ pas vers le haut puis $${l}$ pas vers la droite, soit $${h + l}$ pas.\nLa boucle est répétée $${n}$ fois : $${n} \\times ${h + l} = ${n * (h + l)}$ pas.\n**Conclusion** : $${n * (h + l)}$ pas (le dessin est un escalier de $${n}$ marches).`,
      _v: { k: '5A1.esc', n, h, l }
    });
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
erreur_5A1() {
      const d = rnd(2, 9), p = rnd(2, 6), n = rnd(3, 5);
      return {
        type: 'relations', sujet: 'boucle', intro: `La variable x vaut $${d}$ au départ. Le script répète $${n}$ fois : « ajouter $${p}$ à x ». Voici le raisonnement ${de(nom())}.`, fausse: 3,
        lignes: [{ t: `Au départ, x vaut $${d}$.`, c: `${d} = ${d}` }, { t: `Après un tour, x vaut $${d} + ${p} = ${d + p}$.`, c: `${d}+${p} = ${d + p}` }, { t: `Après $${n}$ tours, x vaut $${n} \\times ${d + p} = ${n * (d + p)}$.`, c: `${n * (d + p)} = ${d + n * p}` }],
        pourquoi: `À chaque tour, seul $${p}$ est ajouté : la valeur de départ $${d}$ n'est comptée qu'une fois.`,
        correction: `x vaut $${d} + ${n} \\times ${p} = ${d + n * p}$.`,
        demande: 'Combien vaut x à la fin ?', reponse: d + n * p, cible: `${d}+${n}*${p}`,
        indice: 'Fais un tableau : une ligne par tour.', indice2: 'Qu\'est-ce qui est répété, et qu\'est-ce qui ne l\'est pas ?'
      };
    }
});
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const R = (v) => Math.round(v * 100) / 100;
const INK = 'var(--text-main, #0f172a)', BLUE = 'var(--primary, #2563eb)', RED = 'var(--danger, #dc2626)';
const exo = (o) => Object.assign({ type: 'exact' }, o);
const code = (lignes) => `\n\n\`\`\`text\n${lignes.join('\n')}\n\`\`\`\n\n`;
const L = (x1, y1, x2, y2, c = INK, w = 2) => `<line x1="${R(x1)}" y1="${R(y1)}" x2="${R(x2)}" y2="${R(y2)}" stroke="${c}" stroke-width="${w}"/>`;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
complement_5A1(tier) {
      const m = rnd(2, 9), a = rnd(1, 15), x = rnd(2, 12);
      if (tier === 1) {
        return exo({
          title: 'Sortie d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
          statement: `Voici un programme Scratch. Son **entrée** est le nombre saisi ; sa **sortie** est ce que dit le lutin.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}Quelle est la sortie si l'entrée est $${x}$ ?`, answer: String(m * x + a),
          hint1: 'Remplace le bloc « réponse » par le nombre saisi.', hint2: 'Le bloc le plus à l\'intérieur est calculé en premier.',
          solution: `L'entrée est $${x}$ : le programme calcule $${x} \\times ${m} + ${a} = ${m * x} + ${a} = ${m * x + a}$. La sortie est $${m * x + a}$.`
        });
      }
      if (tier === 2) {
        return exo({
          title: 'Retrouver l\'entrée d\'un programme', skill: 'Distinguer l\'entrée et la sortie d\'un programme',
          statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) + ${a}) * ${m})`])}La **sortie** est $${(x + a) * m}$. Quelle était l'**entrée** ?`, answer: String(x),
          hint1: 'Remonte le programme : pars du résultat et fais les opérations inverses.', hint2: `La dernière opération est une multiplication par $${m}$ : commence par diviser.`,
          solution: `On remonte : $${(x + a) * m} \\div ${m} = ${x + a}$, puis $${x + a} - ${a} = ${x}$. L'entrée était $${x}$.\n\nVérification : $(${x} + ${a}) \\times ${m} = ${(x + a) * m}$.`
        });
      }
      const n = pick([3, 4, 5, 6, 8, 9, 10, 12]), c = pick([20, 30, 40, 50]), n2 = pick([3, 4, 5, 6, 8, 9, 10, 12].filter((k) => k !== n));
      if (tier === 3) {
        return pick([() => exo({
          title: 'Modifier un paramètre : l\'angle', skill: 'Modifier les paramètres d\'un programme',
          statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On remplace le nombre de répétitions par $${n2}$. Par quel nombre faut-il remplacer $${360 / n}$ pour tracer un polygone régulier à $${n2}$ côtés ?`, answer: String(360 / n2),
          hint1: 'Au total, le lutin fait un tour complet.', hint2: 'Un tour complet mesure $360^\\circ$, partagé en rotations égales.',
          solution: `Le lutin tourne $${n2}$ fois du même angle et fait un tour complet : $360 \\div ${n2} = ${360 / n2}$. Il faut écrire $${360 / n2}$ degrés.`
        }), () => exo({
          title: 'Modifier un paramètre : la longueur', skill: 'Modifier les paramètres d\'un programme',
          statement: `Ce script trace un polygone régulier à $${n}$ côtés.${code([`répéter (${n}) fois`, `    avancer de (${c}) pas`, `    tourner à droite de (${360 / n}) degrés`])}On veut que son périmètre soit de $${n * (c + 10)}$ pas. Par quel nombre faut-il remplacer $${c}$ ?`, answer: String(c + 10),
          hint1: 'Le périmètre est la longueur totale parcourue par le lutin.', hint2: `Le lutin avance $${n}$ fois de la même longueur.`,
          solution: `Le lutin avance $${n}$ fois : $${n * (c + 10)} \\div ${n} = ${c + 10}$. Il faut écrire $${c + 10}$ pas.`
        })])();
      }
      const m2 = rnd(2, 9, [m]), e = rnd(2, 9);
      return exo({
        title: 'Défi : régler un programme', skill: 'Modifier les paramètres d\'un programme',
        statement: `Voici un programme Scratch.${code(['quand le drapeau vert est cliqué', 'demander [Choisis un nombre] et attendre', `dire (((réponse) * ${m}) + ${a})`])}On veut que l'entrée $${e}$ donne la sortie $${m2 * e + a}$, en changeant **seulement** le nombre $${m}$. Par quel nombre faut-il le remplacer ?`, answer: String(m2),
        hint1: 'Appelle « $?$ » le nombre à trouver et écris le calcul fait par le programme.', hint2: `Commence par retirer $${a}$ à la sortie voulue.`,
        solution: `Le programme doit calculer $${e} \\times ? + ${a} = ${m2 * e + a}$. Donc $${e} \\times ? = ${m2 * e + a} - ${a} = ${m2 * e}$, et le nombre cherché est $${m2 * e} \\div ${e} = ${m2}$.`
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["5A1"] = "4b2ba2";
