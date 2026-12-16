// ============================================================
// CHIFFRES — Indicateurs affichés sur l'accueil (bloc Preuves)
// et sur les pages Solutions. Chaque chiffre doit avoir une `source`.
// Sans source, il est masqué en production (voir lib/publiable.ts).
// ============================================================

export interface Chiffre {
  valeur: string;
  libelle: string;
  /** Origine du chiffre. « À FOURNIR » tant qu'elle manque. */
  source: string;
  /** Mis en avant (grande carte). Un seul chiffre à la fois. */
  enAvant?: boolean;
  /** Structure cliente associée, quand elle est fournie (nom réel, photo réelle). */
  structure?: { nom: string; photo?: string };
}

export const chiffres: Chiffre[] = [
  {
    valeur: "−15 %",
    libelle: "de turnover dans les équipes de nos structures clientes",
    source: "À FOURNIR",
    enAvant: true,
  },
  {
    valeur: "< 1 min",
    libelle: "par transmission vocale",
    source: "Fonctionnement du produit (SAHANEST)",
  },
  {
    valeur: "0",
    libelle: "application à installer pour les intervenants",
    source: "Fonctionnement du produit (SAHANEST)",
  },
  {
    valeur: "2 h",
    libelle: "pour rendre une structure opérationnelle",
    source: "Fonctionnement du produit (SAHANEST)",
  },
];
