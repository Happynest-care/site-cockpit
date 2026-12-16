"use client";

import { options } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon, { type IconName } from "./ui/Icon";
import { Reveal } from "./ui/Reveal";
import VoiceWaveform from "./ui/VoiceWaveform";

function BriefingMock() {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg shadow-gray-900/5">
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-[#8DC63F] p-3 text-white">
          <p className="text-[11px] font-bold">Dernier échange</p>
          <p className="text-[10px] text-white/80">Mer. 25 nov. · 10 h 40</p>
        </div>
        <div className="rounded-xl border border-gray-100 p-3">
          <p className="text-[11px] font-bold text-gray-800">48 dernières heures</p>
          <p className="text-[10px] text-gray-400">2 échanges</p>
        </div>
      </div>
      <p className="mt-3 text-[11px] leading-relaxed text-gray-600">
        Aucun point d’attention signalé. L’état général est bon et l’humeur positive. 1 chose restant à faire.
      </p>
      <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#8DC63F] px-3 py-2.5 text-white">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white">
          <Icon name="play" className="ml-0.5 h-3 w-3 fill-[#8DC63F] text-[#8DC63F]" />
        </span>
        <span className="flex-1 text-[11px] font-bold">Écouter le briefing</span>
        <VoiceWaveform bars={10} height={16} color="#ffffff" className="w-14" />
      </div>
    </div>
  );
}

function FieldPlanMock() {
  const tasks = ["Contacter la famille pour la clé de la chambre", "Informer le médecin traitant des douleurs", "Proposer des exercices doux pour le dos"];
  return (
    <div className="rounded-2xl bg-white p-4 shadow-lg shadow-gray-900/5">
      <p className="text-[11px] font-bold text-gray-800">Suivi · Plan d’action de votre responsable</p>
      <div className="mt-3 space-y-1.5">
        {tasks.map((t, i) => (
          <div key={t} className="flex items-center gap-2.5 rounded-lg border border-gray-100 px-2.5 py-2">
            <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded ${i === 0 ? "bg-[#8DC63F]" : "border border-gray-300"}`}>
              {i === 0 && <Icon name="check" className="h-3 w-3 text-white" />}
            </span>
            <span className="text-[11px] text-gray-700">{t}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl bg-[#8DC63F] py-2.5 text-center text-[11px] font-bold text-white">Continuer vers la transmission →</div>
    </div>
  );
}

export default function Options() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={options.eyebrow} headline={options.headline} highlight={options.highlight} />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {options.items.map((o, i) => (
            <Reveal key={o.title} delay={i * 0.1}>
              <div className="flex h-full flex-col rounded-3xl bg-brand-50/70 p-7 sm:p-9">
                <span className="w-fit rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wider text-brand-700">{o.label}</span>
                <h3 className="mt-4 flex items-center gap-3 font-display text-2xl font-extrabold text-gray-900">
                  <Icon name={o.icon as IconName} className="h-6 w-6 text-brand-600" />
                  {o.title}
                </h3>
                <p className="mt-3 leading-relaxed text-gray-600">{o.desc}</p>
                <div className="mt-auto pt-8">{i === 0 ? <BriefingMock /> : <FieldPlanMock />}</div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
