import Image from "next/image";
import { comment, integrations } from "@/lib/content";
import SectionHeading from "../ui/SectionHeading";
import CoeurSequence from "./CoeurSequence";

// Bloc 2 : le cœur de Cockpit, le vocal et l'interopérabilité.
// Les 3 gestes et la transmission partagée, animés ensemble (CoeurSequence).
export default function CommentCaMarche() {
  return (
    <section id={comment.id} className="scroll-mt-24 bg-brand-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={comment.eyebrow} headline={comment.headline} highlight={comment.highlight} />

        <CoeurSequence />

        {/* Logiciels déjà connectés */}
        <div className="mt-14 flex flex-col items-center gap-5 rounded-3xl bg-white px-6 py-6 ring-1 ring-gray-900/5 lg:flex-row lg:gap-8">
          <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{comment.logosTitre}</p>
          <ul className="grid w-full flex-1 grid-cols-3 items-center gap-x-6 gap-y-4 sm:grid-cols-6">
            {integrations.logos.map((l) => (
              <li key={l.name} className="relative h-8">
                <Image src={l.src} alt={l.name} fill className="object-contain opacity-80 grayscale" sizes="120px" />
              </li>
            ))}
          </ul>
          <a href="#contact" className="shrink-0 text-sm font-semibold text-brand-700 hover:underline">
            {comment.note} →
          </a>
        </div>
      </div>
    </section>
  );
}
