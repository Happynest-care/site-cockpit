"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { pourquoi } from "@/lib/content";
import type { ImageName } from "@/data/images";
import SectionHeading from "../ui/SectionHeading";
import Icon, { type IconName } from "../ui/Icon";
import Photo from "../ui/Photo";
import ProofTimeline from "../ProofTimeline";

const enjeux = pourquoi.enjeux;

export default function Pourquoi() {
  const [active, setActive] = useState(0);
  const e = enjeux[active];

  return (
    <section id={pourquoi.id} className="scroll-mt-24 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={pourquoi.eyebrow}
          headline={pourquoi.headline}
          highlight={pourquoi.highlight}
          subheadline={pourquoi.subheadline}
        />

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-14">
          {/* Enjeux en accordéon : un seul ouvert à la fois */}
          <div className="space-y-3">
            {enjeux.map((x, i) => {
              const ouvert = i === active;
              return (
                <div
                  key={x.key}
                  className={`overflow-hidden rounded-2xl border transition-colors ${
                    ouvert ? "border-[#8DC63F] bg-white shadow-lg shadow-[#8DC63F]/10" : "border-gray-100 bg-white hover:border-gray-200"
                  }`}
                >
                  <h3>
                    <button
                      id={`enjeu-${x.key}`}
                      aria-expanded={ouvert}
                      aria-controls={`enjeu-panel-${x.key}`}
                      onClick={() => setActive(i)}
                      className="flex w-full items-center gap-4 px-5 py-4 text-left"
                    >
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                          ouvert ? "bg-[#8DC63F] text-night" : "bg-brand-50 text-brand-600"
                        }`}
                      >
                        <Icon name={x.icon as IconName} className="h-5 w-5" />
                      </span>
                      <span className="flex-1 font-display text-lg font-bold text-gray-900">{x.title}</span>
                      <Icon name="arrow" className={`h-4 w-4 text-gray-400 transition-transform ${ouvert ? "-rotate-90" : "rotate-90"}`} />
                    </button>
                  </h3>
                  <AnimatePresence initial={false}>
                    {ouvert && (
                      <motion.div
                        id={`enjeu-panel-${x.key}`}
                        role="region"
                        aria-labelledby={`enjeu-${x.key}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 sm:pl-[4.75rem]">
                          <p className="leading-relaxed text-gray-600">{x.text}</p>
                          {/* Sur mobile, la photo de l'enjeu s'affiche dans le panneau */}
                          <div className="mx-auto mt-5 max-w-[16rem] lg:hidden">
                            <Photo name={x.photo as ImageName} sizes="256px" rounded="rounded-2xl" />
                          </div>
                          {"frise" in x && x.frise && (
                            <div className="mt-5">
                              <ProofTimeline compact />
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Photo de l'enjeu sélectionné (ordinateur) */}
          <div className="relative hidden lg:sticky lg:top-28 lg:block">
            <AnimatePresence mode="wait">
              <motion.div
                key={e.key}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
              >
                <Photo name={e.photo as ImageName} sizes="(min-width: 1024px) 400px, 100vw" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
