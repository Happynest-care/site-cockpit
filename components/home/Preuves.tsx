"use client";

import { useRef } from "react";
import Image from "next/image";
import { preuves } from "@/lib/content";
import { afficherTemoignages, temoignagesPublies } from "@/data/temoignages";
import SectionHeading from "../ui/SectionHeading";
import Icon from "../ui/Icon";
import KeyFacts from "../KeyFacts";

// Carrousel des témoignages : uniquement des témoignages réels et validés (data/temoignages.ts)
function Carrousel() {
  const piste = useRef<HTMLUListElement>(null);
  const defiler = (sens: 1 | -1) => piste.current?.scrollBy({ left: sens * piste.current.clientWidth * 0.85, behavior: "smooth" });

  return (
    <div className="relative mt-10">
      <ul
        ref={piste}
        aria-label="Témoignages"
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0"
      >
        {temoignagesPublies.map((t) => (
          <li key={t.nom} className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-0.5rem)] lg:w-[calc(33.333%-0.7rem)]">
            <figure className="flex h-full flex-col rounded-3xl bg-white p-6 ring-1 ring-gray-900/5">
              <blockquote className="flex-1 text-pretty leading-relaxed text-gray-700">« {t.citation} »</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Image src={t.photo} alt={`Portrait de ${t.nom}`} width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
                <span>
                  <span className="block font-display font-bold text-gray-900">{t.nom}</span>
                  <span className="block text-xs text-gray-600">
                    {t.poste} · {t.structure}
                  </span>
                  <span className="block text-xs text-brand-700">{t.typeStructure}</span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="mt-2 flex justify-end gap-2">
        <button onClick={() => defiler(-1)} aria-label="Témoignages précédents" className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-gray-900/10 hover:bg-brand-50">
          <Icon name="arrow" className="h-4 w-4 rotate-180" />
        </button>
        <button onClick={() => defiler(1)} aria-label="Témoignages suivants" className="flex h-10 w-10 items-center justify-center rounded-full bg-white ring-1 ring-gray-900/10 hover:bg-brand-50">
          <Icon name="arrow" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

export default function Preuves() {
  return (
    <section id={preuves.id} className="scroll-mt-24 bg-white pb-20 sm:pb-24">
      {afficherTemoignages ? (
        <>
          <div className="mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8">
            <SectionHeading eyebrow={preuves.eyebrow} headline={preuves.headline} />
            <Carrousel />
          </div>
          <div className="mt-10 px-3 sm:px-4">
            <KeyFacts wrapper={false} eyebrow="EN CHIFFRES" headline={null} />
          </div>
        </>
      ) : (
        // Sans témoignages validés : le surtitre et les chiffres seulement
        <div className="px-3 sm:px-4">
          <KeyFacts wrapper={false} eyebrow={preuves.eyebrow} headline={null} />
        </div>
      )}
    </section>
  );
}
