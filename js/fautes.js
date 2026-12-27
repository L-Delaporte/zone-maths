/**
 * Ce qui a pu se passer dans une réponse fausse — L'Établi des Maths
 *
 * mistakeFor(réponse, exercice, chapitre) renvoie { text, reveals } ou null. submitAnswer (js/adaptiveEngine.js) l'appelle
 * seulement après une réponse fausse : aucun tirage au hasard, l'exercice n'est jamais modifié, une panne ici ne bloque rien.
 *   1. QCM : l'explication du choix (explanations) ;
 *   2. erreurs fréquentes déclarées, [{ a: réponse fausse, m: message }] : par l'exercice lui-même (fautes), puis par le chapitre,
 *      ['fautes_' + id](exercice, outils) (js/familles/<id>.js) ;
 *   3. règles communes à tous les chapitres : signe, virgule, arrondi, quotient inversé, ordre ou nombre des valeurs,
 *      un terme d'une expression, crochets d'un intervalle, début d'une suite d'étapes. Elles ne disent que ce qui est
 *      toujours vrai de la réponse, jamais la bonne valeur ; elles se taisent dans le doute.
 * reveals : le texte contient la bonne réponse, il n'est alors montré qu'avec la correction.
 * Test : scripts/tests/test_fautes.js. Chargé en arrière-plan dès qu'un exercice est affiché (bloc tool-scripts d'index.html) :
 * sans lui, l'élève a l'indice habituel.
 */
