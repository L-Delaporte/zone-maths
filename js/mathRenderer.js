/**
 * Gestionnaire de rendu mathématique (KaTeX + formatage Markdown simplifié)
 */

window.MathsRenderer = {
  /**
   * Vérifie si KaTeX est prêt
   */
  isReady() {
    return typeof window.katex !== 'undefined';
  },

  /**
   * Rend les formules KaTeX dans un élément DOM
   */
  renderElement(domElement) {
    if (!domElement) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(domElement, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\[', right: '\\]', display: true },
            { left: '\\(', right: '\\)', display: false }
          ],
          throwOnError: false,
          preProcess: (tex) => this.prepareTex(tex)
        });
      } catch (e) {
        console.warn('Erreur lors du rendu KaTeX:', e);
      }
      this.glueFormulas(domElement);
    }
    this.fitTables(domElement);
    this.readableFigures(domElement);
  },

  /**
   * Tableau plus large que l'écran : marges serrées et formules sur deux lignes si cela suffit à le montrer en entier (.is-tight) ;
   * sinon il défile, formules d'un seul tenant. Mesuré aussi quand le tableau devient visible ou change de largeur.
   */
  fitTables(root) {
    const boxes = root.querySelectorAll ? root.querySelectorAll('.math-table-container') : [];
    if (!boxes.length || typeof ResizeObserver !== 'function') return;
    this._tables = this._tables || new ResizeObserver((entries) => requestAnimationFrame(() => entries.forEach(({ target }) => {
      const tooWide = () => target.scrollWidth > target.clientWidth + 1;
      target.classList.remove('is-tight');
      if (!tooWide()) return;
      target.classList.add('is-tight');
      if (tooWide()) target.classList.remove('is-tight');
    })));
    boxes.forEach((box) => this._tables.observe(box));
  },

  /**
   * Figure réduite par un petit écran : un texte affiché à moins de 11 px est agrandi (12 px au plus),
   * sauf si deux textes voisins se retrouvaient à moins de 4 px ou si l'un d'eux sortait de la figure ou de son étiquette. Sans effet sur une figure masquée.
   */
  readableFigures(root) {
    if (!root || !root.querySelectorAll) return;
    root.querySelectorAll('svg[viewBox]').forEach((svg) => {
      const cadre = svg.viewBox && svg.viewBox.baseVal, e = cadre && cadre.width ? svg.getBoundingClientRect().width / cadre.width : 0;
      if (!e || svg.closest('.katex')) return;
      const textes = [...svg.querySelectorAll('text')].filter((t) => t.textContent.trim()), taille = textes.map((t) => parseFloat(getComputedStyle(t).fontSize));
      if (!taille.some((s) => s * e < 10.9)) return;
      const cadres = textes.map((t) => { let c = t.previousElementSibling; while (c && c.tagName === 'text') c = c.previousElementSibling; return c && c.tagName === 'rect' ? c.getBBox() : null; });
      const defauts = () => {
        const B = textes.map((t) => t.getBBox()); let n = 0; // la boîte d'un texte est plus haute que ses signes
        B.forEach((a, i) => {
          if (a.x < cadre.x - 1 || a.x + a.width > cadre.x + cadre.width + 1 || a.y + a.height * 0.17 < cadre.y - 1 || a.y + a.height * 0.83 > cadre.y + cadre.height + 1) n++;
          const c = cadres[i], x = a.x + a.width / 2, y = a.y + a.height / 2;
          if (c && x > c.x && x < c.x + c.width && y > c.y && y < c.y + c.height && a.width > c.width - 4 / e) n++;
          for (let j = i + 1; j < B.length; j++) { const b = B[j]; if (Math.min(a.x + a.width, b.x + b.width) > Math.max(a.x, b.x) - 4 / e && Math.min(a.y + a.height * 0.83, b.y + b.height * 0.83) > Math.max(a.y + a.height * 0.17, b.y + b.height * 0.17)) n++; }
        });
        return n;
      };
      const avant = defauts(), pose = (px) => textes.forEach((t, i) => { if (taille[i] * e < 10.9) t.style.fontSize = px ? `${Math.max(taille[i], px / e).toFixed(2)}px` : ''; });
      for (const px of [12, 11.5, 11, 10.5, 10, 0]) { pose(px); if (!px || defauts() <= avant) break; }
    });
  },

  /** Une formule telle qu'elle est donnée à KaTeX ; scripts/build_seo_pages.js passe par ici aussi. */
  prepareTex(tex) {
    return this.breakGaps(this.breakLists(this.frenchTex(this.airyRows(this.breakProducts(tex)))));
  },

  /** Valeurs ou formules séparées par de grands espaces, « 12 \quad 15 \quad 9 » : passage à la ligne possible entre deux, sauf dans une accolade ou un tableau. */
  breakGaps(tex) {
    if (!/\\q?quad|\\;\s*\\;/.test(tex) || tex.includes('\\begin{')) return tex;
    let depth = 0;
    return tex.replace(/\\q?quad(?![a-zA-Z])\s*|(?:\\;\s*){2,}|\\[^a-zA-Z]|[{}]/g, (m) => {
      if (m === '{') depth++; else if (m === '}') depth--;
      return !depth && (m.includes('quad') || m.length > 3) ? `${m}\\allowbreak ` : m;
    });
  },
  /** Ce morceau de KaTeX se termine-t-il par un grand espace où l'on peut passer à la ligne ? */
  endsWithGap(html) {
    const m = /((?:<span class="mspace" style="margin-right:\s*[\d.]+em;?"><\/span>)+)<span class="mspace allowbreak"><\/span>(?:<\/span>)?$/.exec(html);
    return !!m && [...m[1].matchAll(/right:\s*([\d.]+)/g)].reduce((s, x) => s + +x[1], 0) > 0.5;
  },

  /** Liste d'au moins cinq nombres, « 12 ; 5 ; 8 ; 9 ; 14 » ou « 1, 4, 9, 16, 25 », ou liste de couples, « (1 ; 6), (2 ; 5) » : elle peut passer à la ligne après un séparateur. */
  breakLists(tex) {
    return /[;,]/.test(tex) ? tex.replace(/\)((?:~|\\[,;]|\s)*(?:\{[;,]\}|[;,])(?:~|\\[,;]|\s)*)(?=(?:\\left\s*)?\()/g, ')$1\\allowbreak ').replace(/-?\d+(?:\\,\d{3})*(?:\{,\}\d+)?(?:(?:(?:~|\\[,;]|\s)*;(?:~|\\[,;]|\s)*|,\s+)-?\d+(?:\\,\d{3})*(?:\{,\}\d+)?){4,}/g, (list) => list.replace(/((?:~|\\[,;]|\s)*;(?:~|\\[,;]|\s)*|,\s+)(?=-?\d)/g, '$1\\allowbreak ')) : tex;
  },

  /** Produit assez long de facteurs entre parenthèses ou crochets : il peut passer à la ligne entre deux facteurs. */
  breakProducts(tex) {
    return tex.length < 24 ? tex : tex.replace(/([)\]](?:\^(?:\{[^{}]*\}|\w))?(?:\\[,;!])?)\s*(?=(?:\\(?:left|[bB]igg?l?)\s*)?[(\[])/g, '$1\\allowbreak ');
  },

  /** Laissé tel quel : texte, indice, exposant, « \sqrt[3] », « \\[4pt] », « \left] », « \; » ; puis « ]a ; b[ » ; puis tout autre « ; ». */
  FRENCH: (() => {
    const kept = String.raw`(\\(?:text|textbf|textit|mathrm|operatorname)\{[^{}]*\}|[_^]\{[^{}]*\}|\\sqrt\s*\[[^\]]*\]|\\\\\s*\[[^\]]*\]|\\(?:left|right|[bB]igg?[lrm]?|math(?:open|close))\s*\{?[\[\]]|\\[^a-zA-Z])`;
    const bound = String.raw`((?:\\sqrt\[[^\]]*\]|\\[^\\]|[^\\\[\];&])*)`;
    return new RegExp(String.raw`${kept}|([\[\]])${bound};${bound}([\[\]])|\s*;`, 'g');
  })(),
  /**
   * Écriture française : « ]−∞ ; 2[ ∪ [5 ; +∞[ », « A(1 ; 3) ». KaTeX lit « ] » comme une fin (« ] − ∞ », « x ∈] ») et colle « ; » au nombre :
   * un crochet tourné vers l'extérieur est déclaré ouvrant ou fermant, et une espace fine précède « ; ».
   */
  frenchTex(tex) {
    if (!tex.includes(';')) return tex;
    const spaced = (s) => /(?:\\[,;: ]|~)\s*$/.test(s);
    return tex.replace(this.FRENCH, (m, kept, open, a, b, close, at) => {
      if (kept) return m;
      if (!open) return spaced(tex.slice(0, at)) ? ';' : '\\,;';
      return `${open === ']' ? '\\mathopen{]}' : '['}${spaced(a) ? a : a.replace(/\s+$/, '') + '\\,'};${b}${close === '[' ? '\\mathclose{[}' : ']'}`;
    });
  },

  /** Lignes d'un calcul aligné qui contient des fractions : un peu d'espace entre elles (KaTeX les fait se toucher). */
  airyRows(tex) {
    return /\\begin\{(?:aligned|gathered|cases)\}/.test(tex) && /\\[dt]?frac/.test(tex) && !/matrix|\{array\}/.test(tex) ? tex.replace(/\\\\(?!\s*\[)/g, '\\\\[0.8em]') : tex;
  },

  /** Formule d'une phrase assez courte (14 signes au plus) pour rester sur une seule ligne : « 2/3 × 4/5 ». */
  isShortFormula(text) {
    return text.replace(/[\u200b\s]/g, '').replace(/[⟺⟹⇔⇒]/g, '≡≡≡≡').length <= 14; // une équivalence prend la place de quatre signes
  },

  /**
   * Où une formule d'une phrase peut passer à la ligne : entre deux membres, sinon entre deux termes, jamais dans un produit ou une parenthèse courts.
   * Reçoit le texte de chaque morceau insécable de KaTeX (.base) ; renvoie les blocs [premier, dernier, classe] à entourer : un membre qui tient sur une
   * ligne de téléphone (.math-side), puis ce qu'il contient d'insécable (.math-keep). gaps : morceaux suivis d'un grand espace, où l'on passe d'abord à la ligne.
   */
  formulaBlocks(texts, gaps = []) {
    if (gaps.some((g, i) => g && i < texts.length - 1)) {
      let from = 0;
      return texts.flatMap((x, i) => {
        if (!gaps[i] && i < texts.length - 1) return [];
        const a = from, part = texts.slice(a, i + 1); from = i + 1;
        if (part.length > 1 && this.emWidth(part.join('')) <= 16) return [[a, i, 'math-side']];
        return this.formulaBlocks(part).map(([b, c, name]) => [a + b, a + c, name]);
      });
    }
    const t = texts.map((x) => x.replace(/[\u200b\s]/g, '')), out = [];
    const p = t.join('\n').replace(/\[([^[\];]*)\]/g, '($1)').split('\n'); // « [(x + 1) − 2] » : crochets de calcul, comptés comme des parenthèses ; pas « ]a ; b[ »
    const width = (a, b) => this.emWidth(t.slice(a, b + 1).join(''));
    let depth = 0, side = 0, term = 0, open = -1, inside = [], keeps = [];
    t.forEach((s, i) => {
      for (const c of p[i]) { if (c === '(') depth++; else if (c === ')' && depth) depth--; }
      if (depth && open < 0) open = i;
      if (!depth && open >= 0) { if (i > open && width(open, i) <= 12.5) inside.push([open, i, 'math-keep']); open = -1; }
      const last = i === t.length - 1, relation = !depth && /[=≈<>≤≥≠⟺⟹⇒⇔→∈≡∼⩽⩾]$/.test(s);
      if (!last && !relation && (depth || !/[+−±]$/.test(s))) return;
      if (i > term && width(term, i) <= 12.5) keeps.push([term, i, 'math-keep']); else keeps.push(...inside);
      term = i + 1; inside = [];
      if (!last && !relation) return;
      if (i > side && width(side, i) <= 16) out.push([side, i, 'math-side']);
      out.push(...keeps);
      side = i + 1; keeps = [];
    });
    return out;
  },

  /** Largeur approchée, en em : une opération ou une comparaison prend la place de deux chiffres et demi */
  emWidth(text) {
    return [...text.replace(/[\u200b\s]/g, '')].reduce((w, c) => w + (/[+−±×÷⋅=≈<>≤≥≠⩽⩾]/.test(c) ? 1.25 : c === ';' ? 0.9 : /[(),:.]/.test(c) ? 0.4 : 0.52), 0);
  },

  /** Entoure ces blocs dans la formule affichée. scripts/build_seo_pages.js fait de même sur le HTML des pages (foldFormula). */
  groupFormula(drawn) {
    const pieces = [...drawn.children];
    if (pieces.length < 2 || pieces.some((p) => p.className !== 'base')) return;
    const gaps = pieces.map((p) => !!p.lastElementChild && p.lastElementChild.classList.contains('allowbreak') && this.endsWithGap(p.innerHTML));
    for (const [a, b, name] of this.formulaBlocks(pieces.map((p) => p.textContent), gaps)) {
      const box = document.createElement('span');
      box.className = name;
      pieces[a].parentNode.insertBefore(box, pieces[a]);
      for (let i = a; i <= b; i++) box.appendChild(pieces[i]);
    }
  },

  /** Même regroupement sur le HTML produit par katex.renderToString. */
  foldFormula(html) {
    const close = '</span>'.repeat(html.startsWith('<span class="katex-display"') ? 3 : 2), at = html.indexOf('<span class="katex-html" aria-hidden="true">') + 44;
    const m = at > 43 && html.endsWith(close) && !/class="tag|newline/.test(html) && ['', html.slice(0, at), html.slice(at, -close.length), close];
    const parts = m ? m[2].split('<span class="base">') : [];
    if (parts.length < 3 || parts.shift() !== '') return html;
    const text = (h) => h.replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const out = parts.map((p) => '<span class="base">' + p);
    for (const [a, b, name] of this.formulaBlocks(parts.map(text), parts.map((p) => this.endsWithGap(p))).reverse()) { out[a] = `<span class="${name}">` + out[a]; out[b] += '</span>'; }
    return m[1] + out.join('') + m[3];
  },

  /**
   * Ce qui reste collé à une formule. Après elle : une unité (« 200 m ») ou une fin de mot (« n-uplet »), puis la ponctuation ;
   * avant elle : « ( », « « », « ’ ». scripts/build_seo_pages.js lit les mêmes expressions, en y ajoutant les entités HTML.
   */
  GLUE_AFTER: /^(?:[ \u00a0\u202f](?:(?:da|[cdhkmµ])?(?:m[²³]?|g|L|mol)(?:\/(?:m?L|h|s|min|kg|m[²³]))?|min|h|s|ans?|jours?|mois|kWh|°C?|€|%)(?![\w'’À-ÿ²³/])|-[a-zà-ÿ]{3,9}(?![a-zà-ÿ]))?(?:(?:[)\].,;:!?%’'-]|[\u00a0\u202f][;:!?»%€])[)\].,;:!?]*)?/,
  GLUE_BEFORE: /(?:[(\[’'-]|«[\u00a0\u202f])$/,

  /** Une parenthèse, un point ou une unité ne passe pas seul à la ligne : il rejoint la formule voisine dans un bloc sans coupure (.math-glue). */
  glueFormulas(domElement) {
    domElement.querySelectorAll('.katex').forEach((k) => {
      const box = k.parentNode, drawn = k.querySelector('.katex-html');
      if (drawn && box && box.className === 'katex-display') return void this.groupFormula(drawn);
      if (!box || box.tagName !== 'SPAN' || box.className) return; // déjà traitée
      const short = !!drawn && this.isShortFormula(drawn.textContent);
      if (short) k.classList.add('math-short');
      if (drawn && (!short || this.emWidth(drawn.textContent) > 8)) this.groupFormula(drawn); // courte mais large : elle se coupera d'abord entre deux membres
      const after = box.nextSibling, before = box.previousSibling;
      const end = after && after.nodeType === 3 && after.data.match(this.GLUE_AFTER);
      const start = before && before.nodeType === 3 && before.data.match(this.GLUE_BEFORE);
      const kept = !!end && end[0] !== '';
      if (!kept && !start) return;
      box.className = 'math-glue';
      if (kept) { after.data = after.data.slice(end[0].length); box.appendChild(document.createTextNode(end[0])); }
      if (start) { before.data = before.data.slice(0, -start[0].length); box.insertBefore(document.createTextNode(start[0]), k); }
    });
  },

  /**
   * Alias de compatibilité pour renderElement
   */
  renderAll(domElement) {
    return this.renderElement(domElement);
  },

  /** Encadrés de cours : nom écrit après « ::: », libellé affiché. Les types repliables se déplient au clic (et à l'impression). */
  COURSE_BOXES: {
    definition: 'Définition', theoreme: 'Théorème', propriete: 'Propriété', corollaire: 'Corollaire', lemme: 'Lemme',
    exemple: 'Exemple', 'contre-exemple': 'Contre-exemple', methode: 'Méthode', idee: 'L\'idée', remarque: 'Remarque', attention: 'Attention',
    demonstration: 'Démonstration', question: 'Question'
  },
  FOLDED_BOXES: ['demonstration', 'question'],

  /** Pages statiques : leurs formules sont déjà remplacées par des jetons (scripts/build_seo_pages.js) ; read rend le texte d'une case, keep ajoute une formule */
  mathTokens: null,

  /** Tableau quadrillé écrit comme une formule, « $$\begin{array}{|l|c|c|}\hline … » : il devient un tableau Markdown, dont les libellés passent à la ligne sur un téléphone. */
  gridTables(text) {
    if (!text.includes('\\begin{array}{|')) return text;
    return text.replace(/[ \t]*\$\$\s*\\begin\{array\}\{\|((?:[lcr]\|)+)\}([\s\S]*?)\\end\{array\}\s*\$\$[ \t]*/g, (whole, spec, body) => {
      const align = spec.replace(/\|/g, '').split('').map((a) => ({ l: ':---', c: ':---:', r: '---:' })[a]);
      const rows = body.split('\\\\').map((r) => r.replace(/\\hline/g, '').trim()).filter(Boolean).map((r) => r.split('&').map((c) => this._gridCell(c.trim())));
      if (rows.length < 2 || body.includes('\\&') || rows.some((r) => r.length !== align.length || r.includes(null))) return whole;
      const line = (cells) => `| ${cells.join(' | ')} |`;
      return `\n\n${[line(rows[0]), line(align), ...rows.slice(1).map(line)].join('\n')}\n\n`;
    });
  },
  _gridCell(c) {
    const styled = /^\\(text|textbf|texttt)\{([^{}]*)\}$/.exec(c);
    if (!c) return ' ';
    if (!styled) return /^[-\d{},]+(?:\s*;\s*[-\d{},]+)+$/.test(c) ? c.split(';').map((n) => `$${n.trim()}$`).join(' ; ') : `$${c}$`; // liste de nombres : elle peut passer à la ligne
    const s = styled[2].replace(/\\([$%_&#])/g, '$1');
    return s.includes('|') ? null : styled[1] === 'textbf' ? `**${s}**` : styled[1] === 'texttt' ? '`' + s + '`' : s;
  },

  /** Flèche d'un tableau de variations (sens : 1 monte, -1 descend, 0 constante), sur 1/k de la hauteur de sa ligne */
  _variationArrow(sens, k) {
    const h = sens ? 60 / k : 16, A = [4, sens > 0 ? h - 4 : sens ? 4 : 8], B = [52, sens > 0 ? 4 : sens ? h - 4 : 8];
    const l = Math.hypot(B[0] - A[0], B[1] - A[1]), u = (B[0] - A[0]) / l, v = (B[1] - A[1]) / l;
    const P = (t, s) => `${Math.round((B[0] - t * u - s * v) * 10) / 10} ${Math.round((B[1] - t * v + s * u) * 10) / 10}`;
    return `<svg class="vt-fleche" viewBox="0 0 56 ${h}" aria-hidden="true"><path d="M${A.join(' ')}L${P(8, 0)}" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${P(0, 0)}L${P(11, 4)}L${P(8.5, 0)}L${P(11, -4)}Z" fill="currentColor"/></svg>`;
  },

  /**
   * Tableau de signes ou de variations, écrit en Markdown avec une colonne sans en-tête entre deux valeurs : signes, ou flèches (↗ ↘ →, « croissante »…).
   * Dessin : pointillés sous chaque valeur ; double barre pour $\Vert$, avec les limites de part et d'autre ($+\infty \Vert -\infty$).
   * raw rend le texte d'une case, keep met une formule de côté ; renvoie null si le tableau n'a pas cette forme.
   */
  signTable(head, rows, raw, keep) {
    const n = head.length, barre = /\\Vert|\\\||‖/;
    if (n < 4 || n % 2 || head.some((h, i) => i && !h !== (i % 2 === 0))) return null;
    const nature = (c) => {
      const t = raw(c).replace(/[$\s*{}]/g, '');
      if (!t) return '';
      if (/^(?:↗|\\nearrow|croissante?|cro[iî]t)$/i.test(t)) return 1;
      if (/^(?:↘|\\searrow|décroissante?|décro[iî]t)$/i.test(t)) return -1;
      if (/^(?:→|\\rightarrow|\\to|constante?)$/i.test(t)) return 0;
      return /^(?:[+\-−–]|signede.{1,6})$/i.test(t) ? 's' : null;
    };
    const natures = rows.map((r) => head.map((_, i) => nature(r[i])).filter((_, i) => i && i % 2 === 0)), toutes = [].concat(...natures);
    if (toutes.includes(null) || toutes.every((x) => x === '')) return null;

    const lignes = rows.map((r, y) => {
      const S = natures[y], variation = S.some((x) => typeof x === 'number'), interdite = (i) => barre.test(raw(r[i]));
      // Plusieurs flèches de suite dans le même sens, sans double barre entre elles, se partagent la hauteur ; de, a : départ et arrivée (0 en bas, 1 en haut)
      const de = [], a = [], part = [];
      let suite = [];
      const clore = () => {
        const k = suite.length;
        suite.forEach((j, t) => { part[j] = [t, k]; de[j] = S[j] > 0 ? t / k : 1 - t / k; a[j] = S[j] > 0 ? (t + 1) / k : 1 - (t + 1) / k; });
        suite = [];
      };
      S.forEach((s, j) => {
        if (s === '' || interdite(2 * j + 1) || (s && suite.length && S[suite[0]] !== s)) clore();
        if (s === 1 || s === -1) suite.push(j);
      });
      clore();
      S.forEach((s, j) => {
        if (s !== 0) return;
        const avant = interdite(2 * j + 1) ? undefined : a[j - 1], apres = interdite(2 * j + 3) ? undefined : de[j + 1];
        de[j] = a[j] = avant !== undefined ? avant : apres !== undefined ? apres : 0.5;
      });
      const place = (v) => (v === 1 ? 'vt-h' : v === 0 ? 'vt-b' : 'vt-m');
      const cases = head.map((_, i) => {
        const c = r[i] || '', j = Math.floor((i - 1) / 2);
        if (!i) return `<td>${c}</td>`;
        if (i % 2 === 0) {
          const s = S[j];
          if (typeof s !== 'number') return `<td class="vt-i">${c}</td>`;
          const [t, k] = part[j] || [0, 1], pos = !s ? `--y:${de[j]}` : k > 1 ? `--k:${k};--t:${s > 0 ? k - 1 - t : t}` : '';
          return `<td class="vt-i${s ? '' : ' vt-plat'}"${pos ? ` style="${pos}"` : ''}>${keep(this._variationArrow(s, k))}<span class="sr-only">${s > 0 ? 'croissante' : s ? 'décroissante' : 'constante'}</span></td>`;
        }
        const gauche = a[j - 1], droite = de[j];
        if (interdite(i)) {
          const lim = raw(c).split(barre).map((t) => t.replace(/\$/g, '').trim()), cote = (t, v) => `<span class="${place(v)}">${t ? keep(`$${t}$`) : ''}</span>`;
          return `<td class="vt-ii">${lim[0] || lim[1] ? `<div class="vt-lim">${cote(lim[0], gauche)}${cote(lim[1], droite)}</div>` : ''}<span class="sr-only">valeur interdite</span></td>`;
        }
        if (!variation) return `<td${i > 1 && i < n - 1 ? ' class="vt-z"' : ''}>${c}</td>`;
        const v = gauche === undefined ? droite : gauche;
        return `<td class="vt-v ${place(v)}"${v === undefined || [0, 0.5, 1].includes(v) ? '' : ` style="--y:${Math.round(v * 100) / 100}"`}><span>${c}</span></td>`;
      });
      return `<tr class="${variation ? 'vt-var' : 'vt-signe'}">${cases.join('')}</tr>`;
    });
    const tete = head.map((h, i) => `<th scope="col"${i && i % 2 === 0 ? ' class="vt-i"' : ''}>${h}</th>`).join('');
    return `<div class="math-table-container is-signs"><table class="math-table math-table--signs"><thead><tr>${tete}</tr></thead><tbody>${lignes.join('')}</tbody></table></div>`;
  },

  /**
   * Convertit un texte markdown contenant du LaTeX en HTML enrichi
   */
  markdownToHtml(text) {
    if (!text) return '';

    let html = this.gridTables(text.replace(/\r\n/g, '\n'));

    // 0. Encadrés de cours, sans imbrication : « :::theoreme Titre facultatif », contenu, puis « ::: » seul sur sa ligne
    const boxes = [];
    html = html.replace(/^:::([a-z-]+)(?:[ \t]+(.+))?\n([\s\S]*?)\n:::[ \t]*$/gm, (match, type, title, body) => {
      const label = this.COURSE_BOXES[type];
      if (!label) return match;
      const head = `<span class="cb-label">${label}</span>${title ? ` <span class="cb-title">${this.inlineHtml(title.trim())}</span>` : ''}`;
      const inner = this.markdownToHtml(body);
      boxes.push(this.FOLDED_BOXES.includes(type)
        ? `<details class="course-details cb cb-${type}"><summary>${head}</summary><div class="course-details-body">${inner}</div></details>`
        : `<div class="cb cb-${type}"><p class="cb-head">${head}</p>${inner}</div>`);
      return `\n\n%%%MATH_CODE_BLOCK_B${boxes.length - 1}%%%\n\n`;
    });

    // 1. Blocs de code préformatés ```lang ... ```
    const codeBlocks = [];
    html = html.replace(/```([a-zA-Z0-9_-]*)\n?([\s\S]*?)```/g, (match, lang, code) => {
      // Script Scratch (une instruction par ligne, imbrication par 4 espaces) : vrais blocs colorés si le moteur est chargé.
      // On passe par le classement de renderScratchFences (événements, blocs personnalisés, mouvement, contrôle…,
      // textes échappés), commun à tous les niveaux ; sans lui, le script reste en texte à chasse fixe.
      const sr = (typeof window !== 'undefined' && window.ScratchRenderer) || null;
      if (lang === 'scratch' && sr && typeof sr.renderScratchFences === 'function') {
        codeBlocks.push(sr.renderScratchFences('```scratch\n' + code.replace(/\n?$/, '\n') + '```').replace(/\n\s*/g, ' '));
        return `\n\n%%%MATH_CODE_BLOCK_${codeBlocks.length - 1}%%%\n\n`;
      }
      const escaped = code
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      const langAttr = lang ? ` data-lang="${lang}"` : '';
      // Bloc mis de côté jusqu'à la fin : ni titres (# commentaire), ni gras (2**9), ni paragraphes à l'intérieur
      codeBlocks.push(`<div class="math-code-container"${langAttr}><pre class="math-code-block"><code>${escaped}</code></pre></div>`);
      return `\n\n%%%MATH_CODE_BLOCK_${codeBlocks.length - 1}%%%\n\n`;
    });

    // 1 bis. Figures SVG, formules et code en ligne sont mis de côté jusqu'à la fin de l'étape 4 : ni cellule de tableau,
    // ni titre, ni gras à l'intérieur ($e_1^*$, `2 ** 5`). « \$ » est consommé ici pour ne pas ouvrir de formule ;
    // un « $ » isolé ne s'apparie pas par-delà une ligne vide (KaTeX non plus : ce sont deux paragraphes).
    // Tout « < » de formule ou de code est du texte ($\prod_{i<n}$) ; KaTeX lit le nœud texte, donc reçoit bien « < ».
    const kept = [];
    html = html.replace(/<svg[\s\S]*?<\/svg>|\\\$|\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:(?!\n\s*\n)[^$])+?\$|`[^`\n]+`/g, (m) => {
      if (m[0] === '`') kept.push(`<code class="math-inline-code">${m.slice(1, -1).replace(/</g, '&lt;')}</code>`);
      else kept.push(m.startsWith('<svg') ? m : m.replace(/</g, '&lt;').replace(/\s*\n\s*/g, ' ')); // une formule sur plusieurs lignes ne reçoit pas de <br/>
      return `\u0000${kept.length - 1}\u0000`;
    });

    // 1 ter. Hors de ces segments, un « < » qui n'ouvre pas une balise connue, sans attribut ou avec attr=…, et refermée
    // est du texte (« si <condition> alors », « a <b donc », « a <b et c> d ») : sinon le navigateur y verrait une balise.
    html = html.replace(/<(?!!--|\/?(?:a|b|i|u|p|br|hr|em|strong|small|sub|sup|span|div|code|pre|kbd|mark|img|ul|ol|li|table|thead|tbody|tr|td|th|h[1-6]|blockquote|details|summary|section|figure|figcaption|label|button|input|select|option)(?:\s*\/?|\s[^<>]*=[^<>]*)>)/g, '&lt;');

    // 2. Tableaux Markdown (| col 1 | col 2 | ... \n |:---|:---:|... \n | val 1 | val 2 | ...)
    const tableRegex = /((?:^[ \t]*\|[^\n]+\|[ \t]*(?:\n|$))+)/gm;
    html = html.replace(tableRegex, (match) => {
      const lines = match.trim().split('\n').map(l => l.trim()).filter(l => l.length > 0);
      if (lines.length < 2) return match;

      const sepLine = lines[1];
      if (!sepLine.includes('---') && !sepLine.includes('-')) return match;

      const parseCells = (rowStr) => {
        let trimmed = rowStr;
        if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
        if (trimmed.endsWith('|')) trimmed = trimmed.slice(0, -1);
        return trimmed.split('|').map(c => c.trim());
      };

      const headerCells = parseCells(lines[0]);
      const alignSpecs = parseCells(sepLine).map(spec => {
        const trimmed = spec.replace(/\s+/g, '');
        const leftColon = trimmed.startsWith(':');
        const rightColon = trimmed.endsWith(':');
        if (leftColon && rightColon) return 'center';
        if (rightColon) return 'right';
        return leftColon ? 'left' : '';
      });
      // Alignement non précisé : une colonne de nombres est centrée entre ses pointillés, un texte reste à gauche
      const tokens = this.mathTokens, raw = (c) => { const t = (c || '').replace(/\u0000(\d+)\u0000/g, (_, i) => kept[i]); return tokens ? tokens.read(t) : t; };
      const bodyRows = lines.slice(2).map(parseCells);
      const short = (c) => { const t = raw(c).replace(/\\[a-zA-Z]+/g, '').replace(/[$*{}\\,;\s]/g, ''); return t.length < 8 && !/[a-zà-ÿ]{4}/i.test(t); };
      alignSpecs.forEach((a, idx) => { if (!a) alignSpecs[idx] = idx && bodyRows.length && bodyRows.every((row) => short(row[idx])) ? 'center' : 'left'; });

      const signs = this.signTable(headerCells, bodyRows, raw, (s) => (tokens && s[0] === '$' ? tokens.keep(s) : `\u0000${kept.push(s) - 1}\u0000`));
      if (signs) return `\n\n${signs}\n\n`;

      let tableHtml = '<div class="math-table-container"><table class="math-table"><thead><tr>';
      headerCells.forEach((th, idx) => {
        const align = alignSpecs[idx] || 'left';
        tableHtml += `<th scope="col" style="text-align:${align}">${th}</th>`;
      });
      tableHtml += '</tr></thead><tbody>';

      for (let r = 2; r < lines.length; r++) {
        const rowCells = parseCells(lines[r]);
        if (rowCells.length === 1 && !rowCells[0]) continue;
        tableHtml += '<tr>';
        headerCells.forEach((_, idx) => {
          const cellContent = rowCells[idx] || '';
          const align = alignSpecs[idx] || 'left';
          tableHtml += `<td style="text-align:${align}">${cellContent}</td>`;
        });
        tableHtml += '</tr>';
      }
      tableHtml += '</tbody></table></div>';
      // Un tableau est un bloc : le texte qui l'entoure forme ses propres paragraphes
      return `\n\n${tableHtml}\n\n`;
    });

    // 3. Headers markdown (de ##### à # pour éviter les conflits de préfixe)
    html = html.replace(/^##### (.*$)/gim, '<h5 class="math-h5">$1</h5>');
    html = html.replace(/^#### (.*$)/gim, '<h4 class="math-h4">$1</h4>');
    html = html.replace(/^### (.*$)/gim, '<h3 class="math-h3">$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2 class="math-h2">$1</h2>');
    // Un titre « # » du contenu ne doit pas créer une seconde h1 dans la page (la h1 est le titre du site / du cours)
    html = html.replace(/^# (.*$)/gim, '<h2 class="math-h1">$1</h2>');

    // Un titre est un bloc : le texte qui le suit forme son propre paragraphe
    html = html.replace(/^(<h[1-5] class="math-h\d">.*<\/h[1-5]>)$/gm, '\n\n$1\n\n');

    // Pas de coupure de ligne devant « : ; ! ? » (formules, code et balises exclus), comme frTypo de build_seo_pages.js
    html = html.replace(/<[^<>]*>|«[ \u00a0\u202f]*|[ \u00a0]+([:;!?»])/g, (m, mark) => (m[0] === '«' ? '«\u00a0' : !mark ? m : (mark === ':' || mark === '»' ? '\u00a0' : '\u202f') + mark));

    // 4. Gras **texte** et italique *texte* (l'étoile qui suit une lettre, une étoile ou « \ » n'ouvre rien : 2*3*4)
    html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/(^|[^*\w\\])\*(?=[^\s*])([^*\n]+?)\*(?![*\w])/g, '$1<em>$2</em>');
    html = html.replace(/\u0000(\d+)\u0000/g, (m, i) => kept[+i]);

    // 5. Séparateurs horizontaux ---
    html = html.replace(/^---$/gim, '<hr class="math-divider" />');

    // 6. Citations / Encadrés >
    html = html.replace(/^>[ \t]?(.*$)/gim, '<blockquote class="math-callout">$1</blockquote>');
    html = html.replace(/(<blockquote class="math-callout">.*?<\/blockquote>\s*)+/gs, (m) => {
      // Une ligne « > » seule sépare deux paragraphes de la citation
      const textOnly = m.replace(/<blockquote[^>]*>\s*<\/blockquote>/g, '<br/><br/>').replace(/<\/?blockquote[^>]*>/g, ' ').trim().replace(/^(?:<br\/>|\s)+|(?:<br\/>|\s)+$/g, '');
      return `<blockquote class="math-callout">${textOnly}</blockquote>\n\n`;
    });

    // 7. Listes à puces : •, -, – ou *, même en retrait sous une ligne numérotée
    html = html.replace(/^[ \t]*[•\-–*][ \t]+(.*$)/gm, '<li class="math-bullet">$1</li>');
    html = html.replace(/(?:^|\n)((?:<li class="math-bullet">.*?<\/li>(?:\n|$))+)/g, (match, listContent) => {
      return `\n\n<ul class="math-list">\n${listContent.trim()}\n</ul>\n\n`;
    });

    // Sanctuariser les blocs SVG complets pour empêcher toute injection parasite de balises <p> ou <br/>
    const svgBlocks = [];
    html = html.replace(/<svg[\s\S]*?<\/svg>/gi, (match) => {
      const idx = svgBlocks.length;
      svgBlocks.push(match);
      return `%%%MATH_SVG_BLOCK_${idx}%%%`;
    });

    // 8. Paragraphes
    const blocks = html.split(/\n\n+/);
    html = blocks.map(b => {
      b = b.trim();
      if (!b) return '';
      if (
        b.includes('%%%MATH_SVG_BLOCK_') || b.includes('%%%MATH_CODE_BLOCK_') ||
        b.startsWith('<h1') || b.startsWith('<h2') || b.startsWith('<h3') ||
        b.startsWith('<h4') || b.startsWith('<h5') || b.startsWith('<h6') ||
        b.startsWith('<ul') || b.startsWith('<ol') ||
        b.startsWith('<hr') || b.startsWith('<blockquote') ||
        b.startsWith('<div') || b.startsWith('<table') || b.startsWith('<pre') ||
        b.startsWith('</')
      ) {
        return b;
      }
      // Une formule centrée occupe déjà sa propre ligne : pas de saut de ligne en plus
      return `<p class="math-p">${b.replace(/\n?(\$\$[^$]+\$\$)\n?/g, ' $1 ').trim().replace(/\n/g, '<br/>')}</p>`;
    }).filter(Boolean).join('\n');

    // Restaurer les blocs SVG intacts
    html = html.replace(/%%%MATH_SVG_BLOCK_(\d+)%%%/g, (_, idx) => svgBlocks[Number(idx)]);
    html = html.replace(/%%%MATH_CODE_BLOCK_(\d+)%%%/g, (_, idx) => codeBlocks[Number(idx)]);
    html = html.replace(/%%%MATH_CODE_BLOCK_B(\d+)%%%/g, (_, idx) => boxes[Number(idx)]);

    return html;
  },

  /** Même rendu pour un texte d'une ligne (objectif, titre) : sans le paragraphe qui l'entoure */
  inlineHtml(text) {
    return this.markdownToHtml(text).replace(/^<p class="math-p">([\s\S]*)<\/p>$/, '$1');
  },

  /**
   * Étape d'une méthode : « **Titre.** Explication ». Le titre occupe sa propre ligne, le calcul dispose alors de toute la largeur.
   * draw : moteur d'écriture (celui des pages de cours générées, scripts/build_seo_pages.js, fait aussi les formules).
   */
  stepHtml(step, draw = (s) => this.markdownToHtml(s)) {
    const m = String(step).match(/^\*\*((?:[^*]|\*(?!\*)){3,90}?)[ \u00a0]?[.:]\*\*\s+([\s\S]+)$/);
    return m ? draw(`**${m[1]}**`).replace('class="math-p"', 'class="math-p step-title"') + draw(m[2]) : draw(step);
  },

  /** Étapes d'une méthode, numérotées par la feuille de style, sauf si le texte le fait déjà (« Étape 1 : … »). */
  stepsHtml(steps) {
    const own = steps.some((s) => /^[*\s]*(?:étape|\d{1,2}\s*[.)]\s)/i.test(s));
    return `<div class="method-steps${own ? '' : ' is-numbered'}">${steps.map((s) => `<div class="method-step-item">${this.stepHtml(s)}</div>`).join('')}</div>`;
  },

  /** Suites de lettres qui ont un sens dans une réponse tapée (une lettre peut suivre : « sinx »). */
  TYPED_WORDS: /^(?:sqrt|racines?|carr[ée]es?|(?:arc)?(?:cos|sin|tan)|ln|log|exp|inf(?:ty|ini(?:ty)?)?|union|cup|pi|oo)[a-z]?$/i,
  /**
   * Réponse tapée, mise en forme pour l'aperçu : « 7/12 » -> \frac{7}{12}, « ]-inf;2[ u ]5;+inf[ » -> ]-\infty;2[\cup ]5;+\infty[, « 2x^10 », « (1+sqrt(5))/2 ».
   * Un nombre (avec ou sans unité), un mot ou des lettres se lisent tels quels dans le champ : renvoie ''.
   */
  formatUserMathPreview(rawInput) {
    let t = String(rawInput || '').replace(/\\/g, '').replace(/[−–]/g, '-').replace(/\s+/g, ' ').trim();
    const runs = t.match(/[a-zà-ÿ]+/gi) || [];
    const known = (r) => this.TYPED_WORDS.test(r);
    if (!t || /^[-+]?\d[\d ]*(?:[.,]\d+)?(?: ?(?:[a-zé]{1,9}[²³]?(?:\/[a-z]{1,3}[²³]?)?|%|€|°C?))?$/i.test(t) && !runs.some(known)) return '';
    if (runs.some((r) => r.length > 2 && !known(r)) || (/^[a-zà-ÿ ,;'’-]+$/i.test(t) && !runs.some(known))) return '';

    t = t.replace(/[{}%#&$_]/g, '\\$&').replace(/~/g, ' ')
      .replace(/inf(?:ty|ini(?:ty)?)?/gi, '∞').replace(/(^|[-+;[\]( ])oo(?![a-z])/gi, '$1∞')
      .replace(/([[\]]) ?(?:union|cup|u|∪) ?(?=[[\]])/gi, '$1∪')
      .replace(/racines?(?: ?carr[ée]es?)?(?: ?de(?![a-zà-ÿ]))? ?|sqrt/gi, '√')
      .replace(/(^|[^a-zà-ÿ])pi(?![a-zà-ÿ])/gi, '$1π')
      .replace(/\^ ?(?:\(([^()]*)\)|([-+]?(?:\d+(?:[.,]\d+)?|[a-z])))/gi, (m, a, b) => `^{${a || b || ''}}`).replace(/\^(?!\{)/g, '^{\\,}')
      .replace(/(^|[^\wà-ÿ)\]}.,²³!∞√π])(\d{1,3}(?: \d{3})+|\d+)\/(\d+)(?![\wà-ÿ(.,^²³√π!{])/gi, (m, avant, n, d) => `${avant}\\frac{${n.replace(/ /g, '\\,')}}{${d}}`)
      .replace(/\(([^()]+)\) ?\/ ?(?:\(([^()]+)\)|(\d+|[a-z])(?![\w({.,]))/gi, (m, a, b, c, at, s) => (/[a-zà-ÿ√}]$/i.test(s.slice(0, at)) ? m : `\\frac{${a}}{${b || c}}`))
      .replace(/(\d)[.,](?=\d)/g, '$1{,}')
      .replace(/√ ?(?:\(([^()]*)\)|(\d+(?:\{,\}\d+)?|[a-z]))/gi, (m, a, b) => `\\sqrt{${a || b || '\\,'}}`).replace(/√/g, '\\sqrt{\\,}')
      .replace(/(^|[^\\a-zà-ÿ])((?:arc)?(?:cos|sin|tan)|ln|log|exp)(?![a-zà-ÿ]{2})/gi, (m, before, f) => `${before}\\${f.toLowerCase()} `);
    return t.replace(/\*/g, '\\times ').replace(/<=|≤/g, '\\leq ').replace(/>=|≥/g, '\\geq ').replace(/!=|≠/g, '\\neq ')
      .replace(/∞/g, '\\infty ').replace(/∪/g, '\\cup ').replace(/π/g, '\\pi ').trim();
  },

  /**
   * Affiche la prévisualisation LaTeX dans un conteneur
   */
  renderPreview(inputStr, targetContainer) {
    if (!targetContainer) return;
    const latex = this.formatUserMathPreview(inputStr);
    const hide = () => { targetContainer.innerHTML = ''; targetContainer.style.display = 'none'; };
    if (!latex) { hide(); return; }
    targetContainer.style.display = 'inline-flex';
    if (typeof window.katex !== 'undefined') {
      try {
        window.katex.render(this.prepareTex(latex), targetContainer, {
          throwOnError: true,
          displayMode: false
        });
      } catch (e) {
        hide(); // écriture inachevée (« x^2^ ») : rien, plutôt qu'un texte rouge
      }
      return;
    }
    targetContainer.textContent = inputStr;
  }
};
