// ============================================================
// CLIENTS — Logos du bandeau « Ils font confiance à Cockpit ».
// Chaque logo doit avoir une `source` (ex. « Accord de X, mars 2026 »).
// Sans source, le logo est masqué en production (voir lib/publiable.ts).
// ============================================================

export interface Client {
  nom: string;
  /** Chemin du logo dans /public */
  logo: string;
  /** D'où vient l'autorisation d'afficher ce logo. « À FOURNIR » tant qu'elle manque. */
  source: string;
}

export const clients: Client[] = [
  { nom: "Junior Senior", logo: "/logos/junior-senior.png", source: "À FOURNIR" },
  { nom: "Senior Compagnie", logo: "/logos/images.png", source: "À FOURNIR" },
  { nom: "Vitalliance", logo: "/logos/1741727961626.jpeg", source: "À FOURNIR" },
  { nom: "ProSeniors", logo: "/logos/Logo-Entreprise-ProSeniors-fond-clair.png", source: "À FOURNIR" },
];
