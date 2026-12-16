import Image from "next/image";
import { comment, integrations } from "@/lib/content";
import SectionHeading from "../ui/SectionHeading";
import Icon, { type IconName } from "../ui/Icon";
import VoiceWaveform from "../ui/VoiceWaveform";
import { Reveal } from "../ui/Reveal";

// Bloc 2 : du message vocal au logiciel métier.
// À gauche les 3 gestes, à droite ce qui arrive dans le logiciel de la structure.
function Maquette() {
  const m = comment.maquette;
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      {/* Le message vocal */}
      <div className="relative z-10 mx-6 flex items-center gap-4 rounded-2xl bg-night p-4 text-white shadow-xl sm:mx-10">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]">
          <Icon name="mic" className="h-5 w-5 text-night" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold">
            {m.vocal.qui} · {m.vocal.ou}
          </p>
          <VoiceWaveform bars={26} height={22} className="mt-1 justify-start" />
        </div>
        <span className="text-xs font-semibold text-white/70">{m.vocal.duree}</span>
      </div>

      {/* Flèche Cockpit */}
      <div className="relative z-10 mx-auto -my-1 flex w-fit items-center gap-2 rounded-full bg-[#8DC63F] px-4 py-1.5 text-xs font-bold text-night shadow-md">
        <Icon name="sparkles" className="h-3.5 w-3.5" />
        Cockpit rédige et envoie
      </div>

      {/* Le logiciel métier à l'arrivée */}
      <div className="-mt-3 overflow-hidden rounded-2xl bg-white shadow-2xl shadow-gray-900/10 ring-1 ring-gray-900/5">
        <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-4 py-3 pt-6">
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-gray-300" />
          <span className="ml-3 text-xs font-bold text-gray-600">{m.logiciel}</span>
        </div>
        <div className="p-5">
          <p className="text-xs font-semibold text-gray-500">Dossier · {m.personne}</p>
          <div className="mt-3 rounded-xl border border-brand-100 bg-brand-50/60 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-gray-900">{m.ligne.who}</p>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#8DC63F] px-2.5 py-0.5 text-[11px] font-bold text-night">
                <Icon name="check" className="h-3 w-3" />
                {m.ligne.badge}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-gray-700">{m.ligne.text}</p>
            <p className="mt-2 text-[11px] text-gray-500">{m.ligne.when}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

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

          <Maquette />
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
