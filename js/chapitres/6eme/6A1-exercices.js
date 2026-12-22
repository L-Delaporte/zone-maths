// Fichier généré par scripts/build_chapters.js d'après js/generators6e.js, js/erreursCollege.js, js/schemas.js, js/methodes.js, js/complementsCollege.js : ne pas modifier.
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
_6Fgrid(start, target) {
      const n = 8, s = 26, x0 = 30, yTop = 12;
      const W = x0 + n * s + 12, H = yTop + n * s + 30;
      let inner = '';
      for (let i = 0; i <= n; i++) {
        inner += `<line x1="${x0 + i * s}" y1="${yTop}" x2="${x0 + i * s}" y2="${yTop + n * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
        inner += `<line x1="${x0}" y1="${yTop + i * s}" x2="${x0 + n * s}" y2="${yTop + i * s}" stroke="var(--border-color, #94a3b8)" stroke-width="1"/>`;
      }
      for (let i = 0; i < n; i++) {
        inner += this._6svgText(x0 + i * s + s / 2, yTop + n * s + 18, 'ABCDEFGH'[i], { size: 11, weight: '700' });
        inner += this._6svgText(x0 - 10, yTop + (n - 1 - i) * s + s / 2 + 4, String(i + 1), { size: 11, weight: '700' });
      }
      const cell = (p, color, label) => {
        const cx = x0 + (p[0] - 1) * s + s / 2, cy = yTop + (n - p[1]) * s + s / 2;
        return `<circle cx="${cx}" cy="${cy}" r="9" fill="${color}" fill-opacity="0.85"/>` + this._6svgText(cx, cy + 4, label, { size: 10, fill: '#ffffff', weight: '800' });
      };
      inner += cell(start, '#7c3aed', 'R');
      if (target) inner += cell(target, '#16a34a', 'T');
      return this._6svg(W, H, inner, 260);
    },
_6Fcell(p) {
      return 'ABCDEFGH'[p[0] - 1] + p[1];
    },
_6FDIRS: {
      D: { dx: 1, dy: 0, txt: 'vers la droite', arrow: '→' },
      G: { dx: -1, dy: 0, txt: 'vers la gauche', arrow: '←' },
      H: { dx: 0, dy: 1, txt: 'vers le haut', arrow: '↑' },
      B: { dx: 0, dy: -1, txt: 'vers le bas', arrow: '↓' }
    },
_6Frun(start, moves, reps = 1) {
      let [c, r] = start;
      for (let k = 0; k < reps; k++) {
        for (const [d, nb] of moves) {
          c += this._6FDIRS[d].dx * nb;
          r += this._6FDIRS[d].dy * nb;
          if (c < 1 || c > 8 || r < 1 || r > 8) return null;
        }
      }
      return [c, r];
    },
_6FmoveTxt(m) {
      const d = this._6FDIRS[m[0]];
      return `${m[1]} case${m[1] > 1 ? 's' : ''} ${d.txt} (${d.arrow})`;
    },
_6FrandomProg(nMoves, maxStep, reps = 1) {
      for (let tries = 0; tries < 200; tries++) {
        const start = [this.randInt(1, 8), this.randInt(1, 8)];
        const moves = [];
        let last = null;
        for (let i = 0; i < nMoves; i++) {
          let d;
          do { d = this.randChoice(['D', 'G', 'H', 'B']); } while (d === last);
          last = d;
          moves.push([d, this.randInt(1, maxStep)]);
        }
        const end = this._6Frun(start, moves, reps);
        if (end && (end[0] !== start[0] || end[1] !== start[1])) return { start, moves, end };
      }
      return { start: [2, 2], moves: [['D', 2], ['H', 3]], end: [4, 5] };
    },
_6FcellDistractors(start, moves, reps, end) {
      const swapV = moves.map(([d, n]) => [d === 'H' ? 'B' : d === 'B' ? 'H' : d, n]);
      const swapH = moves.map(([d, n]) => [d === 'D' ? 'G' : d === 'G' ? 'D' : d, n]);
      const cands = [];
      const add = p => { if (p && p[0] >= 1 && p[0] <= 8 && p[1] >= 1 && p[1] <= 8) cands.push(this._6Fcell(p)); };
      const run = (mv, rp) => {
        let [c, r] = start;
        for (let k = 0; k < rp; k++) for (const [d, n] of mv) { c += this._6FDIRS[d].dx * n; r += this._6FDIRS[d].dy * n; }
        return [c, r];
      };
      add(run(swapV, reps));
      add(run(swapH, reps));
      if (reps > 1) add(run(moves, 1));
      add([end[0] + 1, end[1]]);
      add([end[0], end[1] - 1]);
      add([end[0] - 1, end[1] + 1]);
      add([end[1], end[0]]);
      return this.shuffle(cands.filter(c => c !== this._6Fcell(end)));
    },
_6Ftrace(start, moves, reps = 1) {
      let [c, r] = start;
      const tours = [];
      for (let k = 0; k < reps; k++) {
        const cells = [this._6Fcell([c, r])];
        for (const [d, nb] of moves) {
          c += this._6FDIRS[d].dx * nb;
          r += this._6FDIRS[d].dy * nb;
          cells.push(this._6Fcell([c, r]));
        }
        tours.push(cells.join(' → '));
      }
      return tours;
    },
_6Fcarte([o, a]) {
      return o === '+' ? `ajouter $${a}$` : o === '-' ? `retirer $${a}$` : `multiplier par $${a}$`;
    },
_6FlisteCartes(ops) {
      return ops.map((op, i) => `${i + 1}. carte « ${this._6Fcarte(op)} »`).join('\n');
    },
_6FexecCartes(x, ops) {
      const sym = o => (o === '*' ? '\\times' : o);
      let v = x;
      const calculs = ops.map(([o, a]) => {
        const nv = o === '+' ? v + a : o === '-' ? v - a : v * a;
        const tex = `${v} ${sym(o)} ${a} = ${nv}`;
        v = nv;
        return tex;
      });
      return {
        out: v,
        calculs,
        premier: `${x} ${sym(ops[0][0])} ${ops[0][1]}`,
        etapes: calculs.map((c, i) => `Carte ${i + 1} (« ${this._6Fcarte(ops[i])} ») : $${c}$.`).join('\n')
      };
    },
_6FtireCartes(n, xMax = 15) {
      for (let tries = 0; tries < 200; tries++) {
        const x = this.randInt(2, xMax);
        const ops = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 6)], ['-', this.randInt(1, 9)]]).slice(0, n);
        let v = x, ok = true;
        for (const [o, a] of ops) {
          v = o === '+' ? v + a : o === '-' ? v - a : v * a;
          if (v <= 0) { ok = false; break; }
        }
        if (ok) return { x, ops };
      }
      return { x: 5, ops: [['+', 3], ['*', 2]] };
    },
generate6A1(tier = 1, mastery = 0) {
      const t = this.resolveTier(tier);
      const base = (title, extra) => Object.assign({ chapterId: '6A1', tier: t, title: t === 4 ? `Défi : ${title}` : title, skill: 'Modéliser' }, extra);
      const gridIntro = (start) => `Un robot R se déplace sur le quadrillage ci-dessous (colonnes A à H, lignes 1 à 8). Il part de la case **${this._6Fcell(start)}**.\n${this._6Fgrid(start)}`;
      const progList = (moves) => moves.map(m => `- avancer de ${this._6FmoveTxt(m)}`).join('\n');
      if (t === 1) {
        const sub = this.randChoice(['case', 'calc', 'pas']);
        if (sub === 'case') {
          const { start, moves, end } = this._6FrandomProg(this.randInt(2, 3), 4);
          const q = base("Exécuter une séquence d'instructions", {
            statement: `${gridIntro(start)}\nIl exécute dans l'ordre les instructions suivantes :\n\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
            hint1: "Exécute les instructions une par une, dans l'ordre, en suivant le robot avec ton doigt.",
            hint2: "Droite/gauche : on change de colonne (lettre). Haut/bas : on change de ligne (numéro).",
            solution: `On suit le trajet en notant la case atteinte après chaque instruction : ${this._6Ftrace(start, moves)[0]}.\nLe robot arrive en **${this._6Fcell(end)}**.`,
            _v: { k: '6A1.case', start, moves, reps: 1 }
          });
          return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, 1, end));
        }
        if (sub === 'calc') {
          const { x, ops } = this._6FtireCartes(2);
          const r = this._6FexecCartes(x, ops);
          return base("Programme de calcul à cartes", {
            statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
            type: 'exact', answer: String(r.out), placeholder: 'Ex : 12',
            hint1: "Applique les cartes dans l'ordre : le nombre obtenu avec une carte est le nombre de départ de la carte suivante.",
            hint2: `Commence par calculer $${r.premier}$.`,
            solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
            _v: { k: '6A1.calc', x, ops }
          });
        }
        const { start, moves } = this._6FrandomProg(this.randInt(3, 4), 4);
        const total = moves.reduce((s, m) => s + m[1], 0);
        return base("Compter les déplacements", {
          statement: `${gridIntro(start)}\nIl exécute les instructions :\n\n${progList(moves)}\n\n**Combien de cases le robot a-t-il parcourues au total ?**`,
          type: 'exact', answer: String(total), placeholder: 'Ex : 9',
          hint1: "Additionne les nombres de cases de chaque instruction.",
          hint2: "Le sens du déplacement ne change pas le nombre de cases parcourues.",
          solution: `$$${moves.map(m => m[1]).join(' + ')} = ${total}$$\nLe robot a parcouru $${total}$ cases.`,
          _v: { k: '6A1.pas', moves }
        });
      }
      if (t === 2) {
        const sub = this.randChoice(['repete', 'poly', 'score']);
        if (sub === 'repete') {
          const reps = this.randInt(2, 3);
          const { start, moves, end } = this._6FrandomProg(2, 2, reps);
          const q = base("Répéter une séquence (boucle)", {
            statement: `${gridIntro(start)}\nIl exécute le programme suivant :\n\n**Répéter ${reps} fois :**\n${progList(moves)}\n\n**Sur quelle case arrive-t-il ?**`,
            hint1: `Les deux instructions sont exécutées ${reps} fois de suite, dans l'ordre.`,
            hint2: "Tu peux calculer le déplacement d'une seule répétition puis le multiplier.",
            solution: `On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, moves, reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nAprès ${reps} répétitions, le robot arrive en **${this._6Fcell(end)}**.`,
            _v: { k: '6A1.case', start, moves, reps }
          });
          return this._6mcq(q, this._6Fcell(end), this._6FcellDistractors(start, moves, reps, end));
        }
        if (sub === 'poly') {
          const P = this.randChoice([[3, 120, 'un triangle équilatéral'], [4, 90, 'un carré'], [5, 72, 'un pentagone régulier'], [6, 60, 'un hexagone régulier'], [8, 45, 'un octogone régulier']]);
          const d = this.randChoice([20, 25, 30, 40, 45, 50, 60, 75, 80, 100]);
          const html = this.renderScratch([
            'quand drapeau cliqué',
            'stylo en position d\'écriture',
            `répéter ${P[0]} fois`,
            `    avancer de ${d} pas`,
            `    tourner droite de ${P[1]} degrés`
          ]);
          return base("Figure tracée par une boucle", {
            statement: `Le lutin exécute le script suivant et trace ${P[2]}.\n${html}\n**Quelle est la longueur totale (en pas) du tracé ?**`,
            type: 'exact', answer: String(P[0] * d), placeholder: 'Ex : 160',
            hint1: `Le bloc « avancer de ${d} pas » est exécuté ${P[0]} fois.`,
            hint2: "Une boucle « répéter n fois » exécute n fois les blocs qu'elle contient.",
            solution: `$$${P[0]} \\times ${d} = ${P[0] * d}$$\nLe tracé mesure $${P[0] * d}$ pas.`,
            _v: { k: '6A1.poly', n: P[0], d }
          });
        }
        const s0 = this.randInt(1, 20), k = this.randInt(3, 10), a = this.randInt(2, 15);
        return base("Répéter une carte (boucle)", {
          statement: `Un programme de calcul reçoit le nombre $${s0}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n- carte « ajouter $${a}$ »\n\n**Quel nombre obtient-on en sortie ?**`,
          type: 'exact', answer: String(s0 + k * a), placeholder: 'Ex : 50',
          hint1: `La boucle applique la carte $${k}$ fois de suite : à chaque passage, on ajoute $${a}$ au nombre obtenu au passage précédent.`,
          hint2: `Commence par calculer $${s0} + ${a}$ : c'est le nombre obtenu après le premier passage.`,
          solution: `**Étape 1.** La boucle applique $${k}$ fois la carte : elle ajoute en tout $${k} \\times ${a} = ${k * a}$.\n**Étape 2.** On part de l'entrée : $${s0} + ${k * a} = ${s0 + k * a}$.\nLa sortie est **$${s0 + k * a}$**.`,
          _v: { k: '6A1.score', s0, n: k, a }
        });
      }
      if (t === 3) {
        const sub = this.randChoice(['depart', 'calc2', 'nbRep']);
        if (sub === 'depart') {
          const { start, moves, end } = this._6FrandomProg(3, 3);
          let cur = end.slice();
          const retour = moves.slice().reverse().map(m => {
            const dir = this._6FDIRS[m[0]];
            const prev = [cur[0] - dir.dx * m[1], cur[1] - dir.dy * m[1]];
            const txt = `on annule « ${this._6FmoveTxt(m)} » : de ${this._6Fcell(cur)} on revient en ${this._6Fcell(prev)}`;
            cur = prev;
            return txt;
          });
          const q = base("Retrouver la case de départ", {
            statement: `Un robot se déplace sur un quadrillage (colonnes A à H, lignes 1 à 8, la ligne 1 étant en bas). Il exécute les instructions :\n\n${progList(moves)}\n\nIl arrive sur la case **${this._6Fcell(end)}**. **De quelle case est-il parti ?**`,
            hint1: "Remonte le programme à l'envers : pars de la case d'arrivée et effectue les déplacements inverses, en commençant par la dernière instruction.",
            hint2: "L'inverse de « droite » est « gauche », l'inverse de « haut » est « bas ».",
            solution: `On remonte le programme depuis ${this._6Fcell(end)}, en commençant par la dernière instruction : ${retour.join(' ; ')}.\nLa case de départ est **${this._6Fcell(start)}**.`,
            _v: { k: '6A1.depart', end, moves }
          });
          const inv = moves.map(([d, n]) => [d, -n]);
          const wrong = this._6FcellDistractors(end, inv, 1, start).filter(c => c !== this._6Fcell(end));
          return this._6mcq(q, this._6Fcell(start), [...wrong, this._6Fcell(end)]);
        }
        if (sub === 'calc2') {
          const { x, ops } = this._6FtireCartes(this.randChoice([2, 3]), 12);
          const r = this._6FexecCartes(x, ops);
          return base("Programme de calcul à plusieurs cartes", {
            statement: `Un programme de calcul s'écrit avec plusieurs cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(ops)}\n\nOn donne le nombre $${x}$ en **entrée**. **Quel nombre obtient-on en sortie ?**`,
            type: 'exact', answer: String(r.out), placeholder: 'Ex : 30',
            hint1: "Les cartes s'appliquent de haut en bas : chaque calcul part du nombre que la carte précédente vient de donner.",
            hint2: `Commence par calculer $${r.premier}$, puis applique la carte suivante à ce résultat.`,
            solution: `L'entrée est $${x}$.\n${r.etapes}\nLa sortie est **$${r.out}$**.`,
            _v: { k: '6A1.calc', x, ops }
          });
        }
        const d = this.randInt(1, 3);
        const k = this.randInt(2, Math.floor(7 / d));
        const horiz = Math.random() < 0.5;
        let start, target;
        if (horiz) { const c = this.randInt(1, 8 - k * d); const r = this.randInt(1, 8); start = [c, r]; target = [c + k * d, r]; }
        else { const r = this.randInt(1, 8 - k * d); const c = this.randInt(1, 8); start = [c, r]; target = [c, r + k * d]; }
        const dirTxt = horiz ? 'vers la droite (→)' : 'vers le haut (↑)';
        return base("Combien de répétitions ?", {
          statement: `Un robot part de la case **${this._6Fcell(start)}** et doit atteindre la case **${this._6Fcell(target)}**.\n${this._6Fgrid(start, target)}\nOn utilise le programme « **répéter ? fois : avancer de ${d} case${d > 1 ? 's' : ''} ${dirTxt}** ».\n**Par quel nombre faut-il remplacer le « ? » ?**`,
          type: 'exact', answer: String(k), placeholder: 'Ex : 3',
          hint1: "Compte le nombre de cases qui séparent le départ de l'arrivée.",
          hint2: `Divise cette distance par $${d}$.`,
          solution: `Distance à parcourir : $${k * d}$ case${k * d > 1 ? 's' : ''}. $${k * d} \\div ${d} = ${k}$ : il faut répéter $${k}$ fois.`,
          _v: { k: '6A1.nbRep', start, target, d }
        });
      }
      const sub = this.randChoice(['condition', 'angle', 'imbrique', 'choixProg']);
      if (sub === 'condition') {
        const s = this.randInt(5, 30), a = this.randInt(2, 9), b = this.randInt(2, 6);
        const x = this.randInt(1, 40);
        const mode = this.randChoice(['sup', 'inf']);
        const cond = mode === 'sup' ? x > s : x < s;
        const res = cond ? x * b : x + a;
        const html = this.renderScratch([
          'quand drapeau cliqué',
          'demander [Choisis un nombre] et attendre',
          'mettre [N] à (réponse)',
          `si (N ${mode === 'sup' ? '>' : '<'} ${s}) alors`,
          `    mettre [N] à (N * ${b})`,
          'sinon',
          `    ajouter ${a} à [N]`,
          'dire (N)'
        ]);
        return base("Instruction conditionnelle (Scratch)", {
          statement: `**Pour aller plus loin** (au-delà du programme de 6e) : ce script utilise une **variable** N et une **instruction conditionnelle** « si … alors … sinon », qui n'exécute qu'une des deux parties selon que la condition est vraie ou fausse.\nOn exécute le script suivant :\n${html}\n**Si l'on répond $${x}$, quel nombre le lutin dit-il ?**`,
          type: 'exact', answer: String(res), placeholder: 'Ex : 24',
          hint1: `Teste d'abord la condition : $${x}$ est-il strictement ${mode === 'sup' ? 'supérieur' : 'inférieur'} à $${s}$ ?`,
          hint2: "Dans un bloc « si … alors … sinon », une seule des deux parties est exécutée : celle du « alors » si la condition est vraie, celle du « sinon » si elle est fausse.",
          solution: cond
            ? `N vaut $${x}$ : la condition est vraie, donc on exécute la partie « alors » et N devient $${x} \\times ${b} = ${res}$.\nLe lutin dit $${res}$.`
            : `N vaut $${x}$ : la condition est fausse, donc on exécute la partie « sinon » et N devient $${x} + ${a} = ${res}$.\nLe lutin dit $${res}$.`,
          _v: { k: '6A1.condition', x, s, a, b, mode }
        });
      }
      if (sub === 'angle') {
        const P = this.randChoice([[3, 'un triangle équilatéral'], [4, 'un carré'], [5, 'un pentagone régulier'], [6, 'un hexagone régulier'], [8, 'un octogone régulier'], [9, 'un ennéagone régulier'], [10, 'un décagone régulier'], [12, 'un dodécagone régulier']]);
        const d = this.randChoice([30, 40, 50, 60, 80]);
        const html = this.renderScratch([
          'quand drapeau cliqué',
          `répéter ${P[0]} fois`,
          `    avancer de ${d} pas`,
          '    tourner droite de ? degrés'
        ]);
        return base("Angle de rotation pour un polygone régulier", {
          statement: `On veut que le lutin trace ${P[1]} (${P[0]} côtés) avec le script :\n${html}\n**Par quel angle (en degrés) faut-il remplacer le « ? » ?**`,
          type: 'exact', answer: String(360 / P[0]), placeholder: 'Ex : 90',
          hint1: "Après avoir tracé toute la figure, le lutin a fait un tour complet sur lui-même : $360^\\circ$.",
          hint2: `Ce tour complet est partagé en $${P[0]}$ rotations égales.`,
          solution: `**Étape 1.** Pour tracer la figure fermée, le lutin effectue $${P[0]}$ rotations identiques et revient dans sa direction de départ : il a tourné d'un tour complet, soit $360^\\circ$.\n**Étape 2.** $360^\\circ \\div ${P[0]} = ${360 / P[0]}^\\circ$.\nIl faut remplacer « ? » par **$${360 / P[0]}$**.`,
          _v: { k: '6A1.angle', n: P[0] }
        });
      }
      if (sub === 'imbrique') {
        const k1 = this.randInt(2, 5), k2 = this.randInt(2, 4), d = this.randChoice([5, 10, 15, 20, 25]), e = this.randInt(0, 1) ? this.randChoice([10, 20, 30]) : 0;
        const total = k1 * (k2 * d + e);
        const html = this.renderScratch([
          'quand drapeau cliqué',
          `répéter ${k1} fois`,
          `    répéter ${k2} fois`,
          `        avancer de ${d} pas`,
          ...(e ? [`    avancer de ${e} pas`] : []),
          '    tourner droite de 90 degrés'
        ]);
        return base("Boucles imbriquées (Scratch)", {
          statement: `Le lutin exécute le script suivant :\n${html}\n**Combien de pas le lutin a-t-il parcourus au total ?**`,
          type: 'exact', answer: String(total), placeholder: 'Ex : 120',
          hint1: `Calcule d'abord la distance parcourue pendant UNE répétition de la grande boucle.`,
          hint2: 'Dans des boucles imbriquées, la boucle intérieure est exécutée en entier à chaque tour de la boucle extérieure.',
          solution: `Une répétition de la grande boucle : $${k2} \\times ${d}${e ? ` + ${e}` : ''} = ${k2 * d + e}$ pas.\n$$${k1} \\times ${k2 * d + e} = ${total}$$`,
          _v: { k: '6A1.imbrique', k1, k2, d, e }
        });
      }
      let start, target, good;
      for (let tries = 0; tries < 100; tries++) {
        const reps = this.randInt(2, 3);
        const pr = this._6FrandomProg(2, 2, reps);
        start = pr.start; target = pr.end; good = { moves: pr.moves, reps };
        if (Math.abs(target[0] - start[0]) + Math.abs(target[1] - start[1]) >= 3) break;
      }
      const fmt = p => `Répéter ${p.reps} fois : ${p.moves.map(([d, n]) => `${n} ${this._6FDIRS[d].arrow}`).join(' puis ')}`;
      const variants = [];
      const opp = { D: 'G', G: 'D', H: 'B', B: 'H' };
      variants.push({ moves: good.moves.map(([d, n]) => [opp[d], n]), reps: good.reps });
      variants.push({ moves: good.moves, reps: good.reps + 1 });
      variants.push({ moves: [good.moves[0], [opp[good.moves[1][0]], good.moves[1][1]]], reps: good.reps });
      variants.push({ moves: [[good.moves[0][0], good.moves[0][1] + 1], good.moves[1]], reps: good.reps });
      variants.push({ moves: good.moves.map(([d, n]) => [d === 'D' || d === 'G' ? (d === 'D' ? 'H' : 'B') : (d === 'H' ? 'D' : 'G'), n]), reps: good.reps });
      const key = p => { const e = this._6Frun(start, p.moves, p.reps); return e ? this._6Fcell(e) : 'hors'; };
      const goodKey = this._6Fcell(target);
      const progs = [good, ...variants.filter(p => key(p) !== goodKey)];
      const correct = fmt(good);
      const opts = progs.slice(1).map(fmt);
      const q = base("Choisir le bon programme", {
        statement: `Un robot part de la case **${this._6Fcell(start)}** et doit arriver sur la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\n**Quel programme convient ?** (→ droite, ← gauche, ↑ haut, ↓ bas ; les nombres sont des cases)`,
        hint1: "Teste chaque programme en simulant les déplacements sur le quadrillage.",
        hint2: "Calcule le déplacement total horizontal et vertical de chaque programme.",
        solution: `Le programme « ${correct} » amène bien le robot de ${this._6Fcell(start)} à ${goodKey}. On note la case atteinte après chaque instruction.\n${this._6Ftrace(start, good.moves, good.reps).map((tr, i) => `Répétition ${i + 1} : ${tr}.`).join('\n')}\nLes autres programmes arrivent sur une autre case ou font sortir le robot du quadrillage.`,
        _v: { k: '6A1.choixProg', start, target, progs: [good, ...variants].map(p => ({ moves: p.moves, reps: p.reps, label: fmt(p) })) }
      });
      return this._6mcq(q, correct, opts);
    }
});
})();
(function () {
'use strict';
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const IDS6 = ['6A1'];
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
G._6X_origWeight('6A1', 1, 3);
G._6X_origWeight('6A1', 2, 3);
G._6X_origWeight('6A1', 3, 3);
G._6X_origWeight('6A1', 4, 4);
G._6X_add('6A1', 1, function () {
    let start, m1, m2, target;
    for (;;) {
      start = [this.randInt(1, 8), this.randInt(1, 8)];
      const d1 = this.randChoice(['D', 'G', 'H', 'B']);
      const d2 = this.randChoice(d1 === 'D' || d1 === 'G' ? ['H', 'B'] : ['D', 'G']);
      m1 = [d1, this.randInt(2, 5)]; m2 = [d2, this.randInt(1, 4)];
      target = this._6Frun(start, [m1, m2]);
      if (target) break;
    }
    const ask = this.randInt(0, 1);
    const shown = [m1, m2].map((m, i) => (i === ask ? `avancer de **?** cases ${this._6FDIRS[m[0]].txt} (${this._6FDIRS[m[0]].arrow})` : `avancer de ${this._6FmoveTxt(m)}`));
    const mm = ask === 0 ? m1 : m2;
    return this._6A_q('6A1', 1, 'Modéliser', {
      title: 'Compléter un programme de déplacement',
      statement: `Un robot R doit aller de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(target)}** (T).\n${this._6Fgrid(start, target)}\nOn lui donne le programme :\n\n1. ${shown[0]}\n2. ${shown[1]}\n\n**Par quel nombre faut-il remplacer le « ? » ?**`,
      type: 'exact', answer: String(mm[1]), placeholder: 'Ex : 3',
      hint1: `L'instruction à compléter est un déplacement ${mm[0] === 'D' || mm[0] === 'G' ? 'horizontal : compare les colonnes (lettres)' : 'vertical : compare les lignes (numéros)'} du départ et de l'arrivée.`,
      hint2: 'Un déplacement vers la droite ou la gauche change seulement la colonne ; un déplacement vers le haut ou le bas change seulement la ligne.',
      solution: `**Étape 1.** Départ ${this._6Fcell(start)}, arrivée ${this._6Fcell(target)}.\n**Étape 2.** ${mm[0] === 'D' || mm[0] === 'G' ? `De la colonne ${'ABCDEFGH'[start[0] - 1]} à la colonne ${'ABCDEFGH'[target[0] - 1]}` : `De la ligne ${start[1]} à la ligne ${target[1]}`}, il y a $${mm[1]}$ case${mm[1] > 1 ? 's' : ''}.\nIl faut remplacer « ? » par **$${mm[1]}$**.`,
      _v: { k: '6A1.completer', start, target, moves: [m1, m2], ask }
    });
  });
G._6X_add('6A1', 2, function () {
    let pr, idx, wrong, reached;
    for (let tries = 0; tries < 200; tries++) {
      pr = this._6FrandomProg(3, 4);
      idx = this.randInt(0, 2);
      const [d, n] = pr.moves[idx];
      const cands = [n + 1, n - 1, n + 2].filter(v => v >= 1 && v <= 6);
      wrong = this.randChoice(cands);
      const mv = pr.moves.map((m, i) => (i === idx ? [d, wrong] : m));
      reached = this._6Frun(pr.start, mv);
      if (reached) break;
    }
    const { start, moves, end } = pr;
    const list = moves.map((m, i) => `${i + 1}. avancer de ${this._6FmoveTxt(i === idx ? [m[0], wrong] : m)}`).join('\n');
    return this._6A_q('6A1', 2, 'Modéliser', {
      title: 'Déboguer un programme',
      statement: `Lina veut que son robot aille de la case **${this._6Fcell(start)}** à la case **${this._6Fcell(end)}** (T).\n${this._6Fgrid(start, end)}\nElle a écrit le programme :\n\n${list}\n\nEn le testant, le robot arrive en **${this._6Fcell(reached)}** au lieu de ${this._6Fcell(end)}. Seul le **nombre de cases de l'instruction ${idx + 1}** est faux.\n**Quel nombre faut-il écrire dans l'instruction ${idx + 1} ?**`,
      type: 'exact', answer: String(moves[idx][1]), placeholder: 'Ex : 2',
      hint1: 'Compare la case atteinte et la case visée : de combien de cases le robot s\'est-il trompé, et dans quelle direction ?',
      hint2: 'Déboguer un programme, c\'est l\'exécuter pas à pas pour repérer l\'instruction qui ne produit pas l\'effet voulu, puis la corriger.',
      solution: `**Étape 1.** On suit le programme écrit par Lina : ${this._6Ftrace(start, moves.map((m, i) => (i === idx ? [m[0], wrong] : m)))[0]}. Le robot arrive en ${this._6Fcell(reached)} au lieu de ${this._6Fcell(end)} : l'écart vient de l'instruction ${idx + 1} (« ${this._6FmoveTxt([moves[idx][0], wrong])} »).\n**Étape 2.** ${wrong > moves[idx][1] ? `Il est allé ${wrong - moves[idx][1]} case${wrong - moves[idx][1] > 1 ? 's' : ''} trop loin` : `Il lui manque ${moves[idx][1] - wrong} case${moves[idx][1] - wrong > 1 ? 's' : ''}`} ${this._6FDIRS[moves[idx][0]].txt} : $${wrong} ${wrong > moves[idx][1] ? '-' : '+'} ${Math.abs(wrong - moves[idx][1])} = ${moves[idx][1]}$.\nIl faut écrire **$${moves[idx][1]}$** dans l'instruction ${idx + 1}.`,
      _v: { k: '6A1.bug', start, end, moves: moves.map((m, i) => (i === idx ? [m[0], null] : m)), idx }
    });
  });
G._6X_add('6A1', 3, function () {
    const mode = this.randChoice(['double', 'mixte', 'alterne']);
    let x, k, ops, hint2;
    if (mode === 'double') {
      x = this.randInt(1, 6); k = this.randInt(3, 5); ops = [['*', 2]];
      hint2 = `Premier passage : calcule $${x} \\times 2$. Le passage suivant repart de ce résultat.`;
    } else if (mode === 'mixte') {
      const a = this.randInt(1, 4);
      x = this.randInt(1, 5); k = this.randInt(2, 4); ops = [['+', a], ['*', 2]];
      hint2 = `Premier passage : calcule $${x} + ${a}$, puis multiplie le résultat par $2$.`;
    } else {
      const b = this.randInt(1, 6), a = b + this.randInt(1, 5);
      x = this.randInt(2, 12); k = this.randInt(3, 6); ops = [['+', a], ['-', b]];
      hint2 = `À chaque passage, on ajoute $${a}$ puis on retire $${b}$ : cherche de combien le nombre augmente en un passage.`;
    }
    let n = x;
    const tours = [];
    for (let i = 0; i < k; i++) {
      const r = this._6FexecCartes(n, ops);
      tours.push(`Passage ${i + 1} : ${r.calculs.map(c => `$${c}$`).join(' ; puis ')}.`);
      n = r.out;
    }
    return this._6A_q('6A1', 3, 'Modéliser', {
      title: 'Répéter une séquence de cartes',
      statement: `Un programme de calcul reçoit le nombre $${x}$ en **entrée**. Il exécute :\n\n**Répéter ${k} fois :**\n${ops.map(op => `- carte « ${this._6Fcarte(op)} »`).join('\n')}\n\n**Quel nombre obtient-on en sortie ?**`,
      type: 'exact', answer: String(n), placeholder: 'Ex : 48',
      hint1: 'Note le nombre obtenu à la fin de chaque passage dans la boucle : c\'est le nombre de départ du passage suivant.',
      hint2,
      solution: `**Étape 1.** On exécute la boucle passage par passage.\n${tours.join('\n')}\n**Étape 2.** Après le dernier passage, la sortie est **$${n}$**.`,
      _v: { k: '6A1.boucleCartes', x, ops, n: k }
    });
  });
G._6X_add('6A1', 4, function () {
    const mode = this.randChoice(['double', 'somme', 'mixte']);
    let lines, ans, sol, v;
    if (mode === 'double') {
      const x = this.randInt(1, 6), k = this.randInt(3, 5);
      lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, '    mettre [N] à (N * 2)', 'dire (N)'];
      const seq = [x]; for (let i = 0; i < k; i++) seq.push(seq[i] * 2);
      ans = seq[k];
      sol = `Valeurs successives de N : ${seq.map(s => `$${s}$`).join(' → ')}.`;
      v = { mode, x, n: k };
    } else if (mode === 'somme') {
      const k = this.randInt(4, 8);
      lines = ['quand drapeau cliqué', 'mettre [S] à 0', 'mettre [C] à 1', `répéter ${k} fois`, '    ajouter (C) à [S]', '    ajouter 1 à [C]', 'dire (S)'];
      ans = (k * (k + 1)) / 2;
      sol = `C prend les valeurs $1, 2, …, ${k}$ et chacune est ajoutée à S : $S = ${Array.from({ length: k }, (_, i) => i + 1).join(' + ')} = ${ans}$.`;
      v = { mode, n: k };
    } else {
      const x = this.randInt(1, 5), a = this.randInt(1, 4), k = this.randInt(2, 4);
      lines = ['quand drapeau cliqué', `mettre [N] à ${x}`, `répéter ${k} fois`, `    ajouter ${a} à [N]`, '    mettre [N] à (N * 2)', 'dire (N)'];
      const seq = [x]; let n = x;
      const st = [];
      for (let i = 0; i < k; i++) { st.push(`$(${n} + ${a}) \\times 2 = ${(n + a) * 2}$`); n = (n + a) * 2; seq.push(n); }
      ans = n;
      sol = `À chaque tour : ${st.join(' ; ')}.`;
      v = { mode, x, a, n: k };
    }
    return this._6A_q('6A1', 4, 'Modéliser', {
      title: 'Variable modifiée dans une boucle',
      statement: `**Pour aller plus loin** : une **variable** garde un nombre en mémoire, et ce nombre peut changer pendant le programme.\nOn exécute le script suivant :\n${this.renderScratch(lines)}\n**Quel nombre le lutin dit-il à la fin ?**`,
      type: 'exact', answer: String(ans), placeholder: 'Ex : 48',
      hint1: 'Fais un tableau avec une ligne par tour de boucle et note la valeur de chaque variable à la fin du tour.',
      hint2: 'Une variable garde sa valeur d\'un tour de boucle au suivant : chaque instruction utilise la valeur la plus récente.',
      solution: `**Étape 1.** On exécute la boucle tour par tour.\n${sol}\n**Étape 2.** À la fin de la boucle, le lutin dit **$${ans}$**.`,
      _v: Object.assign({ k: '6A1.boucleVar' }, v)
    });
  });
G._6X_add('6A1', 4, function () {
    const x = this.randInt(2, 15);
    const pool = this.shuffle([['+', this.randInt(2, 12)], ['*', this.randInt(2, 5)], ['-', this.randInt(1, 9)]]).slice(0, this.randChoice([2, 3]));
    let v = x; const fw = [];
    for (const [o, a] of pool) { const nv = o === '+' ? v + a : o === '-' ? v - a : v * a; fw.push([v, o, a, nv]); v = nv; }
    if (fw.some(s => s[3] <= 0)) return null;
    const res = v;
    const sym = o => (o === '*' ? '\\times' : o);
    const inv = { '+': '-', '-': '+', '*': '\\div' };
    const back = fw.slice().reverse().map(([a0, o, a, nv]) => `$${nv} ${inv[o]} ${a} = ${a0}$`);
    return this._6A_q('6A1', 4, 'Raisonner', {
      title: 'Retrouver le nombre en entrée',
      statement: `Un programme de calcul s'écrit avec des cartes, à appliquer dans l'ordre :\n\n${this._6FlisteCartes(pool)}\n\nLe nombre obtenu en **sortie** est $${res}$. **Quel nombre a-t-on donné en entrée ?**`,
      type: 'exact', answer: String(x), placeholder: 'Ex : 7',
      hint1: 'Remonte le programme à l\'envers : pars de la sortie et défais les cartes en commençant par la dernière.',
      hint2: 'Pour défaire « ajouter » on retire, pour défaire « retirer » on ajoute, pour défaire « multiplier » on divise.',
      solution: `**Étape 1.** On remonte les cartes de la dernière à la première : ${back.join(' ; puis ')}.\n**Étape 2 (vérification).** ${fw.map(([a0, o, a, nv]) => `$${a0} ${sym(o)} ${a} = ${nv}$`).join(' ; ')}.\nLe nombre donné en entrée est **$${x}$**.`,
      _v: { k: '6A1.inverse', ops: pool, res }
    });
  });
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
erreur_6A1() {
      const n = rnd(2, 9), a = rnd(2, 9), m = rnd(2, 5);
      return {
        type: 'relations', sujet: 'suivre un programme', intro: `Programme : choisir un nombre ; ajouter $${a}$ ; multiplier le résultat par $${m}$. ${nom()} choisit $${n}$.`, fausse: 2,
        lignes: [{ t: `On ajoute $${a}$ : $${n} + ${a} = ${n + a}$.`, c: `${n}+${a} = ${n + a}` }, { t: `On multiplie par $${m}$ : $${n} \\times ${m} = ${n * m}$.`, c: `${n * m} = ${(n + a) * m}` }, { t: `Le programme donne $${n * m}$.`, c: `${n * m} = ${(n + a) * m}` }],
        pourquoi: `Le programme demande de multiplier **le résultat**, c'est-à-dire $${n + a}$, et non le nombre de départ.`,
        correction: `$${n + a} \\times ${m} = ${(n + a) * m}$.`,
        demande: 'Quel nombre le programme donne-t-il ?', reponse: (n + a) * m, cible: `(${n}+${a})*${m}`,
        indice: 'Refais le programme pas à pas, en notant chaque résultat.', indice2: 'Chaque instruction s\'applique au dernier nombre obtenu.'
      };
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["6A1"] = "e3afbc";