window.MathsFautes = {
  mistakeFor(user, q, chapterId) {
    if (user === null || user === undefined || !q || q.type === 'case3') return null;
    let text = null;
    try {
      const options = q.options || q.choices;
      if (options) {
        const at = /^\d+$/.test(String(user)) ? Number(user) : options.indexOf(user);
        if (at < 0 || at >= options.length || at === q.correctIndex) return null;
        const own = Array.isArray(q.explanations) && q.explanations[at] ? String(q.explanations[at]).trim() : '';
        text = own.length >= 15 ? own : null; // « Erreur. » seul n'aide pas
        text = text || this._chapterMistake(options[at], q, chapterId, true);
      } else {
        text = this._chapterMistake(user, q, chapterId, false) || this._commonMistake(String(user), q);
      }
    } catch (e) {
      console.error('Erreur fréquente non analysée :', q.title, e);
      return null;
    }
    return text ? { text, reveals: this._revealsAnswer(text, q) } : null;
  },

  /** Écriture courante d'un choix ou d'une réponse, pour les comparer : « $\dfrac{3}{4}$ » devient « 3/4 ». */
  _flatAnswer(s) {
    let t = String(s).replace(/<[^>]*>/g, '').replace(/\\(?:left|right|displaystyle|,|;|!|:)/g, '').replace(/\{,\}/g, ',');
    for (let k = 0; k < 4 && /\\[dt]?frac\{[^{}]*\}\{[^{}]*\}/.test(t); k++) t = t.replace(/\\[dt]?frac\{([^{}]*)\}\{([^{}]*)\}/g, '$1/$2');
    return t.replace(/\\times|\\cdot|\*/g, '×').replace(/\\sqrt/g, '√').replace(/\\pi/g, 'π').replace(/\\text/g, '').replace(/[−–]/g, '-')
      .replace(/[$\s\u00a0\u202f{}()]/g, '').toLowerCase();
  },

  /** Erreurs fréquentes déclarées pour cet exercice : [{ a, m }]. */
  declared(q, chapterId) {
    const G = window.MathsGenerators, chapter = G && G['fautes_' + chapterId];
    return [].concat(q.fautes || [], (typeof chapter === 'function' && chapter.call(G, q, this.outils)) || []);
  },

  /** Message de la première erreur déclarée qui correspond. isChoice : choix d'un QCM ; sinon réponse écrite. */
  _chapterMistake(answer, q, chapterId, isChoice) {
    const hit = this.declared(q, chapterId).find((f) => [].concat(f.a).some((a) => this.isSame(answer, a, q, isChoice)));
    return hit ? hit.m : null;
  },

  SAME_VALUE: ['fraction', 'fractionForm', 'decimalForm', 'scientific', 'power10', 'form', 'radical', 'denominator', 'percent',
    'devNotReduced', 'devFraction', 'factorNotProduct', 'factorIncomplete', 'factorFraction', 'notCanonical'],

  /** La réponse (ou le choix) est-elle celle que décrit a : texte, ou expression régulière lue sur le texte sans dollars ? Même tolérance d'écriture que le correcteur. */
  isSame(answer, a, q, isChoice) {
    if (a === null || a === undefined || a === '') return false;
    const plain = String(answer).replace(/\$/g, '');
    if (a instanceof RegExp || Object.prototype.toString.call(a) === '[object RegExp]') return a.test(plain);
    if (this._flatAnswer(a) === this._flatAnswer(answer)) return true;
    if (isChoice && !/^[^a-zA-ZÀ-ÿ]*$|^[^ ]*$/.test(this._typed(plain))) return false; // une phrase ne se compare que mot pour mot
    const as = isChoice ? { type: 'exact', title: q.title, statement: '', answer: this._typed(String(a)) } : Object.assign({}, q, { answer: String(a), acceptedAnswers: undefined });
    const r = window.MathsAdaptiveEngine.analyzeAnswer(isChoice ? this._typed(plain) : plain, as);
    return !!(r.correct || this.SAME_VALUE.includes(r.advice) || (!isChoice && r.advice === 'unfinished')); // « 5 + 3 » tapé pour une erreur qui donne 8
  },

  /** Choix d'un QCM écrit comme au clavier : « $2\,500\times x$ » devient « 2500*x ». */
  _typed(s) {
    return String(s).replace(/<[^>]*>|\$|\\(?:left|right|displaystyle|,|;|!|:)/g, '').replace(/\{,\}/g, ',').replace(/\\times|\\cdot/g, '*').replace(/\\pi/g, 'π')
      .replace(/\\(?:text|mathrm)\{([^{}]*)\}/g, '$1').replace(/\^\{([^{}]*)\}/g, '^($1)').trim();
  },

  /** Lecture d'un énoncé, pour les fonctions fautes_<id>(exercice, outils) : elles y retrouvent les nombres et refont le calcul faux. */
  outils: {
    pgcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; },
    /** Nombres d'un texte, dans l'ordre : « 3{,}5 », « 12\,000 », « -4 ». Un signe moins compte s'il ne suit ni un nombre, ni une lettre, ni une fermeture : « 7 - 4 » donne 7 et 4. */
    nombres(texte) {
      const s = String(texte).replace(/<svg[\s\S]*?<\/svg>/gi, ' ').replace(/(\d)(?:\\[,;]|[\u00a0\u202f])(?=\d{3})/g, '$1').replace(/\{,\}/g, '.').replace(/(\d),(\d)/g, '$1.$2');
      return [...s.matchAll(/(^|[^\d\w)}\]] *)?([-−])? ?(\d+(?:\.\d+)?)/g)].map((m) => {
        const before = s.slice(0, m.index + (m[1] || '').length).trimEnd();
        return (m[2] && !/[\d\w)}\]]$/.test(before) ? -1 : 1) * Number(m[3]);
      });
    },
    /** Fractions numériques d'un texte : [[numérateur, dénominateur], …]. */
    fractions(texte) {
      return [...String(texte).replace(/\{,\}/g, '.').matchAll(/(-?)\s*\\[dt]?frac\{(-?[\d.]+)\}\{(-?[\d.]+)\}/g)].map((m) => [(m[1] && !/[\d\w)}] *$/.test(m.input.slice(0, m.index)) ? -1 : 1) * Number(m[2]), Number(m[3])]);
    },
    /** Réponse « n/d » simplifiée, ou un entier : fraction(6, 8) donne « 3/4 ». */
    fraction(n, d) {
      if (!d) return '';
      const g = this.pgcd(n, d) || 1, s = d < 0 ? -1 : 1;
      return d / g * s === 1 ? String(n / g * s) : `${n / g * s}/${d / g * s}`;
    },
    /** Réponse décimale : decimal(0.1 + 0.2) donne « 0,3 ». */
    decimal(x, chiffres = 10) { return String(+Number(x).toFixed(chiffres)).replace('.', ','); },
    /** Réponse développée, coefficients du plus haut degré au terme constant (comme atelier.poly) : polynome([3, 0, -4]) donne « 3x^2-4 ». */
    polynome(coefs, x = 'x') {
      let s = '';
      for (let k = coefs.length - 1; k >= 0; k--) {
        const c = +Number(coefs[coefs.length - 1 - k]).toFixed(10);
        if (!c) continue;
        const n = String(Math.abs(c)).replace('.', ',');
        s += (c < 0 ? '-' : s ? '+' : '') + (k && n === '1' ? '' : n) + (k ? x + (k > 1 ? `^${k}` : '') : '');
      }
      return s || '0';
    }
  },

  /** Le message contient-il la bonne réponse ? Dans le doute, oui : il attend alors la correction. */
  _revealsAnswer(text, q) {
    const options = q.options || q.choices;
    const good = this._flatAnswer(options ? options[q.correctIndex] : q.answer);
    if (good.length < 2 || /^(oui|non|vrai|faux)$/.test(good)) return false;
    // Réponse en lettres (« CE ») : seulement ces majuscules, en un mot ; « ce » ou « de » ne la donnent pas
    const lettres = String(q.answer).trim();
    if (!options && /^[A-F]{2,6}$/.test(lettres)) return new RegExp(`(?:^|[^A-Za-zÀ-ÿ])${lettres}(?![A-Za-zÀ-ÿ])`).test(text);
    const t = this._flatAnswer(text);
    for (let i = t.indexOf(good); i !== -1; i = t.indexOf(good, i + 1)) {
      // « 12 » n'est pas dans « 120 », ni « 5 » dans « 2,5 »
      if (!/[\d]/.test(good[0]) || !/[\d,.]/.test(t[i - 1] || ' ')) if (!/\d$/.test(good) || !/^(?:\d|,\d)/.test(t.slice(i + good.length))) return true;
    }
    return false;
  },

  /** Règles communes : une remarque toujours vraie sur la réponse, ou null. */
  _commonMistake(user, q) {
    const engine = window.MathsAdaptiveEngine;
    const expected = String(q.answer).trim();
    const statement = String(q.statement || '').replace(/<svg[\s\S]*?<\/svg>/g, ' ');
    if (!user.trim() || !expected) return null;

    if (q.answerType === 'lettres') return this._lettersMistake(user, expected);
    if (/^[A-F]{3,6}$/.test(expected)) return /dans quel ordre|remettre[^.?]{0,80}dans l'ordre/i.test(statement) && /étapes?|lignes?|blocs?/i.test(statement) ? this._orderMistake(user, expected) : null;
    if (q.answerType === 'intervalle') return this._intervalMistake(user, expected);
    if (['developpement', 'factorisation', 'canonique', 'equationDroite'].includes(q.answerType) || /^[^=]*\d*[xn](?:[^a-zA-Z]|$)/.test(expected)) {
      return this._polynomialMistake(user, expected, q.answerType);
    }
    if (engine._isWordAnswer(expected)) return null;

    const tuple = engine._splitTuple(expected, false);
    if (tuple && tuple.length > 1) return this._tupleMistake(user, tuple, q);
    return this._numberMistake(user, expected, statement, String(q.solution || ''));
  },

  _numberOf(text) {
    const engine = window.MathsAdaptiveEngine;
    const r = engine.parseMathExpression(engine._stripDecorations(engine._normalizeMath(text)));
    return r && Number.isFinite(r.value) ? r : null;
  },

  /** Un arrondi est demandé : « arrondir », « valeur approchée », « à 0,1 près », « au degré près » ; mais pas « à isomorphisme près » ni « le chiffre des dixièmes ». */
  ROUNDED: /arrondi|valeurs? approchée|(?:^|[\s(*$])(?:à|au) (?:l'|la |\$)?(?:\d|unité|dixième|centième|millième|degré|centime|euro|(?:milli|centi|kilo)?(?:mètre|gramme)|[ck]?m\b|mm\b|k?g\b|minute|seconde|an\b|année|jour)[^.?!%]{0,20}\sprès|\bau (?:dixième|centième|millième)\)/i,

  /** « Sans arrondir », « ne pas les arrondir » et « on ne demande pas d'arrondi » disent le contraire. */
  _isRounded(statement) {
    return this.ROUNDED.test(String(statement).replace(/(?:comme |pour )?(?:une )?valeur approchée (?:de|du nombre) (?:\$?\\pi|π)/gi, '').replace(/\$?\\pi\s*\\approx\s*3\{,\}14\$?/g, '').replace(/(?:sans|ne pas|non|pas d['’]) ?(?:l['’]|les? )?arrondi[a-zé]*/gi, ''));
  },

  _numberMistake(user, expected, statement, solution) {
    const U = this._numberOf(user), E = this._numberOf(expected);
    if (!U || !E || !E.value) return null;
    const u = U.value, e = E.value;
    const near = (a, b) => Math.abs(a - b) <= 1e-9 * Math.abs(b);
    if (near(u, e)) return null;
    if (E.sci && U.sci && E.sci.k !== U.sci.k && near(U.sci.m, E.sci.m) && E.sci.k) return Math.abs(E.sci.m) === 1 ? 'C\'est bien une puissance de $10$ : c\'est l\'exposant qui est à revoir.' : 'Le premier facteur est juste : c\'est l\'exposant de $10$ qui est à revoir.';
    if (near(u, -e)) return 'La valeur est bonne, au signe près : reprendre le calcul en suivant le signe à chaque étape.';
    if (near(u * e, 1)) return 'C\'est l\'inverse du résultat attendu : vérifier ce qui va au numérateur et ce qui va au dénominateur.';
    const whole = Number.isInteger(u) && Number.isInteger(e);
    for (const k of [2, 1, 3]) {
      const big = near(u, e * 10 ** k);
      if (!big && !near(u * 10 ** k, e)) continue;
      if (whole && Math.min(Math.abs(u), Math.abs(e)) < 10) break; // 3 et 30 : sans doute une autre erreur
      const size = `La réponse est $${['', '10', '100', '1\\,000'][k]}$ fois trop ${big ? 'grande' : 'petite'} : `;
      if (k === 2 && /%/.test(statement.replace(/<[a-z][^>]*>/gi, ' '))) return size + 'attention au passage entre un pourcentage et un nombre décimal ($25\\,\\% = 0{,}25$).';
      return size + 'vérifier la place de la virgule, les zéros ou la conversion d\'unités.';
    }
    if (E.decimals !== null && E.decimals !== undefined && this._isRounded(statement)
      && near(Math.abs(u - e) * 10 ** E.decimals, 1)) {
      return 'C\'est tout près : vérifier l\'arrondi. Si le chiffre suivant est $5$ ou plus, on arrondit au-dessus.';
    }
    if (e > 1 && near(u, e * e) && /\\sqrt|√/.test(solution)) return 'C\'est le carré du résultat attendu : il reste à prendre la racine carrée.';
    if (Math.abs(e) > 4 && /triangle|diam[èe]tre|\brayon|disque|cercle|milieu|trapèze|losange|médian|moyenne/i.test(statement)) {
      if (near(u, 2 * e)) return 'La réponse est deux fois trop grande : une division par $2$ a peut-être été oubliée.';
      if (near(2 * u, e)) return 'La réponse est deux fois trop petite : vérifier s\'il fallait vraiment diviser par $2$.';
    }
    // Fractions telles qu'elles sont écrites : 4/10, égal à 2/5, n'a pas le dénominateur de 4/5
    const engine = window.MathsAdaptiveEngine, written = (t) => { const m = /^(-?\d+)\/(\d+)$/.exec(engine._stripDecorations(engine._normalizeMath(t))); return m && [Number(m[1]), Number(m[2])]; };
    const a = written(user), b = written(expected);
    if (a && b && b[1] >= 3 && a[1] === b[1]) return 'Le dénominateur est juste : c\'est le numérateur qui est à revoir.';
    if (a && b && b[1] >= 2 && a[1] >= 2 && Math.abs(b[0]) >= 3 && a[0] === b[0]) return 'Le numérateur est juste : c\'est le dénominateur qui est à revoir.';
    return null;
  },

  _tupleMistake(user, tuple, q) {
    const engine = window.MathsAdaptiveEngine;
    const n = tuple.length;
    const same = (a, b) => { const r = engine._compareComponent(a, b, q); return !!(r.correct || r.advice); };
    const parts = engine._readUserTuple(user, n);
    const coordinates = n < 4 && /coordonn/i.test(String(q.statement)) && !/\bdans (?:la|une) base\b|premières coordonnées/i.test(String(q.statement)); // « (f(2) ; f'(2)) au point d'abscisse 2 » n'est pas un point
    if (!parts) {
      const one = engine.parseMathExpression(engine._stripDecorations(engine._normalizeMath(user)));
      return one && tuple.some((t) => same(user, t)) ? `C'est bien une des valeurs attendues, mais il en faut $${n}$. Les écrire toutes, séparées par un point-virgule.` : null;
    }
    const good = parts.map((p, i) => same(p, tuple[i]));
    const wrong = good.filter((g) => !g).length;
    if (!wrong) return null;
    const rest = tuple.slice();
    if (parts.every((p) => { const i = rest.findIndex((t) => same(p, t)); if (i < 0) return false; rest.splice(i, 1); return true; })) {
      return coordinates && n === 2 ? 'Les deux nombres sont justes, mais échangés : l\'abscisse s\'écrit en premier, l\'ordonnée ensuite.'
        : 'Toutes les valeurs sont justes, mais elles ne sont pas dans l\'ordre demandé.';
    }
    const opposite = (a, b) => { const x = this._numberOf(a), y = this._numberOf(b); return !!(x && y && y.value && Math.abs(x.value + y.value) <= 1e-9 * Math.abs(y.value)); };
    const RANK = ['première', 'deuxième', 'troisième', 'quatrième', 'cinquième', 'sixième'];
    if (wrong === 1) {
      const i = good.indexOf(false);
      const name = coordinates && n === 2 ? ['l\'abscisse', 'l\'ordonnée'][i] : `la ${RANK[i] || 'dernière'} valeur`;
      return `Une seule valeur est à revoir : ${name}.${opposite(parts[i], tuple[i]) ? ' Vérifier son signe.' : ''}`;
    }
    if (parts.every((p, i) => good[i] || opposite(p, tuple[i]))) return 'Les valeurs sont bonnes au signe près : reprendre les signes un par un.';
    return null;
  },

  _polynomialMistake(user, expected, answerType) {
    const engine = window.MathsAdaptiveEngine;
    const read = (s) => engine.parsePolyExpr(engine.stripExprName(s), engine.exprLetter(expected));
    const U = read(user), E = read(expected);
    if (!U || !E || !E.variable || (U.variable && U.variable !== E.variable && U.variable.toLowerCase() !== E.variable.toLowerCase())) return null;
    const size = Math.max(U.rpoly.length, E.rpoly.length);
    const at = (p, k) => p[k] || [0, 1];
    const pairs = Array.from({ length: size }, (_, k) => [at(U.rpoly, k), at(E.rpoly, k)]);
    const differ = pairs.map(([a, b], k) => (a[0] !== b[0] || a[1] !== b[1] ? k : -1)).filter((k) => k >= 0);
    if (!differ.length) return null;
    const name = (k) => (k === 0 ? 'terme constant' : `terme en $${E.variable}${k > 1 ? `^${k}` : ''}$`);
    const first = answerType === 'factorisation' ? 'En développant cette réponse, on ne retrouve pas l\'expression de départ. ' : '';
    if (pairs.every(([a, b]) => a[0] === -b[0] && a[1] === b[1])) return `${first}Tous les signes sont inversés : reprendre le calcul en suivant les signes.`;
    if (differ.length > 1 || size < 2) return first ? `${first}Vérifier chaque facteur en le redéveloppant.` : null;
    const [a, b] = pairs[differ[0]], k = differ[0];
    if (!a[0]) return `${first}Il manque un ${name(k)}.`;
    if (!b[0]) return `${first}Il y a un ${name(k)} en trop.`;
    if (a[0] === -b[0] && a[1] === b[1]) return `${first}Seul le signe du ${name(k)} est à revoir.`;
    return `${first}Seul le ${name(k)} est à revoir.`;
  },

  _intervalMistake(user, expected) {
    const engine = window.MathsAdaptiveEngine;
    const U = engine._parseIntervals(user), E = engine._parseIntervals(expected);
    if (!U || !E || !U.length || !E.length) return null;
    const value = (t) => { const s = String(t).trim(); return /∞|inf/i.test(s) ? (/^[-−]/.test(s) ? -Infinity : Infinity) : (this._numberOf(s) || {}).value; };
    const read = (list) => list.map((i) => ({ l: i.l, r: i.r, a: value(i.a), b: value(i.b) })).sort((x, y) => x.a - y.a);
    const u = read(U), e = read(E);
    if ([...u, ...e].some((i) => i.a === undefined || i.b === undefined)) return null;
    const near = (a, b) => a === b || Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(b));
    const bounds = (list) => list.flatMap((i) => [i.a, i.b]).filter(Number.isFinite).sort((a, b) => a - b);
    if (u.length === e.length && u.every((i, k) => near(i.a, e[k].a) && near(i.b, e[k].b))) return 'Les bornes sont justes : vérifier le sens des crochets (borne comprise ou non).';
    const bu = bounds(u), be = bounds(e);
    if (bu.length && bu.length === be.length && bu.every((x, k) => near(x, be[k]))) return 'Les bonnes valeurs sont là, mais ce n\'est pas le bon côté : vérifier où l\'inégalité est vraie en essayant un nombre.';
    return null;
  },

  _lettersMistake(user, expected) {
    const read = (s) => [...new Set(String(s).toUpperCase().replace(/\b(?:ET|AUCUNE)\b/g, ' ').match(/[A-Z]/g) || [])];
    const u = read(user), e = read(expected);
    if (!u.length || !e.length) return null;
    const extra = u.some((x) => !e.includes(x)), missing = e.some((x) => !u.includes(x));
    if (!extra && missing) return 'Tout ce qui est choisi est juste, mais il manque au moins une proposition.';
    if (extra && !missing) return 'Toutes les propositions justes y sont, mais au moins une est de trop.';
    return extra && missing ? 'Au moins une proposition choisie est fausse, et il en manque au moins une.' : null;
  },

  _orderMistake(user, expected) {
    const u = (String(user).toUpperCase().match(/[A-F]/g) || []).join('');
    if ([...u].sort().join('') !== [...expected].sort().join('')) return null;
    let k = 0;
    while (k < expected.length && u[k] === expected[k]) k++;
    if (k === expected.length) return null;
    if (k === 0) return 'La première étape n\'est pas la bonne : chercher celle qui n\'a besoin d\'aucune autre.';
    return k === 1 ? 'La première étape est la bonne : c\'est la suite qui est à revoir.' : `Les ${k} premières étapes sont bien placées : c'est la suite qui est à revoir.`;
  }
};
