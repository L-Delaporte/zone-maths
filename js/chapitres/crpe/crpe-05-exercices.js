// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-05': ['6P1', '5P1', '4P1']
};
const STATIC_SHARE = { 1: 0.1, 2: 0.15, 3: 0.4, 4: 0.55 };
const TITLE_FIXES = [
    [/^Pour aller plus loin\s*:\s*/, ''],
    [/^Défi,\s*pour aller plus loin\s*:\s*/, 'Défi : '],
    [/\s*\(pour aller plus loin\)/gi, ''],
    [/^Complément \(utile en seconde\)\s*:\s*/, ''],
    [/^Défi\s+(?:[3-6](?:ème|e)|Seconde|seconde)\s*:\s*/, 'Défi : '],
    [/^Problème type [Bb]revet\s*:\s*/, 'Problème en plusieurs étapes : '],
    [/^Défi type [Bb]revet\s*:\s*/, 'Défi : '],
    [/\s*\((?:[3-6](?:ème|e)|[Bb]revet|[Ss]econde)\)/g, ''],
    [/\s+type [Bb]revet\b/g, ''],
    [/\s+(?:en|de) [3-6](?:ème|e)\b/g, '']
  ];
const upperFirst = s => s.replace(/^([a-zàâçéèêëîïôûù])/, c => c.toUpperCase());
const adaptTitle = s => upperFirst(TITLE_FIXES.reduce((acc, [re, by]) => acc.replace(re, by), String(s)).trim());
const adaptStatement = s => {
    const out = String(s)
      .replace(/^\*\*Pour aller plus loin — Complément \(utile en seconde\)\.\*\*\s*/, '')
      .replace(/^\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*(?:[.:]\s*)?/, '');
    return out === s ? s : upperFirst(out);
  };
const adaptText = s => String(s)
    .replace(/\*\*Pour aller plus loin\*\*\s*(?:\([^()]*\))?\s*:\s*([a-zàâçéèêëîïôûù])/g, (m, c) => c.toUpperCase())
    .replace(/\(relation démontrée dans le cours, rubrique « Pour aller plus loin »\)/g, '(conséquence du théorème de Pythagore dans le triangle rectangle)')
    .replace(/Formule directe de Seconde\s*:/g, 'Formule directe :');
const VOUS_ER = ('abaisse additionne affiche ajoute analyse applique arrête arrange associe barre calcule cherche colorie commence compare '
    + 'compte confronte considère continue contrôle coche cumule décale décide découpe décompose démontre dessine détermine '
    + 'développe distribue divise échange écarte effectue élimine encadre enlève essaie estime étudie évalue examine exécute exprime '
    + 'factorise ferme garde identifie imagine indique interprète inverse isole justifie laisse liste marque mesure mime multiplie nomme note '
    + 'observe oublie ouvre partage passe pense place plie pose précise procède raisonne ramène range rappelle rapporte rassemble recompte '
    + 'recopie recommence recule regarde regroupe relève remarque remonte remplace renverse repère répète reporte représente respecte '
    + 'retire retourne retrouve sépare simplifie situe souligne superpose supprime tape termine teste trace transforme travaille traite '
    + 'trie trouve utilise vérifie appelle avance cite complète déplace déroule donne double entoure explique forme cache monte montre '
    + 'parle prolonge prouve récite tourne visualise amène élève classe occupe demande dresse aide concentre').split(' ');
const VOUS = { rappelle: 'rappelez', appelle: 'appelez', essaie: 'essayez', élève: 'élevez' };
VOUS_ER.forEach(v => { if (!VOUS[v]) VOUS[v] = v.replace(/è([a-z]+)e$/, (m, c) => (/^(?:enl|rel|ram|am)/.test(v) ? 'e' : 'é') + c + 'e') + 'z'; });
('fais faites|refais refaites|défais défaites|dis dites|écris écrivez|réécris réécrivez|décris décrivez|inscris inscrivez|lis lisez|relis relisez|'
    + 'choisis choisissez|convertis convertissez|remplis remplissez|réfléchis réfléchissez|rétablis rétablissez|arrondis arrondissez|agrandis agrandissez|'
    + 'définis définissez|établis établissez|réunis réunissez|finis finissez|traduis traduisez|réduis réduisez|déduis déduisez|construis construisez|'
    + 'reconstruis reconstruisez|soustrais soustrayez|reconnais reconnaissez|résous résolvez|mets mettez|suis suivez|parcours parcourez|rends rendez|'
    + 'descends descendez|réponds répondez|confonds confondez|étends étendez|prends prenez|reprends reprenez|pars partez|repars repartez|souviens souvenez|retiens retenez|'
    + 'reviens revenez|obtiens obtenez|sers servez|vois voyez|rabats rabattez|joins joignez|conclus concluez').split('|').forEach(p => { const [a, b] = p.split(' '); VOUS[a] = b; });
