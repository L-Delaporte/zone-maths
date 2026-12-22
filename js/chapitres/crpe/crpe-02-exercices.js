// Fichier généré par scripts/build_chapters.js d'après js/crpeGenerators.js, js/complementsCrpe.js, js/complementsCrpeB.js : ne pas modifier.
(function () {
if (typeof window === 'undefined' || !window.MathsGenerators) return;
const SOURCES = {
'crpe-02': ['6N2', '6N6', '6N7', '5N3', '4N2', 'N1']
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
const ELEVE_02 = [
    {
      consigne: 'On demande une somme de deux fractions, sans la simplifier.', tirer: () => [rnd(1, 4), rnd(2, 7), rnd(1, 4), rnd(2, 7)], valide: ([a, b, c, d]) => a < b && c < d && b !== d && pgcd(b, d) === 1 && pgcd(a, b) === 1 && pgcd(c, d) === 1,
      montre: ([a, b, c, d]) => r`${frac(a, b)} + ${frac(c, d)}`, affiche: ([n, d]) => frac(n, d), saisie: ([n, d]) => `${n}/${d}`, plus: { placeholder: 'Une fraction' }, note: 'Écrire la fraction comme l\'élève, par exemple 3/8.',
      juste: { f: ([a, b, c, d]) => [a * d + b * c, b * d], t: 'On réduit au même dénominateur : on ne peut additionner que des parts de même taille.' },
      regles: [
        { t: 'Il additionne les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a + c, b + d], o: r`Il traite la fraction comme deux entiers séparés. Un contre-exemple : $\frac{1}{2} + \frac{1}{2}$ donnerait $\frac{2}{4}$, soit une moitié.` },
        { t: 'Il multiplie les dénominateurs, mais additionne les numérateurs sans les transformer.', f: ([a, b, c, d]) => [a + c, b * d], o: 'Il a retenu qu\'il faut un dénominateur commun, mais pas que chaque fraction doit rester égale à elle-même. Des bandes de papier découpées montrent le nombre de parts.' },
        { t: 'Il multiplie les numérateurs entre eux et les dénominateurs entre eux.', f: ([a, b, c, d]) => [a * c, b * d], o: 'Il applique à la somme la règle du produit. Le résultat est plus petit que chaque fraction : l\'ordre de grandeur doit l\'alerter.' },
        { t: 'Il additionne les numérateurs et garde le plus grand dénominateur.', f: ([a, b, c, d]) => [a + c, Math.max(b, d)], o: 'Il applique la règle des fractions de même dénominateur alors que les parts n\'ont pas la même taille.' }
      ], piste: 'Regardez séparément comment sont obtenus le numérateur et le dénominateur.'
    },
    {
      consigne: 'On demande le produit de deux nombres décimaux.', decimal: true, tirer: () => [rnd(2, 9) / 10, rnd(2, 9) / 10], valide: ([a, b]) => (a * b * 100) % 10 > 0.5 && a !== b,
      montre: ([a, b]) => r`${nb(a)} \times ${nb(b)}`, juste: { f: ([a, b]) => net(a * b), t: r`Des dixièmes multipliés par des dixièmes donnent des centièmes.` },
      regles: [
        { t: 'Il multiplie les chiffres et garde un seul chiffre après la virgule.', f: ([a, b]) => net(a * b * 10), o: r`Il transpose la règle de l'addition, où la virgule reste alignée. On peut revenir aux fractions : $\frac{1}{10} \times \frac{1}{10} = \frac{1}{100}$.` },
        { t: 'Il additionne les deux nombres.', f: ([a, b]) => net(a + b), o: 'Il confond les deux opérations, ou refuse un produit plus petit que ses facteurs. Un rectangle quadrillé donne du sens au produit.' },
        { t: 'Il multiplie les chiffres et ne remet pas la virgule.', f: ([a, b]) => net(a * b * 100), o: 'Il calcule sur les entiers sans revenir aux décimaux. Un ordre de grandeur montre que le résultat doit être inférieur à $1$.' },
        { t: 'Il multiplie les chiffres et place trois chiffres après la virgule.', f: ([a, b]) => net(a * b / 10), o: 'Il sait que le résultat est petit, mais compte mal les décimales. On contrôle avec les fractions décimales.' }
      ], piste: 'Comparez le nombre de chiffres après la virgule dans les facteurs et dans la réponse.'
    }
  ];
const AFFIRM_02 = {
    titre: 'Décimaux et fractions : juger des affirmations', sujet: 'On rappelle qu\'un nombre décimal est un nombre qui peut s\'écrire avec un nombre fini de chiffres après la virgule.', indice2: r`Essayez avec $0{,}5$, $\frac{1}{2}$, $\frac{1}{3}$ et avec des nombres plus petits que $1$.`,
    vrais: [
      [r`Le produit de deux nombres décimaux est toujours un nombre décimal.`, r`$\frac{a}{10^n} \times \frac{b}{10^m} = \frac{ab}{10^{n+m}}$ : c'est encore une fraction décimale.`],
      [r`Entre deux nombres décimaux différents, il y a toujours un autre nombre décimal.`, r`Leur moyenne convient : la moitié d'un décimal est un décimal.`],
      [r`Une fraction de dénominateur $25$ (numérateur entier) est toujours un nombre décimal.`, r`$\frac{a}{25} = \frac{4a}{100}$.`],
      [r`Diviser un nombre par $\frac{1}{2}$ revient à le multiplier par $2$.`, r`Diviser par une fraction, c'est multiplier par son inverse.`],
      [r`Tout nombre entier est un nombre décimal.`, r`Il s'écrit avec zéro chiffre après la virgule : $7 = \frac{70}{10}$.`],
      [r`Multiplier le numérateur et le dénominateur par un même nombre non nul ne change pas une fraction.`, r`$\frac{ka}{kb} = \frac{a}{b}$ : il y a $k$ fois plus de parts, $k$ fois plus petites.`]
    ],
    faux: [
      [r`Multiplier un nombre positif par un autre donne toujours un résultat plus grand.`, r`Contre-exemple : $8 \times 0{,}5 = 4$.`],
      [r`Le quotient de deux nombres décimaux non nuls est toujours un nombre décimal.`, r`Contre-exemple : $1 \div 3$ n'est pas décimal.`],
      [r`De deux nombres décimaux, le plus grand est celui qui a le plus de chiffres après la virgule.`, r`Contre-exemple : $2{,}15 < 2{,}3$.`],
      [r`Le nombre décimal qui suit $3{,}4$ est $3{,}5$.`, r`$3{,}41$ est entre les deux : un décimal n'a pas de suivant.`],
      [r`Ajouter un même nombre au numérateur et au dénominateur ne change pas une fraction.`, r`Contre-exemple : $\frac{1}{2}$ devient $\frac{2}{3}$ quand on ajoute $1$.`],
      [r`$\frac{1}{3}$ est égal à $0{,}33$.`, r`$3 \times 0{,}33 = 0{,}99$, et non $1$ : c'est une valeur approchée.`]
    ]
  };
const PREUVES_02 = [
    {
      titre: 'Ordonner une preuve : diviser par une fraction', sujet: r`On veut expliquer pourquoi diviser par $\frac{2}{3}$ revient à multiplier par $\frac{3}{2}$.`,
      etapes: [
        r`Soit $a$ un nombre. On note $q$ le quotient de $a$ par $\frac{2}{3}$.`,
        r`Par définition de ce quotient, $q \times \frac{2}{3} = a$.`,
        r`On multiplie par $\frac{3}{2}$ les deux membres de cette égalité : $q \times \frac{2}{3} \times \frac{3}{2} = a \times \frac{3}{2}$.`,
        r`Dans le membre de gauche obtenu, $\frac{2}{3} \times \frac{3}{2} = \frac{6}{6} = 1$ : il reste $q$.`,
        r`On conclut : $q = a \times \frac{3}{2}$.`
      ],
      retenir: r`Un quotient est défini par une multiplication : $q = a \div b$ veut dire $q \times b = a$.`
    },
    {
      titre: 'Ordonner une preuve : un tiers n\'est pas décimal (Voie bac+5)', sujet: r`On veut démontrer que $\frac{1}{3}$ n'est pas un nombre décimal.`,
      etapes: [
        r`On raisonne par l'absurde : on suppose que $\frac{1}{3}$ est un nombre décimal.`,
        r`Il existe alors deux entiers naturels $a$ et $n$ tels que $\frac{1}{3} = \frac{a}{10^n}$.`,
        r`On fait le produit en croix : $10^n = 3a$.`,
        r`Cette égalité dit que $10^n$ est un multiple de $3$. Or la somme de ses chiffres est $1$ : il n'est pas divisible par $3$.`,
        r`On obtient une contradiction : l'hypothèse de départ est fausse, donc $\frac{1}{3}$ n'est pas décimal.`
      ],
      retenir: r`Aucune puissance de $10$ n'est divisible par $3$ : ses seuls facteurs premiers sont $2$ et $5$.`
    },
    {
      titre: 'Ordonner une preuve : un nombre entre deux autres', sujet: r`Soit $a$ et $b$ deux nombres tels que $a < b$. On veut démontrer que leur moyenne est strictement comprise entre $a$ et $b$.`,
      etapes: [
        r`On part de l'hypothèse $a < b$ et on ajoute $a$ aux deux membres : $2a < a + b$.`,
        r`On reprend la même hypothèse, en ajoutant cette fois $b$ : $a + b < 2b$.`,
        r`On réunit ces deux inégalités : $2a < a + b < 2b$.`,
        r`On divise les trois membres par $2$, qui est positif : $a < \frac{a + b}{2} < b$.`
      ],
      retenir: r`Entre deux nombres différents, il y en a toujours un autre. En recommençant, on en trouve autant qu'on veut.`
    }
  ];
const combienDe = () => {
    const [u, d] = pick([['dixièmes', 1], ['centièmes', 2], ['millièmes', 3]]), k = rnd(1, d), n = rnd(11, 999), x = net(n / 10 ** k);
    return exo({
      title: 'Combien de dixièmes, de centièmes, de millièmes ?', skill: 'Changer d\'unité de numération',
      statement: r`**Combien y a-t-il de ${u}, en tout, dans $${nb(x)}$ ?**`, answer: String(Math.round(x * 10 ** d)), placeholder: 'Un entier',
      hint1: r`Combien y a-t-il de ${u} dans une unité ?`, hint2: r`Écrivez $${nb(x)}$ sous la forme d'une fraction de dénominateur $${nb(10 ** d)}$.`,
      solution: r`Dans une unité, il y a $${nb(10 ** d)}$ ${u}. Dans $${nb(x)}$, il y en a donc $${nb(x)} \times ${nb(10 ** d)} = ${nb(x * 10 ** d)}$.

Autrement dit, $${nb(x)} = ${frac(nb(x * 10 ** d), nb(10 ** d))}$. Attention : le **chiffre** des ${u} ne répond pas à la question « combien en tout ».`
    });
  };
const assembler = () => {
    const t = [[rnd(1, 30), 1], [rnd(1, 9), 10], [rnd(1, 9), 100], [rnd(1, 9), 1000]], oubli = rnd(1, 3), l = G.shuffle(t.filter((x, i) => i !== oubli)), s = net(l.reduce((a, [n, d]) => a + n / d, 0));
    return exo({
      title: 'Assembler un nombre décimal', skill: 'Passer des fractions décimales à l\'écriture à virgule',
      statement: r`**Écrire sous forme décimale :** $${l.map(([n, d]) => (d === 1 ? n : frac(n, nb(d)))).join(' + ')}$.`, answer: rep(s), placeholder: 'Un nombre décimal',
      hint1: 'Placez chaque nombre dans un tableau : unités, dixièmes, centièmes, millièmes.', hint2: 'Un rang absent se note avec un zéro.',
      solution: r`${l.filter(([, d]) => d > 1).map(([n, d]) => r`$${frac(n, nb(d))} = ${nb(n / d)}$`).join(' ; ')}.

La somme est $${nb(s)}$. Le rang des ${['', 'dixièmes', 'centièmes', 'millièmes'][oubli]} n'apparaît pas dans la somme${oubli < 3 ? ' : on y écrit un zéro' : ', et il n\'est pas utile d\'écrire un zéro à la fin'}.`
    });
  };
const partsInegales = (tier) => {
    const P = [[0, 0, 0.5, 1], [0.5, 0, 0.5, 0.5], [0.5, 0.5, 0.25, 0.5]].concat(tier > 1 ? [[0.75, 0.5, 0.25, 0.25], [0.75, 0.75, 0.25, 0.25]] : [[0.75, 0.5, 0.25, 0.5]]);
    let ch; do { ch = P.map((_, i) => i).filter(() => rnd(0, 1)); } while ((ch.length !== tier && ch.length !== 2) || ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) === ch.length / P.length);
    const s = ch.reduce((a, i) => a + P[i][2] * P[i][3], 0) * 16, rot = rnd(0, 3), T = 170, m = 10;
    const tourne = ([x, y, w, h]) => { let q = [x, y, w, h]; for (let i = 0; i < rot; i++) q = [1 - q[1] - q[3], q[0], q[3], q[2]]; return q; };
    const fig = svg(T + 2 * m, T + 2 * m, `Carré partagé en ${P.length} parts qui n’ont pas toutes la même taille ; ${ch.length} ${ch.length > 1 ? 'parts sont coloriées' : 'part est coloriée'}. Chaque ligne de partage coupe un morceau en deux parties égales.`,
      P.map((p, i) => { const [x, y, w, h] = tourne(p), c = ch.includes(i); return `<rect x="${f1(m + x * T)}" y="${f1(m + y * T)}" width="${f1(w * T)}" height="${f1(h * T)}" fill="${c ? C.b : 'none'}" fill-opacity="${c ? 0.35 : 0}" stroke="${C.t}" stroke-width="1.8"/>`; }).join(''));
    const fr = (i) => fracTex(P[i][2] * P[i][3] * 16, 16);
    return exo({
      title: 'Fraction d\'une figure aux parts inégales', skill: 'Donner du sens à une fraction comme partage d\'une aire',
      statement: `Le carré a été coupé en deux, puis l'un des morceaux en deux, et ainsi de suite. Les parts n'ont donc pas toutes la même taille.${fig}**Quelle fraction du carré est coloriée ?** *(fraction irréductible)*`,
      answer: fracRep(s, 16), placeholder: 'Ex. : 5/8', hint1: 'Compter les parts coloriées ne suffit pas : elles n\'ont pas toutes la même aire.', hint2: 'Combien de fois la plus petite part tient-elle dans le carré entier ?',
      solution: r`${ch.length > 1 ? 'Les parts coloriées représentent' : 'La part coloriée représente'} ${ch.map((i) => `$${fr(i)}$`).join(' et ')} du carré.${ch.length > 1 ? `\n\nEn réduisant au même dénominateur : $${ch.map(fr).join(' + ')} = ${fracTex(s, 16)}$.` : ''}

**Attention.** Répondre $${frac(ch.length, P.length)}$ serait une erreur : on ne peut compter les parts que si elles sont égales.`
    });
  };
const proceduresCalcul = () => {
    const n = 4 * rnd(3, 24), J = {
      '2{,}5': [2.5, [[r`${n} \times 2 + ${n} \div 2`, 'Deux fois le nombre, plus sa moitié.'], [r`${n} \times 10 \div 4`, r`$2{,}5$ est le quart de $10$.`], [r`${n} \times 5 \div 2`, r`$2{,}5$ est la moitié de $5$.`]], [[r`${n} \times 2 + 5`, r`$0{,}5$ fois le nombre n'est pas $5$.`], [r`${n} \times 25 \div 100`, r`$25 \div 100 = 0{,}25$ : on a multiplié par un nombre dix fois trop petit.`], [r`${n} \times 2 + ${n} \times 5`, r`On a multiplié par $7$ : le chiffre $5$ désigne $5$ dixièmes.`]]],
      '0{,}75': [0.75, [[r`${n} - ${n} \div 4`, 'Le tout moins un quart : il reste trois quarts.'], [r`${n} \div 4 \times 3`, r`$0{,}75 = \frac{3}{4}$.`], [r`${n} \div 2 + ${n} \div 4`, 'Une moitié plus un quart font trois quarts.']], [[r`${n} \div 4`, r`C'est seulement un quart : on a multiplié par $0{,}25$.`], [r`${n} - 0{,}25`, r`On doit retirer un quart du nombre, et non $0{,}25$.`], [r`${n} \div 3 \times 4`, r`On a multiplié par $\frac{4}{3}$, le résultat dépasse $${n}$.`]]],
      '0{,}25': [0.25, [[r`${n} \div 4`, r`$0{,}25 = \frac{1}{4}$.`], [r`${n} \div 2 \div 2`, 'La moitié de la moitié est un quart.'], [r`${n} \times 25 \div 100`, r`$0{,}25 = \frac{25}{100}$.`]], [[r`${n} \div 25`, r`Diviser par $25$, c'est multiplier par $0{,}04$.`], [r`${n} \times 4`, r`Multiplier par $0{,}25$ revient à diviser par $4$, pas à multiplier.`], [r`${n} \div 2 - 2`, 'On doit prendre la moitié de la moitié, et non retirer 2.']]],
      '1{,}5': [1.5, [[r`${n} + ${n} \div 2`, 'Le nombre, plus sa moitié.'], [r`${n} \times 3 \div 2`, r`$1{,}5 = \frac{3}{2}$.`], [r`${n} \times 2 - ${n} \div 2`, 'Deux fois le nombre, moins sa moitié.']], [[r`${n} + 0{,}5`, r`On doit ajouter la moitié du nombre, et non $0{,}5$.`], [r`${n} \times 15`, r`$15$ est dix fois trop grand.`], [r`${n} + 5`, r`Le chiffre $5$ désigne $5$ dixièmes du nombre, et non $5$ unités.`]]]
    }, k = pick(Object.keys(J)), [f, ju, fa] = J[k], v = net(n * f), ev = (t) => `$${t}$`, p = ([t, x]) => [ev(t), x];
    return procedures({
      titre: 'Multiplier par un décimal : comparer des procédures', sujet: r`Des élèves doivent calculer mentalement $${n} \times ${k}$. Chacun propose un calcul.`,
      justes: ju.map(p), fausses: fa.map(p), indice: r`Écrivez $${k}$ comme une fraction simple, ou comme une somme.`, indice2: r`Le résultat attendu est $${nb(v)}$ : calculez chaque proposition.`
    });
  };
const rendreDecimal = () => {
    const m = pick([3, 7, 9, 11, 13, 21]), D = m * pick([2, 4, 5, 8, 10, 20, 25, 40]);
    return exo({
      title: 'Rendre un quotient décimal', skill: 'Utiliser le critère des facteurs 2 et 5',
      statement: r`**Quel est le plus petit entier $n$ strictement positif tel que $${r`\dfrac{n}{${D}}`}$ soit un nombre décimal ?**`, answer: String(m), placeholder: 'Un entier',
      hint1: r`Décomposez $${D}$ en facteurs premiers.`, hint2: r`Une fraction irréductible est un nombre décimal si son dénominateur n'a pas d'autre facteur premier que $2$ et $5$.`,
      solution: r`$${D} = ${m} \times ${D / m}$, et $${D / m}$ n'a pour facteurs premiers que $2$ ou $5$. En revanche, $${m}$ ne contient ni facteur $2$ ni facteur $5$.

Pour que la fraction simplifiée ait un dénominateur formé seulement de facteurs $2$ et $5$, il faut simplifier par $${m}$ : $n$ doit être un multiple de $${m}$. Le plus petit est $${m}$.

**Contrôle.** $${frac(m, D)} = ${frac(1, D / m)} = ${nb(m / D)}$.`
    });
  };
const partGlobale = () => {
    const lire = () => { const d = pick([3, 4, 5, 6, 8]), k = rnd(1, d - 1); return [k / pgcd(k, d), d / pgcd(k, d)]; };
    let a, b, n1, n2; do { a = lire(); b = lire(); n1 = a[1] * rnd(3, 10); n2 = b[1] * rnd(3, 10); } while (n1 === n2 || n1 < 16 || n2 < 16 || n1 > 32 || n2 > 32 || (a[0] === b[0] && a[1] === b[1]));
    const s1 = n1 / a[1] * a[0], s2 = n2 / b[1] * b[0];
    return exo({
      title: 'Part globale de deux groupes', skill: 'Combiner des fractions de quantités différentes',
      statement: r`Dans une école, $${frac(...a)}$ des $${n1}$ élèves de CM1 et $${frac(...b)}$ des $${n2}$ élèves de CM2 mangent à la cantine.

**Quelle fraction de l'ensemble de ces élèves mange à la cantine ?** *(fraction irréductible)*`,
      answer: fracRep(s1 + s2, n1 + n2), placeholder: 'Ex. : 5/8', hint1: 'Les deux classes n\'ont pas le même effectif : revenez au nombre d\'élèves.', hint2: 'Calculez le nombre d\'élèves qui mangent à la cantine dans chaque classe, puis divisez le total par l\'effectif total.',
      solution: r`CM1 : $${frac(...a)} \times ${n1} = ${s1}$ élèves. CM2 : $${frac(...b)} \times ${n2} = ${s2}$ élèves.

En tout, $${s1 + s2}$ élèves sur $${n1 + n2}$, soit $${frac(s1 + s2, n1 + n2)}${pgcd(s1 + s2, n1 + n2) > 1 ? ` = ${fracTex(s1 + s2, n1 + n2)}` : ''}$.

**Attention.** On n'additionne pas les deux fractions, et on ne prend pas leur moyenne : elles ne portent pas sur le même nombre d'élèves.`
    });
  };
const aDeux = () => {
    let a, b; do { a = rnd(3, 40); b = rnd(4, 60); } while (a >= b || a * b % (a + b));
    const [u, v, w] = pick([['Un premier robinet remplit un bassin en', 'minutes, un second robinet le remplit en', 'On ouvre les deux robinets ensemble. **En combien de minutes le bassin est-il rempli ?**'], ['Une photocopieuse imprime les livrets d\'une école en', 'minutes, une autre les imprime en', 'On utilise les deux machines ensemble. **En combien de minutes les livrets sont-ils imprimés ?**']]), t = a * b / (a + b);
    return exo({
      title: 'Travailler à deux : fraction par minute', skill: 'Raisonner sur la fraction faite en une minute',
      statement: r`${u} $${a}$ ${v} $${b}$ minutes. Leur rythme est régulier.

${w}`, answer: rep(t), placeholder: 'Un entier (minutes)',
      hint1: 'Quelle fraction du travail est faite en une minute par chacun des deux ?', hint2: 'Additionnez les deux fractions, puis cherchez combien de minutes donnent le travail entier.',
      solution: r`En une minute, l'un fait $${frac(1, a)}$ du travail, l'autre $${frac(1, b)}$. Ensemble, cela fait $${frac(1, a)} + ${frac(1, b)} = ${frac(a + b, nb(a * b))} = ${fracTex(a + b, a * b)}$.

Il faut donc $${t}$ minutes.

**Contrôle.** C'est moins que $${a}$ minutes, le temps du plus rapide seul : c'est cohérent.`
    });
  };
const ajouterPareil = () => {
    let p, q, k, n; do { p = rnd(1, 8); q = rnd(2, 9); k = rnd(2, 8); n = rnd(2, 12); } while (p >= q || pgcd(p, q) > 1 || p * k - n < 1);
    const a = p * k - n, b = q * k - n;
    return exo({
      title: 'Ajouter un même nombre en haut et en bas', skill: 'Mettre en équation un problème de fractions',
      statement: r`On ajoute un même entier $n$ au numérateur et au dénominateur de $${frac(a, b)}$. On obtient une fraction égale à $${frac(p, q)}$.

**Quelle est la valeur de $n$ ?**`, answer: String(n), placeholder: 'Un entier',
      hint1: r`Écrivez la nouvelle fraction avec $n$, puis l'égalité des produits en croix.`, hint2: r`Autre idée : l'écart entre le dénominateur et le numérateur ne change pas. Il vaut $${b - a}$.`,
      solution: r`L'écart entre le dénominateur et le numérateur reste égal à $${b - a}$. Dans $${frac(p, q)}$, il vaut $${q - p}$ : la nouvelle fraction est donc $${frac(p * k, q * k)}$, obtenue en multipliant par $${k}$.

$${a} + n = ${p * k}$, donc $n = ${n}$. **Contrôle.** $${b} + ${n} = ${q * k}$.

Par une équation : $${q}(${a} + n) = ${p}(${b} + n)$ donne aussi $n = ${n}$.`
    });
  };
const virgule = () => {
    let a, b; do { a = rnd(12, 98); b = rnd(12, 98); } while (a % 10 === 0 || b % 10 === 0 || a * b % 10 === 0); const i = rnd(0, 2), j = rnd(1, 3), x = net(a / 10 ** i), y = net(b / 10 ** j), p = net(a * b / 10 ** (i + j));
    return exo({
      title: 'Placer la virgule sans poser l\'opération', skill: 'Relier un produit de décimaux à un produit d\'entiers',
      statement: r`On sait que $${a} \times ${b} = ${nb(a * b)}$.

**Sans poser d'opération, combien vaut $${nb(x)} \times ${nb(y)}$ ?**`, answer: rep(p), placeholder: 'Un nombre décimal',
      hint1: r`Par quelle puissance de $10$ a-t-on divisé chaque facteur ?`, hint2: 'Contrôlez avec un ordre de grandeur : le résultat est-il plus grand ou plus petit que 1 ?',
      solution: r`${i ? r`$${nb(x)} = ${a} \div ${nb(10 ** i)}$ et ` : ''}$${nb(y)} = ${b} \div ${nb(10 ** j)}$. Le produit est donc divisé par $${nb(10 ** (i + j))}$ : $${nb(a * b)} \div ${nb(10 ** (i + j))} = ${nb(p)}$.

**Contrôle.** $${nb(x)} \times ${nb(y)}$ est proche de $${nb(+x.toPrecision(1))} \times ${nb(+y.toPrecision(1))} = ${nb(+x.toPrecision(1) * +y.toPrecision(1))}$.`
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
window.MathsGenerators = Object.assign(window.MathsGenerators || {}, {
'complement_crpe-02'(tier) {
      return tire(tier, {
        1: [combienDe, assembler, partsInegales], 2: [partsInegales, proceduresCalcul, () => prevoir(ELEVE_02)],
        3: [() => analyser(ELEVE_02), () => juger(AFFIRM_02, 3), () => ordonner(pick(PREUVES_02)), proceduresCalcul, rendreDecimal], 4: [partGlobale, aDeux, ajouterPareil, () => juger(AFFIRM_02, 4), () => ordonner(pick(PREUVES_02))]
      });
    }
});
})();
(window.MathsChapitres = window.MathsChapitres || {})["crpe-02"] = "c2aaec";
