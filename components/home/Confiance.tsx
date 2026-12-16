import Image from "next/image";
import { confiance, integrations } from "@/lib/content";
import Icon from "../ui/Icon";

function Colonne({
  icon,
  title,
  children,
  className = "",
}: {
  icon: "shield" | "grid" | "calendar";
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col rounded-3xl bg-white p-6 ring-1 ring-gray-900/5 sm:p-7 ${className}`}>
      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8DC63F]">
        <Icon name={icon} className="h-5 w-5 text-night" />
      </span>
      <h3 className="mt-4 font-display text-xl font-extrabold leading-tight text-gray-900">{title}</h3>
      <div className="mt-4 flex-1">{children}</div>
    </div>
  );
}

export default function Confiance() {
  const d = confiance.donnees;
  const o = confiance.outils;
  const p = confiance.deploiement;
  return (
    <section id={confiance.id} className="scroll-mt-24 bg-brand-50/60 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        <Colonne icon="shield" title={d.title}>
          <ul className="space-y-2.5">
            {d.items.map((it) => (
              <li key={it} className="flex items-start gap-2.5 text-sm text-gray-700">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                {it}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center gap-4">
            {[
              { src: "/logos/logo-hds.png", alt: "Hébergeur de Données de Santé" },
              { src: "/logos/logo-rgpd.png", alt: "RGPD" },
            ].map((l) => (
              <div key={l.src} className="relative h-10 w-16">
                <Image src={l.src} alt={l.alt} fill className="object-contain" sizes="64px" />
              </div>
            ))}
          </div>
        </Colonne>

        <Colonne icon="grid" title={o.title}>
          <ul className="grid grid-cols-3 gap-2">
            {integrations.logos.map((l) => (
              <li key={l.name} className="flex h-14 items-center justify-center rounded-xl bg-gray-50 p-2.5">
                <div className="relative h-7 w-full opacity-80 grayscale">
                  <Image src={l.src} alt={l.name} fill className="object-contain" sizes="90px" />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-gray-700">
            {o.note}{" "}
            <a href="#contact" className="whitespace-nowrap font-semibold text-brand-700 hover:underline">
              Contactez-nous →
            </a>
          </p>
        </Colonne>

        <Colonne icon="calendar" title={p.title} className="md:col-span-2 lg:col-span-1">
          <p className="text-sm text-gray-700">{p.intro}</p>
          <ol className="mt-4 space-y-3">
            {p.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {i + 1}
                </span>
                {s}
              </li>
            ))}
          </ol>
          <p className="mt-5 inline-block rounded-full bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-800">{p.note}</p>
        </Colonne>
      </div>
    </section>
  );
}
