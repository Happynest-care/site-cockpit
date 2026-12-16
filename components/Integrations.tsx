"use client";

import Image from "next/image";
import { integrations } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import { Reveal } from "./ui/Reveal";

export default function Integrations() {
  return (
    <section className="bg-gray-50/70 py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={integrations.eyebrow}
          headline={integrations.headline}
          highlight={integrations.highlight}
          subheadline={integrations.subheadline}
        />
        <Reveal className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {integrations.logos.map((l) => (
            <div key={l.name} className="flex h-20 items-center justify-center rounded-2xl bg-white p-4 ring-1 ring-gray-900/5">
              <div className="relative h-10 w-full opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0">
                <Image src={l.src} alt={l.name} fill className="object-contain" sizes="140px" />
              </div>
            </div>
          ))}
        </Reveal>
        <Reveal className="mt-4 grid gap-3 sm:grid-cols-2">
          {integrations.channels.map((c) => (
            <div key={c.title} className="flex flex-wrap items-center gap-2 rounded-2xl bg-white px-5 py-4 ring-1 ring-gray-900/5">
              <span className="mr-2 text-sm font-bold text-gray-900">{c.title}</span>
              {c.items.map((i) => (
                <span key={i} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                  {i}
                </span>
              ))}
            </div>
          ))}
        </Reveal>
        <p className="mt-6 text-center text-sm text-gray-500">
          {integrations.note}{" "}
          <a href="/#contact" className="font-semibold text-brand-700 hover:underline">
            Contactez-nous →
          </a>
        </p>
      </div>
    </section>
  );
}
