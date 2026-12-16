"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useMouvementReduit } from "./useMouvementReduit";

/**
 * Fait avancer une séquence d'étapes en boucle, seulement quand le bloc est à l'écran.
 * - `durees` : durée de chaque étape en ms (passer une constante définie hors du composant).
 * - Un clic (`choisir`) affiche l'étape demandée et suspend la boucle quelques secondes.
 * - Mouvement réduit (réglage du système) : la boucle s'arrête sur la dernière étape, tout est visible.
 */
export function useBoucle<T extends Element = HTMLDivElement>(durees: readonly number[], pauseApresClic = 12000) {
  const ref = useRef<T>(null);
  const visible = useInView(ref, { amount: 0.35 });
  const reduit = useMouvementReduit();
  const [phase, setPhase] = useState(0);
  // Change à chaque étape : sert de clé pour relancer les barres de progression
  const [tour, setTour] = useState(0);
  const [pauseJusqua, setPauseJusqua] = useState(0);

  useEffect(() => {
    if (!visible || reduit) return;
    const attente = Math.max(durees[phase], pauseJusqua - Date.now());
    const t = setTimeout(() => {
      setPhase((p) => (p + 1) % durees.length);
      setTour((x) => x + 1);
    }, attente);
    return () => clearTimeout(t);
  }, [visible, reduit, phase, pauseJusqua, durees]);

  const choisir = useCallback(
    (i: number) => {
      setPhase(i);
      setTour((x) => x + 1);
      setPauseJusqua(Date.now() + pauseApresClic);
    },
    [pauseApresClic],
  );

  return {
    ref,
    phase: reduit ? durees.length - 1 : phase,
    tour,
    choisir,
    visible,
    reduit,
    /** Durée de l'étape en cours, pour la barre de progression */
    duree: durees[phase],
  };
}
