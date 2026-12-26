/**
 * ScratchRenderer - Moteur de rendu graphique des blocs Scratch 3.0 officiels
 * Reproduit les blocs colorés conformes aux sujets officiels du Brevet des collèges.
 */

(function () {
  'use strict';

  const ScratchRenderer = {
    /**
     * Convertit une liste de lignes textuelles en blocs graphiques Scratch 3.0
     * @param {Array<string>} lines
     * @returns {string} HTML du script Scratch
     */
    renderScript(lines = []) {
      // Variables déclarées (mettre [v] / ajouter … à [v]) : reconnues dans les expressions
      this._vars = new Set();
      lines.forEach(l => {
        const m = String(l).match(/^\s*(?:mettre\s+\[(.*?)\]|ajouter\s+.*?\s+à\s+\[(.*?)\])/i);
        if (m) this._vars.add((m[1] || m[2]).trim());
      });
      // Imbrication par blocs de 4 espaces (ou tabulations)
      const items = lines.filter(l => String(l).trim()).map(l => {
        const sp = String(l).replace(/\t/g, '    ').match(/^ */)[0].length;
        return { ind: Math.floor(sp / 4), text: String(l).trim() };
      });
      const reRepeat = /^r[ée]p[ée]ter\s+(.*?)\s+fois/i;
      const reUntil = /^r[ée]p[ée]ter\s+jusqu['’]\s*(?:à|a)\s+ce\s+que\s+(.*)$/i;
      const reIf = /^si\s+(.*?)\s+alors$/i;
      const walk = (i, ind) => {
        const out = [];
        while (i < items.length && items[i].ind >= ind) {
          const t = items[i].text;
          let header = null;
          if (items[i].ind === ind) {
            if (reUntil.test(t)) {
              header = `
              <div class="scratch-block scratch-control">
                <span>répéter jusqu'à ce que</span>
                ${this.formatValueSlot(t.match(reUntil)[1])}
              </div>`;
            } else if (reRepeat.test(t)) {
              header = `
              <div class="scratch-block scratch-control">
                <span>répéter</span>
                ${this.formatValueSlot(t.match(reRepeat)[1])}
                <span>fois</span>
              </div>`;
            } else if (reIf.test(t)) {
              header = `
              <div class="scratch-block scratch-control">
                <span>si</span>
                ${this.formatValueSlot(t.match(reIf)[1])}
                <span>alors</span>
              </div>`;
            }
          }
          if (!header) { out.push(this.renderBlock(t)); i++; continue; }
          const [body, j] = walk(i + 1, ind + 1);
          let html = `
            <div class="scratch-c-wrap">${header}
              <div class="scratch-c-body">${body || '&nbsp;'}</div>`;
          i = j;
          if (reIf.test(t) && i < items.length && items[i].ind === ind && /^sinon$/i.test(items[i].text)) {
            const [body2, k] = walk(i + 1, ind + 1);
            html += `
              <div class="scratch-block scratch-control"><span>sinon</span></div>
              <div class="scratch-c-body">${body2 || '&nbsp;'}</div>`;
            i = k;
          }
          out.push(html + `<div class="scratch-c-bottom"></div></div>`);
        }
        return [out.join('\n'), i];
      };
      const html = walk(0, 0)[0];
      this._vars = null;
      return `
<div class="scratch-stage-wrapper" style="text-align:center; margin:1rem auto;">
  <div class="scratch-script">
    ${html}
  </div>
</div>`.trim();
    },

    /** Un bloc simple (une ligne de script). */
    renderBlock(line) {
      // Chapeau : Quand drapeau cliqué / pressé
      if (/quand (le )?drapeau (vert )?(est )?(cliqu|press)/i.test(line)) {
        return `
            <div class="scratch-block scratch-hat">
              <span>quand</span>
              <span style="display:inline-block; vertical-align:middle; width:15px; height:15px; background:#00b84c; border-radius:3px; clip-path: polygon(0 0, 100% 30%, 0 65%);"></span>
              <span>cliqué</span>
            </div>
          `;
      }
      // Chapeaux d'événements : quand ce lutin est cliqué, quand je reçois [message]
      if (/^quand ce (lutin|sprite) est cliqu[ée]/i.test(line)) {
        return `
            <div class="scratch-block scratch-hat">
              <span>quand ce lutin est cliqué</span>
            </div>
          `;
      }
      if (/^quand je re[çc]ois\s+/i.test(line)) {
        const msg = line.replace(/^quand je re[çc]ois\s+/i, '').replace(/^\[|\]$/g, '');
        return `
            <div class="scratch-block scratch-hat">
              <span>quand je reçois</span>
              <span class="scratch-slot-str">${msg}</span>
            </div>
          `;
      }
      // Envoyer à tous [message] (et attendre)
      const reSend = /^envoyer à tous\s+(.*?)(\s+et attendre)?$/i;
      if (reSend.test(line)) {
        const m = line.match(reSend);
        return `
            <div class="scratch-block scratch-events">
              <span>envoyer à tous</span>
              <span class="scratch-slot-str">${m[1].replace(/^\[|\]$/g, '')}</span>${m[2] ? '<span>et attendre</span>' : ''}
            </div>
          `;
      }
      // Attendre N secondes
      const reWait = /^attendre\s+(.*?)\s+secondes?$/i;
      if (reWait.test(line)) {
        return `
            <div class="scratch-block scratch-control">
              <span>attendre</span>
              ${this.formatValueSlot(line.match(reWait)[1])}
              <span>secondes</span>
            </div>
          `;
      }
      // Stop tout / stop ce script
      if (/^stop\s+(tout|ce script)$/i.test(line)) {
        return `
            <div class="scratch-block scratch-control">
              <span>stop</span>
              <span class="scratch-slot-str">${line.replace(/^stop\s+/i, '')}</span>
            </div>
          `;
      }
      // Demander [texte] et attendre
      if (/^demander\s+\[(.*?)\]\s+et attendre/i.test(line)) {
        const m = line.match(/^demander\s+\[(.*?)\]\s+et attendre/i);
        const promptText = m ? m[1] : "Choisir un nombre";
        return `
            <div class="scratch-block scratch-sensing">
              <span>demander</span>
              <span class="scratch-slot-str">${promptText}</span>
              <span>et attendre</span>
            </div>
          `;
      }
      // Mouvement : coordonnées du lutin (sans crochets : x et y sont les coordonnées, pas des variables)
      const reGoto = /^aller à x\s*:\s*(.*?)\s+y\s*:\s*(.*)$/i;
      if (reGoto.test(line)) {
        const m = line.match(reGoto);
        return `
            <div class="scratch-block scratch-motion">
              <span>aller à x :</span>
              ${this.formatValueSlot(m[1])}
              <span>y :</span>
              ${this.formatValueSlot(m[2])}
            </div>
          `;
      }
      const reGlide = /^glisser en\s+(.*?)\s+secondes?\s+à x\s*:\s*(.*?)\s+y\s*:\s*(.*)$/i;
      if (reGlide.test(line)) {
        const m = line.match(reGlide);
        return `
            <div class="scratch-block scratch-motion">
              <span>glisser en</span>
              ${this.formatValueSlot(m[1])}
              <span>secondes à x :</span>
              ${this.formatValueSlot(m[2])}
              <span>y :</span>
              ${this.formatValueSlot(m[3])}
            </div>
          `;
      }
      const reSetXY = /^mettre\s+(x|y)\s+à\s+(.*)$/i;
      if (reSetXY.test(line)) {
        const m = line.match(reSetXY);
        return `
            <div class="scratch-block scratch-motion">
              <span>mettre ${m[1].toLowerCase()} à</span>
              ${this.formatValueSlot(m[2])}
            </div>
          `;
      }
      const reAddXY = /^ajouter\s+(.*?)\s+à\s+(x|y)$/i;
      if (reAddXY.test(line)) {
        const m = line.match(reAddXY);
        return `
            <div class="scratch-block scratch-motion">
              <span>ajouter</span>
              ${this.formatValueSlot(m[1])}
              <span>à ${m[2].toLowerCase()}</span>
            </div>
          `;
      }
      const reOrient = /^s['’]orienter à\s+(.*?)(\s+degr[ée]s)?$/i;
      if (reOrient.test(line)) {
        return `
            <div class="scratch-block scratch-motion">
              <span>s'orienter à</span>
              ${this.formatValueSlot(line.match(reOrient)[1])}
            </div>
          `;
      }
      // Mettre [var] à ...
      if (/^mettre\s+\[(.*?)\]\s+à\s+(.*)/i.test(line)) {
        const m = line.match(/^mettre\s+\[(.*?)\]\s+à\s+(.*)/i);
        return `
            <div class="scratch-block scratch-variables">
              <span>mettre</span>
              <span class="scratch-slot-var">${m[1]}</span>
              <span>à</span>
              ${this.formatValueSlot(m[2])}
            </div>
          `;
      }
      // Ajouter ... à [var]
      if (/^ajouter\s+(.*?)\s+à\s+\[(.*?)\]/i.test(line)) {
        const m = line.match(/^ajouter\s+(.*?)\s+à\s+\[(.*?)\]/i);
        return `
            <div class="scratch-block scratch-variables">
              <span>ajouter</span>
              ${this.formatValueSlot(m[1])}
              <span>à</span>
              <span class="scratch-slot-var">${m[2]}</span>
            </div>
          `;
      }
      // Avancer de N pas
      if (/^avancer de\s+(.*?)( pas)?$/i.test(line)) {
        const m = line.match(/^avancer de\s+(.*?)( pas)?$/i);
        return `
            <div class="scratch-block scratch-motion">
              <span>avancer de</span>
              ${this.formatValueSlot(m[1])}
              <span>pas</span>
            </div>
          `;
      }
      // Tourner (à droite ↻ par défaut, à gauche ↺) de N degrés
      const reTurn = /^tourner\s+(?:(?:à\s+)?(droite|gauche|↻|↺)\s+)?de\s+(.*?)\s*(degr[ée]s)?$/i;
      if (reTurn.test(line)) {
        const m = line.match(reTurn);
        const arrow = m[1] && (m[1].toLowerCase() === 'gauche' || m[1] === '↺') ? '↺' : '↻';
        return `
            <div class="scratch-block scratch-motion">
              <span>tourner ${arrow} de</span>
              ${this.formatValueSlot(m[2])}
              <span>degrés</span>
            </div>
          `;
      }
      // Stylo (extension) : stylo en position d'écriture, relever le stylo, effacer tout
      if (/^(stylo\b|relever le stylo|effacer tout)/i.test(line)) {
        return `
            <div class="scratch-block scratch-pen">
              <span>${line}</span>
            </div>
          `;
      }
      // Dire / penser … pendant N secondes, puis dire / penser …
      const reSayFor = /^(dire|penser à)\s+(.*?)\s+pendant\s+(.*?)\s+secondes?$/i;
      if (reSayFor.test(line)) {
        const m = line.match(reSayFor);
        return `
            <div class="scratch-block scratch-looks">
              <span>${m[1].toLowerCase()}</span>
              ${this.formatValueSlot(m[2])}
              <span>pendant</span>
              ${this.formatValueSlot(m[3])}
              <span>secondes</span>
            </div>
          `;
      }
      if (/^penser à\s+(.*)/i.test(line)) {
        return `
            <div class="scratch-block scratch-looks">
              <span>penser à</span>
              ${this.formatValueSlot(line.match(/^penser à\s+(.*)/i)[1])}
            </div>
          `;
      }
      // Dire ...
      if (/^dire\s+(.*)/i.test(line)) {
        const m = line.match(/^dire\s+(.*)/i);
        return `
            <div class="scratch-block scratch-looks">
              <span>dire</span>
              ${this.formatValueSlot(m[1])}
            </div>
          `;
      }
      // Ligne générique
      return `
            <div class="scratch-block scratch-control">
              <span>${line}</span>
            </div>
          `;
    },

    /** Vrai si les parenthèses extérieures de expr se répondent (« (a + b) », pas « (a) + (b) »). */
    _wrapped(expr) {
      if (!(expr.startsWith('(') && expr.endsWith(')'))) return false;
      let d = 0;
      for (let i = 0; i < expr.length; i++) {
        if (expr[i] === '(') d++;
        else if (expr[i] === ')') { d--; if (d === 0 && i < expr.length - 1) return false; }
      }
      return true;
    },

    /** Position du dernier opérateur de premier niveau parmi ops (associativité à gauche), ou null. */
    _splitTop(expr, ops) {
      let d = 0, b = 0, found = null;
      for (let i = 0; i < expr.length; i++) {
        const c = expr[i];
        if (c === '(') d++;
        else if (c === ')') d--;
        else if (c === '[') b++;
        else if (c === ']') b--;
        if (d !== 0 || b !== 0) continue;
        for (const op of ops) {
          if (!expr.startsWith(op, i)) continue;
          const left = expr.slice(0, i).trim();
          // « - » unaire (début d'expression ou après un autre opérateur) : pas un opérateur binaire
          if (op === '-' && (!left || /[+\-*/×÷<>=]$|modulo$/.test(left))) continue;
          if (!left || !expr.slice(i + op.length).trim()) continue;
          found = { i, op };
          break;
        }
      }
      return found;
    },

    formatValueSlot(expr) {
      expr = String(expr).trim();
      // Enlever les parenthèses extérieures si elles entourent toute l'expression
      while (this._wrapped(expr)) expr = expr.slice(1, -1).trim();

      // Réponse
      if (/^r[ée]ponse$/i.test(expr)) {
        return `<span class="scratch-slot-str" style="background:#4cbfe6; color:#fff; border:1px solid #3a8cae;">réponse</span>`;
      }
      // Coordonnées et direction du lutin (blocs ronds du mouvement)
      if (/^(abscisse x|ordonnée y|direction)$/i.test(expr)) {
        return `<span class="scratch-slot-op scratch-reporter-motion">${expr.toLowerCase()}</span>`;
      }
      // Nombre aléatoire entre a et b (bloc vert des opérateurs)
      const reRand = /^nombre aléatoire entre\s+(.*?)\s+et\s+(.*)$/i;
      if (reRand.test(expr)) {
        const m = expr.match(reRand);
        return `
          <span class="scratch-slot-op">
            <span>nombre aléatoire entre</span>
            ${this.formatValueSlot(m[1])}
            <span>et</span>
            ${this.formatValueSlot(m[2])}
          </span>
        `;
      }
      // Comparaison (bloc booléen) puis opérations (+ −, puis × ÷ modulo)
      const levels = [[' < ', ' > ', ' = ', '<', '>', '='], ['+', '-'], ['*', '/', '×', '÷', ' modulo ']];
      for (let li = 0; li < levels.length; li++) {
        const sp = this._splitTop(expr, levels[li]);
        if (!sp) continue;
        const left = expr.slice(0, sp.i), right = expr.slice(sp.i + sp.op.length);
        const raw = sp.op.trim();
        const op = raw === '*' ? '×' : (raw === '/' ? '÷' : raw);
        const cls = li === 0 ? 'scratch-slot-bool' : 'scratch-slot-op';
        return `
          <span class="${cls}">
            ${this.formatValueSlot(left)}
            <span>${op}</span>
            ${this.formatValueSlot(right)}
          </span>
        `;
      }
      // Variable seule (une lettre, ou nom déclaré dans le script)
      if (/^[a-zA-Z]$/.test(expr) || (this._vars && this._vars.has(expr))) {
        return `<span class="scratch-slot-var">${expr}</span>`;
      }
      // Nombre pur
      if (/^-?\d+([.,]\d+)?$/.test(expr)) {
        return `<span class="scratch-slot-num">${expr}</span>`;
      }
      // Texte entre crochets
      if (expr.startsWith('[') && expr.endsWith(']')) {
        return `<span class="scratch-slot-str">${expr.slice(1, -1)}</span>`;
      }
      // Par défaut
      return `<span class="scratch-slot-str">${expr}</span>`;
    },

    /**
     * Remplace les blocs ```scratch (une instruction par ligne, imbrication par 4 espaces)
     * par des blocs Scratch colorés (classes CSS scratch-*), sur une seule ligne HTML.
     */
    renderScratchFences(md) {
      if (!md || md.indexOf('```scratch') === -1) return md;
      const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const flag = '<span style="display:inline-block; vertical-align:middle; width:15px; height:15px; background:#00b84c; border-radius:3px; clip-path: polygon(0 0, 100% 30%, 0 65%);"></span>';
      // Emplacement d'un groupe (…) : calculs et conditions en blocs emboîtés, comme dans les scripts générés
      const sr = (typeof window !== 'undefined' && window.ScratchRenderer) || null;
      const slot = (inner) => (sr && typeof sr.formatValueSlot === 'function' && /[+\-*/×÷<>=]|modulo|^\s*r[ée]ponse\s*$/i.test(inner)
        ? sr.formatValueSlot(esc(inner).replace(/&lt;/g, ' < ').replace(/&gt;/g, ' > ')).replace(/\s*\n\s*/g, ' ')
        : `<span class="scratch-slot-str">${esc(inner)}</span>`);
      const fmt = (text) => {
        // Les groupes (…) de premier niveau et les […] deviennent des emplacements
        let out = '', depth = 0, buf = '';
        for (const ch of text) {
          if (ch === '(') { if (depth === 0) { out += esc(buf); buf = ''; } else buf += ch; depth++; continue; }
          if (ch === ')' && depth > 0) { depth--; if (depth === 0) { out += slot(buf); buf = ''; } else buf += ch; continue; }
          buf += ch;
        }
        out += esc(buf);
        out = out.replace(/\[([^\]]*)\]/g, '<span class="scratch-slot-str">$1</span>');
        return out.replace(/drapeau( vert)?/i, flag);
      };
      const kind = (t) => {
        if (/^quand\b/i.test(t)) return ['scratch-hat', ''];
        if (/^définir\b/i.test(t)) return ['scratch-hat', 'background:#ff6680; border-color:#e64d6a; color:#fff;'];
        if (/^(envoyer à tous|diffuser)\b/i.test(t)) return ['scratch-control', 'background:#ffbf00; border-color:#d99b00; color:#4d3800;'];
        if (/^(stylo|relever le stylo|effacer tout|mettre la couleur du stylo|mettre la taille du stylo)/i.test(t)) return ['scratch-motion', 'background:#0fbd8c; border-color:#0b9a72; color:#fff;'];
        if (/^(avancer|tourner|aller à|s'orienter|glisser|ajouter .* à x|ajouter .* à y|donner la valeur .* à (x|y))/i.test(t)) return ['scratch-motion', ''];
        if (/^demander\b/i.test(t)) return ['scratch-sensing', ''];
        if (/^(dire|penser)\b/i.test(t)) return ['scratch-looks', ''];
        if (/^(mettre|ajouter|changer)\b/i.test(t)) return ['scratch-variables', ''];
        if (/^(répéter|si\b|sinon|attendre|stop)/i.test(t)) return ['scratch-control', ''];
        return ['scratch-control', 'background:#ff6680; border-color:#e64d6a; color:#fff;'];
      };
      const blockHtml = (t) => {
        const [cls, style] = kind(t);
        return `<div class="scratch-block ${cls}" style="white-space:normal; flex-wrap:wrap; max-width:100%;${style ? ' ' + style : ''}">${fmt(t)}</div>`;
      };
      const renderLines = (lines) => {
        const walk = (i, ind) => {
          let out = '';
          while (i < lines.length && lines[i].ind >= ind) {
            const t = lines[i].text;
            if (lines[i].ind > ind || /^sinon$/i.test(t)) { out += blockHtml(t); i++; continue; }
            if (/^(répéter|si\b)/i.test(t)) {
              const [body, j] = walk(i + 1, ind + 1);
              let html = `<div class="scratch-c-wrap">${blockHtml(t)}<div class="scratch-c-body">${body || '&nbsp;'}</div>`;
              i = j;
              if (i < lines.length && lines[i].ind === ind && /^sinon$/i.test(lines[i].text)) {
                const [body2, k] = walk(i + 1, ind + 1);
                html += `${blockHtml('sinon')}<div class="scratch-c-body">${body2 || '&nbsp;'}</div>`;
                i = k;
              }
              out += html + '<div class="scratch-c-bottom"></div></div>';
            } else {
              // Plusieurs scripts dans un même bloc : un espace avant chaque nouveau chapeau (quand…, définir…)
              if (out && /^(quand|définir)\b/i.test(t)) out += '<div style="height:14px;"></div>';
              out += blockHtml(t);
              i++;
            }
          }
          return [out, i];
        };
        return walk(0, 0)[0];
      };
      return md.replace(/```scratch\n([\s\S]*?)```/g, (m, code) => {
        const lines = code.split('\n').filter(l => l.trim()).map(l => {
          const sp = l.replace(/\t/g, '    ').match(/^ */)[0].length;
          return { ind: Math.floor(sp / 4), text: l.trim() };
        });
        return `<div class="scratch-stage-wrapper" style="max-width:100%;"><div class="scratch-script" style="text-align:left; max-width:100%;">${renderLines(lines)}</div></div>`;
      });
    }
  };

  if (typeof window !== 'undefined') {
    window.ScratchRenderer = ScratchRenderer;
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ScratchRenderer;
  }
})();
