// ============================================================
// PUBLIABLE.TS — Règle des contenus de preuve (logos, chiffres,
// témoignages) : tout élément vient d'un fichier de data/ avec
// un champ `source`. Sans source (vide ou « À FOURNIR »), il est
// masqué en production ; en développement il reste affiché, sans mention.
// ============================================================

export const A_FOURNIR = "À FOURNIR";

export const enProduction = process.env.NODE_ENV === "production";

/** La source est-elle renseignée ? */
export function aUneSource(source?: string | null): boolean {
  const s = source?.trim() ?? "";
  return s !== "" && s.toUpperCase() !== A_FOURNIR;
}

/** L'élément peut-il s'afficher ? Toujours en développement, seulement avec une source en production. */
export function publiable(item: { source?: string | null }): boolean {
  return !enProduction || aUneSource(item.source);
}
