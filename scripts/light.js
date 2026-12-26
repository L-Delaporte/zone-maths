/**
 * Copies allégées des fichiers du site — L'Établi des Maths
 *
 * Les pages n'appellent pas js/app.js ou css/style.css, mais leur copie sans commentaire ni décalage de ligne,
 * js/min/app.js et css/min/style.css : un quart de moins à télécharger à la première visite. Même code, mot pour mot.
 * Sources : js/ (sauf js/data/ et js/chapitres/) et css/. Copies écrites par scripts/build_versions.js, à ne pas modifier à la main.
 *
 * lightJs sert aussi aux morceaux par chapitre (scripts/build_chapters.js).
 */
'use strict';

const { tokenize } = require('./js_units.js');

/** Ce fichier a-t-il une copie allégée ? */
const hasLight = rel => /^css\/[^"]+\.css$/.test(rel) || /^js\/(?!data\/|chapitres\/)[^"]+\.js$/.test(rel);
/** js/app/home.js → js/min/app/home.js */
const lightPath = rel => rel.replace(/^(js|css)\/(?!min\/)/, '$1/min/');
/** js/min/app/home.js → js/app/home.js */
const sourcePath = rel => rel.replace(/^(js|css)\/min\//, '$1/');

/** Sans commentaire, décalage de ligne ni ligne vide. Les passages à la ligne restent : le sens ne change pas. */
function lightJs(code) {
  let out = '', end = '\n';
  for (const k of tokenize(code)) {
    const blank = k.t === 'ws' || k.t === 'comment';
    const s = !blank ? k.s : k.s.startsWith('//') ? '' : k.s.includes('\n') ? '\n' : ' ';
    if (!s || (blank && (end === '\n' || end === s))) continue; // rien après un blanc déjà écrit
    out += s;
    end = blank ? s : '';
  }
  return out;
}

/** Idem pour une feuille de style, adresses relatives corrigées : la copie est un dossier plus bas. */
function lightCss(text) {
  return text
    .replace(/("(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*')|\/\*[\s\S]*?\*\//g, (m, string, at) =>
      string || (/\S/.test(text[at - 1] || ' ') && /\S/.test(text[at + m.length] || ' ') ? '/**/' : ''))
    .replace(/[ \t]*\r?\n\s*/g, '\n').trim()
    .replace(/url\((["']?)\.\.\//g, 'url($1../../') + '\n';
}

const lightText = (rel, text) => (rel.endsWith('.css')
  ? `/* Copie allégée de ${rel} (scripts/build_versions.js) : modifier la source. */\n${lightCss(text)}`
  : `// Copie allégée de ${rel} (scripts/build_versions.js) : modifier la source.\n${lightJs(text)}`);

module.exports = { hasLight, lightPath, sourcePath, lightJs, lightCss, lightText };
