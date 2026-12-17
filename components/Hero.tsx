"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { hero } from "@/lib/content";
import { useBoucle } from "./anim/useBoucle";
import Dictee, { dureeDictee } from "./anim/Dictee";
import DemoButton from "./ui/DemoButton";
import Icon from "./ui/Icon";
import VoiceWaveform from "./ui/VoiceWaveform";
import { useMouvementReduit } from "./anim/useMouvementReduit";

/**
 * Vidéo du haut de page : muette, en boucle, lue seulement quand elle est visible.
 * Elle n'est téléchargée qu'une fois la page chargée (3,5 Mo) : l'image d'attente s'affiche tout de suite
 * et la vidéo ne ralentit ni le texte ni les photos.
 * Mouvement réduit demandé ou mode économie de données : elle reste sur son image d'attente.
 * En cadre : ratio 3:2 déclaré, aucun saut de mise en page. En fond : couvre toute la section.
 */
function VideoHero({ enFond = false }: { enFond?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduit = useMouvementReduit();
  const [charger, setCharger] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (reduit || conn?.saveData) return;
    let id: ReturnType<typeof setTimeout> | undefined;
    const lancer = () => {
      id = setTimeout(() => setCharger(true), 300);
    };
    if (document.readyState === "complete") lancer();
    else window.addEventListener("load", lancer, { once: true });
    return () => {
      window.removeEventListener("load", lancer);
      clearTimeout(id);
    };
  }, [reduit]);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true; // indispensable à la lecture automatique (attribut parfois absent du HTML serveur)
    if (reduit || !charger) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, [reduit, charger]);

  return (
    <video
      ref={ref}
      src={charger ? hero.video.src : undefined}
      poster={hero.video.poster}
      width={1080}
      height={720}
      autoPlay
      muted
      loop
      playsInline
      preload={charger ? "auto" : "none"}
      role="img"
      aria-label={hero.video.label}
      style={enFond ? undefined : { aspectRatio: "3 / 2" }}
      className={
        enFond
          ? "absolute inset-0 h-full w-full object-cover"
          : "h-auto w-full rounded-3xl bg-brand-50 object-cover shadow-2xl shadow-gray-900/15"
      }
    />
  );
}

function useTimer() {
  const [s, setS] = useState(12);
  useEffect(() => {
    const id = setInterval(() => setS((v) => (v >= 55 ? 8 : v + 1)), 1000);
    return () => clearInterval(id);
  }, []);
  return `00:${String(s).padStart(2, "0")}`;
}

