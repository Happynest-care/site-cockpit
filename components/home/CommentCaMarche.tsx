import Image from "next/image";
import { comment, integrations } from "@/lib/content";
import SectionHeading from "../ui/SectionHeading";
import Icon, { type IconName } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { DuiMock } from "../mocks/Mocks";

// Bloc 2 : la transmission vocale ventilée dans le DUI.
// À gauche les 3 gestes, à droite le DUI à l'arrivée (DuiMock, partagé avec la page Lieux de vie).
export default function CommentCaMarche() {
  return (
    <section id={comment.id} className="scroll-mt-24 bg-brand-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={comment.eyebrow} headline={comment.headline} highlight={comment.highlight} />

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <ol className="space-y-6">
              {comment.steps.map((s, i) => (
                <li key={s.n}>
                  <Reveal delay={i * 0.1} className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#8DC63F] text-night">
                      <Icon name={s.icon as IconName} className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-extrabold text-gray-900">{s.title}</h3>
                      <p className="mt-1 text-gray-600">{s.desc}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>

            <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">Et partagé avec</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {comment.partage.map((p) => (
                <li key={p} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold text-gray-800 ring-1 ring-gray-900/5">
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <DuiMock />
        </div>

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
