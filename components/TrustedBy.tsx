"use client";

import Image from "next/image";
import { trustedBy } from "@/lib/content";
import { clients } from "@/data/clients";
import { publiable } from "@/lib/publiable";

export default function TrustedBy() {
  // En production, seuls les logos avec une source s'affichent (data/clients.ts)
  const visibles = clients.filter(publiable);
  if (visibles.length === 0) return null;
  const logos = [...visibles, ...visibles, ...visibles];

  return (
    <section className="border-y border-gray-100 bg-white py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="flex shrink-0 flex-col items-center gap-1.5 md:items-start">
          <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">{trustedBy.headline}</h2>
        </div>
        <div className="mask-fade-x relative w-full overflow-hidden">
          <div className="pause-on-hover flex w-max animate-marquee items-center gap-14">
            {logos.map((logo, i) => (
              <div
                key={`${logo.nom}-${i}`}
                className="relative h-11 w-32 shrink-0 opacity-60 grayscale transition hover:opacity-100 hover:grayscale-0"
                aria-hidden={i >= visibles.length}
              >
                <Image src={logo.logo} alt={i < visibles.length ? logo.nom : ""} fill className="object-contain" sizes="128px" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
