// ============================================================
// TÉMOIGNAGES — Bloc « Ils l'utilisent au quotidien ».
// Uniquement des témoignages réels, avec une photo portrait réelle.
// Le carrousel ne s'affiche qu'à partir de 3 témoignages `valide: true`.
// Aucun exemple fictif ici.
// ============================================================

export interface Temoignage {
  citation: string;
  nom: string;
  poste: string;
  structure: string;
  typeStructure: string;
  /** Chemin d'une photo portrait réelle dans /public */
  photo: string;
  /** Validé par la personne et par la structure pour publication */
  valide: boolean;
}

export const temoignages: Temoignage[] = [];

export const MIN_TEMOIGNAGES = 3;

export const temoignagesPublies = temoignages.filter((t) => t.valide);
export const afficherTemoignages = temoignagesPublies.length >= MIN_TEMOIGNAGES;
