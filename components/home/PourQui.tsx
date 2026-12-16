"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { pourQui } from "@/lib/content";
import type { ImageName } from "@/data/images";
import SectionHeading from "../ui/SectionHeading";
import Icon, { type IconName } from "../ui/Icon";
import Photo from "../ui/Photo";
import DemoButton from "../ui/DemoButton";
import { VoiceNoteCard } from "../mocks/Mocks";

const tabs = pourQui.tabs;

export default function PourQui() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const t = tabs[active];

  // L'onglet suit l'ancre #pour-qui-… :
  // - au chargement de la page ;
  // - à chaque changement d'ancre (puces du haut de page, liens <a>) ;
  // - à chaque clic sur un lien vers une de ces ancres, car les <Link> de Next (menu, pied de page)
  //   changent l'URL par history.pushState, qui ne déclenche pas « hashchange ».
  useEffect(() => {
    const ouvrir = (hash: string) => {
      const i = tabs.findIndex((x) => x.id === hash.replace(/^#/, ""));
      if (i >= 0) setActive(i);
    };
    const sync = () => ouvrir(window.location.hash);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href*='#pour-qui-']") as HTMLAnchorElement | null;
      if (a && new URL(a.href).pathname === window.location.pathname) ouvrir(new URL(a.href).hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const choisir = useCallback((i: number, focus = false) => {
    setActive(i);
    // Met l'ancre à jour sans défiler, pour qu'un nouveau clic sur une puce rouvre bien son onglet
    window.history.replaceState(null, "", `#${tabs[i].id}`);
    if (focus) tabRefs.current[i]?.focus();
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = tabs.length;
    if (e.key === "ArrowRight") choisir((active + 1) % n, true);
    else if (e.key === "ArrowLeft") choisir((active - 1 + n) % n, true);
    else if (e.key === "Home") choisir(0, true);
    else if (e.key === "End") choisir(n - 1, true);
    else return;
    e.preventDefault();
  };

  return (
    <section id={pourQui.id} className="scroll-mt-24 bg-brand-50/60 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={pourQui.eyebrow}
          headline={pourQui.headline}
          highlight={pourQui.highlight}
          subheadline={pourQui.subheadline}
        />

        {/* Ancres des onglets, toujours présentes pour que le navigateur puisse y défiler */}
        <div className="relative">
          {tabs.map((x) => (
            <span key={x.id} id={x.id} className="absolute -top-28" aria-hidden="true" />
          ))}
        </div>

        <div
          role="tablist"
          aria-label="Types de structures"
          onKeyDown={onKeyDown}
          className="mt-10 grid grid-cols-2 gap-2 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-gray-900/5 lg:grid-cols-4"
        >
          {tabs.map((x, i) => (
            <button
              key={x.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              id={`tab-${x.id}`}
              role="tab"
              aria-selected={i === active}
              aria-controls={`panel-${x.id}`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => choisir(i)}
              className={`relative flex items-center gap-3 rounded-xl px-3 py-3 text-left transition-colors sm:px-4 ${
                i === active ? "text-white" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              {i === active && (
                <motion.span layoutId="pourqui-pill" className="absolute inset-0 rounded-xl bg-night" transition={{ type: "spring", duration: 0.45 }} />
              )}
              <span
                className={`relative hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg sm:flex ${
                  i === active ? "bg-[#8DC63F] text-night" : "bg-brand-50 text-brand-600"
                }`}
              >
                <Icon name={x.icon as IconName} className="h-5 w-5" />
              </span>
              <span className="relative min-w-0">
                <span className="block text-sm font-bold leading-tight">{x.label}</span>
                <span className={`block text-[11px] leading-tight ${i === active ? "text-white/70" : "text-gray-500"}`}>{x.sub}</span>
              </span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={t.id}
            id={`panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${t.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="mt-6 grid grid-cols-1 items-center gap-10 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-900/5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:p-10"
          >
            {/* Photo + carte d'exemple (au-dessus du texte sur mobile) */}
            <div className="lg:order-2">
              <Photo name={t.photo as ImageName} sizes="(min-width: 1024px) 540px, 100vw" />
              <VoiceNoteCard
                className="relative mx-3 -mt-10 sm:mx-8"
                title={`Transmission vocale · ${t.card.author}`}
                meta={t.card.time}
                text={t.card.text}
                tags={[...t.card.tags]}
              />
            </div>

            <div className="lg:order-1">
              <h3 className="font-display text-2xl font-extrabold leading-tight text-gray-900 sm:text-3xl">{t.title}</h3>
              <p className="mt-4 leading-relaxed text-gray-600">{t.text}</p>
              <ul className="mt-6 space-y-3">
                {t.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-3 text-sm font-medium text-gray-800">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50">
                      <Icon name="check" className="h-3 w-3 text-brand-600" />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">Qui transmet</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {t.metiers.map((m) => (
                  <li key={m} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                    {m}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
                {t.cta ? (
                  <Link
                    href={t.cta.href}
                    className="group inline-flex items-center gap-2 rounded-full bg-night px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-night-50"
                  >
                    {t.cta.label}
                    <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <DemoButton variant="dark" withArrow>
                    Demander une démo
                  </DemoButton>
                )}
                {"secondary" in t && t.secondary && (
                  <Link href={t.secondary.href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-gray-700 hover:text-brand-700">
                    {t.secondary.label} <Icon name="arrow" className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