const VOUS_NOM = /^(?:note|compte|trace|place|range|marque|liste|double|forme|mesure|remarque|partage|échange|passe|pose|monte|garde|barre|tape|coche|cache|estime|rabats|suis|recule|élève|classe|demande|aide|contrôle)$/;
const VOUS_DET = /^(?:[ -](?:l[ae]s?|une?|vos|votre|t(?:on|a|es|oi)|chaque|cet?|cett?e|ces|combien|que|tous|toutes?|sur|dans|deux|trois|à|au|aux|en|entre|bien|par|jusqu'au|jusqu'à|de combien|pos|ceux|celui|celles?|direction|d'abord|ensuite|[a-zéèê]+ment|ainsi|comme|plutôt|son|sa|ses|leurs?)(?![a-zà-ÿ])| (?:l'|«|\(|\u0001|\d|[A-Z]\b))/;
const vousVerb = (verb, after, strict) => {
    const low = verb.toLowerCase(), out = Object.prototype.hasOwnProperty.call(VOUS, low) ? VOUS[low] : null;
    if (!out || /^-tu/.test(after) || (/^\s*:/.test(after) && VOUS_NOM.test(low)) || ((strict || VOUS_NOM.test(low)) && !VOUS_DET.test(after))) return null;
    if (low === 'note' && /^ (?:\d|\u0001\d+\u0002(?! (?:l[ae]s? |l'|une? )))/.test(after)) return null;
    return verb[0] === low[0] ? out : out[0].toUpperCase() + out.slice(1);
  };
const vousTu = v => {
    const known = { as: 'avez', es: 'êtes', peux: 'pouvez', veux: 'voulez', dois: 'devez', sais: 'savez', vas: 'allez', connais: 'connaissez', arrives: 'arrivez', lis: 'lisez', saurais: 'sauriez' };
    if (Object.prototype.hasOwnProperty.call(known, v)) return known[v];
    if (Object.prototype.hasOwnProperty.call(VOUS, v)) return VOUS[v];
    const er = v.replace(/s$/, '');
    return Object.prototype.hasOwnProperty.call(VOUS, er) ? VOUS[er] : null;
  };
const LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿ';
const vouvoie = s => {
    const kept = [];
    const masked = String(s).replace(/<svg[\s\S]*?<\/svg>|```[\s\S]*?```|\$\$[\s\S]*?\$\$|\$[^$]*\$|`[^`]*`|<[^>]+>/g, m => { kept.push(m); return '\u0001' + (kept.length - 1) + '\u0002'; });
    let lost = false;
    const out = masked.split(/((?:[.!?…]+(?=[\s*]|$)|\n)[\s*•)]*)/).map((part, i) => {
      if (i % 2) return part;
      let imp = false;
      let t = part.replace(new RegExp(`^([\\s*•(–—-]*(?:(?:Puis|Ensuite|Enfin|D'abord|ou|et|Étape \\d+|Astuce|Méthode|Conseil|Rappel)\\s*(?:\\*\\*)?\\s*[,:]?\\s+(?:\\*\\*)?)?)((?:N[e'] ?)?)([${LETTRE}]+)`), (m, pre, neg, verb, pos, all) => {
        const v = vousVerb(verb, all.slice(pos + m.length));
        if (!v) return m;
        imp = true;
        return pre + neg + v;
      });
      const next = new RegExp(`((?:\\b(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord),? (?:ne |n')?|[,;:»)] ?(?:\\*\\*)?(?:(?:puis|et|ou|sinon|donc|ensuite|enfin|alors|d'abord) )?(?:ne |n')?))([${LETTRE}]+)`, 'g');
      const opened = imp || new RegExp('^[\\s*•(]*(?:Pour|Si|Quand|Avant|Après|Puis|Ensuite|Enfin|D\'abord|Dans|Avec|Au|À|Sur|Sous|Ici|Une fois|Lorsque)(?=[\\s,])').test(t);
      t = t.replace(next, (m, pre, verb, pos, all) => {
        if (verb[0] !== verb[0].toLowerCase()) { const w = /:/.test(pre) && vousVerb(verb, all.slice(pos + m.length)); return w ? pre + w : m; }
        if (!(imp || /[:;]|donc/.test(pre) || (opened && /^,/.test(pre)))) return m;
        const v = vousVerb(verb, all.slice(pos + m.length), !imp);
        if (!v) return m;
        imp = true;
        return pre + v;
      });
      return t
        .replace(new RegExp(`([${LETTRE}]+)-toi(?![${LETTRE}])`, 'g'), (m, verb) => { const v = VOUS[verb.toLowerCase()]; if (!v) { if (!/ez$/.test(verb)) lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'-])([Tt])u ((?:ne |n'|le |la |les |l'|en |y )*)((?:t'|te )?(?:en )?)(« )?([${LETTRE}]+)`, 'g'), (m, a, T, neg, refl, guil, verb) => {
          const v = vousTu(verb);
          if (!v) { lost = true; return m; }
          return `${a}${T === 'T' ? 'V' : 'v'}ous ${neg}${refl ? 'vous ' + refl.replace(/^(?:t'|te )/, '') : ''}${guil || ''}${v}`;
        })
        .replace(new RegExp(`([${LETTRE}]+)-tu(?![${LETTRE}])`, 'g'), (m, verb) => { const v = vousTu(verb.toLowerCase()); if (!v) { lost = true; return m; } return (verb[0] === verb[0].toLowerCase() ? v : v[0].toUpperCase() + v.slice(1)) + '-vous'; })
        .replace(new RegExp(`(^|[^${LETTRE}'])(ton|ta|tes|te|toi|Ton|Ta|Tes)(?![${LETTRE}'\u2019])`, 'g'), (m, a, w) => a + { ton: 'votre', ta: 'votre', tes: 'vos', te: 'vous', toi: 'vous', Ton: 'Votre', Ta: 'Votre', Tes: 'Vos' }[w])
        .replace(new RegExp(`(^|[^${LETTRE}'-])t'(?=[aeiouyhéèê])`, 'g'), '$1vous ');
    }).join('');
    return lost ? String(s) : out.replace(/\u0001(\d+)\u0002/g, (m, i) => kept[Number(i)]);
  };
const api = {
    CRPE_SOURCES: Object.assign({}, window.MathsGenerators.CRPE_SOURCES, SOURCES),
    _crpeFromCollege(chapterId, tier, mastery) {
      const t = Math.min(4, Math.max(1, parseInt(tier, 10) || 1));
      if (Math.random() < (STATIC_SHARE[t] || 0)) return null;
      const sources = (SOURCES[chapterId] || []).filter(s => typeof this['generate' + s] === 'function');
      if (!sources.length) return null;
      const src = sources[Math.floor(Math.random() * sources.length)];
      const srcTier = t < 4 && Math.random() < 0.5 ? t + 1 : t;
      let q = null;
      try {
        q = this['generate' + src](srcTier, mastery);
      } catch (e) {
        q = null;
      }
      if (!q || !q.statement) return null;
      if (q.title) q.title = adaptTitle(q.title);
      q.statement = vouvoie(adaptStatement(q.statement));
      ['hint1', 'hint2', 'solution'].forEach(k => { if (typeof q[k] === 'string') q[k] = vouvoie(adaptText(q[k])); });
      q.chapterId = chapterId;
      q.tier = t;
      q.id = `${chapterId}-${src}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      return q;
    }
  };
Object.keys(SOURCES).forEach(id => {
    api['generate' + id] = function (tier, mastery) {
      return api._crpeFromCollege.call(this, id, tier, mastery);
    };
  });
Object.assign(window.MathsGenerators, api);
})();
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const G = window.MathsGenerators;
const r = String.raw;
const rnd = (a, b, not = []) => G.randInt(a, b, not);
const pick = (list) => G.randChoice(list);
const pgcd = (a, b) => (b ? pgcd(b, a % b) : Math.abs(a));
const net = (x) => +Number(x).toFixed(8);
const nb = (x) => { const [e, d] = String(net(Math.abs(x))).split('.'); return (x < 0 ? '-' : '') + G.formatThousands(+e) + (d ? `{,}${d}` : ''); };
const rep = (x) => String(net(x)).replace('.', ',');
const par = (n) => (n < 0 ? `(${nb(n)})` : nb(n));
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const fracRep = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : `${a / g}/${b / g}`; };
const fracTex = (a, b) => { const g = pgcd(a, b); return b / g === 1 ? `${a / g}` : frac(a / g, b / g); };
const exo = (o) => Object.assign({ type: 'exact' }, o);
const qcm = (o) => Object.assign({ type: 'mcq', correctIndex: 0, answer: o.options[0] }, o);
const tire = (tier, familles) => (familles[tier] ? pick(familles[tier])(tier) : null);
const C = { t: 'var(--text-main, #0f172a)', m: 'var(--text-muted, #64748b)', b: 'var(--fig-bleu, #2563eb)', r: 'var(--fig-rouge, #dc2626)', v: 'var(--fig-vert, #047857)', o: 'var(--fig-orange, #b45309)' };
const f1 = (x) => +x.toFixed(1);
const svg = (w, h, label, body) => `\n\n<svg class="geo-svg-figure" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="width:100%; max-width:${w}px; height:auto; display:block; margin:0.6rem auto;" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg"><g font-family="system-ui, sans-serif" font-size="14" stroke-linecap="round">${body}</g></svg>\n\n`;
const ln = (x1, y1, x2, y2, c = C.t, w = 1.8, dash = '') => `<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${c}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const tx = (x, y, s, c = C.t, a = 'middle', z = 14) => `<text x="${f1(x)}" y="${f1(y)}" fill="${c}" text-anchor="${a}" font-size="${z}" font-weight="700">${s}</text>`;
const casEleve = (sujets) => {
    const s = pick(sujets), regle = pick(s.regles), voir = s.affiche || ((v) => nb(v)), calcul = (d) => (s.texte ? s.montre(d) : `$${s.montre(d)}$`), p = [];
    for (let k = 0; k < 20000 && p.length < 3; k++) {
      const d = s.tirer(), v = [...s.regles.map((x) => x.f(d)), s.juste.f(d)];
      if (v.some((x) => typeof x === 'number' && (!Number.isFinite(x) || Math.abs(x - +x.toFixed(4)) > 1e-9 || (!s.decimal && Math.abs(x - Math.round(x)) > 1e-9)))) continue;
      if (new Set(v.map(voir)).size < v.length || (s.valide && !s.valide(d)) || p.some((q) => s.montre(q) === s.montre(d))) continue;
      p.push(d);
    }
    if (p.length < 3) throw new Error('règle fausse : données introuvables');
    const lignes = p.slice(0, 2).map((d) => `- ${calcul(d)} : il répond **$${voir(regle.f(d))}$**.`).join('\n');
    return { s, regle, voir, p, lignes, calcul };
  };
const analyser = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets);
    return qcm({
      title: 'Trouver la règle fausse d\'un élève', skill: 'Analyser l\'erreur d\'un élève à partir de ses réponses',
      statement: `${s.consigne} Voici deux réponses du même élève.\n\n${lignes}\n\n**Quelle règle fausse explique ses deux réponses ?**`,
      options: [regle.t].concat(s.regles.filter((x) => x !== regle).map((x) => x.t)),
      hint1: 'Cherchez d\'abord la réponse juste, puis essayez chaque règle sur le premier calcul.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t} Sur les deux calculs, elle donne bien $${voir(regle.f(p[0]))}$ puis $${voir(regle.f(p[1]))}$. Les autres règles donnent d'autres nombres.\n\n**Réponses justes.** ${p.slice(0, 2).map((d) => `${calcul(d)} : $${voir(s.juste.f(d))}$`).join(' ; ')}. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const prevoir = (sujets) => {
    const { s, regle, voir, p, lignes, calcul } = casEleve(sujets), v = regle.f(p[2]);
    return exo({
      title: 'Prévoir la réponse d\'un élève qui se trompe', skill: 'Reproduire une erreur d\'élève pour la comprendre',
      statement: `${s.consigne} Un élève applique toujours la même règle, qui est fausse.\n\n${lignes}\n\n**Que répondra-t-il pour ${s.texte ? 'le cas suivant' : calcul(p[2])} ?**${s.texte ? `\n\n- ${calcul(p[2])}` : ''}${s.note ? `\n\n*${s.note}*` : ''}`,
      answer: s.saisie ? s.saisie(v) : rep(v), placeholder: 'La réponse de l\'élève', ...(s.plus || {}),
      hint1: 'Ne donnez pas la réponse juste : cherchez comment l\'élève a obtenu ses deux réponses.', hint2: s.piste,
      solution: `**La règle de l'élève.** ${regle.t}\n\nPour ${s.texte ? 'le dernier cas' : calcul(p[2])}, elle donne $${voir(v)}$. La réponse juste est $${voir(s.juste.f(p[2]))}$. ${s.juste.t}\n\n**D'où vient l'erreur, que proposer ?** ${regle.o}`
    });
  };
const juger = (b, tier) => {
    const n = tier === 4 ? 5 : 4, k = rnd(1, n - 1), prop = (v) => ([t, p]) => ({ t, v, p });
    return G._multiQuestion({
      titre: b.titre, competence: 'Juger une affirmation et le justifier', sujet: b.sujet,
      propositions: G.shuffle(b.vrais.slice()).slice(0, k).map(prop(true)).concat(G.shuffle(b.faux.slice()).slice(0, n - k).map(prop(false))),
      indice: b.indice || 'Pour chaque affirmation, cherchez un contre-exemple. Un seul suffit pour montrer qu\'elle est fausse.', indice2: b.indice2
    });
  };
const procedures = (o) => {
    const k = rnd(1, Math.min(3, o.justes.length));
    return G._multiQuestion({
      titre: o.titre, competence: 'Comparer des procédures de calcul', sujet: o.sujet,
      propositions: G.shuffle(o.justes.slice()).slice(0, k).map(([t, p]) => ({ t, v: true, p })).concat(G.shuffle(o.fausses.slice()).slice(0, 4 - k).map(([t, p]) => ({ t, v: false, p }))),
      indice: o.indice, indice2: o.indice2
    });
  };
const ordonner = (o) => G._orderQuestion(Object.assign({ indice: 'Cherchez d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.' }, o));
const lin = ([, b, c]) => `${b}n + ${c}`;
const ELEVE_05 = [
    {
      consigne: 'Une recette d\'omelette est donnée pour un certain nombre de personnes. On demande combien d\'œufs il faut pour un autre nombre de personnes.', tirer: () => { const b = pick([2, 4, 5, 6]), k = rnd(2, 4); return [rnd(2, 5) * pick([1, 2]), b, b * k]; }, texte: true, montre: ([a, b, c]) => r`$${a}$ œufs pour $${b}$ personnes ; pour $${c}$ personnes`,
      juste: { f: ([a, b, c]) => a * c / b, t: 'Le nombre d\'œufs est multiplié par le même nombre que le nombre de personnes.' },
      regles: [
        { t: 'Il ajoute aux œufs l\'écart entre les deux nombres de personnes.', f: ([a, b, c]) => a + c - b, o: 'C\'est le modèle additif : il conserve l\'écart au lieu du rapport. On lui demande : « Et pour deux groupes comme le premier ? »' },
        { t: 'Il multiplie le nombre d\'œufs par le nouveau nombre de personnes.', f: ([a, , c]) => a * c, o: 'Il lit « tant d\'œufs par personne ». On lui fait chercher la quantité pour une seule personne.' },
        { t: 'Il ajoute le nombre d\'œufs et le nouveau nombre de personnes.', f: ([a, , c]) => a + c, o: 'Il combine les nombres de l\'énoncé sans se représenter la situation. Un tableau à deux lignes l\'aide à les ranger.' },
        { t: 'Il répond l\'écart entre les deux nombres de personnes.', f: ([, b, c]) => c - b, o: 'Il calcule le nombre de personnes en plus et oublie les œufs. On lui fait relire la question.' }
      ], piste: 'Par combien le nombre de personnes est-il multiplié ? De combien augmente-t-il ?'
    },
    {
      consigne: 'On demande le prix d\'un article après une hausse.', tirer: () => [20 * rnd(2, 20), pick([5, 10, 15, 20, 30, 40])], texte: true, montre: ([p, t]) => r`un article à $${p}$ €, hausse de $${t}\,\%$`,
      juste: { f: ([p, t]) => p * (1 + t / 100), t: 'La hausse est un pourcentage du prix, que l\'on ajoute au prix.' },
      regles: [
        { t: 'Il ajoute au prix le nombre écrit devant le signe %.', f: ([p, t]) => p + t, o: 'Il lit le pourcentage comme une somme en euros. On lui fait comparer 10 % de 50 € et 10 % de 500 €.' },
        { t: 'Il donne seulement le montant de la hausse.', f: ([p, t]) => p * t / 100, o: 'Le calcul du pourcentage est juste, mais il oublie d\'ajouter la hausse. Le nouveau prix devrait être plus grand que l\'ancien.' },
        { t: 'Il retire la hausse au lieu de l\'ajouter.', f: ([p, t]) => p * (1 - t / 100), o: 'Il confond hausse et baisse. Un contrôle suffit : après une hausse, le prix est plus grand.' },
        { t: 'Il calcule des dixièmes du prix au lieu de centièmes, puis les ajoute.', f: ([p, t]) => p * (1 + t / 10), o: 'Il se trompe sur le sens de « pour cent ». On lui fait écrire le pourcentage avec le dénominateur 100.' }
      ], piste: 'Calculez d\'abord le montant exact de la hausse.'
    }
  ];
const AFFIRM_05 = {
    titre: 'Proportionnalité et pourcentages : juger des affirmations', sujet: 'Les prix et les distances sont non nuls.', indice2: r`Prenez un prix de $100$ €, un trajet de $60$ km, un carré de $1$ cm puis de $2$ cm.`,
    vrais: [
      [r`Augmenter un prix de $100\,\%$, c'est le doubler.`, r`Le coefficient est $1 + \frac{100}{100} = 2$.`],
      [r`Deux baisses successives de $10\,\%$ reviennent à une baisse de $19\,\%$.`, r`$0{,}9 \times 0{,}9 = 0{,}81$, soit une baisse de $19\,\%$.`],
      [r`Une hausse de $25\,\%$ suivie d'une baisse de $20\,\%$ ramène au prix de départ.`, r`$1{,}25 \times 0{,}8 = 1$.`],
      [r`$20\,\%$ de $50$ est égal à $50\,\%$ de $20$.`, r`Les deux valent $\frac{20 \times 50}{100} = 10$.`],
      [r`Le périmètre d'un carré est proportionnel à la longueur de son côté.`, r`Le périmètre est toujours $4$ fois le côté.`],
      [r`Si l'on roule une heure à $40$ km/h, puis une heure à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On parcourt $100$ km en $2$ h. Les deux durées sont égales.`]
    ],
    faux: [
      [r`Une hausse de $10\,\%$ suivie d'une baisse de $10\,\%$ ramène au prix de départ.`, r`$1{,}1 \times 0{,}9 = 0{,}99$ : il reste une baisse de $1\,\%$.`],
      [r`L'aire d'un carré est proportionnelle à la longueur de son côté.`, r`Si le côté double, l'aire est multipliée par $4$.`],
      [r`Si l'on fait un aller à $40$ km/h et le retour à $60$ km/h, la vitesse moyenne est $50$ km/h.`, r`On roule plus longtemps à $40$ km/h. Pour $120$ km : $3$ h et $2$ h, soit $240 \div 5 = 48$ km/h.`],
      [r`Deux baisses successives de $50\,\%$ rendent l'article gratuit.`, r`$0{,}5 \times 0{,}5 = 0{,}25$ : il reste un quart du prix.`],
      [r`Si les filles et les garçons sont dans le ratio $2 : 3$, les filles forment les $\frac{2}{3}$ de la classe.`, r`Il y a $2 + 3 = 5$ parts : les filles forment les $\frac{2}{5}$ de la classe.`],
      [r`Une durée de $1{,}3$ h vaut $1$ h $30$ min.`, r`$0{,}3$ h $= 0{,}3 \times 60 = 18$ min.`]
    ]
  };
const PREUVES_05 = [
    {
      titre: 'Ordonner une preuve : vitesse moyenne d\'un aller-retour', sujet: r`Un cycliste fait l'aller à $20$ km/h et le retour, par le même chemin, à $30$ km/h. On veut démontrer que sa vitesse moyenne est $24$ km/h, quelle que soit la distance.`,
      etapes: [
        r`On note $d$ la longueur de l'aller, en kilomètres.`,
        r`Le trajet aller dure $\frac{d}{20}$ heures et le retour $\frac{d}{30}$ heures.`,
        r`On additionne ces deux durées : $\frac{3d}{60} + \frac{2d}{60} = \frac{d}{12}$ heures.`,
        r`On divise la distance totale, $2d$, par cette durée totale : $2d \times \frac{12}{d} = 24$.`,
        r`La lettre $d$ a disparu du résultat : la vitesse moyenne est toujours $24$ km/h.`
      ],
      retenir: r`Une vitesse moyenne est une distance totale divisée par une durée totale. Ce n'est pas la moyenne des vitesses.`
    },
    {
      titre: 'Ordonner une preuve : hausse puis baisse du même pourcentage', sujet: r`On veut démontrer qu'une hausse de $20\,\%$ suivie d'une baisse de $20\,\%$ revient à une baisse de $4\,\%$.`,
      etapes: [
        r`On note $P$ le prix de départ.`,
        r`Après la hausse de $20\,\%$, le prix est $1{,}2 \times P$.`,
        r`La baisse de $20\,\%$ s'applique à ce nouveau prix : il devient $0{,}8 \times 1{,}2 \times P$.`,
        r`On calcule le produit des deux coefficients : $0{,}8 \times 1{,}2 = 0{,}96$.`,
        r`Le prix final est donc $0{,}96 \times P$, soit une baisse de $4\,\%$.`
      ],
      retenir: r`Le second pourcentage ne porte pas sur le même prix que le premier : c'est pour cela que les deux ne se compensent pas.`
    },
    {
      titre: 'Ordonner une preuve : échanger pourcentage et nombre', sujet: r`On veut démontrer que $a\,\%$ de $b$ est toujours égal à $b\,\%$ de $a$, pour calculer facilement $18\,\%$ de $50$.`,
      etapes: [
        r`Par définition d'un pourcentage, $a\,\%$ de $b$ est égal à $\frac{a}{100} \times b$.`,
        r`On regroupe en une seule fraction : $\frac{a \times b}{100}$.`,
        r`L'ordre des facteurs du numérateur ne compte pas : cette fraction est aussi $\frac{b \times a}{100}$.`,
        r`On reconnaît $\frac{b}{100} \times a$, c'est-à-dire $b\,\%$ de $a$.`,
        r`On applique ce résultat : $18\,\%$ de $50$ est égal à $50\,\%$ de $18$, soit $9$.`
      ],
      retenir: r`Cette égalité est une astuce de calcul mental : $4\,\%$ de $75$, c'est $75\,\%$ de $4$, soit $3$.`
    }
  ];
const doubleDroite = () => {
    const pas = pick([2, 3, 4, 5]), u = pick([1.5, 2.5, 1.2, 0.8, 3, 1.6, 0.5, 4]), n = 6, k = rnd(1, 3), c = rnd(k + 1, n), [g, ug, h, uh] = pick([['Masse', 'kg', 'Prix', '€'], ['Volume d’essence', 'L', 'Prix', '€'], ['Durée', 'min', 'Volume d’eau', 'L']]);
    const X = (i) => 40 + i * 47, haut = (i) => nb(i * pas).replace('{,}', ','), val = (i) => nb(net(i * pas * u)).replace('{,}', ',');
    const fig = svg(350, 118, `Deux droites graduées régulières, l’une sous l’autre. En haut, ${g.toLowerCase()} (${ug}) : 0, ${Array.from({ length: n }, (_, i) => haut(i + 1)).join(', ')}. En bas, ${h.toLowerCase()} (${uh}) : 0 sous 0, ${val(k)} sous ${haut(k)}, et un point d’interrogation sous ${haut(c)}.`,
      tx(14, 16, `${g} (${ug})`, C.b, 'start', 13) + ln(40, 42, 336, 42, C.b, 2.2) + Array.from({ length: n + 1 }, (_, i) => ln(X(i), 36, X(i), 48, C.b) + tx(X(i), 31, haut(i), C.t, 'middle', 13) + ln(X(i), 50, X(i), 70, C.m, 0.9, '3 3') + ln(X(i), 72, X(i), 84, C.o)).join('') + ln(40, 78, 336, 78, C.o, 2.2)
      + tx(X(0), 99, '0', C.t, 'middle', 13) + tx(X(k), 99, val(k), C.t, 'middle', 13) + tx(X(c), 99, '?', C.r, 'middle', 16) + tx(14, 114, `${h} (${uh})`, C.o, 'start', 13));
    return exo({
      title: 'Lire une double droite graduée', skill: 'Trouver une quatrième proportionnelle sur un schéma',
      statement: `Les deux grandeurs sont proportionnelles. Les deux droites sont graduées régulièrement.${fig}**Quel nombre faut-il écrire à la place du point d'interrogation ?**`, answer: rep(c * pas * u), placeholder: 'Un nombre',
      hint1: 'Combien vaut un intervalle sur la droite du bas ?', hint2: `Le nombre ${val(k)} est au bout de ${k} intervalle${k > 1 ? 's' : ''}, le point d'interrogation au bout de ${c}.`,
      solution: r`Sur la droite du bas, $${k}$ intervalle${k > 1 ? 's représentent' : ' représente'} $${nb(k * pas * u)}$ : un intervalle vaut $${nb(pas * u)}$.

Le point d'interrogation est au bout de $${c}$ intervalles : $${c} \times ${nb(pas * u)} = ${nb(c * pas * u)}$.

**Autre procédure.** Le coefficient de proportionnalité est $${nb(k * pas * u)} \div ${k * pas} = ${nb(u)}$, et $${c * pas} \times ${nb(u)} = ${nb(c * pas * u)}$.`
    });
  };
const quotient = () => {
    const [f, u, v] = pick([
      () => { const s = pick([4, 5, 8, 12, 15, 20, 25]), d = rnd(45, 480); return [r`Une commune de $${s}$ km² compte $${nb(s * d)}$ habitants. **Quelle est sa densité de population, en habitants par kilomètre carré ?**`, r`On divise le nombre d'habitants par l'aire : $${nb(s * d)} \div ${s} = ${d}$ habitants par km².`, d]; },
      () => { const s = pick([4, 5, 8, 12, 16]), d = pick([6.5, 7, 7.5, 8, 5.5, 9]); return [r`Un champ de $${s}$ hectares a produit $${nb(s * d)}$ tonnes de blé. **Quel est son rendement, en tonnes par hectare ?**`, r`On divise la masse récoltée par l'aire du champ : $${nb(s * d)} \div ${s} = ${nb(d)}$ t/ha.`, d]; },
      () => { const s = pick([3, 4, 5, 6]), d = rnd(85, 190); return [r`Un élève lit un texte de $${nb(s * d)}$ mots en $${s}$ minutes. **Quelle est sa vitesse de lecture, en mots par minute ?**`, r`On divise le nombre de mots par la durée : $${nb(s * d)} \div ${s} = ${d}$ mots par minute.`, d]; }
    ])();
    return exo({
      title: 'Calculer une grandeur quotient', skill: 'Lire une unité composée', statement: f, answer: rep(v), placeholder: 'Un nombre',
      hint1: 'Le mot « par » de l\'unité indique une division.', hint2: 'L\'unité écrite avant « par » se met au numérateur, celle écrite après au dénominateur.',
      solution: `${u}\n\nC'est une grandeur quotient : elle dit combien il y en a pour **une** unité de la grandeur écrite après « par ».`
    });
  };
const ratioFraction = () => {
    let a, b; do { a = rnd(1, 9); b = rnd(1, 9); } while (a === b || pgcd(a, b) > 1);
    const [q, x, y] = pick([['Dans une chorale, le nombre d\'adultes et le nombre d\'enfants sont dans le ratio', 'adultes', 'enfants'], ['Une peinture est un mélange de bleu et de jaune dans le ratio', 'bleu', 'jaune'], ['Un sirop dilué contient du sirop et de l\'eau dans le ratio', 'sirop', 'eau']]), i = rnd(0, 1);
    return exo({
      title: 'Du ratio à la fraction du total', skill: 'Relier ratio et fraction', statement: r`${q} $${a} : ${b}$.

**Quelle fraction du total représente la part « ${i ? y : x} » ?**`, answer: fracRep(i ? b : a, a + b), placeholder: 'Ex. : 2/7',
      hint1: 'En combien de parts égales le total est-il partagé ?', hint2: r`Le ratio $${a} : ${b}$ veut dire : $${a}$ part${a > 1 ? 's' : ''} pour l'un, $${b}$ pour l'autre.`,
      solution: r`Le total contient $${a} + ${b} = ${a + b}$ parts égales. La part « ${i ? y : x} » en prend $${i ? b : a}$ : c'est $${frac(i ? b : a, a + b)}$ du total.

**Attention.** $${frac(i ? b : a, i ? a : b)}$ compare les deux parts entre elles, et non une part au total.`
    });
  };
const trajet = (tier) => {
    const v1 = pick([40, 60, 80, 100]), v2 = pick([40, 60, 80, 120].filter((x) => x !== v1)), t = [1, 1.5, 2], a = pick([1, 2]), p = pick([0.5, 1]), b = pick([1, 1.5]);
    const P = [[0, 0], [a, v1 * a], [a + p, v1 * a], [a + p + b, v1 * a + v2 * b]], T = P[3][0], D = P[3][1], X = (x) => 46 + x * 280 / T, Y = (y) => 170 - y * 140 / D, h = (x) => `${Math.floor(x)} h${x % 1 ? ' 30' : ''}`, k = pick([0, 2]);
    if (tier > 2 && Math.abs(D / T - Math.round(D / T * 10) / 10) > 1e-9) return trajet(tier);
    const gr = Array.from({ length: Math.round(T * 2) }, (_, i) => (i + 1) / 2).map((x) => ln(X(x), 170, X(x), 26, C.m, 0.5) + (x % 1 ? '' : tx(X(x), 186, x, C.t, 'middle', 12))).join('') + [...new Set([P[1][1], D])].map((y) => ln(46, Y(y), 330, Y(y), C.m, 0.7, '4 4') + tx(41, Y(y) + 4.5, y, C.t, 'end', 12)).join('');
    const fig = svg(345, 206, `Distance parcourue en fonction du temps, ligne brisée. Points : ${P.map(([x, y]) => `(${h(x)} ; ${y} km)`).join(', ')}.`,
      gr + ln(46, 170, 338, 170) + ln(46, 170, 46, 14) + `<polyline points="${P.map(([x, y]) => `${f1(X(x))},${f1(Y(y))}`).join(' ')}" fill="none" stroke="${C.b}" stroke-width="2.6"/>` + tx(338, 202, 'durée (h)', C.t, 'end', 12) + tx(50, 14, 'distance (km)', C.t, 'start', 12));
    const res = tier > 2 ? D / T : k ? v2 : v1, dd = tier > 2 ? D : k ? D - P[2][1] : P[1][1], dt = tier > 2 ? T : P[k + 1][0] - P[k][0];
    return exo({
      title: tier > 2 ? 'Vitesse moyenne sur un graphique avec arrêt' : 'Lire une vitesse sur un graphique', skill: 'Calculer une vitesse à partir d\'un graphique distance-temps',
      statement: `Le graphique représente la distance parcourue par une voiture en fonction du temps.${fig}${tier > 2 ? '**Quelle est la vitesse moyenne sur l\'ensemble du trajet, arrêt compris ?**' : `**Quelle est la vitesse de la voiture ${k ? 'après l\'arrêt' : 'avant l\'arrêt'} ?**`} *(en km/h)*`, answer: rep(res), placeholder: 'En km/h',
      hint1: 'Repérez les points de départ et d\'arrivée de la partie étudiée.', hint2: 'Vitesse : distance parcourue divisée par durée. Une heure et demie vaut $1{,}5$ h.',
      solution: r`${tier > 2 ? 'Sur tout le trajet' : k ? 'Après l\'arrêt' : 'Avant l\'arrêt'}, la voiture parcourt $${nb(dd)}$ km en $${nb(dt)}$ h : $${nb(dd)} \div ${nb(dt)} = ${nb(res)}$ km/h.

${tier > 2 ? r`**Attention.** Ce n'est pas la moyenne de $${v1}$ et $${v2}$ km/h : les durées sont différentes, et l'arrêt compte dans la durée totale.` : 'Pendant l\'arrêt, la distance ne change pas : la ligne est horizontale.'}`
    });
  };
const proceduresPrix = () => {
    const a = pick([4, 5, 6, 8]), c = a + rnd(2, 7), u = pick([1.5, 2.5, 1.2, 0.5, 2, 3]), p = net(a * u), [o] = pick([['cahiers'], ['stylos'], ['kilogrammes de pommes'], ['tubes de colle']]), v = net(c * u);
    return procedures({
      titre: 'Quatrième proportionnelle : comparer des procédures', sujet: r`$${a}$ ${o} coûtent $${nb(p)}$ €. Des élèves cherchent le prix de $${c}$ ${o}, au même tarif.`,
      justes: [[r`$${nb(p)} \div ${a} \times ${c}$`, 'Passage par l\'unité : prix d\'un seul, puis multiplication.'], [r`$${nb(p)} \times ${c} \div ${a}$`, 'Produit en croix.'], [r`$${nb(p)} + ${nb(p)} \div ${a} \times ${c - a}$`, r`Le prix de $${a}$, plus le prix des $${c - a}$ qui manquent : linéarité additive.`]],
      fausses: [[r`$${nb(p)} + ${c - a}$`, r`Modèle additif : il ajoute $${c - a}$ € parce qu'il y a $${c - a}$ ${o} de plus. Un seul ne coûte pas $1$ €.`], [r`$${nb(p)} \times ${c}$`, r`$${nb(p)}$ € est le prix de $${a}$, et non d'un seul.`], [r`$${nb(p)} \times ${a} \div ${c}$`, 'Les deux quantités sont échangées : le prix diminuerait.'], [r`$${a} \times ${c} \div ${nb(p)}$`, 'Ce calcul mélange les grandeurs : le résultat n\'est pas un prix.']].filter(([t]) => { const x = t.includes('\\div ' + nb(p) + '$') ? a * c / p : t.includes(`+ ${c - a}$`) ? p + c - a : null; return x === null || Math.abs(x - v) > 1e-9; }),
      indice: 'Que représente chaque nombre intermédiaire ? Un prix, une quantité, un prix pour un seul ?', indice2: r`Un seul coûte $${nb(u)}$ €. Calculez chaque proposition et comparez à $${nb(v)}$.`
    });
  };
const travailPartage = () => {
    let n, j, m; do { n = rnd(2, 9); j = rnd(3, 12); m = rnd(2, 12); } while (n === m || n * j % m || n * j / m > 40 || n * j / m < 2);
    const [s, u, q] = pick([['peintres repeignent une école', 'jours', 'peintres'], ['agents préparent une salle des fêtes', 'heures', 'agents'], ['imprimantes identiques impriment tous les livrets', 'minutes', 'imprimantes']]);
    return exo({
      title: 'Travail partagé : une grandeur produit', skill: 'Distinguer proportionnalité et produit constant',
      statement: r`$${n}$ ${s} en $${j}$ ${u}. Le rythme de travail est toujours le même.

**Quelle serait la durée, en ${u}, avec $${m}$ ${q} ?**`, answer: String(n * j / m), placeholder: `Nombre de ${u}`,
      hint1: `Quelle serait la durée, en ${u}, pour un seul travailleur ou une seule machine ?`, hint2: r`Le produit « nombre $\times$ durée » ne change pas : c'est la quantité de travail.`,
      solution: r`La quantité de travail est une grandeur produit : $${n} \times ${j} = ${n * j}$. Il faudrait donc $${n * j}$ ${u} à un seul travailleur, ou à une seule machine.

Avec $${m}$ ${q}, la durée est $${n * j} \div ${m} = ${n * j / m}$ ${u}.

**Attention.** Ce n'est pas une situation de proportionnalité : plus le nombre augmente, plus la durée diminue.`
    });
  };
const croisement = () => {
    let v, w, t; do { v = pick([12, 15, 16, 18, 20, 24]); w = pick([12, 14, 15, 18, 20, 21, 25, 30]); t = 5 * rnd(4, 24); } while (v === w || t === 60 || !Number.isInteger((v + w) * t / 60));
    const d = (v + w) * t / 60, km = (x) => (Math.abs(x * 100 - Math.round(x * 100)) < 1e-9 ? '' : 'environ ') + `$${nb(+x.toFixed(2))}$ km`;
    return exo({
      title: 'Deux cyclistes à la rencontre l\'un de l\'autre', skill: 'Additionner des vitesses pour résoudre un problème',
      statement: r`Deux villages sont distants de $${d}$ km. Au même moment, une cycliste part du premier à $${v}$ km/h et un cycliste part du second à $${w}$ km/h, sur la même route, l'un vers l'autre.

**Au bout de combien de minutes se rencontrent-ils ?**`, answer: String(t), placeholder: 'En minutes',
      hint1: 'De combien de kilomètres se rapprochent-ils en une heure ?', hint2: r`Ils se rapprochent de $${v} + ${w} = ${v + w}$ km par heure.`,
      solution: r`En une heure, ils parcourent à eux deux $${v} + ${w} = ${v + w}$ km. Ils se rencontrent quand ils ont parcouru à eux deux $${d}$ km.

La durée est $${frac(d, v + w)}$ h, soit $${frac(d, v + w)} \times 60 = ${t}$ minutes.

**Contrôle.** En $${t}$ min, ils parcourent ${km(v * t / 60)} et ${km(w * t / 60)}, soit $${d}$ km en tout.`
    });
  };
const melange = () => {
    let a, b, c, d, k, x; do { a = rnd(1, 5); b = rnd(1, 5); c = rnd(1, 5); d = rnd(1, 7); k = rnd(1, 6); x = a * k * d / c - b * k; } while (pgcd(a, b) > 1 || pgcd(c, d) > 1 || a === b || a * k % c || !(x > 0) || x > 30);
    return exo({
      title: 'Corriger un mélange', skill: 'Modifier un ratio en gardant une quantité fixe',
      statement: r`Un pot contient $${(a + b) * k}$ L de peinture verte : du bleu et du jaune dans le ratio $${a} : ${b}$. On veut une autre nuance, avec du bleu et du jaune dans le ratio $${c} : ${d}$.

**Combien de litres de jaune faut-il ajouter ?**`, answer: rep(x), placeholder: 'En litres',
      hint1: 'Combien y a-t-il de litres de bleu et de litres de jaune au départ ?', hint2: 'La quantité de bleu ne change pas : partez d\'elle pour calculer la nouvelle quantité de jaune.',
      solution: r`Au départ, une part vaut $${(a + b) * k} \div ${a + b} = ${k}$ L : il y a $${a * k}$ L de bleu et $${b * k}$ L de jaune.

Dans la nouvelle nuance, les $${a * k}$ L de bleu représentent $${c}$ part${c > 1 ? 's' : ''} : une part vaut $${a * k / c}$ L. Il faut donc $${d} \times ${a * k / c} = ${a * k * d / c}$ L de jaune.

On ajoute $${a * k * d / c} - ${b * k} = ${x}$ L de jaune.`
    });
  };
const vitesseVisee = () => {
    let v, m, w; do { v = 5 * rnd(6, 20); m = 5 * rnd(6, 24); w = 1 / (2 / m - 1 / v); } while (v === m || !(w > 0) || w > 100 || Math.abs(w - Math.round(w)) > 1e-9);
    w = Math.round(w); const d = [60, 120, 180, 240, 360].find((x) => x % v === 0 && x % w === 0 && 2 * x % m === 0) || v * w / pgcd(v, w);
    if (d > 720) return vitesseVisee();
    return exo({
      title: 'Atteindre une vitesse moyenne', skill: 'Raisonner sur la durée totale d\'un trajet',
      statement: r`Un car fait l'aller entre deux villes distantes de $${d}$ km à la vitesse moyenne de $${v}$ km/h.

**À quelle vitesse moyenne doit-il faire le retour, par la même route, pour que la vitesse moyenne de l'aller-retour soit de $${m}$ km/h ?**`, answer: String(w), placeholder: 'En km/h',
      hint1: r`Combien de temps doit durer l'aller-retour, à $${m}$ km/h de moyenne ?`, hint2: 'Retirez la durée de l\'aller : il reste la durée du retour.',
      solution: r`L'aller-retour mesure $${2 * d}$ km. À $${m}$ km/h de moyenne, il dure $${frac(2 * d, m)}$ h. L'aller a duré $${frac(d, v)}$ h.

Le retour doit donc durer $${frac(2 * d, m)} - ${frac(d, v)} = ${fracTex(Math.round(d / w * 3600), 3600)}$ h, pour $${d}$ km : la vitesse est $${w}$ km/h.

**Attention.** La moyenne de $${v}$ et $${w}$ n'est pas $${m}$ : une vitesse moyenne n'est pas la moyenne des vitesses quand les distances sont égales.`
    });
  };
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-05'(tier) {
      return tire(tier, {
        1: [doubleDroite, quotient, ratioFraction], 2: [trajet, proceduresPrix, () => prevoir(ELEVE_05)],
        3: [() => analyser(ELEVE_05), () => juger(AFFIRM_05, 3), () => ordonner(pick(PREUVES_05)), travailPartage, trajet, proceduresPrix], 4: [croisement, melange, vitesseVisee, () => juger(AFFIRM_05, 4), () => ordonner(pick(PREUVES_05))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-05"] = "c2aaec";
