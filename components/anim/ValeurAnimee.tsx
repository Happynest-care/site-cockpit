"use client";

import AnimatedCounter from "../ui/AnimatedCounter";

/**
 * Chiffre qui défile jusqu'à sa valeur à son arrivée à l'écran (« −15 % », « < 1 min », « 2 h »…).
 * La valeur exacte reste lisible par les lecteurs d'écran et les moteurs de recherche.
 */
export default function ValeurAnimee({ valeur }: { valeur: string }) {
  const m = valeur.match(/^(.*?)(\d+)(.*)$/);
  const n = m ? parseInt(m[2], 10) : 0;
  if (!m || n === 0) return <>{valeur}</>;
  return (
    <>
      <span className="sr-only">{valeur}</span>
      <AnimatedCounter aria-hidden value={n} prefix={m[1]} suffix={m[3]} duration={1400} />
    </>
  );
}
