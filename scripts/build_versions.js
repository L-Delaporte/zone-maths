#!/usr/bin/env node
/**
 * Versionnement automatique des ressources (cache-busting) — L'Établi des Maths
 *
 * À lancer avant chaque mise en ligne :   node scripts/build_versions.js
 * Vérification seule (tests) :            node scripts/build_versions.js --check
 *
 * 1. Écrit les copies allégées (js/min/, css/min/) des fichiers cités par les pages (scripts/light.js).
 * 2. Remplace dans chaque page HTML les `?v=...` des fichiers locaux (js/, css/, vendor/)
 *    par une empreinte du contenu du fichier : un fichier modifié change d'URL,
 *    un fichier inchangé garde la sienne (le cache des élèves reste valide).
 * 3. Régénère dans sw.js la liste de pré-cache (URLs versionnées de l'application et polices
 *    de KaTeX) et le nom du cache.
 */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { hasLight, lightPath, sourcePath, lightText } = require('./light.js');

const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');
const ASSET_RE = /((?:src|href)=")((?:js|css|vendor)\/[^"?#]+\.(?:js|css))(?:\?v=[^"]*)?(")/g;

let outdated = [];
const hashCache = {};
function fileHash(rel) {
  if (!hashCache[rel]) {
    const buf = fs.readFileSync(path.join(ROOT, rel));
    hashCache[rel] = crypto.createHash('sha1').update(buf).digest('hex').slice(0, 10);
  }
  return hashCache[rel];
}

/** Fichier que la page appelle pour cette source : sa copie allégée, écrite au passage (ou comparée, avec --check). */
const served = {};
function servedPath(name) {
  const source = sourcePath(name);
  if (!hasLight(source)) return source;
  if (!served[source]) {
    const target = lightPath(source), full = path.join(ROOT, target), text = lightText(source, fs.readFileSync(path.join(ROOT, source), 'utf8'));
    if (!fs.existsSync(full) || fs.readFileSync(full, 'utf8') !== text) {
      outdated.push(target);
      if (!CHECK_ONLY) { fs.mkdirSync(path.dirname(full), { recursive: true }); fs.writeFileSync(full, text); }
    }
    served[source] = target;
    hashCache[target] = crypto.createHash('sha1').update(text).digest('hex').slice(0, 10);
  }
  return served[source];
}

const htmlFiles = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));
// Feuilles des pages générées (scripts/build_seo_pages.js), qu'aucune page de la racine ne cite
servedPath('css/cours.css');

// Pages HTML
const appAssets = [];
let indexHtml = '';
for (const file of htmlFiles) {
  const full = path.join(ROOT, file);
  const src = fs.readFileSync(full, 'utf8');
  // Fichiers chargés à la demande (blocs JSON <script id="level-bundles"> et <script id="event-bundles">) :
  // mêmes empreintes, mais pas de pré-cache (ils sont mis en cache à leur première utilisation), sauf les outils
  // (<script id="tool-scripts">) : absents du démarrage, ils doivent s'ouvrir hors connexion
  const withBundles = src.replace(/(<script id="(?:level-bundles|event-bundles|tool-scripts)"[^>]*>)([\s\S]*?)(<\/script>)/g, (m, open, body, close) =>
    open + body.replace(/"((?:js|css)\/[^"?#]+\.js)(?:\?v=[^"]*)?"/g, (mm, name) => {
      const rel = sourcePath(name);
      if (!fs.existsSync(path.join(ROOT, rel))) {
        console.error(`✖ ${file} : fichier introuvable ${rel}`);
        process.exitCode = 1;
        return mm;
      }
      // Niveaux et fêtes : la source (elle sert à découper les chapitres et aux tests)
      const tool = open.includes('tool-scripts'), target = tool ? servedPath(rel) : rel;
      const url = `${target}?v=${fileHash(target)}`;
      if (file === 'index.html' && tool) appAssets.push(url);
      return `"${url}"`;
    }) + close);
  const out = withBundles.replace(ASSET_RE, (m, pre, name, post) => {
    const rel = sourcePath(name);
    if (!fs.existsSync(path.join(ROOT, rel))) {
      console.error(`✖ ${file} : fichier introuvable ${rel}`);
      process.exitCode = 1;
      return m;
    }
    const target = servedPath(rel), url = `${target}?v=${fileHash(target)}`;
    if (file === 'index.html') appAssets.push(url);
    return `${pre}${url}${post}`;
  });
  if (file === 'index.html') indexHtml = out;
  if (out !== src) {
    outdated.push(file);
    if (!CHECK_ONLY) fs.writeFileSync(full, out);
  }
}

// Service worker : pré-cache du noyau applicatif (index.html et ses ressources)
const staticFiles = ['./', './index.html', './manifest.json', './assets/logo.svg', './assets/favicon-32x32.png', './assets/favicon-144x144.png'];
const FONTS_DIR = 'vendor/katex/fonts';
const fonts = fs.readdirSync(path.join(ROOT, FONTS_DIR)).filter(f => f.endsWith('.woff2')).sort()
  .map(f => `./${FONTS_DIR}/${f}?v=${fileHash(`${FONTS_DIR}/${f}`)}`);
const precache = [...staticFiles, ...[...new Set(appAssets)].map(u => './' + u), ...fonts];
const swPath = path.join(ROOT, 'sw.js');
const sw = fs.readFileSync(swPath, 'utf8');
const listJs = '[\n' + precache.map(u => `  '${u}'`).join(',\n') + '\n]';
// index.html entre dans l'empreinte : son pré-cache suit les changements de données d'un niveau (les ?v= de level-bundles)
const cacheId = crypto.createHash('sha1').update(precache.join('|') + indexHtml).digest('hex').slice(0, 10);
const newSw = sw
  .replace(/(\/\/ @precache-start\n)[\s\S]*?(\n\/\/ @precache-end)/, `$1const PRECACHE_URLS = ${listJs};$2`)
  .replace(/const CACHE_NAME = '[^']*';/, `const CACHE_NAME = 'etabli-des-maths-${cacheId}';`);
if (newSw !== sw) {
  outdated.push('sw.js');
  if (!CHECK_ONLY) fs.writeFileSync(swPath, newSw);
}

if (CHECK_ONLY) {
  if (outdated.length) {
    console.error(`✖ Versions à régénérer (node scripts/build_versions.js) : ${outdated.join(', ')}`);
    process.exit(1);
  }
  console.log('✔ Versions des ressources à jour.');
} else {
  console.log(outdated.length ? `✔ Mis à jour : ${outdated.join(', ')}` : '✔ Rien à mettre à jour.');
}
