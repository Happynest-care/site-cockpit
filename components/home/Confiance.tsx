"use client";

import Image from "next/image";
import { confiance } from "@/lib/content";
import { motion } from "framer-motion";
import Icon from "../ui/Icon";

// Les éléments se cochent l'un après l'autre à l'arrivée du bloc à l'écran
const coche = {
  cache: { scale: 0, opacity: 0 },
  vu: (i: number) => ({ scale: 1, opacity: 1, transition: { delay: 0.25 + i * 0.35, type: "spring" as const, stiffness: 400, damping: 18 } }),
};

function Colonne({
  icon,
  title,
  children,
  className = "",
}: {
  icon: "shield" | "calendar";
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
  const p = confiance.deploiement;
  return (
    <section id={confiance.id} className="scroll-mt-24 bg-brand-50/60 py-16 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
        <Colonne icon="shield" title={d.title}>
          <motion.ul initial="cache" whileInView="vu" viewport={{ once: true, amount: 0.6 }} className="space-y-2.5">
            {d.items.map((it, i) => (
              <li key={it} className="flex items-start gap-2.5 text-sm text-gray-700">
                <motion.span variants={coche} custom={i} className="mt-0.5 flex h-4 w-4 shrink-0">
                  <Icon name="check" className="h-4 w-4 text-brand-600" />
                </motion.span>
                {it}
              </li>
            ))}
          </motion.ul>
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

        <Colonne icon="calendar" title={p.title}>
          {/* Les 3 étapes se valident l'une après l'autre : la pastille passe au vert */}
          <motion.ol initial="cache" whileInView="vu" viewport={{ once: true, amount: 0.6 }} className="space-y-3">
            {p.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-sm text-gray-700">
                <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-bold text-brand-700">
                  {i + 1}
                  <motion.span
                    variants={{ cache: { scale: 0 }, vu: { scale: 1, transition: { delay: 0.4 + i * 0.6, type: "spring", stiffness: 300, damping: 18 } } }}
                    className="absolute inset-0 flex items-center justify-center rounded-full bg-[#8DC63F]"
                  >
                    <Icon name="check" className="h-3.5 w-3.5 text-night" />
                  </motion.span>
                </span>
                {s}
              </li>
            ))}
          </motion.ol>
        </Colonne>
      </div>
    </section>
  );
}
