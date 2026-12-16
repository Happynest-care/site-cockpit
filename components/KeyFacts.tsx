"use client";

import { keyFacts } from "@/lib/content";
import { chiffres, type Chiffre } from "@/data/chiffres";
import { aUneSource, publiable } from "@/lib/publiable";
import { Reveal } from "./ui/Reveal";
import AFournir from "./ui/AFournir";
import ValeurAnimee from "./anim/ValeurAnimee";

// Structure cliente associée au chiffre, quand elle est fournie (nom et photo réels)
function Structure({ c, dark = false }: { c: Chiffre; dark?: boolean }) {
  if (!c.structure) return null;
  return (
    <p className={`mt-3 flex items-center gap-2 text-xs font-semibold ${dark ? "text-white/75" : "text-gray-600"}`}>
      {c.structure.photo && (
        // eslint-disable-next-line @next/next/no-img-element -- photo réelle fournie par la structure cliente
        <img src={c.structure.photo} alt="" width={28} height={28} loading="lazy" className="h-7 w-7 rounded-full object-cover" />
      )}
      {c.structure.nom}
    </p>
  );
}

/**
 * Chiffres clés, lus depuis data/chiffres.ts. Un chiffre sans source est masqué
 * en production (« À FOURNIR » en développement).
 * - `headline={null}` : pas de titre (seulement le surtitre)
 * - `wrapper={false}` : la carte seule, sans section (pour l'intégrer à un autre bloc)
 */
export default function KeyFacts({
  eyebrow = keyFacts.eyebrow,
  headline = keyFacts.headline,
  highlight = keyFacts.highlight,
  wrapper = true,
}: {
  eyebrow?: string;
  headline?: string | null;
  highlight?: string;
  wrapper?: boolean;
}) {
  const visibles = chiffres.filter(publiable);
  if (visibles.length === 0) return null;
  const featured = visibles.find((c) => c.enAvant);
  const rest = visibles.filter((c) => c !== featured);

  const carte = (
    <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[#8DC63F] px-6 py-12 sm:px-12">
      <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/15 blur-2xl" />
      <Reveal className="relative">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-night/80">{eyebrow}</p>
        {headline && (
          <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight text-night sm:text-4xl">
            {headline} <span className="text-white">{highlight}</span>
          </h2>
        )}
      </Reveal>
      <div className={`relative mt-8 grid gap-3 ${featured ? "lg:grid-cols-[1.1fr_2fr]" : ""}`}>
        {featured && (
          <Reveal>
            <div className="flex h-full flex-col justify-center rounded-2xl bg-night p-7 text-white">
              <p className="font-display text-6xl font-extrabold text-[#a8d660] sm:text-7xl">
                <ValeurAnimee valeur={featured.valeur} />
              </p>
              <p className="mt-2 text-base text-white/80">{featured.libelle}</p>
              <Structure c={featured} dark />
              {!aUneSource(featured.source) && <AFournir quoi="source" className="mt-3 self-start" />}
            </div>
          </Reveal>
        )}
        <div className="grid gap-3 sm:grid-cols-3">
          {rest.map((c, i) => (
            <Reveal key={c.libelle} delay={(i + 1) * 0.08}>
              <div className="h-full rounded-2xl bg-white/90 p-6">
                <p className="font-display text-4xl font-extrabold text-night">
                  <ValeurAnimee valeur={c.valeur} />
                </p>
                <p className="mt-2 text-sm text-gray-700">{c.libelle}</p>
                <Structure c={c} />
                {!aUneSource(c.source) && <AFournir quoi="source" className="mt-3" />}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );

  return wrapper ? <section className="px-3 sm:px-4">{carte}</section> : carte;
}
