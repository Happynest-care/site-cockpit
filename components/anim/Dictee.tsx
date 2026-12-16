"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { useMouvementReduit } from "./useMouvementReduit";

const norme = (m: string) => m.toLowerCase().replace(/[.,;:!?«»"]/g, "");

/**
 * Texte « dicté » : les mots apparaissent un à un, comme une voix transcrite en direct.
 * Tous les mots sont dans la page dès le départ (seule leur opacité change) :
 * la hauteur ne bouge pas et les lecteurs d'écran lisent le texte entier.
 * - etat "vide" : rien d'affiché ; "dicte" : apparition mot à mot ; "plein" : tout affiché.
 * - motsCles : mots mis en valeur (sans ponctuation, en minuscules).
 * La dictée ne démarre que lorsque le texte est à l'écran.
 */
export default function Dictee({
  texte,
  etat = "dicte",
  motsCles = [],
  vitesse = 120,
  classeCle = "font-semibold text-brand-700",
  className = "",
}: {
  texte: string;
  etat?: "vide" | "dicte" | "plein";
  motsCles?: readonly string[];
  vitesse?: number;
  classeCle?: string;
  className?: string;
}) {
  const mots = useMemo(() => texte.split(" "), [texte]);
  const reduit = useMouvementReduit();
  const ref = useRef<HTMLSpanElement>(null);
  const vu = useInView(ref, { once: true, amount: 0.6 });
  const [n, setN] = useState(etat === "plein" ? mots.length : 0);

  useEffect(() => {
    if (etat === "vide") return setN(0);
    if (etat === "plein" || reduit) return setN(mots.length);
    setN(0);
    if (!vu) return;
    const id = setInterval(() => setN((v) => (v >= mots.length ? v : v + 1)), vitesse);
    return () => clearInterval(id);
  }, [etat, mots.length, vitesse, reduit, vu]);

  return (
    <span ref={ref} className={className}>
      {mots.map((m, i) => (
        <span
          key={i}
          className={`transition-opacity duration-300 ${i < n ? "opacity-100" : "opacity-0"} ${
            motsCles.includes(norme(m)) ? classeCle : ""
          }`}
        >
          {m}{" "}
        </span>
      ))}
    </span>
  );
}

/** Durée approximative d'une dictée, pour enchaîner la suite au bon moment */
export const dureeDictee = (texte: string, vitesse = 120) => texte.split(" ").length * vitesse;
