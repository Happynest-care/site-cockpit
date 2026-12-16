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
        <div className="mt-14 rounded-3xl bg-white px-6 py-7 ring-1 ring-gray-900/5 sm:px-8">
          <div className="flex flex-col items-center gap-5 lg:flex-row lg:gap-10">
            <p className="shrink-0 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{comment.logosTitre}</p>
            <ul className="grid w-full flex-1 grid-cols-3 items-center gap-x-6 gap-y-5 sm:grid-cols-4 lg:grid-cols-7 lg:gap-x-8">
              {integrations.logos.map((l) => (
                <li key={l.name} className="relative h-8 lg:h-9">
                  <Image src={l.src} alt={l.name} fill className="object-contain opacity-80 grayscale" sizes="140px" />
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-6 text-center text-sm lg:text-right">
            <a href="#contact" className="font-semibold text-brand-700 hover:underline">
              {comment.note} →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
