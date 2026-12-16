// ============================================================
// IMAGES — Catalogue des photos du site.
// - images-catalogue.json : nom, ratio, texte alternatif (français),
//   poids maximum en Ko, `reelle: true` = photo réelle obligatoire
//   (aucune image générée). Fichier à éditer à la main.
// - images-dispo.json : écrit par `npm run images` (scripts/images.mjs),
//   dimensions des fichiers WebP produits. Ne pas éditer.
// Tant qu'un fichier manque, <Photo> affiche un emplacement réservé
// portant son nom.
// ============================================================

import catalogue from "./images-catalogue.json";
import dispo from "./images-dispo.json";

export type Ratio = "3:2" | "4:3" | "4:5" | "1:1";

export interface ImageSpec {
  ratio: Ratio;
  alt: string;
  maxKo: number;
  reelle?: boolean;
}

export type ImageName = keyof typeof catalogue;

export const images = catalogue as Record<ImageName, ImageSpec>;

export interface ImageDispo {
  w800: number;
  h800: number;
  w1600: number;
  h1600: number;
}

export const imagesDispo = dispo as Partial<Record<ImageName, ImageDispo>>;

export const DOSSIER_IMAGES = "/images/home";

export function ratioCss(r: Ratio): string {
  return r.replace(":", " / ");
}
