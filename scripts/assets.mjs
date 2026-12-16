// Conversion des visuels extraits du PDF (dossier passé en argument) vers public/img en WebP.
import sharp from 'sharp';
import path from 'node:path';
const src = process.argv[2];
const out = 'public/img';
const map = {
  12: ['tunnel', 1000], 13: ['logo-uxr', 460], 14: ['shapes', 360], 31: ['asterisk', 900],
  49: ['ribbed', 900], 70: ['ico-terminal', 160], 71: ['ico-ide', 160], 72: ['ico-artefact', 160],
  73: ['logo-claude', 200], 74: ['logo-antigravity', 200], 75: ['logo-chatgpt', 200], 76: ['logo-gemini', 200],
  103: ['shot-artefact-1', 1100], 104: ['shot-artefact-2', 1100], 105: ['shot-ide', 1200], 106: ['shot-cli', 1200],
  120: ['logo-analytics', 200], 121: ['logo-react', 200], 122: ['logo-powerpoint', 200], 123: ['logo-excel', 200],
  124: ['logo-figma', 200], 126: ['logo-vscode', 200], 127: ['logo-google', 200],
  128: ['logo-wordpress', 200], 129: ['logo-vercel', 200], 130: ['logo-supabase', 200], 131: ['logo-resend', 200],
  132: ['logo-github', 200], 133: ['logo-sheets', 200], 134: ['logo-notion', 200], 135: ['logo-gbp', 200],
  189: ['coil', 1000], 220: ['models-illu', 900], 224: ['models-menu', 916],
  240: ['column-white', 700], 272: ['column-lilac', 700],
  249: ['tree-1', 974], 250: ['tree-2', 1118], 251: ['tree-3', 1200], 252: ['tree-4', 1200], 253: ['tree-5', 1200],
  256: ['folder', 160], 273: ['skills-site', 1400], 283: ['skill-wireframe', 800], 290: ['skill-ds', 800],
  297: ['skill-generaliste', 800], 304: ['skill-uxui', 800], 311: ['half-circles', 360], 328: ['ico-voice', 200], 329: ['ico-eye', 200],
};
for (const [id, [name, w]] of Object.entries(map)) {
  await sharp(path.join(src, `${id}.png`)).resize({ width: w, withoutEnlargement: true }).webp({ quality: 82, alphaQuality: 90 }).toFile(`${out}/${name}.webp`);
}
// Icône "IA" (moitié gauche de l'image 192)
await sharp(path.join(src, '192.png')).extract({ left: 0, top: 0, width: 260, height: 280 }).resize({ width: 160 }).webp({ quality: 85 }).toFile(`${out}/ico-ia.webp`);
console.log('ok', Object.keys(map).length + 1);
