import { comment } from "@/lib/content";
import type { ImageName } from "@/data/images";
import SectionHeading from "../ui/SectionHeading";
import Photo from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import Traceability from "../Traceability";

export default function CommentCaMarche() {
  return (
    <section id={comment.id} className="scroll-mt-24 bg-brand-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={comment.eyebrow}
          headline={comment.headline}
          highlight={comment.highlight}
          subheadline={comment.subheadline}
        />

        {/* 3 étapes illustrées : la photo au-dessus du texte, sur mobile comme sur ordinateur */}
        <ol className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
          {comment.steps.map((s, i) => (
            <li key={s.n}>
              <Reveal delay={i * 0.1} className="flex h-full flex-col">
                <Photo name={s.photo as ImageName} sizes="(min-width: 768px) 360px, 100vw" />
                <div className="mt-5 flex gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8DC63F] text-sm font-bold text-night">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-gray-900">{s.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{s.desc}</p>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        {/* Le fil de la personne, en version compacte */}
        <div className="mt-14">
          <Traceability compact />
        </div>
      </div>
    </section>
  );
}
