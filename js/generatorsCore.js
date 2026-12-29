/**
 * Cœur des générateurs procéduraux — L'Établi des Maths
 *
 * Chargé au démarrage pour TOUS les niveaux (index.html) : il définit window.MathsGenerators
 * avec l'aiguillage (generate, generateForChapter, generateSeries), le mélange des QCM
 * (shuffleMcq), l'anti-répétition des énoncés et les utilitaires communs (randInt, fractions,
 * filet typographique _polishQuestion, renderScratch…).
 *
 * Les générateurs proprement dits sont chargés à la demande avec les données du niveau
 * (<script id="level-bundles"> + js/dataLoader.js) et s'ajoutent à cet objet :
 *  - js/randomGenerators.js : collège 5e, 4e, 3e ;
 *  - js/generators6e.js     : 6e ;
 *  - js/advancedGenerators.js + js/lyceeGenerators.js : lycée, Licence, CAPES
 *    (window.MathsAdvancedGenerators, appelé par le repli de generateForChapter).
 */

window.MathsGenerators = {
  _recentGeneratedStatements: {},
  _recentStorageKey: 'maths_recent_rituel_statements_v2',

  // Empreinte courte (FNV-1a 32 bits) : l'historique ne conserve pas le texte des énoncés.
  _statementKey(statement) {
    const s = String(statement);
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) {
      h ^= s.charCodeAt(i);
      h = Math.imul(h, 0x01000193);
    }
    return '#' + (h >>> 0).toString(36);
  },

  // Générateur à graine (mulberry32) initialisé par un hachage du texte : même texte, même suite de tirages
  seededRandom(text) {
    let h = 1779033703 ^ text.length;
    for (let i = 0; i < text.length; i++) {
      h = Math.imul(h ^ text.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return () => {
      h = (h + 0x6D2B79F5) | 0;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  },

  /** Exécute fn avec Math.random remplacé par le générateur à graine, restauré même en cas d'exception. */
  withSeed(text, fn) {
    const saved = Math.random;
    Math.random = this.seededRandom(text);
    try {
      return fn();
    } finally {
      Math.random = saved;
    }
  },

  // Série commune : seuls les énoncés de la série comptent, l'historique de l'élève ne doit pas changer les tirages
  _getRecentHistory(chapterId) {
    return this._sharedHistory || this._personalHistory(chapterId);
  },

  _personalHistory(chapterId) {
    if (!this._recentGeneratedStatements) this._recentGeneratedStatements = {};
    if (!this._recentGeneratedStatements[chapterId]) {
      try {
        if (typeof window !== 'undefined' && window.localStorage) {
          const raw = window.localStorage.getItem(this._recentStorageKey);
          if (raw) {
            const parsed = JSON.parse(raw);
            if (parsed && typeof parsed === 'object') {
              // Anciens historiques : énoncés complets, SVG compris, remplacés par leur empreinte
              Object.keys(parsed).forEach(k => {
                parsed[k] = Array.isArray(parsed[k]) ? parsed[k].map(e => (/^#[0-9a-z]{1,7}$/.test(e) ? e : this._statementKey(e))) : [];
              });
              this._recentGeneratedStatements = parsed;
            }
          }
        }
      } catch (e) { /* historique illisible ou stockage indisponible : on repart de zéro */ }
      if (!this._recentGeneratedStatements[chapterId]) {
        this._recentGeneratedStatements[chapterId] = [];
      }
    }
    return this._recentGeneratedStatements[chapterId] || [];
  },

  _saveRecentStatement(chapterId, statement) {
    if (!statement) return;
    const list = this._personalHistory(chapterId);
    const key = this._statementKey(statement);
    const already = list.indexOf(key);
    if (already !== -1) list.splice(already, 1); // un énoncé revu repasse en fin de liste (le plus récent)
    list.push(key);
    if (list.length > 50) list.shift();
    this._recentGeneratedStatements[chapterId] = list;
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(this._recentStorageKey, JSON.stringify(this._recentGeneratedStatements));
      }
    } catch (e) { /* stockage plein ou indisponible : l'historique reste en mémoire */ }
  },

  // Utilitaires aléatoires et arithmétiques
  randInt(min, max, exclude = []) {
    let val;
    do {
      val = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (exclude.includes(val));
    return val;
  },

  randChoice(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  },

  shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  },

  gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b) {
      const t = b;
      b = a % b;
      a = t;
    }
    return a;
  },

  simplifyFraction(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    const g = this.gcd(num, den);
    return [num / g, den / g];
  },

  formatFraction(num, den) {
    const [n, d] = this.simplifyFraction(num, den);
    if (d === 1) return `${n}`;
    if (n < 0) return `-\\frac{${Math.abs(n)}}{${d}}`;
    return `\\frac{${n}}{${d}}`;
  },

  formatSigned(n) {
    return n >= 0 ? `+ ${n}` : `- ${Math.abs(n)}`;
  },

  formatSignedTerm(coeff, variable = 'x') {
    if (coeff === 0) return '';
    const sign = coeff > 0 ? '+ ' : '- ';
    const absC = Math.abs(coeff);
    const coeffStr = (absC === 1 && variable) ? '' : String(absC);
    return `${sign}${coeffStr}${variable}`;
  },

  formatPoly(a, b, c) {
    // Permet d'appeler avec un tableau : formatPoly([a, b]) pour ax + b, formatPoly([a, b, c]) pour ax^2 + bx + c,
    // ou avec n'importe quel degré formatPoly([c_n, ..., c_0]), ou encore formatPoly(a, b) / formatPoly(a, b, c).
    let coeffs;
    if (Array.isArray(a)) {
      coeffs = a;
    } else if (c === undefined && b !== undefined) {
      coeffs = [a, b];
    } else {
      coeffs = [a || 0, b || 0, c || 0];
    }

    const n = coeffs.length;
    const parts = [];

    for (let i = 0; i < n; i++) {
      const coeff = coeffs[i];
      if (coeff === 0) continue;
      const power = n - 1 - i;

      let varStr = '';
      if (power === 1) varStr = 'x';
      else if (power > 1) varStr = `x^${power}`;

      if (parts.length === 0) {
        if (power === 0) {
          parts.push(String(coeff));
        } else if (coeff === 1) {
          parts.push(varStr);
        } else if (coeff === -1) {
          parts.push(`-${varStr}`);
        } else {
          parts.push(`${coeff}${varStr}`);
        }
      } else {
        const sign = coeff > 0 ? '+ ' : '- ';
        const absVal = Math.abs(coeff);
        if (power === 0) {
          parts.push(`${sign}${absVal}`);
        } else if (absVal === 1) {
          parts.push(`${sign}${varStr}`);
        } else {
          parts.push(`${sign}${absVal}${varStr}`);
        }
      }
    }

    return parts.length ? parts.join(' ') : '0';
  },

  /**
   * Coefficient devant une lettre en tête d'expression : 1 → "", -1 → "-", 3 → "3".
   * (formatCoef(1) + 'x' = "x", formatCoef(-1) + 'x' = "-x")
   */
  formatCoef(a) {
    if (a === 1) return '';
    if (a === -1) return '-';
    return this.formatDecimal(a);
  },

  /**
   * Arrondit un flottant pour supprimer le bruit binaire (0.1 + 0.2 → 0.3).
   */
  roundNum(x, digits = 10) {
    if (!Number.isFinite(x)) return x;
    return +(+x).toFixed(digits);
  },

  /**
   * Écriture décimale française : virgule en LaTeX (`{,}`) ou en texte (`,`).
   * formatDecimal(2.5) → "2{,}5" ; formatDecimal(2.5, { text: true }) → "2,5" ;
   * maxDecimals arrondit (sans zéros inutiles).
   */
  formatDecimal(x, opts = {}) {
    const { text = false, maxDecimals = 10 } = opts;
    if (typeof x === 'string') x = parseFloat(x.replace(',', '.'));
    if (!Number.isFinite(x)) return String(x);
    const v = +x.toFixed(maxDecimals);
    const s = String(Object.is(v, -0) ? 0 : v);
    if (/e/i.test(s)) return s;
    return s.replace('.', text ? ',' : '{,}');
  },

  /**
   * Résultat d'une division pour un calcul affiché : "= 2{,}5" si le quotient est décimal exact
   * (au plus `dec` décimales), sinon "\\approx 2{,}33" (arrondi au centième par défaut).
   */
  eqOrApprox(num, den, dec = 2) {
    const v = num / den;
    const r = this.roundNum(v, dec);
    return Math.abs(r - v) < 1e-9 ? `= ${this.formatDecimal(r)}` : `\\approx ${this.formatDecimal(r)}`;
  },

  /**
   * Entier avec séparateur de milliers LaTeX : 40000 → "40\\,000".
   */
  formatThousands(n) {
    const sign = n < 0 ? '-' : '';
    return sign + String(Math.abs(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  },

  /**
   * Réponse attendue (saisie élève) pour une fraction : forme irréductible "n/d" ou entier "n".
   */
  fracAnswer(num, den) {
    const [n, d] = this.simplifyFraction(num, den);
    return d === 1 ? `${n}` : `${n}/${d}`;
  },

  /**
   * Filet de sécurité typographique appliqué à toutes les questions générées :
   *  - dans les formules ($…$) : "+ -3" → "- 3", "- -3" → "+ 3", "1x" → "x", "x^1" → "x", "2.5" → "2{,}5", "2 + (3)" → "2 + 3" ;
   *  - dans le texte : "2.5" → "2,5" (les balises HTML/SVG ne sont pas modifiées).
   * Le champ `answer` des questions à saisie n'est pas converti en virgule (le validateur accepte les deux).
   */
  _polishMath(tex) {
    let s = tex;
    // Signes consécutifs (hors flèches "-->")
    const signe = (r) => (m, exposant) => (exposant ? m : r);
    s = s.replace(/([\^_]\s*)?\+\s*-\s*(?!>)/g, signe('- ')).replace(/([\^_]\s*)?-\s*-\s*(?!>)/g, signe('+ ')).replace(/([\^_]\s*)?\+\s*\+\s*/g, signe('+ ')).replace(/([\^_]\s*)?-\s*\+\s*/g, signe('- ')); // u^+ - u^- : le premier signe est un exposant
    // Coefficient 1 devant une variable
    s = s.replace(/(^|[\s(\[=+\-])1([xyn])(?![a-zA-Z])/g, '$1$2');
    // Exposant 1 sur une lettre, sauf dans l'identité a^1 = a : c'est la convention énoncée, la simplifier donnerait a = a ; ni sur C, L, H, R, S, T, W (classe C^1, espace L^1, cercle S^1)
    s = s.replace(/((?![CHLRSTW])[a-zA-Z])\^(?:\{1\}(?!\d)|1(?![\d{]))/g, (m, c, i, all) => {
      const estIdentite = !/[\w\\]$/.test(all.slice(0, i)) && new RegExp(`^\\s*=\\s*${c}(?![\\w{^])`).test(all.slice(i + m.length));
      return estIdentite ? m : c;
    });
    // Point décimal → virgule française
    s = s.replace(/(\d)\.(\d)/g, '$1{,}$2');
    // Parenthèses inutiles autour d'un nombre ou d'une fraction positifs, entre opérateurs
    s = s.replace(/\\left\((\d+(?:\{,\}\d+)?|\\d?frac\{\d+\}\{\d+\})\\right\)|\((\d+(?:\{,\}\d+)?)\)/g, (m, a, b, i, all) => {
      const before = all.slice(0, i).trimEnd();
      const after = all.slice(i + m.length).trimStart();
      if (!before && !after) return m; // repère d'équation : (1)
      const leftOk = !before || /(?:=|\+|\(|\\times|\\div|\\implies|\\iff|\\approx)$/.test(before)
        || /[\w)}\]]\s*-$/.test(before);
      const rightOk = !after || /^(?:=|\+|-|\)|\}|\]|,|;|<|>|\\times|\\div|\\implies|\\iff|\\approx|\\le|\\ge|\\right)/.test(after)
        || (after[0] === '^' && /^\d+$/.test(a || b)); // (5)^2 → 5^2, mais (0{,}5)^2 garde ses parenthèses
      return leftOk && rightOk ? (a || b) : m;
    });
    // Membre répété dans une chaîne de calcul : "A = B = B" → "A = B" (une vérification « 4 = 4 » reste)
    const membres = s.split('=');
    if (membres.length > 2) s = membres.filter((m, i) => !i || m.trim() !== membres[i - 1].trim()).join('=').trimEnd();
    return s;
  },

  _polishText(str) {
    if (typeof str !== 'string' || !str) return str;
    const re = /(<svg[\s\S]*?<\/svg>)|(<[^>]*>|```[\s\S]*?```|`[^`\n]*`)|(\$\$[\s\S]*?\$\$)|(\$[^$]*?\$)/g;
    let out = '';
    let last = 0;
    let m;
    const fixText = (t) => t.replace(/(\d)\.(\d)/g, '$1,$2');
    // « les 1/4 du budget » se lit « un quart du budget » : pas d'article au pluriel devant une fraction de numérateur 1
    str = str.replace(/(^|[\s(*:;,.])[Ll]es (?=(?:\*\*)?\$\\[dt]?frac\{1\}\{\d+\}\$)/g, '$1');
    while ((m = re.exec(str))) {
      out += fixText(str.slice(last, m.index));
      if (m[1]) {
        // SVG : nœuds texte corrigés ; dans les balises, bruit flottant des coordonnées arrondi au centième
        out += m[1]
          .replace(/<[^>]*>/g, tag => tag.replace(/-?\d+(?:\.\d+)?e-\d+|-?\d+\.\d{3,}/gi, n => String(+(+n).toFixed(2))))
          .replace(/>([^<]*)</g, (mm, txt) => '>' + fixText(txt) + '<');
      } else if (m[2]) {
        // balise HTML ou bloc de code (Python…) : inchangé
        out += m[2];
      } else if (m[3]) {
        out += '$$' + this._polishMath(m[3].slice(2, -2)) + '$$';
      } else {
        out += '$' + this._polishMath(m[4].slice(1, -1)) + '$';
      }
      last = m.index + m[0].length;
    }
    out += fixText(str.slice(last));
    return out;
  },

  // Un nombre tiré au sort peut valoir 1 : « il reste 1 livres » → « 1 livre », « 1 boules bleues » → « 1 boule bleue ».
  // Seuls ces noms sont accordés, et jamais dans une liste (« 3, 2 et 1 cubes ») ni après un calcul (« n − 1 entiers »).
  UN_NOMS: 'élèves|personnes|patients|malades|individus|femmes|hommes|filles|garçons|enfants|médecins|fumeurs|visiteurs|passagers|candidats|abonnés|adhérents|habitants|animaux|chiens|oiseaux|poissons|amis|ans|années|jours|heures|minutes|secondes|semaines|séances|euros|centimes|litres|tonnes|mètres|unités|dizaines|centaines|milliers|dixièmes|centièmes|parts|morceaux|cubes|carreaux|carrés|cases|triangles|rectangles|angles|côtés|arêtes|faces|sommets|segments|intervalles|graduations|rangs|arcs|tours|lignes|colonnes|rangées|couches|secteurs|points|valeurs|nombres|entiers|chiffres|multiples|diviseurs|facteurs|termes|coefficients|éléments|solutions|racines|zéros|issues|possibilités|façons|tirages|lancers|essais|boules|billes|jetons|cartes|perles|tests|guérisons|réponses|notes|livres|cahiers|crayons|stylos|photos|pages|œufs|bouteilles|balles|boîtes|cartons|paquets|sachets|places|sièges|tables|objets|articles|jouets|chocolats|bonbons|biscuits|gâteaux|fleurs|roses|tulipes|arbres|lettres|mots|étapes',
  UN_ADJECTIFS: 'bleues|bleus|rouges|vertes|verts|jaunes|blanches|noires|noirs|positifs|négatifs|traités|allergiques|complètes|complets|coloriées|restantes|restants|égales|égaux|entières|favorables|possibles|supplémentaires|différentes|différents|gagnantes|gagnants',

  _accordUn(str) {
    if (typeof str !== 'string' || !/(?:^|[\s(«:*])\$?1\$?\*{0,2}[ \u00a0\u202f]/.test(str)) return str;
    const re = this._unPluriel || (this._unPluriel = new RegExp(`(^|[\\s(«:*])(\\$1\\$|1)(\\*{0,2}[ \\u00a0\\u202f])((?:petites|grandes|petits|grands) )?(${this.UN_NOMS})( (?:${this.UN_ADJECTIFS}))?(?![A-Za-zÀ-ÖØ-öø-ÿœ'’-])`, 'g'));
    const seul = (w) => (w === 'animaux' ? 'animal' : w === 'égaux' ? 'égal' : w.replace(/[sx]$/, ''));
    return str.replace(re, (m, a, un, sp, petit, nom, adj, i) => {
      const avant = str.slice(Math.max(0, i - 6), i + a.length);
      if (/(?:[\d,−–+×÷/<>-]|[\d,−–+×÷/<>-]\$|(?:^|\s)(?:et|ou|sur))\s*\*{0,2}$/.test(avant)) return m;
      return a + un + sp + (petit ? seul(petit.trim()) + ' ' : '') + seul(nom) + (adj ? ' ' + seul(adj.trim()) : '');
    });
  },

  /** « Écrire une fraction, par exemple 3/4 » : l'exemple est remplacé quand il tombe sur la bonne réponse. */
  _exempleNeutre(q) {
    if (!q || q.type !== 'exact' || typeof q.statement !== 'string' || !q.statement.includes('par exemple')) return q;
    const plat = (s) => String(s).replace(/[\s$]/g, '').replace(/\{,\}/g, ',').replace(/(\d)\.(\d)/g, '$1,$2'), juste = plat(q.answer);
    if (!juste || juste.length > 24) return q;
    q.statement = q.statement.replace(/(par exemple :? ?\$?)((?:(?!par exemple)[^*\n])*)/g, (m, avant, suite) => {
      let fin = 0;
      for (let i = 1; i <= Math.min(suite.length, 40); i++) if (plat(suite.slice(0, i)) === juste && !/^(?:[\wà-ÿπ√∞°^]|[.,/]\d|\{,\}|\s*[;+*])/.test(suite.slice(i))) { fin = i; break; }
      return fin ? avant + this._autreExemple(suite.slice(0, fin), q.answerType === 'lettres') + suite.slice(fin) : m;
    });
    return q;
  },

  /** Un autre exemple de la même forme : 3/4 donne 2/7, 12 donne 11, 2√5 donne 3√2, (2;3) donne (3;4), DBAC donne BACD. */
  _autreExemple(s, choix) {
    const signe = /^-/.test(s) ? '-' : '';
    if (/^[A-H]+$/.test(s)) return choix ? (s === 'BD' ? 'ACD' : 'BD') : s.length > 1 ? s.slice(1) + s[0] : s === 'A' ? 'B' : 'A';
    if (/π/.test(s)) return signe + (/2π\/3/.test(s) ? '3π/4' : '2π/3');
    if (/^-?\d+\/\d+$/.test(s)) return signe + (/3\/4/.test(s) ? '2/7' : '3/4');
    if (/^-?\d*√\d+(?:\/\d+)?$/.test(s)) { const [un, autre] = s.includes('/') ? ['√3/2', '√2/2'] : ['3√2', '2√5']; return signe + (s.includes(un) ? autre : un); }
    const liste = s.match(/^([([\]])(.*)([)[\]])$/);
    if (liste) {
      const l = liste[2].split(';'), n = l.map((v) => (/^\s*-?\d+\s*$/.test(v) ? Number(v) : NaN)), plus = (k) => { l[k] = l[k].replace(/-?\d+/, (d) => Number(d) + 1); };
      if (n[1] === n[0] + 1) { plus(0); plus(1); } // deux entiers consécutifs le restent
      else if (n.some((v) => !Number.isNaN(v))) plus(n.findIndex((v) => !Number.isNaN(v)));
      else l[0] = l[0].replace(/\d+(?!.*\d)/, (d) => Number(d) + 1);
      return liste[1] + l.join(';') + liste[3];
    }
    return s.replace(/\d(?!.*\d)/, (d) => (d === '0' ? 5 : d === '1' ? 2 : d - 1)); // dernier chiffre
  },

  _polishQuestion(q) {
    if (!q || typeof q !== 'object') return q;
    for (const f of ['statement', 'solution', 'hint1', 'hint2', 'hint3', 'title']) {
      if (typeof q[f] === 'string') q[f] = this._polishText(q[f]);
    }
    if (Array.isArray(q.hints)) q.hints = q.hints.map(h => this._polishText(h));
    if (Array.isArray(q.explanations)) q.explanations = q.explanations.map(e => this._polishText(e));
    if (Array.isArray(q.fautes)) q.fautes = q.fautes.map(f => ({ ...f, a: q.options && typeof f.a === 'string' ? this._polishText(f.a) : f.a, m: this._polishText(f.m) }));
    if (Array.isArray(q.steps)) {
      q.steps.forEach(st => {
        for (const f of ['label', 'question', 'hint', 'explanation']) {
          if (typeof st[f] === 'string') st[f] = this._polishText(st[f]);
        }
        if (Array.isArray(st.options)) st.options = st.options.map(o => this._polishText(o));
      });
    }
    if (Array.isArray(q.options)) {
      const ans = q.answer;
      const ci = (q.correctIndex !== undefined) ? q.correctIndex : q.options.indexOf(ans);
      q.options = q.options.map(o => this._polishText(o));
      if (q.choices) q.choices = q.options;
      if (q.type === 'mcq' && ci >= 0 && ans !== undefined) q.answer = q.options[ci];
    } else if (typeof q.answer === 'string' && q.answer.includes('$')) {
      q.answer = this._polishText(q.answer);
    }
    return q;
  },

  resolveTier(tier) {
    const t = parseInt(tier, 10);
    return (t >= 1 && t <= 4) ? t : 1;
  },

  renderScratch(lines) {
    const sr = (typeof window !== 'undefined' && window.ScratchRenderer) || (typeof ScratchRenderer !== 'undefined' ? ScratchRenderer : null);
    if (sr && typeof sr.renderScript === 'function') {
      return sr.renderScript(lines);
    }
    return `\`\`\`text\n${lines.join('\n')}\n\`\`\``;
  },

  /**
   * Ajoute des générateurs du collège (js/randomGenerators.js, ou ses morceaux de js/chapitres/).
   * Filet de sécurité typographique : chaque generate<id> passe par _polishQuestion
   * (signes « + - », coefficient 1, exposant 1, virgule décimale française).
   */
  registerCollege(methods) {
    const G = this;
    Object.keys(methods).forEach((key) => {
      const original = methods[key];
      G[key] = /^generate\w+$/.test(key)
        ? function (...args) { return G._polishQuestion(original.apply(this, args)); }
        : original;
    });
  },

  /**
   * Chapitres du collège servis par js/randomGenerators.js (generate<id>), dans l'ordre de l'ancien aiguillage.
   */
  COLLEGE_CHAPTERS: [
    '5N1', '5N2', '5N3', '5N4', '5N5', '5G1', '5G2', '5G3', '5G4', '5G5', '5G7', '5G6', '5D1', '5D2', '5P1', '5P2', '5A1',
    '4N1', '4N2', '4N3', '4N4', '4N5', '4G1', '4G2', '4G3', '4G4', '4D1', '4D2', '4P1', '4P2', '4A1',
    'N1', 'N2', 'N2bis', 'N3', 'N4', 'N5', 'G0', 'G1', 'G2', 'G2bis', 'G3', 'G4', 'G5', 'G6', 'G7', 'Org1', 'Org2', 'Org3', 'Org4', 'Algo', '3T1'
  ],

  /**
   * Point d'entrée principal pour générer un exercice adapté
   * @param {string} chapterId - Identifiant du chapitre (ex: 'N1', 'G0', '4N1', '5N1', etc.)
   * @param {number|null} tier - Palier de difficulté forcé (1 à 4) ou null pour auto-détection
   * @param {number|null} mastery - Taux de maîtrise (0-100%) si disponible
   */
  /**
   * Alias utilisé par js/diaporamaEngine.js (mode différencié) : MathsGenerators.generate(chapitre, palier).
   */
  generate(chapterId, tier = null) {
    return this.generateForChapter(chapterId, tier);
  },

  /**
   * Étapes à remettre dans l'ordre : démonstration, rédaction (redaction: true) ou programme (code: true). o.etapes est donné dans le bon ordre,
   * 4 à 6 étapes, chacune s'appuyant sur la précédente pour qu'un seul ordre soit possible.
   * o : { sujet, etapes, retenir, indice?, titre?, competence?, redaction?, code? }. Même forme que js/methodes.js.
   */
  _orderQuestion(o) {
    const n = o.etapes.length, place = [...Array(n).keys()];
    do { for (let i = n - 1; i > 0; i--) { const j = this.randInt(0, i); [place[i], place[j]] = [place[j], place[i]]; } } while (place.every((x, i) => x === i) || (n > 2 && place.every((x, i) => x === n - 1 - i)));
    const L = 'ABCDEF', rep = o.etapes.map((e, i) => L[place.indexOf(i)]);
    const bloc = (e) => (o.code ? `\`${e.replace(/^ +/, (s) => '····'.repeat(s.length / 4))}\`` : e);
    return {
      type: 'exact', title: o.titre || (o.code ? 'Remettre un programme dans l\'ordre' : `Remettre ${o.redaction ? 'une rédaction' : 'une démonstration'} dans l'ordre`),
      skill: o.competence || (o.code ? 'Reconstituer un algorithme' : 'Organiser un raisonnement'),
      statement: `${o.sujet}\n\n${place.map((e, i) => `**${L[i]}.** ${bloc(o.etapes[e])}`).join('\n\n')}\n\n${o.code ? 'Les points au début d\'une ligne marquent son décalage vers la droite. ' : ''}**Dans quel ordre faut-il placer ces ${n} étapes ?**\n\n*Écrire les ${n} lettres dans l'ordre, par exemple ${L.slice(0, n).split('').reverse().join('')}.*`,
      answer: rep.join(''), acceptedAnswers: [' ', ', ', ',', '-', ' - ', ';', ' ; '].map((s) => rep.join(s)), placeholder: `${n} lettres`,
      hint1: o.indice || 'Chercher d\'abord l\'étape qui ne s\'appuie sur aucune autre : c\'est le point de départ.',
      hint2: `L'étape **${rep[0]}** vient en premier et l'étape **${rep[n - 1]}** en dernier.`,
      solution: `L'ordre est **${rep.join('')}**.\n\n${o.etapes.map((e, i) => `**${rep[i]}.** ${bloc(e)}`).join('\n\n')}\n\n**À retenir.** ${o.retenir}`
    };
  },

  /**
   * QCM à plusieurs bonnes réponses : 4 ou 5 propositions, de 1 à toutes justes, saisies par leurs lettres (answerType 'lettres').
   * o : { titre, sujet, propositions: [{ t: texte, v: vrai ou faux, p: justification }], competence?, indice, indice2? }. Les propositions sont mélangées.
   */
  _multiQuestion(o) {
    const list = this.shuffle(o.propositions.slice()), L = 'ABCDE';
    const rep = list.map((x, i) => (x.v ? L[i] : '')).join('');
    return {
      type: 'exact', answerType: 'lettres', title: o.titre, skill: o.competence || 'Juger chaque proposition',
      statement: `${o.sujet}\n\n${list.map((x, i) => `**${L[i]}.** ${x.t}`).join('\n\n')}\n\n**${o.question || 'Quelles sont les propositions justes ?'}**\n\n*Une ou plusieurs réponses possibles. Écrire leurs lettres, par exemple ACD.*`,
      answer: rep, placeholder: 'Ex. : ACD', hint1: o.indice, hint2: o.indice2 || `Il y a ${rep.length} proposition${rep.length > 1 ? 's justes' : ' juste'}.`,
      solution: `Réponse : **${rep}**.\n\n${list.map((x, i) => `**${L[i]}. ${x.v ? 'Juste' : 'Faux'}.** ${x.p}`).join('\n\n')}`
    };
  },

  /** Part des questions « Trouver l'erreur » aux paliers 2 et 3. */
  ERROR_RATE: 0.12,
  /** Part des questions à lire sur un schéma aux paliers 1 à 3, dans les chapitres qui en ont. */
  SCHEMA_RATE: 0.18,
  /** Part des questions « Comparer deux méthodes » et « Remettre dans l'ordre » aux paliers 1 à 3, dans les chapitres qui en ont. */
  METHODE_RATE: 0.1,
  /** Part des questions sur des points du programme ajoutés en 2026 (js/complementsCollege.js, js/complementsLycee.js), à tous les paliers prévus. */
  COMPLEMENT_RATE: 0.18,
  /** Nouveaux types d'exercices d'un chapitre (js/familles/<id>.js) : 11 % des questions par type prévu au palier, au plus la moitié. */
  FAMILY_RATE: 0.11,
  FAMILY_MAX: 0.5,
  /** Part forcée pendant une recherche par titre : 0 ou 1, un titre ne vient que d'une des deux sources. */
  _familyRate: undefined,
  /** Même part dans le supérieur, où js/complementsSup*.js apporte une grande partie des types de questions. */
  COMPLEMENT_RATE_SUP: 0.45, // 0,85 en L2-PRF et L3-PRF, dont les générateurs d'origine donnent surtout des calculs, et dans les chapitres qui n'ont pas d'autre générateur
  /** Taux forcé pendant une recherche par titre dans le supérieur : 0 ou 1, un titre ne venant que d'une des deux sources. */
  _complementRate: undefined,

  /**
   * Question « Trouver l'erreur » ou « Corriger l'erreur » à partir du travail d'un élève fictif.
   * spec : { sujet, intro, lignes: [texte, ou { t: texte affiché, c: relation à vérifier }], fausse: rang de la première ligne fausse (à partir de 1), pourquoi, correction,
   *   type: 'calcul' (lignes égales entre elles) | 'relations' (chaque ligne est vraie ou fausse, avec les valeurs v)
   *   | 'equivalence' (mêmes solutions que la première ligne),
   *   demande?, reponse?, plus?: { champs de l'exercice } : seconde forme, qui demande le résultat juste ;
   *   indice, indice2, competence?, v?, cible?: relation qui redonne la réponse, arrondi? }
   * Contrôle : scripts/tests/test_erreurs.js relit les lignes affichées et recalcule le rang de l'erreur.
   */
  _errorQuestion(spec, chapterId, tier) {
    if (!spec) return null;
    // Le numéro de la ligne fausse est souvent le même d'un tirage à l'autre : on demande surtout le résultat juste
    const fix = spec.reponse !== undefined && Math.random() < 0.8;
    const work = spec.lignes.map((l, i) => `**Ligne ${i + 1}** : ${l.t || l}`).join('\n\n');
    const ask = fix ? `Ce travail contient une erreur. ${spec.demande}`
      : 'Ce travail contient une erreur. Quelle est la **première ligne fausse** ?\n\n*Écrire seulement son numéro.*';
    return Object.assign({
      chapterId, tier, type: 'exact',
      title: `${fix ? 'Corriger' : 'Trouver'} l'erreur : ${spec.sujet}`,
      skill: spec.competence || 'Repérer et corriger une erreur',
      statement: `${spec.intro}\n\n${work}\n\n${ask}`,
      hint1: spec.indice, hint2: spec.indice2,
      solution: `La première ligne fausse est la **ligne ${spec.fausse}**. ${spec.pourquoi}\n\n**Travail corrigé.** ${spec.correction}`,
      _erreur: { type: spec.type, lignes: spec.lignes, fausse: spec.fausse, corriger: fix, reponse: spec.reponse, v: spec.v, cible: spec.cible, arrondi: spec.arrondi }
    }, fix ? Object.assign({ answer: String(spec.reponse), placeholder: 'Le résultat juste' }, spec.plus)
      : { answer: String(spec.fausse), acceptedAnswers: [`ligne ${spec.fausse}`], placeholder: 'Numéro de la ligne' });
  },

  generateForChapter(chapterId, tier = null, mastery = null, _variationAttempt = 0) {
    // Résolution du palier cible
    let resolvedTier = 1;
    if (tier !== null && tier !== undefined) {
      resolvedTier = parseInt(tier, 10);
    } else if (mastery !== null && mastery !== undefined) {
      const m = parseFloat(mastery);
      if (m < 25) resolvedTier = 1;
      else if (m < 50) resolvedTier = 2;
      else if (m < 75) resolvedTier = 3;
      else resolvedTier = 4;
    } else if (typeof window !== 'undefined' && window.MathsAdaptiveEngine && window.MathsAdaptiveEngine.state) {
      resolvedTier = window.MathsAdaptiveEngine.state.currentTier || 1;
    }

    if (isNaN(resolvedTier) || resolvedTier < 1 || resolvedTier > 4) {
      resolvedTier = 1;
    }

    // Morceau du chapitre pas encore chargé (js/dataLoader.js) : jamais un exercice d'un autre chapitre à la place
    const loader = typeof window !== 'undefined' && window.MathsDataLoader;
    if (loader && typeof loader.isMissing === 'function' && loader.isMissing(chapterId)) {
      console.error(`[Générateurs] Chapitre ${chapterId} non chargé`);
      return null;
    }

    let q;
    // Chapitres du collège (5e, 4e, 3e) : générateurs de js/randomGenerators.js, chargé à la demande
    // avec ces niveaux et déjà passés par le filet _polishQuestion lors de leur enregistrement.
    const collegeGen = this.COLLEGE_CHAPTERS.includes(chapterId) ? this['generate' + chapterId] : null;
    if (collegeGen === undefined) {
      // Morceau du chapitre pas encore chargé (js/dataLoader.js) : jamais un exercice d'un autre chapitre à la place
      console.error(`[Générateurs] Chapitre ${chapterId} non chargé`);
      return null;
    }
    // Aux paliers 2 et 3, « Trouver l'erreur » (js/erreursCollege.js, js/erreursLycee.js) ; aux paliers 1 à 3, lecture d'un
    // schéma (js/schemas.js), comparaison de méthodes ou étapes à remettre dans l'ordre (js/methodes.js). Le reste vient des générateurs du chapitre.
    const errorGen = this['erreur_' + chapterId], schemaGen = this['schema_' + chapterId], methodeGen = this['methode_' + chapterId], chance = Math.random(), draw = this._formDraw !== undefined ? this._formDraw : chance;
    let form = 'socle';
    // Types propres au chapitre : ['familles_' + id]() renvoie { palier: [fonctions sans argument, une par type] }
    const familyTable = this['familles_' + chapterId], families = (typeof familyTable === 'function' && familyTable.call(this)[resolvedTier]) || [];
    if (families.length && Math.random() < (this._familyRate !== undefined ? this._familyRate : Math.min(this.FAMILY_MAX, this.FAMILY_RATE * families.length))) {
      q = this._polishQuestion(this.randChoice(families)());
      if (q) form = 'famille';
    }
    if (q) { /* type propre au chapitre */ } else if (typeof errorGen === 'function' && (resolvedTier === 2 || resolvedTier === 3) && draw < this.ERROR_RATE) {
      q = this._polishQuestion(this._errorQuestion(errorGen.call(this, resolvedTier), chapterId, resolvedTier));
      if (q) form = 'erreur';
    } else if (typeof schemaGen === 'function' && resolvedTier < 4 && draw > 1 - this.SCHEMA_RATE) {
      q = this._polishQuestion(schemaGen.call(this, resolvedTier));
      if (q) form = 'schema';
    } else if (typeof methodeGen === 'function' && resolvedTier < 4 && draw >= this.ERROR_RATE && draw < this.ERROR_RATE + this.METHODE_RATE) {
      q = methodeGen.call(this, resolvedTier);
      if (q) { q = this._polishQuestion(q); form = 'methode'; }
    }
    // Points du programme absents des générateurs du chapitre (js/complementsCollege.js, js/complementsLycee.js)
    const complementGen = this['complement_' + chapterId];
    if (!q && typeof complementGen === 'function' && Math.random() < (!/^(?:L[123]|capes|agreg|crpe|sante|pass|veto)-/.test(chapterId) ? this.COMPLEMENT_RATE : this._complementRate !== undefined ? this._complementRate : /^(?:L[23]-PRF|L1-CAL|L3-HOL|L3-EDQ|pass-12|agreg-28)$/.test(chapterId) ? 0.85 : this.COMPLEMENT_RATE_SUP)) {
      q = complementGen.call(this, resolvedTier);
      if (q) { q = this._polishQuestion(q); form = 'complement'; }
    }
    switch (q ? 'done' : typeof collegeGen === 'function' ? 'college' : 'other') {
      case 'done': break;
      case 'college': q = collegeGen.call(this, resolvedTier, mastery); break;

      default: {
        // 0. Repli générique : générateur nommé generate<chapterId> (ex. generate6N1 ajouté par js/generators6e.js
        //    via Object.assign(window.MathsGenerators, {...})).
        const dynName = 'generate' + chapterId;
        if (chapterId && chapterId !== 'ForChapter' && chapterId !== 'Series' && typeof this[dynName] === 'function') {
          const dyn = this._polishQuestion(this[dynName](resolvedTier, mastery));
          if (dyn) {
            q = dyn;
            break;
          }
        }

        // 1. Tenter d'abord la génération procédurale avancée (Licence / Lycée)
        if (typeof window !== 'undefined' && window.MathsAdvancedGenerators && typeof window.MathsAdvancedGenerators.generate === 'function') {
          const adv = window.MathsAdvancedGenerators.generate(chapterId, resolvedTier);
          if (adv) {
            q = adv;
            break;
          }
        }

        // 2. Sinon, puiser dans la banque d'exercices avec mutation dynamique des paramètres
        const capesExos = (typeof window !== 'undefined' && window.CAPES_EXERCISES && window.CAPES_EXERCISES[chapterId]) ? window.CAPES_EXERCISES[chapterId] : null;
        const proofExos = (typeof window !== 'undefined' && window.PROOF_EXERCISES && window.PROOF_EXERCISES[chapterId]) ? window.PROOF_EXERCISES[chapterId] : null;
        const exos = ((typeof window !== 'undefined' && window.MATHS_EXERCISES && window.MATHS_EXERCISES[chapterId]) ? window.MATHS_EXERCISES[chapterId] : null) || capesExos || proofExos || [];
        if (exos.length) {
          const matchingTierExos = exos.filter(e => e.tier === resolvedTier);
          const pool = matchingTierExos.length > 0 ? matchingTierExos : exos;
          // Priorité aux exercices pas encore vus ; si tous l'ont été, tirage parmi la moitié la plus anciennement vue
          const seen = this._getRecentHistory(chapterId);
          const seenRank = e => seen.indexOf(this._statementKey(e.statement));
          const unseen = pool.filter(e => seenRank(e) === -1);
          const oldest = pool.slice().sort((a, b) => seenRank(a) - seenRank(b))
            .slice(0, Math.ceil(pool.length / 2));
          const base = this.randChoice(unseen.length > 0 ? unseen : oldest);
          if (typeof window !== 'undefined' && window.MathsAdvancedGenerators && typeof window.MathsAdvancedGenerators.mutateExercise === 'function') {
            q = window.MathsAdvancedGenerators.mutateExercise(base, resolvedTier);
          } else {
            q = JSON.parse(JSON.stringify(base));
            q.id = `${base.id}-dyn-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
          }
        } else {
          // Si c'est un chapitre de CAPES, de Preuves ou d'études supérieures, ne JAMAIS tomber dans generateN1 (calculs de 5e) !
          if (chapterId.startsWith('capes-') || chapterId.startsWith('agreg-') || chapterId.includes('-PRF') || chapterId.startsWith('L1-') || chapterId.startsWith('L2-') || chapterId.startsWith('L3-')) {
            const prefix = chapterId.split('-')[0];
            const allExosObj = Object.assign({}, (typeof window !== 'undefined' && window.MATHS_EXERCISES) || {}, (typeof window !== 'undefined' && window.CAPES_EXERCISES) || {}, (typeof window !== 'undefined' && window.PROOF_EXERCISES) || {});
            const fallbackKey = Object.keys(allExosObj).find(k => k.startsWith(prefix) && allExosObj[k].length > 0);
            if (fallbackKey && allExosObj[fallbackKey].length > 0) {
              const base = this.randChoice(allExosObj[fallbackKey]);
              q = JSON.parse(JSON.stringify(base));
              q.id = `${chapterId}-fallback-${Date.now()}`;
              q.chapterId = chapterId;
            } else {
              // Si aucun exercice n'est trouvé, tirer dans capes-01 ou L1-PRF mais JAMAIS N1 !
              const capesPool = (typeof window !== 'undefined' && window.CAPES_EXERCISES && window.CAPES_EXERCISES['capes-01']) ? window.CAPES_EXERCISES['capes-01'] : [];
              if (capesPool.length > 0) {
                const base = this.randChoice(capesPool);
                q = JSON.parse(JSON.stringify(base));
                q.id = `${chapterId}-capesfallback-${Date.now()}`;
                q.chapterId = chapterId;
              } else {
                q = null;
              }
            }
          } else {
            q = typeof this.generateN1 === 'function' ? this.generateN1(resolvedTier, mastery) : null;
          }
        }
        break;
      }
    }

    if (q) for (const f of ['statement', 'solution', 'hint1', 'hint2', 'hint3']) if (typeof q[f] === 'string') q[f] = this._accordUn(q[f]);
    this._exempleNeutre(q);

    if (q && q.statement) {
      const recent = this._getRecentHistory(chapterId);
      if (recent.includes(this._statementKey(q.statement)) && _variationAttempt < 15) {
        return this.generateForChapter(chapterId, resolvedTier, mastery, _variationAttempt + 1);
      }
      // Pendant un tri de candidats (pickRitualQuestion), seul l'énoncé finalement retenu entre dans l'historique
      if (!this._noRecentSave) this._saveRecentStatement(chapterId, q.statement);
    }

    if (q) {
      q.form = form; // forme tirée : gardée en priorité quand le type d'exercice est à changer (_drawVaried, js/adaptiveEngine.js)
      if (!q.id) {
        q.id = `${chapterId}-gen-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
      }
      if (!q.chapterId) {
        q.chapterId = chapterId;
      }
      if (!q.tier) {
        q.tier = resolvedTier;
      }
      if (q.type === 'mcq') {
        this.shuffleMcq(q);
      }
    }
    return q;
  },

  /**
   * Mélange aléatoirement les options d'un QCM pour garantir
   * que la bonne réponse ne soit JAMAIS prévisible ou toujours en 1ère position
   */
  shuffleMcq(exo) {
    if (!exo || exo.type !== 'mcq') return exo;

    // Normalisation options / choices
    if (!exo.options && exo.choices) {
      exo.options = [...exo.choices];
    }
    if (!exo.options || exo.options.length <= 1) return exo;

    let correctIdx = (exo.correctIndex !== undefined) ? exo.correctIndex : exo.options.indexOf(exo.answer);
    if (correctIdx < 0 || correctIdx >= exo.options.length) {
      console.error('QCM non mélangé (bonne réponse introuvable) :', exo.id || exo.statement);
      return exo;
    }

    // Déduplication défensive des options
    const uniqueOptions = [];
    const uniqueExplanations = [];
    let newCorrectIdx = 0;
    exo.options.forEach((opt, idx) => {
      const existingIdx = uniqueOptions.indexOf(opt);
      if (existingIdx === -1) {
        if (idx === correctIdx) newCorrectIdx = uniqueOptions.length;
        uniqueOptions.push(opt);
        if (exo.explanations) uniqueExplanations.push(exo.explanations[idx]);
      } else if (idx === correctIdx) {
        newCorrectIdx = existingIdx;
      }
    });

    const items = uniqueOptions.map((opt, i) => ({
      opt,
      exp: uniqueExplanations[i] !== undefined ? uniqueExplanations[i] : null,
      isCorrect: i === newCorrectIdx
    }));

    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }

    exo.options = items.map(it => it.opt);
    exo.choices = exo.options;
    if (exo.explanations) {
      exo.explanations = items.map(it => it.exp);
    }
    exo.correctIndex = items.findIndex(it => it.isCorrect);
    exo.answer = exo.options[exo.correctIndex];
    exo._mcqShuffled = true;
    return exo;
  },

  /**
   * Une question convient-elle à un rituel (automatisme sans calculatrice, énoncé court) ?
   * Reprend le filtre des automatismes du brevet (MathsExamTools.needsCalculator) ; la longueur
   * est mesurée hors figure et hors consigne de saisie, pour écarter les problèmes à plusieurs étapes.
   */
  _ritualLength(q) {
    return String(q.statement)
      .replace(/<svg[\s\S]*?<\/svg>/gi, '')
      .replace(/<[^>]+>/g, '')
      .replace(/^\s*\*\(?Saisir[^\n]*\*\s*$/gim, '')
      .replace(/\s+/g, ' ')
      .trim().length;
  },

  _ritualNeedsCalculator(q) {
    const tools = typeof window !== 'undefined' ? window.MathsExamTools : null;
    return tools && typeof tools.needsCalculator === 'function'
      ? tools.needsCalculator(q)
      : /calculatrice|arrondi|valeur approch|\\approx|≈|Arc(cos|sin|tan)/i.test(`${q.statement}\n${q.solution || ''}\n${q.hint1 || ''}`);
  },

  isRitualQuestion(q) {
    if (!q || !q.statement) return false;
    if (this._ritualNeedsCalculator(q)) return false;
    return this._ritualLength(q) <= this.RITUAL_MAX_LENGTH;
  },

  RITUAL_MAX_LENGTH: 260,

  /**
   * Tire une question de rituel : quelques tirages au palier demandé, puis au palier juste en dessous
   * (la progression de la série est gardée) ; à défaut, la plus courte des questions sans calculatrice
   * tirées, sinon la plus courte de toutes.
   * `used` (facultatif) : énoncés déjà présents dans la série, à ne pas répéter.
   */
  pickRitualQuestion(chapterId, tier = 1, used = null) {
    // Les candidats écartés ne doivent pas entrer dans l'historique des énoncés récents :
    // on suspend l'enregistrement pendant les tirages, puis on enregistre le seul énoncé retenu.
    const prev = this._noRecentSave;
    this._noRecentSave = true;
    let q = null;
    try { q = this._pickRitualCandidate(chapterId, tier, used); } finally { this._noRecentSave = prev; }
    if (q && q.statement && !prev) this._saveRecentStatement(chapterId, q.statement);
    return q;
  },

  /**
   * Exercice à réponse saisie d'un chapitre et d'un palier, portant ce titre (destructeur de lacunes) ; null à défaut.
   * Ni les tirages écartés ni l'énoncé retenu n'entrent dans l'historique des énoncés récents.
   */
  pickByTitle(chapterId, tier, title, { typed = '', tries = 600 } = {}) {
    const prev = this._noRecentSave;
    this._noRecentSave = true;
    try {
      for (let k = 0; k < tries; k++) {
        let q = null;
        this._complementRate = k % 4 === 3 ? 1 : 0;
        this._familyRate = k < tries / 2 ? 0 : 1; // les compétences du Destructeur citent les types d'origine
        try { q = this.generateForChapter(chapterId, tier); } catch (e) { q = null; }
        if (!q || q.title !== title) continue;
        if (typed) q = this._typedFromMcq(q, typed);
        if (q && q.type === 'exact') return q;
      }
    } finally { this._noRecentSave = prev; this._complementRate = undefined; this._familyRate = undefined; }
    return null;
  },

  /**
   * Exercice du même type (même titre, même palier) que celui donné, avec un autre énoncé ; null si le générateur n'en a pas.
   * Sert à l'exemple résolu et à « Refaire un exercice du même type ». L'historique des énoncés n'est pas modifié.
   */
  drawTwin(exercise, chapterId, { tries = 400, maxMs = 300 } = {}) {
    const tier = parseInt(exercise.tier, 10) || 1;
    const end = Date.now() + maxMs; // banques figées du supérieur et du CRPE : ne pas figer l'écran
    const prev = this._noRecentSave;
    this._noRecentSave = true;
    // Un tirage sur deux vise la forme de l'exercice : « Trouver l'erreur » ne sort qu'une fois sur huit au hasard
    const aim = { erreur: 0, schema: 1, methode: this.ERROR_RATE + this.METHODE_RATE / 2, socle: 0.5, complement: 0.5 }[exercise.form];
    try {
      for (let k = 0; k < tries && Date.now() < end; k++) {
        let q = null;
        this._complementRate = k % 2;
        this._formDraw = k % 4 < 2 ? aim : undefined;
        this._familyRate = exercise.form === 'famille' ? 1 : 0;
        try { q = this.generateForChapter(chapterId, tier); } catch (e) { q = null; }
        if (q && q.title === exercise.title && q.solution && q.statement && q.statement !== exercise.statement) return Object.assign(q, { tier });
      }
    } finally { this._noRecentSave = prev; this._complementRate = undefined; this._familyRate = undefined; this._formDraw = undefined; }
    return null;
  },

  /**
   * QCM dont la bonne réponse est une valeur exacte courte (√3/2, 5π/6, −1/2, 0) : la même question, réponse à saisir.
   * note remplace la consigne de saisie, identique pour toutes les valeurs : elle ne doit pas trahir la forme de la réponse.
   */
  _typedFromMcq(q, note) {
    const { options, correctIndex, mcq, explanations, answerTex, ...rest } = q;
    const statement = `${q.statement.replace(/\s*\*Saisir[^*]*\*\s*$/, '')}\n\n*${note}*`;
    if (q.type === 'exact') return { ...rest, statement };
    const tex = String((options || [])[correctIndex] || '').replace(/\$/g, '').split('=').pop().trim();
    if (!/^-?(?:\\frac\{\d*(?:\\sqrt\{\d+\}|\\pi|\d)\}\{\d+\}|\d*(?:\\sqrt\{\d+\}|\\pi|\d))$/.test(tex)) return null;
    const answer = tex.replace(/\\frac\{(.+)\}\{(\d+)\}$/, '$1/$2').replace(/\\sqrt\{(\d+)\}/, '√$1').replace('\\pi', 'π');
    return { ...rest, type: 'exact', answer, statement };
  },

  _pickRitualCandidate(chapterId, tier = 1, used = null) {
    const candidates = [];
    const tryTier = (t, tries) => {
      for (let k = 0; k < tries; k++) {
        let q = null;
        try { q = this.generateForChapter(chapterId, t); } catch (e) { q = null; }
        if (!q || !q.statement) continue;
        if (used && used.has(q.statement)) continue;
        if (this.isRitualQuestion(q)) return q;
        candidates.push(q);
      }
      return null;
    };
    const start = Math.max(1, Math.min(4, tier || 1));
    for (let t = start; t >= Math.max(1, start - 1); t--) {
      const q = tryTier(t, t === start ? 6 : 4);
      if (q) return q;
    }
    if (!candidates.length) {
      let q = null;
      try { q = this.generateForChapter(chapterId, start); } catch (e) { q = null; }
      return q;
    }
    const calc = q => (this._ritualNeedsCalculator(q) ? 1 : 0);
    candidates.sort((a, b) => (calc(a) - calc(b)) || (this._ritualLength(a) - this._ritualLength(b)));
    if (calc(candidates[0])) {
      // Sans calculatrice avant tout : paliers plus bas (ou encore le palier 1), en acceptant un énoncé plus long.
      // En G2, presque une question de palier 1 sur deux demande un arrondi : il faut beaucoup d'essais.
      for (let t = Math.max(1, start - 1); t >= 1; t--) {
        for (let k = 0; k < 24; k++) {
          let q = null;
          try { q = this.generateForChapter(chapterId, t); } catch (e) { q = null; }
          if (q && q.statement && !(used && used.has(q.statement)) && !this._ritualNeedsCalculator(q)) return q;
        }
      }
    }
    return candidates[0];
  },

  /**
   * Génère une série de N questions aléatoires pour un ou plusieurs chapitres
   * avec une progression de difficulté automatique et calibrée (Paliers 1 à 4)
   * et renouvellement garanti à chaque tirage.
   * Option `ritual` : questions de rituel (sans calculatrice, énoncé court), voir pickRitualQuestion.
   */
  generateSeries(chapterIds = ['N1'], count = 5, options = {}) {
    const ritual = !!(options && options.ritual);
    const series = [];
    const usedStatementsInSeries = new Set();
    const validChaps = (chapterIds && chapterIds.length) ? chapterIds : ['N1'];

    // Répartition équilibrée et aléatoire des chapitres sélectionnés
    let chapterPlan = [];
    while (chapterPlan.length < count) {
      const batch = this.shuffle(validChaps);
      chapterPlan = chapterPlan.concat(batch);
    }
    chapterPlan = chapterPlan.slice(0, count);

    for (let i = 0; i < count; i++) {
      const cid = chapterPlan[i];

      // Progression naturelle sur la série :
      // Premier quart : Palier 1 (Socle)
      // Deuxième quart : Palier 2 (Guidé)
      // Troisième quart : Palier 3 (Brevet / Bac / Concours)
      // Fin de série : Palier 4 (Défi / Approfondissement)
      let tier = 1;
      const progress = i / Math.max(1, count - 1);
      if (progress >= 0.8) tier = 4;
      else if (progress >= 0.5) tier = 3;
      else if (progress >= 0.25) tier = 2;
      else tier = 1;

      // Jitter pédagogique : 35% de chance de varier d'un palier pour renouveler les types de questions
      if (Math.random() < 0.35) {
        const delta = Math.random() < 0.5 ? -1 : 1;
        tier = Math.max(1, Math.min(4, tier + delta));
      }

      let q = ritual ? this.pickRitualQuestion(cid, tier, usedStatementsInSeries) : this.generateForChapter(cid, tier);
      let attempts = 0;
      while (!ritual && q && q.statement && usedStatementsInSeries.has(q.statement) && attempts < 16) {
        // En cas de doublon, tenter soit une nouvelle génération sur ce palier, soit un palier alternatif
        const altTier = attempts < 5 ? tier : ((attempts % 4) + 1);
        q = this.generateForChapter(cid, altTier);
        attempts++;
      }

      if (q && q.statement) {
        usedStatementsInSeries.add(q.statement);
        this._saveRecentStatement(cid, q.statement);
      }
      if (q) {
        q.seriesIndex = i + 1;
        series.push(q);
      }
    }
    return series;
  }
};
