// ============================================================
// npm run images — Prépare les photos du site.
//
// 1. Déposez les originaux dans images-src/ (ignoré par git), nommés
//    comme dans data/images-catalogue.json : hero-quotidien.jpg, etc.
//    Formats acceptés : jpg, jpeg, png, webp.
// 2. Le script recadre au ratio du catalogue (recadrage centré sur la
//    zone d'intérêt, à vérifier à l'œil), produit deux WebP qualité 80
//    (800 et 1600 px de large) dans public/images/home/, vérifie le
//    poids maximum, et écrit data/images-dispo.json.
// 3. Depuis hero-quotidien, il produit aussi public/og-cockpit.jpg
//    (1200 × 630) pour l'og:image.
//
// Le script échoue (code 1) si un fichier dépasse son poids maximum.
// ============================================================

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const racine = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dossierSrc = path.join(racine, "images-src");
const dossierSortie = path.join(racine, "public", "images", "home");
const catalogue = JSON.parse(fs.readFileSync(path.join(racine, "data", "images-catalogue.json"), "utf8"));
const LARGEURS = [800, 1600];
const QUALITE = 80;
const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

fs.mkdirSync(dossierSortie, { recursive: true });

function trouverOriginal(nom) {
  if (!fs.existsSync(dossierSrc)) return null;
  for (const ext of EXTENSIONS) {
    const p = path.join(dossierSrc, nom + ext);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

const dispo = {};
const manquantes = [];
const tropLourdes = [];

for (const [nom, spec] of Object.entries(catalogue)) {
  const original = trouverOriginal(nom);
  if (!original) {
    manquantes.push(nom);
    continue;
  }
  const [rw, rh] = spec.ratio.split(":").map(Number);
  const meta = await sharp(original).metadata();
  const entree = {};
  for (const largeur of LARGEURS) {
    // Pas d'agrandissement : si l'original est plus petit, on garde sa largeur.
    const w = Math.min(largeur, meta.width ?? largeur);
    const h = Math.round((w * rh) / rw);
    const sortie = path.join(dossierSortie, `${nom}-${largeur}.webp`);
    await sharp(original)
      .rotate()
      .resize(w, h, { fit: "cover", position: sharp.strategy.attention })
      .webp({ quality: QUALITE })
      .toFile(sortie);
    const ko = fs.statSync(sortie).size / 1024;
    if (ko > spec.maxKo) tropLourdes.push(`${nom}-${largeur}.webp : ${ko.toFixed(0)} Ko (max ${spec.maxKo} Ko)`);
    entree[`w${largeur}`] = w;
    entree[`h${largeur}`] = h;
    console.log(`✓ ${nom}-${largeur}.webp  ${w}×${h}  ${ko.toFixed(0)} Ko`);
  }
  dispo[nom] = entree;

  if (nom === "hero-quotidien") {
    const og = path.join(racine, "public", "og-cockpit.jpg");
    await sharp(original)
      .rotate()
      .resize(1200, 630, { fit: "cover", position: sharp.strategy.attention })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(og);
    console.log(`✓ og-cockpit.jpg  1200×630  ${(fs.statSync(og).size / 1024).toFixed(0)} Ko`);
  }
}

fs.writeFileSync(path.join(racine, "data", "images-dispo.json"), JSON.stringify(dispo, null, 2) + "\n");

if (manquantes.length) {
  console.log(`\nPhotos manquantes (${manquantes.length}) — emplacement réservé affiché :`);
  for (const n of manquantes) console.log(`  · ${n}${catalogue[n].reelle ? " (photo réelle obligatoire)" : ""}`);
}
if (tropLourdes.length) {
  console.error(`\nPoids maximum dépassé :`);
  for (const t of tropLourdes) console.error(`  ✗ ${t}`);
  process.exit(1);
}
