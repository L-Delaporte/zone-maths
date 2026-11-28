#!/usr/bin/env node
/**
 * Génère les QR codes (SVG) imprimés sur les fiches, devoirs et rituels projetés :
 *   assets/qr/site.svg        → page d'accueil (src=qr : fiches, DS, rituels projetés)
 *   assets/qr/<ID>.svg        → entraînement direct sur le chapitre ID (src=qr)
 *   assets/qr/affiche.svg     → page d'accueil, QR de l'affiche A4 du kit enseignant (src=affiche)
 *   assets/qr/niveau-<N>.svg  → accueil d'un niveau (6eme … tale), QR par niveau du kit (src=affiche)
 * Le paramètre src permet de mesurer ces visites dans GoatCounter (liste des sources :
 * commentaire GoatCounter en fin d'index.html et FAQ de enseignants.html).
 *
 * Usage : node scripts/build_qr_codes.js
 * À relancer après l'ajout de chapitres (idempotent : ne réécrit que ce qui change).
 *
 * Nécessite le paquet npm `qrcode` (version fixée dans scripts/package.json), outil de construction jamais
 * publié. Il est cherché dans scripts/node_modules, puis dans le dossier désigné par la variable
 * ETABLI_TOOLS, puis dans %LOCALAPPDATA%/etabli-des-maths-tools (Google Drive refuse l'installation npm
 * dans le dossier du site) : `cd %LOCALAPPDATA%\etabli-des-maths-tools` puis `npm install` avec une copie de
 * scripts/package.json.
 */
const fs = require('fs');
const path = require('path');
const { loadSiteData } = require('./tests/load_site.js');

function loadQrcode() {
  const dirs = [path.join(__dirname, 'node_modules'), process.env.ETABLI_TOOLS && path.join(process.env.ETABLI_TOOLS, 'node_modules'),
    process.env.LOCALAPPDATA && path.join(process.env.LOCALAPPDATA, 'etabli-des-maths-tools', 'node_modules')].filter(Boolean);
  for (const d of dirs) if (fs.existsSync(path.join(d, 'qrcode'))) return require(path.join(d, 'qrcode'));
  console.error('✖ Paquet npm « qrcode » introuvable : voir l’en-tête de scripts/build_qr_codes.js');
  process.exit(1);
}
const QRCode = loadQrcode();

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'qr');
const BASE = 'https://etabli-des-maths.fr/';

const chapters = loadSiteData().win.MATHS_CHAPTERS || [];

fs.mkdirSync(OUT, { recursive: true });
const POSTER_LEVELS = ['6eme', '5eme', '4eme', '3eme', '2nde', '1ere', 'tale'];
const targets = [
  ['site', `${BASE}?src=qr`],
  ['affiche', `${BASE}?src=affiche`],
  ...POSTER_LEVELS.map(l => [`niveau-${l}`, `${BASE}?niveau=${l}&src=affiche`]),
  ...chapters.map(c => [c.id, `${BASE}?chapitre=${encodeURIComponent(c.id)}&src=qr`])
];

(async () => {
  let written = 0;
  for (const [id, url] of targets) {
    const svg = await QRCode.toString(url, { type: 'svg', errorCorrectionLevel: 'M', margin: 1, color: { dark: '#000000', light: '#ffffff' } })
      // Taille physique, comme les anciens fichiers : le QR téléchargé par un enseignant s'imprime à 3,7 cm
      .then((t) => t.replace('<svg ', '<svg width="3.7cm" height="3.7cm" '));
    const file = path.join(OUT, `${id}.svg`);
    if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== svg) {
      fs.writeFileSync(file, svg);
      written++;
    }
  }
  console.log(`✔ QR codes : ${targets.length} (${written} écrits) dans assets/qr/`);
})();
