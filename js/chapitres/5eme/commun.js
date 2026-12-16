// Fichier généré par scripts/build_chapters.js d'après js/randomGenerators.js : ne pas modifier.
window.MathsGenerators.registerCollege({
_h5_run(ch, tier, mastery) {
    const t = this.resolveTier(tier);
    const cfg = this['_h5_cfg' + ch]();
    const fams = cfg.f[t] || [];
    const wOld = (cfg.old && cfg.old[t - 1]) || 0;
    let q = null;
    const r = Math.random() * (fams.length + wOld);
    if (r >= fams.length) {
      for (let i = 0; i < 40 && !q; i++) {
        const c = this['_h5_old' + ch](t, mastery);
        if (!(cfg.ban && cfg.ban.test(String(c.title || '')))) q = this._h5_fixOld(c, cfg, t);
      }
    }
    if (!q) {
      const fam = fams[Math.min(fams.length - 1, Math.floor(r))] || fams[0];
      for (let i = 0; i < 25; i++) {
        q = this['_h5_gen' + ch](t, fam);
        if (!this._h5_hintBad(q.hint1, q) && !this._h5_hintBad(q.hint2, q) && q.hint1 !== q.hint2) break;
      }
      // Indice 2 réduit à un rappel de cours général : on le remplace par la première étape du problème posé, le rappel passe dans la correction
      const h2Txt = String(q.hint2 || '');
      const ownH2 = /^\*\*[^*]+\*\*\s*:/.test(h2Txt) && !/\bici\b/i.test(h2Txt) ? this._h5_h2spec(q) : null;
      const ownOk = ownH2 && !this._h5_hintBad(ownH2, q) ? ownH2 : null;
      if (ownOk || this._h5_h2Bare(q)) {
        const spec = ownOk || this._h5_stepHint(q) || this._h5_firstStep(q);
        if (spec && spec !== q.hint1) {
          if (!/Rappel de cours/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${q.hint2}`;
          q.hint2 = spec;
        }
      }
    }
    q.chapterId = ch;
    q.tier = t;
    // Réponse égale à une constante de cours (90, 180, 360, 100…) citée dans un rappel : coïncidence assumée
    if (q.type !== 'mcq' && [10, 12, 24, 60, 90, 100, 180, 360, 1000].includes(+String(q.answer).replace(',', '.'))) q._hintLeakOk = true;
    // 5e : la forme irréductible relève de la 3e ; toute fraction égale à la réponse est acceptée, sauf si l'exercice demande justement de simplifier au maximum
    if (!/irréductible/i.test(String(q.statement || ''))) q.acceptUnreduced = true;
    return q;
  },
_h5_fixOld(q, cfg, t) {
    const title = String(q.title || '');
    const look = (arr) => { for (const [re, txt] of (arr || [])) if (re.test(title)) return typeof txt === 'function' ? txt(q) : txt; return null; };
    const h1 = look(cfg.h1), h2 = look(cfg.h2) || (cfg.h2def ? cfg.h2def[t - 1] : null);
    if (h1 && ((cfg.force1 && cfg.force1.test(title)) || this._h5_hintBad(q.hint1, q))) q.hint1 = h1;
    if (h2 && (cfg.forceH2 || !q.hint2 || q.hint2 === q.hint1 || this._h5_hintBad(q.hint2, q))) {
      // L'indice 2 est une aide propre à l'énoncé ; le rappel de cours général reste dans la correction
      const spec = this._h5_h2spec(q) || this._h5_stepHint(q);
      q.hint2 = spec && spec !== q.hint1 && !this._h5_hintBad(spec, q) ? spec : h2;
    }
    if (h2 && !/Propriété|Règle|Rappel/.test(String(q.solution || ''))) q.solution = `${q.solution}\n\n**Rappel de cours :** ${h2}`;
    return q;
  },
_h5_h2Bare(q) {
    const h2 = String(q.hint2 || '');
    if (!/^\*\*[^*]+\*\*\s*:/.test(h2) || /\bici\b/i.test(h2)) return false;
    const st = new Set(this._h5_nums(q.statement));
    return !this._h5_nums(h2).some(n => st.has(n) && !['1', '2', '3', '4', '10', '100', '180', '360'].includes(n));
  },
_h5_firstStep(q) {
    const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
    // Une phrase d'hypothèse (« On suppose que… ») n'est pas une étape du calcul : on ne la propose pas comme début de résolution
    const lines = sol.split('\n').map(l => l.trim()).filter(l => l && !/Conclusion|^\(|^On suppose\b/.test(l));
    if (lines.length < 2) return null;
    const s = lines[0].replace(/^\*\*Étape 1\*\*\s*:\s*/, '').replace(/^1\.\s*/, '');
    if (/:$/.test(s) || /^[-•|]/.test(s)) return null;
    const h = `Commence ainsi : ${s}`;
    if (this._h5_hintBad(h, q)) return null;
    if (q.type === 'mcq' && q.options) {
      // Réponse livrée : la bonne proposition figure (presque) mot pour mot dans l'indice
      const words = x => String(x).toLowerCase().replace(/[$*]/g, ' ').split(/[^a-zà-ÿ0-9]+/).filter(w => w.length >= 4);
      const good = words(q.options[q.correctIndex]), inH = new Set(words(h));
      if (good.length && good.filter(w => inH.has(w)).length >= 0.6 * good.length) return null;
    }
    return h;
  },
_h5_stepHint(q) {
    const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
    const maths = [...sol.matchAll(/\$\$([\s\S]+?)\$\$|\$([^$\n]+)\$/g)].map(m => m[1] || m[2]);
    const flat = s => String(s).replace(/\s/g, '');
    const stFlat = flat(q.statement);
    for (let i = 0; i < maths.length; i++) {
      const m = maths[i].trim();
      if (/\\implies|\\Rightarrow|\\quad|\\text\{ et/.test(m)) continue;
      let parts = m.replace(/(^|[^<>\\])=(?!=)/g, '$1\u0001').split('\u0001').map(s => s.trim()).filter(Boolean);
      parts = parts.filter((p, j) => j === 0 || p !== parts[j - 1]);
      if (parts.length < 4) continue;
      parts.splice(-2);
      while (parts.length >= 2) {
        const h = `Pose le calcul : $${parts.join(' = ')}$. Il te reste à le terminer.`;
        if (!stFlat.includes(flat(parts[parts.length - 1])) && !this._h5_hintBad(h, q)) return h;
        parts.pop();
      }
    }
    return null;
  },
_h5_h2spec(q) {
    const title = String(q.title || '');
    const st = String(q.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
    const sol = String(q.solution || '').replace(/\n\n\*\*Rappel de cours[\s\S]*$/, '');
    const M = [...st.matchAll(/\$\$?([^$]+)\$\$?/g)].map(x => x[1].trim());
    const m = re => st.match(re) || [];
    const lens = [...st.matchAll(/= (\d+(?:\{,\}\d+)?)\\text\{ cm\}/g)].map(x => x[1]).sort((a, b) => parseFloat(a.replace('{,}', '.')) - parseFloat(b.replace('{,}', '.')));
    const degs = [...st.matchAll(/= (\d+)\^\\circ/g)].map(x => x[1]);
    const rows = [...st.matchAll(/^\|(?![:-])[^|]*\|\s*\$([^$]*)\$\s*\|\s*\$([^$]*)\$\s*\|/gm)].map(r => [r[1], r[2]]);
    const pows = [...st.matchAll(/(\d+)\^\{?(\d+)\}?/g)].filter(x => +x[2] >= 2 && +x[2] <= 5).map(x => `$${x[0]} = ${Array(+x[2]).fill(x[1]).join(' \\times ')}$`);
    const OP = { somme: 'additionne', différence: 'soustrait', produit: 'multiplie', quotient: 'divise', division: 'divise' };
    const T = [
      [/Vocabulaire fondamental/, () => { const w = (m(/\b(somme|différence|produit|quotient)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Le mot « ${w} » indique que l'on ${OP[w]} les deux nombres : écris ce calcul, puis effectue-le.` : null; }],
      [/Nommer les termes/, () => { const w = (m(/\b(somme|différence|produit|quotient|division)\b/i)[1] || '').toLowerCase(); return OP[w] ? `Il s'agit d'une ${w} : cherche le nom donné aux nombres que l'on ${OP[w]}.` : null; }],
      [/Nature d'un calcul/, () => M[0] ? `Dans $${M[0]}$, repère ce qui est prioritaire, puis demande-toi quelle opération reste à faire tout à la fin.` : null],
      [/Somme de deux nombres opposés/, () => { const d = m(/\d+/)[0]; return d ? `Ces deux nombres ont la même distance à zéro, $${d}$, et des signes contraires : ils sont opposés.` : null; }],
      [/Opposé d'un nombre/, () => { const d = m(/\d+/)[0]; return d ? `L'opposé a la même distance à zéro, ici $${d}$ : seul le signe change.` : null; }],
      [/Comparaison de nombres relatifs \(le plus (grand|petit)\)/, () => {
        const g = /grand/.test(title), n = [...st.matchAll(/\$([+-]?\d+)\$/g)].map(x => x[1]);
        if (n.length < 2) return null;
        if (n[0][0] === '-' && n[1][0] === '-') return `Les distances à zéro sont $${n[0].slice(1)}$ et $${n[1].slice(1)}$. Entre deux nombres négatifs, le plus ${g ? 'grand est le plus proche' : 'petit est le plus éloigné'} de zéro.`;
        return `Regarde d'abord les signes de $${n[0]}$ et $${n[1]}$ : un nombre négatif est toujours plus petit qu'un nombre positif.`;
      }],
      [/Comparaison à l'aide de la distance à zéro/, () => { const n = [...st.matchAll(/\$-(\d+)\$/g)].map(x => x[1]); return n.length >= 2 ? `Les distances à zéro sont $${n[0]}$ et $${n[1]}$ : lequel des deux nombres est le plus proche de zéro, donc le plus à droite ?` : null; }],
      [/Chaîne de calculs de relatifs/, () => { const c = m(/\[([^\]]+)\]/)[1]; return c ? `Commence par l'intérieur du crochet : $${c.trim()}$. Remplace chaque soustraction par l'addition de l'opposé, puis reporte le résultat.` : null; }],
      [/numérateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{x\}\{(\d+)\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[2]}}{${f[2]} \\times ${f[3] / f[2]}}$ et calcule le numérateur.` : null; }],
      [/dénominateur manquant$/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}\s*=\s*\\frac\{(\d+)\}\{x\}/); return f[0] ? `Écris $\\frac{${f[1]} \\times ${f[3] / f[1]}}{${f[2]} \\times ${f[3] / f[1]}}$ et calcule le dénominateur.` : null; }],
      [/Comparer une fraction à 1/, () => { const f = m(/\\frac\{(\d+)\}\{(\d+)\}/); return f[0] ? `Ici, compare le numérateur $${f[1]}$ et le dénominateur $${f[2]}$ : lequel est le plus grand ?` : null; }],
      [/Coefficient multiplicateur entre fractions/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Cherche le nombre $k$ tel que $${f[0][1]} \\times k = ${f[1][1]}$.` : null; }],
      [/Comparaison de fractions de même dénominateur/, () => { const f = [...st.matchAll(/\\frac\{(\d+)\}\{(\d+)\}/g)]; return f.length >= 2 ? `Le dénominateur commun est $${f[0][2]}$ : compare seulement les numérateurs $${f[0][1]}$ et $${f[1][1]}$.` : null; }],
      [/Addition à trou/, () => { const f = m(/\\frac\{(\d+)\}\{\d+\}\s*\+\s*\\frac\{x\}\{\d+\}\s*=\s*\\frac\{(\d+)\}/); return f[0] ? `Cherche le nombre qui, ajouté à $${f[1]}$, donne $${f[2]}$.` : null; }],
      [/Identifier la base/, () => pows[0] ? `Écris ${pows[0]} : le nombre qui se répète est la base.` : null],
      [/Identifier l'exposant/, () => pows[0] ? `Écris ${pows[0]} : le nombre de facteurs égaux est l'exposant.` : null],
      [/dont le carré est donné/, () => { const n = m(/x\^2 = (\d+)/)[1]; return n ? `Cherche dans la table des carrés un nombre $x$ tel que $x \\times x = ${n}$.` : null; }],
      [/Comparer deux puissances|Calcul combiné avec des puissances|Vrai ou Faux|Priorités opératoires : produits/, () => pows.length ? `Commence par écrire les puissances sous forme de produit : ${pows.join(' ; ')}.` : null],
      [/Priorités opératoires : parenthèses/, () => { const c = m(/\(([^()]*\^[^()]*)\)/)[1]; return c ? `Commence par la parenthèse : dans $${c.trim()}$, la puissance est prioritaire.` : null; }],
      [/Valeur d'une expression littérale \(b - ax\)/, () => { const f = m(/([A-Z]) = (\d+) - (\d+)x/), x = m(/x = (\d+)/)[1]; return f[0] && x ? `Remplace $x$ par sa valeur : $${f[1]} = ${f[2]} - ${f[3]} \\times ${x}$. Effectue d'abord le produit.` : null; }],
      [/Résoudre ax \+ b = c/, () => { const f = m(/(\d+)x \+ (\d+) = (\d+)/); return f[0] ? `Cherche d'abord la valeur de $${f[1]}x$ : quel nombre, augmenté de $${f[2]}$, donne $${f[3]}$ ?` : null; }],
      [/Distance à zéro sur un axe/, () => `Le signe de l'abscisse indique seulement de quel côté de l'origine se trouve le point. Compte les graduations qui le séparent de l'origine.`],
      [/Lecture d'(ordonnée|abscisse)/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Dans $(${c[1]} ; ${c[2]})$, le premier nombre est l'abscisse et le second l'ordonnée.` : null; }],
      [/Position d'un point sur les axes/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Pars de l'origine avec les coordonnées $(${c[1]} ; ${c[2]})$ : déplace-toi horizontalement de l'abscisse, puis verticalement de l'ordonnée. Sur quelle droite restes-tu ?` : null; }],
      [/Symétrie par rapport à l'axe des abscisses/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite verticale, de part et d'autre de l'axe horizontal $(Ox)$.` : null; }],
      [/Symétrie par rapport à l'axe des ordonnées/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le point $(${c[1]} ; ${c[2]})$ et son symétrique sont sur une même droite horizontale, de part et d'autre de l'axe vertical $(Oy)$.` : null; }],
      [/Symétrie centrale par rapport à l'origine/, () => { const c = m(/\((-?\d+) ; (-?\d+)\)/); return c[0] ? `Le symétrique de $(${c[1]} ; ${c[2]})$ est de l'autre côté de l'origine, à la même distance : chaque coordonnée est remplacée par son opposée.` : null; }],
      [/Définition de la symétrie centrale/, () => `Un demi-tour autour du centre amène le point sur son image : le point, le centre et l'image sont alignés. Où se trouve alors le centre, sachant qu'il est à la même distance des deux autres ?`],
      [/Angle du demi-tour/, () => `Un tour complet mesure $360^\\circ$ : quelle fraction de ce tour représente un demi-tour ?`],
      [/Position relative d'une droite/, () => `Imagine la droite tournée d'un demi-tour autour du centre : sa direction change-t-elle ? Regarde ensuite si, d'après l'énoncé, elle passe par le centre.`],
      [/Conservation des angles/, () => `Découpe mentalement l'angle et fais-lui faire un demi-tour : son ouverture change-t-elle ?`],
      [/Conservation de l'aire/, () => `Fais faire un demi-tour à la figure autour du centre : change-t-elle de forme ou de dimensions ?`],
      [/Angles d'un triangle équilatéral/, () => `Note $a$ la mesure commune des trois angles : on a $a + a + a = 180^\\circ$.`],
      [/Somme des angles d'un triangle/, () => degs.length >= 2 ? `Additionne d'abord les angles connus : $${degs[0]}^\\circ + ${degs[1]}^\\circ$.` : null],
      [/isocèle \(Angle à la base connu\)/, () => degs[0] ? `Les deux angles à la base mesurent chacun $${degs[0]}^\\circ$ : additionne-les, puis pense à la somme des angles du triangle.` : null],
      [/figure combinée/, () => degs[0] ? `Première étape, dans le triangle rectangle : les deux angles aigus ont pour somme $90^\\circ$, et l'un d'eux mesure $${degs[0]}^\\circ$.` : null],
      [/Triangle possible/, () => lens.length === 3 ? `La plus grande longueur est $${lens[2]}$ cm : calcule $${lens[0]} + ${lens[1]}$, puis compare les deux résultats.` : null],
      [/Trois longueurs et points alignés/, () => lens.length === 3 ? `Calcule $${lens[0]} + ${lens[1]}$ et compare le résultat à $${lens[2]}$.` : null],
      [/Caractérisation des quadrilatères/, () => `Relève la seule information donnée en plus de « parallélogramme », associe-la à la famille qu'elle caractérise et ne conclus pas au-delà de ce qui est donné.`],
      [/Diagonales d'un losange/, () => `L'angle demandé a pour sommet le centre $O$ : ses côtés portent les deux diagonales du losange. Quelle est leur position relative ?`],
      [/Faces latérales d'un prisme/, () => `Chaque côté de la base donne exactement une face latérale : compte les côtés de la base.`],
      [/Conversion de volume : dm/, () => `Un décimètre cube contient exactement un litre : compare l'unité de départ et l'unité demandée.`],
      [/Lecture d'un effectif maximal/, () => { const n = [...st.matchAll(/ : \$(\d+)\$/g)].map(x => `$${x[1]}$`); return n.length >= 2 ? `Compare un à un les effectifs de la liste : ${n.join(', ')}, et retiens le plus grand.` : null; }],
      [/Retrouver un effectif manquant/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => x[1]); return n.length >= 3 ? `Additionne d'abord les effectifs connus : $${n.slice(1).join(' + ')}$, puis compare à l'effectif total.` : null; }],
      [/Fréquence sous forme de fraction/, () => { const n = [...st.matchAll(/\$(\d+)\$/g)].map(x => +x[1]); return n.length >= 2 ? `Repère les deux nombres utiles : l'effectif du groupe, $${Math.min(n[0], n[1])}$, et l'effectif total, $${Math.max(n[0], n[1])}$. Lequel va au numérateur ?` : null; }],
      [/nombre premier/, () => `Écris la liste des numéros, puis barre $1$ (qui n'est pas premier) et tout nombre qui a un diviseur autre que $1$ et lui-même.`],
      [/Probabilité en pourcentage (sur|dans)/, () => { const n = m(/soit \$?(\d+)\$? (?:jetons|boules)/)[1]; return n ? `Écris d'abord la probabilité sous forme de fraction de dénominateur $${n}$, puis cherche une fraction égale de dénominateur $100$.` : null; }],
      [/Dé à \d+ faces/, () => { const n = m(/à \$?(\d+)\$? faces/)[1]; return n ? `Parmi les $${n}$ faces, écris la liste de celles qui conviennent, puis compte-les.` : null; }],
      [/^Coefficient de proportionnalité/, () => rows.length >= 2 ? `Choisis une colonne : le coefficient est le nombre par lequel on multiplie $${rows[0][0]}$ pour obtenir $${rows[1][0]}$.` : null],
      [/Reconnaître un tableau de proportionnalité/, () => rows.length >= 2 ? `Calcule le quotient dans la première colonne : $\\frac{${rows[1][0]}}{${rows[0][0]}}$, puis fais de même dans la seconde.` : null],
      [/Calculer une valeur dans un tableau/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Dans la colonne du point d'interrogation, la première ligne vaut $${rows[0][1]}$ : applique-lui le coefficient $${k}$.` : null; }],
      [/Retrouver la valeur de départ/, () => { const k = m(/vaut \$([\d{},]+)\$/)[1]; return rows.length >= 2 && k ? `Cherche le nombre qui, multiplié par $${k}$, donne $${rows[1][1]}$.` : null; }],
      [/Quatrième proportionnelle dans un tableau/, () => { const f = m(/\$(\d+)\\text\{ kg\}\$ de [^$]*\$(\d+)\$ €/); return f[0] ? `Commence par le prix d'un kilogramme : $${f[2]} \\div ${f[1]}$.` : null; }],
      [/Consommation de carburant/, () => { const d = [...st.matchAll(/\$(\d+)\\text\{ km\}\$/g)].map(x => x[1]); return d.length >= 2 ? `Compare les distances : pose $${d[1]} \\div ${d[0]}$ pour savoir combien de fois le trajet contient $${d[0]}$ km.` : null; }],
      [/Prix soldé après une réduction/, () => { const f = m(/\$(\d+)\$ €[\s\S]*?\$(\d+)\\?%\$/); return f[0] ? `Calcule d'abord la remise : $\\frac{${f[2]}}{100} \\times ${f[1]}$ euros.` : null; }],
      [/Calcul d'un pourcentage d'une quantité/, () => { const f = m(/\$(\d+)\$[^$]*\$(\d+)\\?%\$/); return f[0] ? `Écris le calcul à effectuer : $\\frac{${f[2]}}{100} \\times ${f[1]}$.` : null; }],
      [/Vitesse en \d+ minutes/, () => { const f = m(/en (\d+) minutes/)[1]; return f ? `Cherche combien de fois $${f}$ minutes sont contenues dans une heure : la distance est multipliée par ce nombre.` : null; }],
      [/Programme de calcul Scratch/, () => { const c = (sol.match(/\$\$([^$=]+) =/) || [])[1]; return c ? `Remplace « réponse » par le nombre choisi : le lutin calcule $${c.trim()}$.` : null; }],
      [/Distance totale dans une boucle/, () => { const p = m(/avancer de (\d+) pas/)[1]; return p ? `À chaque répétition, le lutin avance de $${p}$ pas : écris le produit à effectuer avec le nombre de répétitions.` : null; }],
      [/Retrouver le nombre de départ dans Scratch/, () => { const c = (sol.match(/\(\$(\d+ - \d+) = /) || [])[1]; return c ? `Commence par annuler la dernière opération : $${c}$. Il restera à annuler la multiplication.` : null; }],
      [/Reconnaissance de figure/, () => 'Le lutin trace un côté à chaque répétition : compte les répétitions pour connaître le nombre de côtés, puis cherche le nom du polygone régulier qui a ce nombre de côtés.'],
      [/Longueur du segment image|Conservation de la longueur d'un segment/, () => "Un demi-tour déplace le segment sans l'étirer : compare $[A'B']$ avec le segment de départ et cherche sa longueur dans l'énoncé."],
      [/Côtés opposés d'un parallélogramme/, () => { const a = m(/on donne \$([A-Z]+) =/)[1], b = m(/côté opposé \$([A-Z]+)\$/)[1]; return a && b ? `Ici, $[${a}]$ et $[${b}]$ se font face dans le parallélogramme : repère la longueur donnée et applique la propriété.` : null; }],
      [/Angles opposés d'un parallélogramme/, () => "Ici, les sommets $A$ et $C$ se font face dans le parallélogramme $ABCD$ : repère la mesure donnée et applique la propriété."],
      [/Reconnaître une paire d'angles/, () => {
        const a = sol.match(/même sommet \$([A-Z])\$/), b = sol.match(/sommets différents \(\$([A-Z])\$ et \$([A-Z])\$\)/);
        if (a) return `Ici, les angles $x$ et $y$ ont le même sommet $${a[1]}$ : ont-ils un côté commun, ou leurs côtés sont-ils dans le prolongement l'un de l'autre ?`;
        if (b) return `Ici, les angles $x$ et $y$ ont deux sommets différents, $${b[1]}$ et $${b[2]}$ : sont-ils du même côté de la sécante ou de part et d'autre ? Sont-ils entre les deux droites ?`;
        return null;
      }],
      [/Démontrer que deux droites/, () => { const k = sol.match(/marqués sont (alternes-internes|correspondants)/); return k ? `Ici, les deux angles marqués sont ${k[1]} : si les droites étaient parallèles, que saurais-tu de leurs mesures ? Compare ensuite avec ce que tu lis sur la figure.` : null; }],
      [/les droites sont-elles parallèles/, () => { const k = sol.match(/angle de \$(\d+)°\$ mesure/); return k ? `Ici, commence par l'angle de $${k[1]}°$ : calcule l'angle qui lui est adjacent, puis compare-le à l'autre angle marqué.` : null; }],
      [/Quelle mesure pour que les droites/, () => "Ici, repère le nom de la paire formée par l'angle $x$ et l'angle dont la mesure est écrite. Pour que $(d)$ et $(d')$ soient parallèles, que doit-on avoir entre ces deux mesures ?"],
      [/Lire un diagramme en barres/, () => { const c = m(/catégorie « ([^»]+?) »/)[1]; return c ? `Ici, repère la barre « ${c} » et suis son sommet horizontalement jusqu'à l'axe des effectifs ; regarde d'abord de combien on avance à chaque graduation.` : null; }],
      [/Repérer un maximum sur un graphique/, () => /\*\*(En quelle|Quel jour|Quel mois|À quel|Quelle heure)/.test(st) ? "Ici, repère le point le plus haut, puis descends verticalement jusqu'à l'axe horizontal : c'est cette graduation qu'il faut donner, pas la hauteur du point." : null],
      [/Pourcentage simple/, () => { const k = sol.match(/\$(\d+) \\times \\dfrac\{(\d+)\}\{100\}/); return k ? `Ici, tu cherches $${k[2]}\\,\\%$ de $${k[1]}$ : écris le calcul $${k[1]} \\times \\dfrac{${k[2]}}{100}$, puis cherche comment le faire de tête.` : null; }],
      [/Point à placer pour tracer/, () => { const k = sol.match(/Pour \$([a-zA-Z]) = ([^$]+)\$/); return k ? `Ici, cherche dans le tableau la colonne où $${k[1]} = ${k[2]}$ : ce nombre donne l'abscisse du point, et celui écrit juste en dessous donne son ordonnée.` : null; }],
      [/Placer un point de coordonnées/, () => {
        const c = m(/\$([A-Z])\((-?[\d{},]+) ; (-?[\d{},]+)\)\$/);
        if (!c[3]) return null;
        const sens = (v, pos, neg) => (/^-/.test(v) ? neg : (/^0(\{,\}0*)?$/.test(v) ? null : pos));
        const a = sens(c[2], 'vers la droite', 'vers la gauche'), b = sens(c[3], 'vers le haut', 'vers le bas');
        return `Ici, pour $${c[1]}(${c[2]} ; ${c[3]})$ : ${a ? `l'abscisse $${c[2]}$ te fait partir ${a}` : "l'abscisse nulle te laisse sur l'axe vertical"}, puis ${b ? `l'ordonnée $${c[3]}$ te fait aller ${b}` : "l'ordonnée nulle te laisse sur l'axe horizontal"}.`;
      }],
      [/Placer des parenthèses/, () => { const n = m(/donne \*\*(-?\d+)\*\*/)[1]; return M[0] && n ? `Ici, calcule d'abord $${M[0]}$ sans parenthèses : obtiens-tu $${n}$ ? Sinon, essaie d'entourer une addition ou une soustraction : quelle opération se fait alors en premier ?` : null; }],
      [/Nature d'un parallélogramme/, () => { const d = m(/tel que : ([^\n]+?)\.(?:\n|$)/)[1]; return d ? `Ici, tu sais que : ${d}. Décide d'abord si cela donne un angle droit ou des diagonales de même longueur, puis si cela donne deux côtés consécutifs égaux ou des diagonales perpendiculaires.` : null; }],
      [/Compléter un tableau de proportionnalité/, () => {
        const tb = st.split('\n').filter(l => /^\|(?!\s*:?-)/.test(l)).map(l => l.split('|').slice(2, -1).map(c => c.replace(/\$/g, '').trim()));
        if (tb.length < 2) return null;
        const j = tb[0].findIndex((v, i) => v !== '?' && v !== '0' && tb[1][i] && tb[1][i] !== '?');
        if (j < 0) return null;
        const fin = tb[0].includes('?') ? "Dans la colonne du point d'interrogation, tu connais le nombre du bas : fais l'opération inverse." : "Fais de même dans la colonne du point d'interrogation.";
        return `Ici, prends une colonne complète : pour passer de $${tb[0][j]}$ à $${tb[1][j]}$, on multiplie par le même nombre que dans toutes les colonnes, soit $${tb[1][j]} \\div ${tb[0][j]}$. ${fin}`;
      }],
      [/Trouver la solution parmi plusieurs nombres/, () => {
        const a = m(/Parmi les nombres \$(-?[\d{},]+)/)[1], e = m(/égalité\*\* \$([^$]+)\$/)[1];
        if (!a || !e) return null;
        const l = (e.replace(/\\[a-zA-Z]+/g, '').match(/[a-zA-Z]/) || [])[0];
        return l ? `Ici, commence par $${a}$ : remplace $${l}$ par $${a}$ dans $${e}$. Les deux membres sont-ils égaux ? Sinon, passe au nombre suivant.` : null;
      }],
      [/Comparer à un nombre donné/, () => { const k = m(/strictement (inférieurs|supérieurs) à \$(-?[\d{},]+)\$/); return k[2] ? `Ici, compare chaque nombre à $${k[2]}$, un par un : coche ceux qui lui sont strictement ${k[1]} (un nombre égal à $${k[2]}$ ne compte pas), puis compte les coches.` : null; }],
      [/Signification d'une écriture littérale/, () => {
        const e = M[0], f = '([a-z]|\\d+(?:\\{,\\}\\d+)?)';
        if (!e) return null;
        const pr = e.match(new RegExp(`^${f} \\\\times ${f}$`)), im = e.match(new RegExp(`^${f}([a-z])$`)), pw = e.match(/^([a-z])\^\{?(\d+)\}?$/);
        const dbl = e.match(/^(\d+) \\times ([a-z]) \\times ([a-z])$/);
        if (dbl && dbl[2] === dbl[3]) return `Ici, la lettre $${dbl[2]}$ est répétée : comment écrire $${dbl[2]} \\times ${dbl[2]}$ avec un exposant ? Vois ensuite quel signe $\\times$ tu peux supprimer.`;
        if (pr) return pr[1] === pr[2] ? `Ici, le facteur $${pr[1]}$ est répété : comment écrire ce produit avec un exposant ?` : `Ici, dans $${e}$, peut-on supprimer le signe $\\times$ ? Rappelle-toi aussi dans quel ordre on écrit un nombre et une lettre.`;
        if (im) return `Ici, aucun signe n'est écrit entre $${im[1]}$ et $${im[2]}$ : quelle opération est sous-entendue ? Réécris l'expression avec ce signe.`;
        if (pw) return `Ici, l'exposant $${pw[2]}$ indique combien de fois $${pw[1]}$ est répété comme facteur : écris ce produit en entier.`;
        return null;
      }],
      [/Choisir une justification/, () => { const d = m(/triangle \$\w+\$, ([^\n]+?)\.?\n/)[1]; return d ? `Ici, l'information donnée est : ${d}. Relis chaque justification : laquelle s'appuie sur cette information, et pas sur une autre ?` : null; }],
      [/Patron d'un prisme droit/, () => { const a = m(/de côtés \$(\d+)\$ cm/)[1]; return a ? `Ici, les trois faces latérales sont posées côte à côte : la première a pour longueur $${a}$ cm. Quelles sont les longueurs des deux autres, et que faut-il en faire ?` : null; }],
      [/Compter les issues/, () => {
        if (/un dé /.test(st)) return "Ici, écris la liste des numéros que le dé peut afficher, du plus petit au plus grand, puis compte-les.";
        if (/roue/.test(st)) return "Ici, chaque secteur de la roue donne une issue : deux secteurs différents sont deux issues différentes, même s'ils se ressemblent.";
        if (/carton/.test(st)) return "Ici, chaque carton est une issue, même si deux cartons portent la même lettre : compte les cartons lettre par lettre, sans oublier les répétitions.";
        return null;
      }],
      [/Comparer deux probabilités/, () => { const k = m(/contient \$(\d+)\$ boules dont \$(\d+)\$[^$]*\$(\d+)\$ boules dont \$(\d+)\$/); return k[4] ? `Ici, écris la probabilité dans chaque sac sous forme de fraction : $\\dfrac{${k[2]}}{${k[1]}}$ pour le sac A et $\\dfrac{${k[4]}}{${k[3]}}$ pour le sac B. Il te reste à les comparer.` : null; }],
      [/Point de la médiatrice/, () => { const k = m(/point \$([A-Z])\$ appartient à la médiatrice du segment \$\[([A-Z])([A-Z])\]\$/); return k[3] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : compare sa distance à $${k[2]}$ et sa distance à $${k[3]}$.` : null; }],
      [/Point équidistant et médiatrice/, () => { const k = m(/point \$([A-Z])\$ est le point d'intersection des médiatrices du triangle \$([A-Z])([A-Z])([A-Z])\$/); return k[4] ? `Ici, $${k[1]}$ est sur la médiatrice de $[${k[2]}${k[3]}]$ : que peux-tu dire de $${k[1]}${k[2]}$ et $${k[1]}${k[3]}$ ? Fais de même avec la médiatrice de $[${k[3]}${k[4]}]$.` : null; }],
      [/Droites remarquables : point équidistant/, () => { const k = m(/point \$([A-Z])\$ vérifie \$[A-Z]([A-Z]) = [A-Z]([A-Z])\$/); return k[3] ? `Ici, $${k[1]}$ est à la même distance de $${k[2]}$ et de $${k[3]}$. Attention à « à coup sûr » : les points qui vérifient cela forment-ils un seul point, ou toute une droite ?` : null; }],
      [/Droites remarquables : nommer une droite/, () => { const d = m(/s'appelle la droite ([^?]+?) \?/)[1]; return d ? `Ici, la droite est décrite ainsi : « ${d} ». Note ce qui est imposé (un sommet ? un milieu ? un angle droit ?), puis cherche le mot qui correspond exactement.` : null; }],
      [/Droites remarquables : définition/, () => { const d = m(/\*\*(la (?:médiatrice|médiane|hauteur)[^*]*)\*\*/)[1]; return d ? `Ici, pour ${d}, demande-toi : la droite doit-elle passer par un sommet ? par le milieu d'un côté ? former un angle droit ? Écarte les propositions qui ne respectent pas tout cela.` : null; }],
      [/Le plus (petit|grand) de quatre relatifs/, () => {
        const ns = M[0] ? M[0].split(/\\; ; \\;/).map(x => x.trim()) : [];
        if (ns.length < 2) return null;
        const l = ns.map(x => `$${x}$`), liste = `${l.slice(0, -1).join(', ')} et ${l[l.length - 1]}`;
        return `Ici, classe ${liste} en deux groupes : les négatifs d'un côté, les positifs de l'autre. ${/petit/.test(title) ? "S'il y a plusieurs négatifs, compare leurs distances à zéro." : "S'il y a plusieurs positifs, compare-les entre eux."}`;
      }],
      [/Choisir une représentation/, () => { const d = m(/pour \*\*([^*]+)\*\*/)[1]; return d ? `Ici, le but est de ${d}. Ces catégories forment-elles ensemble un total ? Une date ou une durée est-elle en jeu ?` : null; }],
      [/Encadrer par deux carrés/, () => {
        const X = +(m(/n\^2 < (\d+)/)[1] || 0), n = Math.floor(Math.sqrt(X)), b = n > 10 ? 10 : (n > 5 ? 5 : 0);
        return b ? `Ici, essaie un premier carré : $${b}^2 = ${b * b}$ est-il plus petit que $${X}$ ? Monte ensuite d'un entier à la fois jusqu'à dépasser $${X}$.` : null;
      }],
      [/Calculer un carré/, () => { const k = (M[0] || '').match(/^([\d{},]+)\^\{?2\}?$/); return k ? `Ici, attention : $${M[0]}$ ne veut pas dire $${k[1]} \\times 2$. C'est $${k[1]}$ multiplié par lui-même : pose ce produit.` : null; }],
      [/Calcul avec des carrés/, () => { const k = (M[0] || '').match(/(\d+)\^\{?2\}?/); return k ? `Ici, commence par les carrés, qui sont prioritaires : $${k[1]}^2 = ${k[1]} \\times ${k[1]}$. Fais de même pour les autres carrés, puis termine en respectant les priorités.` : null; }],
      [/Tableur : choisir la bonne formule/, () => { const c = m(/saisir en ([A-Z]\d+) \?/)[1]; return c ? `Ici, la formule va dans la cellule ${c} : repère les cellules qui contiennent les valeurs (pas les titres), vérifie que ${c} n'est pas dans la plage, puis regarde si la formule fait bien le calcul demandé.` : null; }],
      [/Reconnaître une droite remarquable/, () => "Ici, regarde d'abord si la droite rouge passe par un sommet. Cherche ensuite sur la figure un petit carré (angle droit), puis des traits identiques sur un côté (milieu) : note ce que tu vois avant de lire les propositions."],
      [/Lire les codages d'une figure/, () => {
        const k = m(/est la (médiane|hauteur) issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
        if (k[3]) {
          const [a, b] = k[3].replace(k[2], '').split('');
          return k[1] === 'médiane' ? `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche sur ce côté le point qui le partage en deux longueurs codées de la même façon.` : `Ici, le côté opposé à $${k[2]}$ est $[${a}${b}]$ : cherche la droite qui part de $${k[2]}$ et qui porte le petit carré d'angle droit sur $(${a}${b})$.`;
        }
        const s = m(/est la médiatrice de \$\[([A-Z]{2})\]\$/)[1];
        return s ? `Ici, le segment est $[${s}]$ : cherche la droite qui le coupe en deux longueurs codées de la même façon et qui porte un petit carré d'angle droit.` : null;
      }],
      [/Hauteur extérieure : l'identifier/, () => {
        const k = m(/hauteur issue de \$([A-Z])\$ du triangle \$([A-Z]{3})\$/);
        if (!k[2]) return null;
        const [a, b] = k[2].replace(k[1], '').split('');
        return `Ici, le côté opposé à $${k[1]}$ est $[${a}${b}]$, prolongé en pointillés : cherche où se trouve l'angle droit sur ce prolongement, puis à quel point il est relié à $${k[1]}$.`;
      }],
      [/Volume et contenance/, () => { const k = m(/\\text\{ ?([^}]+)\}(\^3)? = \\dots\$ ?([^.\s]+)/); return k[3] ? `Ici, tu passes des ${k[1]}${k[2] ? '³' : ''} aux ${k[3]} : écris d'abord l'égalité qui relie ces deux unités, puis regarde comment le nombre change.` : null; }],
      [/Prisme droit : nombre d(?:e |')(sommets|faces|arêtes)/, () => {
        const n = m(/\((\d+) côtés\)/)[1];
        if (!n) return null;
        if (/sommets/.test(title)) return `Ici, chaque base a $${n}$ sommets : combien le prisme a-t-il de bases ?`;
        if (/faces/.test(title)) return `Ici, il y a une face latérale par côté de la base, soit $${n}$ faces latérales : n'oublie pas de compter aussi les bases.`;
        return `Ici, chaque base a $${n}$ arêtes ; compte ensuite les arêtes latérales, une pour chaque sommet d'une base.`;
      }],
      [/quelle expression \?/, () => { const u = m(/rayon \$[\d{},]+\$ (\w+)/)[1]; return u ? `Ici, le rayon est en $\\text{${u}}$ : le résultat cherché s'exprime-t-il en $\\text{${u}}$ ou en $\\text{${u}}^2$ ? Cela te dit si le rayon doit être élevé au carré.` : null; }],
      [/Défi : cylindre dans un pavé/, () => { const a = m(/côté \$(\d+)\$/)[1], h = m(/hauteur \$(\d+)\$/)[1]; return a && h ? `Ici, commence par la boîte : base carrée de côté $${a}$ cm et hauteur $${h}$ cm, soit $${a} \\times ${a} \\times ${h}$. Calcule ensuite le volume du cylindre avant de soustraire.` : null; }]
    ];
    for (const [re, fn] of T) if (re.test(title)) return fn();
    return null;
  },
_h5_nums(s) {
    const txt = String(s == null ? '' : s).replace(/<svg[\s\S]*?<\/svg>/g, m => ' ' + (m.match(/>([^<>]+)</g) || []).map(x => x.slice(1, -1)).join(' ') + ' ')
      .replace(/<[^>]*>/g, ' ').replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ')
      .replace(/\{,\}/g, ',').replace(/(\d)\s(?=\d{3}\b)/g, '$1').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
    return [...txt.matchAll(/(?:^|[^\w,.])(\d+(?:,\d+)?)(?!\w)/g)].map(m => m[1].replace(/^0+(?=\d)/, ''));
  },
_h5_hintLeaks(h, q) {
    const E = typeof MathsAdaptiveEngine !== 'undefined' ? MathsAdaptiveEngine : null;
    if (!E || typeof E.validateAnswer !== 'function' || q.type === 'mcq') return false;
    const ans = String(q.answer == null ? '' : q.answer).replace(/\s/g, '');
    const fr = ans.match(/^-?(\d+)\/(\d+)$/);
    if (fr && String(q.statement || '').replace(/\s/g, '').includes(`\\frac{${fr[1]}}{${fr[2]}}`)) return false;
    const tq = Object.assign({}, q, { acceptUnreduced: q.acceptUnreduced || !/irréductible/i.test(String(q.statement || '')) });
    const conv = s => String(s).replace(/\\left|\\right/g, '').replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '($1)/($2)').replace(/\{,\}/g, ',').replace(/\\times/g, '×').replace(/\\div/g, '÷').replace(/\\,/g, '').replace(/\\text\{[^}]*\}/g, '').trim();
    for (const m of String(h).matchAll(/\$\$?([^$]+)\$\$?/g)) {
      // découpe sur « = » sauf dans <=, >= et \= (sans lookbehind : Safari < 16.4)
      for (const p of m[1].replace(/([<>\\])=/g, '$1\u0000').split('=').map(s => s.replace(/\u0000/g, '=')).slice(1)) {
        const u = conv(p);
        if (!u || /[a-zA-Z]/.test(u)) continue;
        try { if (E.validateAnswer(u, tq)) return true; } catch (e) { /* saisie non analysable : pas de fuite */ }
      }
    }
    return false;
  },
_h5_hintBad(h, q) {
    if (!h || !String(h).trim()) return true;
    if (this._h5_hintLeaks(h, q)) return true;
    const K = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '12', '24', '60', '90', '100', '180', '360', '1000', '3,14', '3600', '0,5', '1,5', '2,5'];
    const st = new Set([...this._h5_nums(q.statement), ...this._h5_nums(q.title), ...(q.options || []).flatMap(o => this._h5_nums(o))]);
    const num = x => parseFloat(String(x).replace(',', '.'));
    const pool = [...st, ...K].map(num).filter(Number.isFinite).filter(x => x !== 0);
    for (const x of [...pool]) for (const f of [10, 100, 1000, 0.1, 0.01, 0.001]) pool.push(Math.round(x * f * 1e6) / 1e6);
    const eq = (a, b) => Math.abs(a - b) <= 1e-6 * Math.max(1, Math.abs(b));
    const deriv = v => pool.some(a => eq(a * a, v) || eq(a * a * a, v) || pool.some(b => eq(a + b, v) || eq(Math.abs(a - b), v) || eq(a * b, v) || eq(a / b, v)));
    for (const n of this._h5_nums(h)) {
      const v = num(n);
      if (v === 0 || st.has(n) || pool.some(x => eq(x, v))) continue;
      if (deriv(v)) { pool.push(v); continue; }
      return true;
    }
    const a = String(q.type === 'mcq' && q.options ? q.options[q.correctIndex] : q.answer).replace(/\$/g, '').replace(/\s/g, '').replace('.', ',').replace(/^-/, '');
    if (/^\d+(,\d+)?(\/\d+)?$/.test(a) && a.length >= 2 && !st.has(a.split('/')[0])) {
      const plain = String(h).replace(/\\(?:dfrac|tfrac|frac)\{([^{}]*)\}\{([^{}]*)\}/g, ' $1 / $2 ').replace(/\{,\}/g, ',').replace(/(\d)\\,(?=\d{3}\b)/g, '$1');
      if (new RegExp('(?:^|[^\\d,])' + a.replace('/', '\\s*/\\s*') + '(?![\\d]|,\\d)').test(plain)) return true;
    }
    return false;
  },
_h5_q(o) {
    return Object.assign({ type: 'exact' }, o, { answer: String(o.answer) });
  },
_h5_mcq(o, correct, distractors, max = 4) {
    const opts = [correct];
    for (const d of distractors) {
      if (opts.length >= max) break;
      if (d !== undefined && d !== null && !opts.includes(d)) opts.push(d);
    }
    const sh = this.shuffle(opts);
    return Object.assign({}, o, { type: 'mcq', options: sh, correctIndex: sh.indexOf(correct), answer: correct });
  },
_h5_pval(s) {
    const [a, b] = String(s).split('/').map(Number);
    return a / (b || 1);
  },
_h5_n(x) {
    const v = +(+x).toFixed(6);
    const neg = v < 0;
    const [ip, dp] = String(Math.abs(v)).split('.');
    return (neg ? '-' : '') + ip.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,') + (dp ? `{,}${dp}` : '');
  },
_h5_a(x) {
    const v = +(+x).toFixed(6);
    return String(Object.is(v, -0) ? 0 : v).replace('.', ',');
  },
_h5_p(x) {
    return x < 0 ? `(${this._h5_n(x)})` : this._h5_n(x);
  },
_h5_fr(n, d) {
    return `\\frac{${n}}{${d}}`;
  },
_h5_svg(w, h, inner, maxW = 340) {
    return `<div class="geo-figure-wrapper" style="text-align:center; margin:0.85rem auto;"><svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="max-width:${maxW}px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg">${inner}</svg></div>\n`;
  },
_h5_tx(x, y, s, o = {}) {
    return `<text x="${(+x).toFixed(1)}" y="${(+y).toFixed(1)}" text-anchor="${o.anchor || 'middle'}" font-family="system-ui, -apple-system, sans-serif" font-size="${o.size || 12}" font-weight="${o.weight || 600}" fill="${o.fill || 'var(--text-main, #0f172a)'}">${s}</text>`;
  },
_h5_ln(x1, y1, x2, y2, o = {}) {
    return `<line x1="${(+x1).toFixed(1)}" y1="${(+y1).toFixed(1)}" x2="${(+x2).toFixed(1)}" y2="${(+y2).toFixed(1)}" stroke="${o.stroke || 'var(--text-main, #334155)'}" stroke-width="${o.w || 1.6}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}/>`;
  },
_h5_axis(start, step, n, lab, pts) {
    const x0 = 20, x1 = 320, y = 50, px = i => x0 + (i / n) * (x1 - x0);
    let s = this._h5_ln(x0 - 10, y, x1 + 12, y, { w: 2 }) + `<polygon points="${x1 + 12},${y - 4} ${x1 + 18},${y} ${x1 + 12},${y + 4}" fill="var(--text-main, #334155)"/>`;
    for (let i = 0; i <= n; i++) {
      s += this._h5_ln(px(i), y - 6, px(i), y + 6, { w: 1.4 });
      if (lab.includes(i)) s += this._h5_tx(px(i), y + 22, this._h5_a(start + i * step), { weight: 500 });
    }
    for (const p of pts) {
      s += `<circle cx="${px(p.i).toFixed(1)}" cy="${y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(px(p.i), y - 12, p.name, { fill: '#dc2626', size: 13 });
    }
    return this._h5_svg(340, 82, s);
  },
_h5_grid(m, pts) {
    const u = Math.floor(260 / (2 * m)), c = 32 + m * u, W = 64 + 2 * m * u;
    let s = '';
    for (let k = -m; k <= m; k++) {
      s += this._h5_ln(c + k * u, c - m * u, c + k * u, c + m * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
      s += this._h5_ln(c - m * u, c + k * u, c + m * u, c + k * u, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 });
    }
    s += this._h5_ln(c - m * u - 8, c, c + m * u + 10, c, { w: 1.8 }) + this._h5_ln(c, c + m * u + 8, c, c - m * u - 10, { w: 1.8 });
    s += this._h5_tx(c - 8, c + 14, '0', { size: 11 }) + this._h5_tx(c + u, c + 14, '1', { size: 11 }) + this._h5_tx(c - 9, c - u + 4, '1', { size: 11 });
    s += this._h5_tx(c + m * u + 16, c + 4, 'x', { size: 11 }) + this._h5_tx(c + 10, c - m * u - 12, 'y', { size: 11 });
    for (const p of pts) {
      const X = c + p.x * u, Y = c - p.y * u;
      s += `<circle cx="${X}" cy="${Y}" r="3.5" fill="#dc2626"/>` + this._h5_tx(X + 9, Y - 7, p.name, { fill: '#dc2626', size: 13 });
    }
    return this._h5_svg(W, W, s, 300);
  },
_h5_bars(cats, vals, g, yLabel = 'Effectif', y0 = 0) {
    const maxV = Math.ceil(Math.max(...vals) / g) * g, H = 150, top = 20, left = 40, bw = 36, gap = 22;
    const W = left + cats.length * (bw + gap) + 10, Y = v => top + H - ((v - y0) / (maxV - y0)) * H;
    let s = '';
    for (let v = y0; v <= maxV; v += g) s += this._h5_ln(left, Y(v), W - 5, Y(v), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(left - 6, Y(v) + 4, String(v), { anchor: 'end', size: 10, weight: 500 });
    s += this._h5_ln(left, top - 5, left, top + H, { w: 1.5 }) + this._h5_ln(left, top + H, W - 5, top + H, { w: 1.5 });
    cats.forEach((c, i) => {
      const x = left + gap / 2 + i * (bw + gap);
      s += `<rect x="${x}" y="${Y(vals[i]).toFixed(1)}" width="${bw}" height="${(top + H - Y(vals[i])).toFixed(1)}" fill="#60a5fa" stroke="#1d4ed8" stroke-width="1"/>`;
      s += this._h5_tx(x + bw / 2, top + H + 16, c, { size: 10, weight: 500 });
    });
    s += this._h5_tx(6, 12, yLabel, { anchor: 'start', size: 10 });
    return this._h5_svg(W, top + H + 26, s, Math.min(360, W * 1.4));
  },
_h5_serie(xs, ys, g, y0, yMax, xLab, yLab) {
    const L = 46, T = 22, Wp = 276, Hp = 160, X = i => L + (i + 0.5) * Wp / xs.length, Y = y => T + Hp - ((y - y0) / (yMax - y0)) * Hp;
    const grid = { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 };
    let s = '';
    for (let y = y0; y <= yMax + 1e-9; y += g) s += this._h5_ln(L, Y(y), L + Wp, Y(y), grid) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
    xs.forEach((c, i) => { s += this._h5_ln(X(i), T, X(i), T + Hp, grid) + this._h5_tx(X(i), T + Hp + 14, c, { size: 10, weight: 500 }); });
    s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
    s += `<polyline points="${ys.map((y, i) => `${X(i).toFixed(1)},${Y(y).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2"/>`;
    ys.forEach((y, i) => { s += `<circle cx="${X(i).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="3.5" fill="#2563eb"/>`; });
    s += this._h5_tx(L + Wp + 8, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 12, yLab, { anchor: 'start', size: 10 });
    return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360);
  },
_h5_curve(pts, gx, gy, xLab, yLab, xMax, yMax, nuage = false) {
    const L = 46, T = 16, Wp = 270, Hp = 170, X = x => L + (x / xMax) * Wp, Y = y => T + Hp - (y / yMax) * Hp;
    let s = '';
    for (let x = 0; x <= xMax + 1e-9; x += gx) s += this._h5_ln(X(x), T, X(x), T + Hp, { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(X(x), T + Hp + 14, this._h5_a(x), { size: 10, weight: 500 });
    for (let y = 0; y <= yMax + 1e-9; y += gy) s += this._h5_ln(L, Y(y), L + Wp, Y(y), { stroke: 'var(--border-color, #cbd5e1)', w: 0.7 }) + this._h5_tx(L - 5, Y(y) + 4, this._h5_a(y), { anchor: 'end', size: 10, weight: 500 });
    s += this._h5_ln(L, T + Hp, L + Wp + 8, T + Hp, { w: 1.6 }) + this._h5_ln(L, T + Hp, L, T - 6, { w: 1.6 });
    if (nuage) s += pts.map(p => `<circle cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="3.5" fill="#2563eb"/>`).join('');
    else s += `<polyline points="${pts.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ')}" fill="none" stroke="#2563eb" stroke-width="2.2"/>`;
    s += this._h5_tx(L + Wp + 4, T + Hp + 28, xLab, { anchor: 'end', size: 10 }) + this._h5_tx(4, 10, yLab, { anchor: 'start', size: 10 });
    return this._h5_svg(L + Wp + 14, T + Hp + 34, s, 360);
  },
_h5_secant(theta, marks, tilt = 0) {
    const r = Math.PI / 180, A = [150, 60], dy = 100, B = [A[0] - dy / Math.tan(theta * r), A[1] + dy];
    const tl = Math.tan(tilt * r);
    let s = this._h5_ln(20, A[1], 320, A[1], { w: 2 }) + this._h5_ln(20, B[1] - (20 - B[0]) * tl, 320, B[1] - (320 - B[0]) * tl, { w: 2 });
    s += this._h5_tx(326, A[1] + 4, '(d)', { anchor: 'start', size: 11 }) + this._h5_tx(326, B[1] - (320 - B[0]) * tl + 4, "(d')", { anchor: 'start', size: 11 });
    const ext = 45;
    s += this._h5_ln(A[0] + ext * Math.cos(theta * r), A[1] - ext * Math.sin(theta * r), B[0] - ext * Math.cos(theta * r), B[1] + ext * Math.sin(theta * r), { w: 1.8, stroke: '#7c3aed' });
    s += this._h5_tx(A[0] - 12, A[1] - 6, 'A', { size: 12 }) + this._h5_tx(B[0] + 14, B[1] + 16, 'B', { size: 12 });
    for (const m of marks) {
      const P = m.at === 'A' ? A : B, base = m.at === 'A' ? 0 : tilt;
      const dirs = [base, theta, 180 + base, 180 + theta, 360 + base];
      const a0 = dirs[m.q - 1], a1 = dirs[m.q], mid = (a0 + a1) / 2, rr = 16;
      const p0 = [P[0] + rr * Math.cos(a0 * r), P[1] - rr * Math.sin(a0 * r)], p1 = [P[0] + rr * Math.cos(a1 * r), P[1] - rr * Math.sin(a1 * r)];
      s += `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="#dc2626" stroke-width="1.6"/>`;
      s += this._h5_tx(P[0] + 30 * Math.cos(mid * r), P[1] - 30 * Math.sin(mid * r) + 4, m.lab, { fill: '#dc2626', size: 12 });
    }
    return this._h5_svg(350, 210, s);
  },
_h5_arc(cx, cy, a0, a1, lab, o = {}) {
    const r = Math.PI / 180, rr = o.r || 18, col = o.col || '#dc2626', mid = (a0 + a1) / 2, lr = o.lr || rr + 14;
    const p0 = [cx + rr * Math.cos(a0 * r), cy - rr * Math.sin(a0 * r)], p1 = [cx + rr * Math.cos(a1 * r), cy - rr * Math.sin(a1 * r)];
    return `<path d="M ${p0[0].toFixed(1)} ${p0[1].toFixed(1)} A ${rr} ${rr} 0 0 0 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" fill="none" stroke="${col}" stroke-width="1.6"/>` +
      (lab ? this._h5_tx(cx + lr * Math.cos(mid * r), cy - lr * Math.sin(mid * r) + 4, lab, { fill: col, size: 12 }) : '');
  },
_h5_triH(xA, o = {}) {
    const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170];
    let s = '';
    // Côté prolongé en pointillés du seul côté du pied ; la lettre du sommet voisin passe sous la droite pour ne pas être barrée
    const gauche = xA < B[0], droite = xA > C[0];
    if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
    if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
    s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
    s += this._h5_tx(A[0], A[1] - 8, 'A') + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, 'B') : this._h5_tx(B[0] - 10, B[1] + 6, 'B')) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, 'C') : this._h5_tx(C[0] + 10, C[1] + 6, 'C'));
    const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
    if (o.line === 'hauteur' || o.lab) { s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, 'H', { size: 11 }); }
    if (o.line === 'mediane') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#dc2626', w: 1.6 }) + this._h5_tx(I[0], I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
    if (o.line === 'mediatrice') { const I = [(B[0] + C[0]) / 2, 170]; s += this._h5_ln(I[0], 190, I[0], 20, { stroke: '#dc2626', w: 1.6 }) + sq(I[0], 170, 1) + this._h5_tx(I[0] - 9, I[1] + 16, 'I', { size: 11 }); s += this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175); }
    if (o.lab) {
      const hx = droite ? xA + 6 : gauche ? xA - 6 : xA + (xA > 160 ? -24 : 24);
      const bx = Math.abs(xA - 160) < 26 ? (xA < 160 ? xA + 60 : xA - 60) : 160; // la longueur de la base ne doit pas recouvrir la lettre du pied
      s += this._h5_tx(bx, 194, o.lab.base, { size: 12, fill: '#1d4ed8' }) + this._h5_tx(hx, 120, o.lab.h, { size: 12, fill: '#dc2626', anchor: droite ? 'start' : gauche ? 'end' : 'middle' });
      if (o.lab.side) {
        const G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3], M = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
        const dx = M[0] - G[0], dy = M[1] - G[1], n = Math.hypot(dx, dy) || 1;
        const off = droite ? -30 : 24; // quand A est au-delà de C, à l'intérieur : à l'extérieur, le texte tomberait sur la hauteur
        s += this._h5_tx(M[0] + off * dx / n, M[1] + off * dy / n + 4, o.lab.side, { size: 12 });
      }
    }
    return this._h5_svg(340, 205, s);
  },
_h5_triC(xA, n, o = {}) {
    const B = [60, 170], C = [260, 170], A = [xA, 40], H = [xA, 170], I = [160, 170];
    const sq = (x, y, dir) => `<path d="M ${x + 9 * dir} ${y} L ${x + 9 * dir} ${y - 9} L ${x} ${y - 9}" fill="none" stroke="#334155" stroke-width="1"/>`;
    const ticks = () => this._h5_ln((B[0] + I[0]) / 2, 165, (B[0] + I[0]) / 2, 175) + this._h5_ln((C[0] + I[0]) / 2, 165, (C[0] + I[0]) / 2, 175);
    let s = '';
    const gauche = o.h && xA < B[0], droite = o.h && xA > C[0];
    if (gauche) s += this._h5_ln(xA - 10, 170, B[0], 170, { dash: '4 3', w: 1.2 });
    if (droite) s += this._h5_ln(C[0], 170, xA + 10, 170, { dash: '4 3', w: 1.2 });
    s += `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')}" fill="rgba(37,99,235,0.08)" stroke="#1d4ed8" stroke-width="1.8"/>`;
    s += this._h5_tx(A[0], A[1] - 8, n.A) + (gauche ? this._h5_tx(B[0] + 2, B[1] + 16, n.B) : this._h5_tx(B[0] - 10, B[1] + 6, n.B)) + (droite ? this._h5_tx(C[0] - 2, C[1] + 16, n.C) : this._h5_tx(C[0] + 10, C[1] + 6, n.C));
    if (o.h) s += this._h5_ln(A[0], A[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + sq(H[0], H[1], xA > 160 ? -1 : 1) + this._h5_tx(H[0], H[1] + 16, n.H, { size: 11 });
    if (o.m) s += this._h5_ln(A[0], A[1], I[0], I[1], { stroke: '#0891b2', w: 1.6 });
    if (o.d) s += this._h5_ln(I[0], 192, I[0], 22, { stroke: '#d97706', w: 1.6 }) + sq(I[0], 170, -1) + this._h5_tx(I[0] + 12, 32, 'd', { size: 13, fill: '#d97706' });
    if (o.n) {
      // Lettre du point de d : première position dont la boîte ne touche aucun trait (côtés du triangle, pointillés, droite d)
      const y0 = o.n.y, P = [I[0], y0];
      const segs = [[A, B], [A, C], [P, B], [P, C], [[I[0], 22], [I[0], 192]]];
      const free = (cx, by) => !segs.some(([U, V]) => { for (let k = 0; k <= 200; k++) { const x = U[0] + (V[0] - U[0]) * k / 200, y = U[1] + (V[1] - U[1]) * k / 200; if (x > cx - 8 && x < cx + 8 && y > by - 12 && y < by + 3) return true; } return false; });
      const cand = [[I[0] + 13, y0 + 4], [I[0] - 13, y0 + 4], [I[0] + 13, y0 - 7], [I[0] - 13, y0 - 7], [I[0] + 13, y0 + 15], [I[0] - 13, y0 + 15], [I[0] + 22, y0 + 4], [I[0] - 22, y0 + 4]];
      const pos = cand.find(([cx, by]) => free(cx, by)) || cand[0];
      s += this._h5_ln(I[0], y0, B[0], B[1], { dash: '4 3', w: 1.1 }) + this._h5_ln(I[0], y0, C[0], C[1], { dash: '4 3', w: 1.1 }) + `<circle cx="${I[0]}" cy="${y0}" r="3" fill="#d97706"/>` + this._h5_tx(pos[0], pos[1], o.n.name, { size: 12 });
    }
    // La lettre du milieu est décalée à gauche quand la droite d passe par ce point (elle serait barrée)
    if (o.m || o.d) s += ticks() + (n.I ? this._h5_tx(o.d ? I[0] - 10 : I[0], I[1] + 16, n.I, { size: 11 }) : '');
    return this._h5_svg(340, 205, s);
  },
_h5_paraFig(dx, lab) {
    const A = [40, 160], B = [220, 160], C = [220 + dx, 50], D = [40 + dx, 50], H = [D[0], 160];
    let s = `<polygon points="${A.join(',')} ${B.join(',')} ${C.join(',')} ${D.join(',')}" fill="rgba(16,185,129,0.1)" stroke="#047857" stroke-width="1.8"/>`;
    s += this._h5_ln(D[0], D[1], H[0], H[1], { dash: '5 3', stroke: '#dc2626', w: 1.6 }) + `<path d="M ${H[0] + 9} 160 L ${H[0] + 9} 151 L ${H[0]} 151" fill="none" stroke="#334155" stroke-width="1"/>`;
    s += this._h5_tx(A[0] - 10, A[1] + 6, 'A') + this._h5_tx(B[0] + 10, B[1] + 6, 'B') + this._h5_tx(C[0] + 10, C[1] - 2, 'C') + this._h5_tx(D[0] - 10, D[1] - 2, 'D') + this._h5_tx(H[0], 176, 'H', { size: 11 });
    s += this._h5_tx(130, 178, lab.base, { fill: '#047857' }) + this._h5_tx(H[0] + 26, 110, lab.h, { fill: '#dc2626' }) + this._h5_tx((B[0] + C[0]) / 2 + 30, 108, lab.side);
    return this._h5_svg(340, 190, s);
  },
_h5_perspPave(L, H, dx, dy, s) {
    const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [L, 0], [L, H], [0, H]];
    return {
      pts: F.concat(F.map(v)), av: [0, 1, 2, 3], cache: s > 0 ? 4 : 5,
      ar: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]
    };
  },
_h5_perspPaveProp(L, H, d, s) {
    const e = Math.min(150 / L, 110 / H);
    return this._h5_perspPave(Math.round(L * e), Math.round(H * e), d, d, s);
  },
_h5_perspPrisme(b, c, h, dx, dy, s) {
    const v = p => [p[0] + s * dx, p[1] + dy], F = [[0, 0], [b, 0], [c, h]];
    return {
      pts: F.concat(F.map(v)), av: [0, 1, 2], cache: s > 0 ? 3 : 4,
      ar: [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3], [0, 3], [1, 4], [2, 5]]
    };
  },
_h5_perspFig(S, o = {}) {
    const m = o.noms ? 22 : 10, xs = S.pts.map(p => p[0]), ys = S.pts.map(p => p[1]);
    const x0 = Math.min(...xs), y1 = Math.max(...ys);
    const W = Math.ceil(Math.max(...xs) - x0 + 2 * m), H = Math.ceil(y1 - Math.min(...ys) + 2 * m);
    const P = S.pts.map(p => [p[0] - x0 + m, y1 - p[1] + m]);
    let inner = `<polygon points="${S.av.map(i => P[i][0].toFixed(1) + ',' + P[i][1].toFixed(1)).join(' ')}" fill="rgba(37, 99, 235, 0.13)"/>`;
    for (const [i, j] of S.ar) {
      const hid = i === S.cache || j === S.cache;
      if (hid && o.cachees === false) continue;
      inner += this._h5_ln(P[i][0], P[i][1], P[j][0], P[j][1], hid ? { stroke: 'var(--text-muted, #64748b)', w: 1.3, dash: '4 3' } : { w: 1.7 });
    }
    if (o.noms) {
      P.forEach((p, i) => {
        // Le nom du sommet se place dans le plus grand angle laissé libre par ses arêtes ; pour le sommet caché, dans l'angle situé sous le point, à l'écart des arêtes de la face avant.
        const A = S.ar.filter(e => e.includes(i)).map(e => { const q = P[e[0] === i ? e[1] : e[0]]; return Math.atan2(q[1] - p[1], q[0] - p[0]); }).sort((u, v) => u - v);
        let dir = 0, ouv = -1;
        A.forEach((x, n) => { const y = n + 1 < A.length ? A[n + 1] : A[0] + 2 * Math.PI; if (i === S.cache ? (x < Math.PI / 2 && Math.PI / 2 < y) : y - x > ouv + 1e-6) { ouv = y - x; dir = (x + y) / 2; } });
        if (i === S.cache) inner += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.2" fill="var(--text-main, #334155)"/>`;
        inner += this._h5_tx(p[0] + Math.cos(dir) * 12, p[1] + Math.sin(dir) * 12 + 4, o.noms[i], { size: 12 });
      });
    }
    return this._h5_svg(W, H, inner, Math.min(300, W * 2));
  },
_h5_perspCylD(r, ry, h) {
    const m = 8, W = 2 * r + 2 * m, H = h + 2 * ry + 2 * m, cx = W / 2, t = m + ry, b = t + h, I = 'var(--text-main, #334155)';
    return this._h5_svg(W, H, `<ellipse cx="${cx}" cy="${t}" rx="${r}" ry="${ry}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`
      + this._h5_ln(cx - r, t, cx - r, b, { w: 1.7 }) + this._h5_ln(cx + r, t, cx + r, b, { w: 1.7 })
      + `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 0 ${cx + r} ${b}" fill="none" stroke="${I}" stroke-width="1.7"/>`
      + `<path d="M ${cx - r} ${b} A ${r} ${ry} 0 0 1 ${cx + r} ${b}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`, 200);
  },
_h5_perspCylC(r, dx, dy, s) {
    const m = 8, vx = s * dx, minX = Math.min(0, vx) - r, maxX = Math.max(0, vx) + r;
    const W = Math.ceil(maxX - minX + 2 * m), H = Math.ceil(2 * r + dy + 2 * m), f = z => z.toFixed(1);
    const c = [m - minX, m + dy + r], c2 = [c[0] + vx, c[1] - dy], L = Math.hypot(dx, dy), ux = vx / L, uy = -dy / L, nx = -uy, ny = ux;
    const T1 = [c[0] + r * nx, c[1] + r * ny], T2 = [c[0] - r * nx, c[1] - r * ny];
    const U1 = [c2[0] + r * nx, c2[1] + r * ny], U2 = [c2[0] - r * nx, c2[1] - r * ny], far = [c2[0] + r * ux, c2[1] + r * uy];
    // L'arc visible va de U2 à U1 en passant par le point du disque arrière le plus éloigné du disque avant.
    const sw = (far[0] - U2[0]) * (U1[1] - far[1]) - (far[1] - U2[1]) * (U1[0] - far[0]) > 0 ? 1 : 0, I = 'var(--text-main, #334155)';
    return this._h5_svg(W, H, `<path d="M ${f(U1[0])} ${f(U1[1])} A ${r} ${r} 0 0 ${sw} ${f(U2[0])} ${f(U2[1])}" fill="none" stroke="var(--text-muted, #64748b)" stroke-width="1.3" stroke-dasharray="4 3"/>`
      + `<path d="M ${f(U2[0])} ${f(U2[1])} A ${r} ${r} 0 0 ${sw} ${f(U1[0])} ${f(U1[1])}" fill="none" stroke="${I}" stroke-width="1.7"/>`
      + this._h5_ln(T1[0], T1[1], U1[0], U1[1], { w: 1.7 }) + this._h5_ln(T2[0], T2[1], U2[0], U2[1], { w: 1.7 })
      + `<circle cx="${f(c[0])}" cy="${f(c[1])}" r="${r}" fill="rgba(37, 99, 235, 0.13)" stroke="${I}" stroke-width="1.7"/>`, 240);
  },
_scratchPolyFig() {
    return '<div class="geo-figure-wrapper" style="text-align:center; margin:12px 0;"><svg class="geo-svg-figure" viewBox="0 0 300 250" width="300" height="250" style="max-width:300px; width:100%; height:auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Le lutin trace un polygone régulier : à chaque sommet, il tourne du même angle."><polygon points="118.0,186.7 88.9,97.3 165.0,42.0 241.1,97.3 212.0,186.7" fill="rgba(59,130,246,0.06)" stroke="var(--text-main, #334155)" stroke-width="2.2" stroke-linejoin="round"/><polygon points="99.2,129.0 107.7,135.7 96.3,139.4" fill="var(--primary, #2563eb)"/><line x1="88.9" y1="97.3" x2="75.3" y2="55.4" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M80.9,72.6 A26 26 0 0 1 109.9,82.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="114.7,88.5 112.6,78.8 106.1,83.5" fill="#ef4444"/><polygon points="138.0,61.6 134.3,71.7 127.2,62.0" fill="var(--primary, #2563eb)"/><line x1="165.0" y1="42.0" x2="200.6" y2="16.1" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M186.0,26.7 A26 26 0 0 1 186.0,57.3" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="181.3,63.8 189.9,58.8 183.4,54.1" fill="#ef4444"/><polygon points="214.1,77.7 203.3,77.3 210.4,67.5" fill="var(--primary, #2563eb)"/><line x1="241.1" y1="97.3" x2="276.7" y2="123.1" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M262.1,112.6 A26 26 0 0 1 233.1,122.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="225.4,119.5 232.8,126.1 235.2,118.5" fill="#ef4444"/><polygon points="222.3,155.0 219.4,144.6 230.8,148.3" fill="var(--primary, #2563eb)"/><line x1="212.0" y1="186.7" x2="198.4" y2="228.6" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M204.0,211.4 A26 26 0 0 1 186.0,186.7" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="186.0,178.7 182.0,187.7 190.0,187.7" fill="#ef4444"/><polygon points="151.3,186.7 160.3,180.7 160.3,192.7" fill="var(--primary, #2563eb)"/><line x1="118.0" y1="186.7" x2="74.0" y2="186.7" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M92.0,186.7 A26 26 0 0 1 109.9,162.0" fill="none" stroke="#ef4444" stroke-width="3"/><polygon points="117.6,159.5 107.8,158.5 110.2,166.1" fill="#ef4444"/><circle cx="118.0" cy="186.7" r="4.5" fill="#16a34a"/><text x="110.0" y="204.7" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#16a34a">départ</text><text x="71.3" y="60.4" text-anchor="end" font-family="system-ui, sans-serif" font-size="15" font-weight="700" fill="#ef4444">rotation</text></svg></div>';
  }
});
