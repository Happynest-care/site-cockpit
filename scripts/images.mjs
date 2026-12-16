// ============================================================
// npm run images — Prépare les photos du site.
//
// 1. Déposez les originaux dans images-src/ (ignoré par git), nommés
//    comme dans data/images-catalogue.json : pourqui-domicile.jpg, etc.
//    Formats acceptés : jpg, jpeg, png, webp.
// 2. Le script recadre au ratio du catalogue (recadrage centré sur la
//    zone d'intérêt, à vérifier à l'œil), produit deux WebP (800 et 1600 px de large)
//    dans public/images/home/ en qualité 80, abaissée par paliers jusqu'à 50
//    si besoin pour tenir le poids, vérifie le
//    poids maximum, et écrit data/images-dispo.json.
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
// Qualité WebP : 80 au départ, abaissée par paliers si le fichier dépasse son poids maximum
const QUALITES = [80, 72, 64, 56, 50];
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
    let ko = 0;
    let qualite = QUALITES[0];
    for (qualite of QUALITES) {
      await sharp(original)
        .rotate()
        .resize(w, h, { fit: "cover", position: sharp.strategy.attention })
        .webp({ quality: qualite })
        .toFile(sortie);
      ko = fs.statSync(sortie).size / 1024;
      if (ko <= spec.maxKo) break;
    }
    if (ko > spec.maxKo) tropLourdes.push(`${nom}-${largeur}.webp : ${ko.toFixed(0)} Ko (max ${spec.maxKo} Ko)`);
    entree[`w${largeur}`] = w;
    entree[`h${largeur}`] = h;
    console.log(`✓ ${nom}-${largeur}.webp  ${w}×${h}  ${ko.toFixed(0)} Ko  (qualité ${qualite})`);
  }
  dispo[nom] = entree;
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
