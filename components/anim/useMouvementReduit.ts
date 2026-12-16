"use client";

import { useSyncExternalStore } from "react";

const REQUETE = "(prefers-reduced-motion: reduce)";

function abonner(rappel: () => void) {
  const mq = window.matchMedia(REQUETE);
  mq.addEventListener("change", rappel);
  return () => mq.removeEventListener("change", rappel);
}

/**
 * « Mouvement réduit » demandé par le système, sans écart d'hydratation :
 * false au rendu serveur et à l'hydratation, la vraie valeur juste après.
 * (useReducedMotion de framer-motion lit le réglage dès le premier rendu client,
 * ce qui fait diverger le HTML serveur et le client.)
 */
export function useMouvementReduit() {
  return useSyncExternalStore(
    abonner,
    () => window.matchMedia(REQUETE).matches,
    () => false,
  );
}
