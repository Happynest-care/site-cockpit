"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { modules } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon, { type IconName } from "./ui/Icon";
import { moduleMocks, Notif } from "./mocks/Mocks";
import Photo, { usePrechargerPhotos } from "./ui/Photo";
import type { ImageName } from "@/data/images";
import { useMouvementReduit } from "./anim/useMouvementReduit";

const TAILLES_PHOTO = "(min-width: 1024px) 384px, 100vw";

export default function ModuleTabs({
  only,
  eyebrow = modules.eyebrow,
  headline = modules.headline,
  highlight = modules.highlight,
  subheadline = modules.subheadline,
  showFor = true,
  photos,
  footnote,
  bg = "bg-brand-50/60",
  autoplay,
}: {
  only?: string[];
  eyebrow?: string;
  headline?: string;
  highlight?: string;
  subheadline?: string;
  showFor?: boolean;
  /** Photo à afficher à la place de la maquette, par clé d'onglet (accueil) */
  photos?: Partial<Record<string, ImageName>>;
  /** Ligne affichée sous les onglets */
  footnote?: string;
  /** Fond de la section */
  bg?: string;
  /** Défilement automatique des onglets jusqu'au premier clic : ms par onglet, ou ms par clé d'onglet */
  autoplay?: number | Partial<Record<string, number>>;
}) {
  const tabs = useMemo(() => (only ? only.map((k) => modules.tabs.find((t) => t.key === k)!).filter(Boolean) : modules.tabs), [only]);
  const [active, setActive] = useState(tabs[0].key);
  const tab = tabs.find((t) => t.key === active)!;
  const Mock = moduleMocks[tab.key];
  const photo = photos?.[tab.key];

  // Défilement automatique : seulement à l'écran, arrêté dès que le visiteur choisit un onglet
  const section = useRef<HTMLElement>(null);
  usePrechargerPhotos(section, tabs.map((x) => photos?.[x.key]), TAILLES_PHOTO);
  const visible = useInView(section, { amount: 0.4 });
  const reduit = useMouvementReduit();
  const [manuel, setManuel] = useState(false);
  const auto = !!autoplay && !manuel && !reduit;
  const dureeOnglet = typeof autoplay === "number" ? autoplay : (autoplay?.[active] ?? 7000);
  useEffect(() => {
    if (!auto || !visible) return;
    const t = setTimeout(() => {
      const i = tabs.findIndex((x) => x.key === active);
      setActive(tabs[(i + 1) % tabs.length].key);
    }, dureeOnglet);
    return () => clearTimeout(t);
  }, [auto, visible, active, dureeOnglet, tabs]);

  return (
    <section ref={section} id={modules.id} className={`scroll-mt-24 py-20 sm:py-24 ${bg}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={eyebrow} headline={headline} highlight={highlight} subheadline={subheadline} />

        <div role="tablist" className="mt-12 flex flex-wrap justify-center gap-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={t.key === active}
              onClick={() => {
                setManuel(true);
                setActive(t.key);
              }}
              className={`relative inline-flex items-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                t.key === active ? "text-brand-900" : "bg-white text-gray-600 ring-1 ring-gray-900/5 hover:text-gray-900"
              }`}
            >
              {t.key === active && (
                <motion.span layoutId={`module-pill-${only?.join("") ?? "all"}`} className="absolute inset-0 rounded-full bg-brand-100 ring-1 ring-brand-200" transition={{ type: "spring", duration: 0.45 }} />
              )}
              <Icon name={t.icon as IconName} className={`relative h-4 w-4 ${t.key === active ? "text-brand-700" : ""}`} />
              <span className="relative">{t.tab}</span>
              {/* Progression vers l'onglet suivant */}
              {auto && visible && t.key === active && (
                <span
                  key={active}
                  className="absolute inset-x-3 bottom-1 h-0.5 origin-left animate-progress rounded-full bg-brand-500"
                  style={{ animationDuration: `${dureeOnglet}ms` }}
                />
              )}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab.key}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className="mt-10 grid grid-cols-1 items-center gap-12 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-900/5 sm:p-10 lg:grid-cols-2"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{tab.eyebrow}</p>
                {showFor && tab.for !== "Tous secteurs" && (
                  <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold text-amber-700">{tab.for}</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">{tab.title}</h3>
              <p className="mt-4 leading-relaxed text-gray-500">{tab.description}</p>
              <ul className="mt-6 space-y-3">
                {tab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm font-medium text-gray-800">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50">
                      <Icon name="check" className="h-3 w-3 text-brand-600" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            {photo ? (
              // Photo + notification en débord, pour ne masquer aucun visage
              <div className="relative mx-auto w-full max-w-sm pb-8">
                <Photo name={photo} sizes={TAILLES_PHOTO} />
                <Notif className="-left-2 bottom-0 sm:-left-8" icon="chat" title="11 h 15 · Cockpit" sub="Des nouvelles de Jeanne" />
              </div>
            ) : (
              <div className="rounded-2xl bg-gradient-to-br from-brand-100/70 to-brand-50 px-6 py-10 sm:px-10">
                <Mock />
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {footnote && (
          <p className="mx-auto mt-6 max-w-4xl text-center text-sm text-gray-600">
            <Icon name="wrench" className="-mt-0.5 mr-2 inline h-4 w-4 text-brand-600" />
            {footnote}
          </p>
        )}
      </div>
    </section>
  );
}