export function PhoneRecorder({ person = "Marianne" }: { person?: string }) {
  const timer = useTimer();
  return (
    <div className="relative mx-auto w-[252px] rounded-[2.75rem] border-[9px] border-night bg-night p-1 shadow-2xl shadow-gray-900/30">
      <div className="absolute left-1/2 top-[9px] z-20 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-night" />
      <div className="overflow-hidden rounded-[2.1rem] bg-white">
        <div className="flex items-center justify-between px-5 pt-3 text-[11px] font-medium text-gray-700">
          <span>9:41</span>
          <span className="text-gray-400">●●● 95</span>
        </div>
        <div className="flex items-center gap-2 px-4 pb-3 pt-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8DC63F] text-[10px] font-bold text-white">EL</span>
          <div>
            <p className="text-xs font-semibold text-gray-800">Bonjour Emma 👋</p>
            <p className="text-[10px] text-gray-400">QR code · Logement 12</p>
          </div>
        </div>
        <div className="px-5 pb-5">
          <div className="rounded-xl bg-amber-50 p-3">
            <p className="text-[11px] font-semibold text-amber-700">💡 Pensez à mentionner</p>
            <p className="mt-1 text-[10px] text-amber-600/80">Ce que vous avez fait ensemble · Son moral · Les points d’attention</p>
          </div>
          <p className="mt-4 text-center text-[11px] text-gray-500">
            Racontez ce que vous avez vécu avec <span className="font-semibold text-gray-700">{person}</span>.
            <br />
            Cockpit rédige la transmission.
          </p>
          <div className="mt-4 flex flex-col items-center">
            <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-500">
              <span className="absolute inset-0 animate-pulse-ring rounded-full border-2 border-red-400" />
              <span className="h-5 w-5 rounded bg-white" />
            </div>
            <VoiceWaveform className="mt-4 w-full" height={34} />
            <p className="mt-2 flex items-center gap-1.5 text-[11px] font-medium text-gray-600">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
              Enregistrement… {timer}
            </p>
          </div>
          <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50 p-2.5 text-[10px] text-brand-800">
            <span className="font-semibold">🎧 Briefing</span> · Écoutez ce qui s’est passé lors des derniers échanges
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Carte du haut de page : la transmission se dicte, se rédige, puis se partage ───
// Étape 0 : dictée mot à mot ; 1 : transmission prête (étiquettes) ; 2 : partagée (pastille du haut mise en avant).
const v = hero.cards.voice;
const DUREES_HERO = [dureeDictee(v.texte) + 900, 2200, 3200] as const;

// cadre : autour de la vidéo encadrée · telephone : autour du téléphone · ligne : carte seule, dans le flux (mobile)
function CartesHero({ mode = "cadre" }: { mode?: "cadre" | "telephone" | "ligne" }) {
  const autourDuTelephone = mode === "telephone";
  const { ref, phase } = useBoucle<HTMLDivElement>(DUREES_HERO);
  const prete = phase >= 1;
  const partagee = phase === 2;
  return (
    <div ref={ref} aria-hidden="true">
      {mode !== "ligne" && (
      <motion.div
        animate={partagee ? { scale: [1, 1.08, 1] } : { scale: 1 }}
        transition={{ duration: 0.5 }}
        className={`absolute flex items-center ${autourDuTelephone ? "-right-4 top-28 sm:-right-16" : "-right-2 -top-5 sm:-right-6"} gap-2 rounded-2xl border bg-white px-3.5 py-2.5 shadow-xl shadow-gray-900/10 transition-colors duration-500 ${
          partagee ? "border-[#8DC63F]" : "border-gray-100"
        }`}
      >
        <span
          className={`flex h-6 w-6 items-center justify-center rounded-full transition-colors duration-500 ${partagee ? "bg-[#8DC63F]" : "bg-brand-50"}`}
        >
          <Icon name="check" className={`h-3.5 w-3.5 ${partagee ? "text-night" : "text-brand-600"}`} />
        </span>
        <span className={`text-xs font-semibold leading-tight text-gray-800 ${autourDuTelephone ? "max-w-[9.5rem]" : ""}`}>{hero.cards.shared}</span>
      </motion.div>
      )}

      <div className={`rounded-2xl ${
          mode === "ligne" ? "relative w-full" : autourDuTelephone ? "absolute -bottom-10 -left-3 w-[18.5rem] sm:-left-28" : "absolute -bottom-10 right-3 w-[18.5rem] sm:right-8"
        } border border-gray-100 bg-white p-3.5 shadow-xl shadow-gray-900/10`}>
        <div className="flex items-center gap-2.5">
          <span
            className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${prete ? "bg-[#8DC63F]" : "bg-red-500"}`}
          >
            {!prete && <span className="absolute inset-0 animate-ping rounded-full bg-red-500/40" />}
            <Icon name={prete ? "check" : "mic"} className="relative h-4 w-4 text-white" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-gray-900">{v.title}</p>
            <p className={`text-[10px] font-semibold ${prete ? "text-brand-700" : "text-red-600"}`}>{prete ? v.pret : v.enregistrement}</p>
          </div>
        </div>
        <p className="mt-2.5 text-[12.5px] leading-relaxed text-gray-600">
          <Dictee key={phase === 0 ? "dicte" : "plein"} texte={v.texte} etat={phase === 0 ? "dicte" : "plein"} motsCles={v.motsCles} />
        </p>
        {/* Même hauteur pour l'onde et les étiquettes : la carte ne saute pas */}
        <div className="mt-2 h-6">
          <AnimatePresence mode="wait" initial={false}>
            {prete ? (
              <motion.div key="tags" initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex gap-1.5">
                {v.tags.map((t, i) => (
                  <motion.span
                    key={t}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.15 + i * 0.15 }}
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold ${
                      t.startsWith("Vigilance") ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    {t}
                  </motion.span>
                ))}
              </motion.div>
            ) : (
              <motion.div key="onde" exit={{ opacity: 0 }}>
                <VoiceWaveform bars={30} height={22} className="justify-start" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

// HDS · RGPD · Données en France
function Garanties({ sombre, className = "" }: { sombre: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-5 gap-y-1.5 text-xs font-medium ${sombre ? "text-white/75" : "text-gray-500"} ${className}`}>
      {hero.confiance.map((t) => (
        <li key={t} className="flex items-center gap-1.5">
          <Icon name="check" className="h-3.5 w-3.5 text-[#8DC63F]" />
          {t}
        </li>
      ))}
    </ul>
  );
}

// Texte du haut de page, sur fond clair ou sur la vidéo (fond sombre).
// mobileCompact : sous le grand écran, ni puces des lieux ni garanties (placées sous la carte).
function TexteHero({ sombre, mobileCompact = false }: { sombre: boolean; mobileCompact?: boolean }) {
  return (
    <div className="min-w-0">
      {/* Pas d'animation d'apparition sur le titre (meilleur LCP) */}
      <h1
        className={`text-balance font-display text-[2.3rem] font-extrabold min-[390px]:text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-[3.6rem] ${
          sombre ? "text-white" : "text-gray-900"
        }`}
      >
        {hero.headline}
        <br />
        <span className={sombre ? "text-[#8DC63F]" : "text-brand-600"}>{hero.highlight}</span>
      </h1>

      <p className={`mt-5 max-w-xl text-pretty text-[1.05rem] leading-relaxed sm:mt-6 sm:text-lg ${sombre ? "text-white/85" : "text-gray-600"}`}>{hero.subheadline}</p>

      <div className="mt-7 flex items-center gap-2 sm:mt-8 sm:gap-3">
        <DemoButton withArrow className="!px-4 sm:!px-7 sm:py-3.5 sm:text-base">
          {hero.cta.primary}
        </DemoButton>
        <a
          href="#contact"
          className={`inline-flex items-center justify-center gap-2 rounded-full border px-4 py-3 text-sm font-semibold transition-all sm:px-7 sm:py-3.5 sm:text-base ${
            sombre
              ? "border-white/30 bg-white/10 text-white backdrop-blur hover:bg-white/20"
              : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
          }`}
        >
          <Icon name="phone" className="hidden h-4 w-4 sm:block" />
          {hero.cta.secondary}
        </a>
      </div>

      <div className={mobileCompact ? "mt-20 hidden lg:block" : "mt-8 sm:mt-10"}>
        <p className="sr-only">{hero.structuresLabel}</p>
        <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
          {hero.structures.map((a) => (
            <li key={a.label} className="shrink-0">
              <a
                href={a.href}
                className={`group inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  sombre
                    ? "border-white/25 bg-white/10 text-white backdrop-blur hover:border-[#8DC63F] hover:bg-white/15"
                    : "border-gray-200 bg-white text-gray-700 hover:border-[#8DC63F] hover:text-brand-700"
                }`}
              >
                {a.label}
                <Icon
                  name="arrow"
                  className={`h-3.5 w-3.5 transition-all group-hover:translate-x-0.5 group-hover:text-[#8DC63F] ${sombre ? "text-white/50" : "text-gray-300"}`}
                />
              </a>
            </li>
          ))}
        </ul>
        <Garanties sombre={sombre} className="mt-6" />
      </div>
    </div>
  );
}

export default function Hero() {
  // Disposition « fond » : vidéo sur toute la largeur, téléphone par-dessus
  if (hero.disposition === "fond") {
    return (
      <section className="relative overflow-hidden bg-night pb-10 pt-28 sm:pb-16 sm:pt-32 lg:pb-32 lg:pt-36">
        <VideoHero enFond />
        {/* Voile : sombre à gauche pour lire le texte, plus léger à droite pour voir la scène */}
        <div className="absolute inset-0 bg-gradient-to-r from-night/90 via-night/65 to-night/25" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night/60 to-transparent" />

        <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:px-8">
          <TexteHero sombre mobileCompact />

          {/* Grand écran : le téléphone, la pastille « partagée » et la carte de dictée autour */}
          <div className="relative mx-auto hidden w-full max-w-[252px] pb-6 lg:block">
            <PhoneRecorder />
            <CartesHero mode="telephone" />
          </div>
          {/* Mobile et tablette : la carte de dictée seule, sous le texte */}
          <div className="-mt-8 w-full max-w-sm lg:hidden">
            <CartesHero mode="ligne" />
            <Garanties sombre className="mt-4" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden pb-24 pt-32 lg:pb-28 lg:pt-36">
      <div className="absolute inset-0 bg-hero-grid bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute -left-40 top-40 h-[400px] w-[400px] rounded-full bg-[#8DC63F]/10 blur-3xl" />
      <div className="absolute right-0 top-20 h-[460px] w-[520px] rounded-full bg-brand-100/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:gap-12 lg:px-8">
        <TexteHero sombre={false} />

        {/* Visuel : vidéo, deux cartes qui débordent sur les bords pour ne masquer aucun visage */}
        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          <div className="absolute inset-0 -z-10 scale-105 rounded-[3rem] bg-gradient-to-tr from-[#8DC63F]/25 to-brand-100 blur-3xl" />
          <VideoHero />
          <CartesHero />
        </div>
      </div>
    </section>
  );
}
