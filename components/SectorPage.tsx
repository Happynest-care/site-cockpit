"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Sector } from "@/lib/sectors";
import Navbar from "./Navbar";
import TrustedBy from "./TrustedBy";
import Traceability from "./Traceability";
import ModuleTabs from "./ModuleTabs";
import Options from "./Options";
import Security from "./Security";
import Integrations from "./Integrations";
import Onboarding from "./Onboarding";
import Faq from "./Faq";
import FinalCTA from "./FinalCTA";
import Footer from "./Footer";
import { PhoneRecorder } from "./Hero";
import { TechMock, VigilanceMock, VoiceNoteCard, WindowFrame } from "./mocks/Mocks";
import ProofTimeline from "./ProofTimeline";
import KeyFacts from "./KeyFacts";
import SectionHeading from "./ui/SectionHeading";
import DemoButton from "./ui/DemoButton";
import Icon, { type IconName } from "./ui/Icon";
import { Reveal } from "./ui/Reveal";

// ─── Maquette « réconciliation HAS » (spécifique aide à domicile) ──
function HasMock() {
  const rows = [
    { src: "Transmission", event: "Vertiges signalés au lever", ch: "1", crit: "Accompagnement à la santé" },
    { src: "Appel", event: "La fille demande un point", ch: "1", crit: "Expression de l'entourage" },
    { src: "SMS", event: "L'infirmier décale son passage", ch: "2", crit: "Continuité du parcours" },
    { src: "Plan", event: "Plan d'action ouvert puis clos", ch: "3", crit: "Démarche qualité" },
  ];
  return (
    <WindowFrame title="Réconciliation HAS">
      <div className="divide-y divide-gray-100 p-2">
        {rows.map((r, i) => (
          <motion.div
            key={r.event}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.12 }}
            className="grid grid-cols-[1fr_auto] items-center gap-3 px-3 py-3"
          >
            <div>
              <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${i === 0 ? "bg-night text-[#a8d660]" : "bg-brand-50 text-brand-800"}`}>{r.src}</span>
              <p className="mt-1 text-sm font-semibold text-gray-800">{r.event}</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Chapitre {r.ch}</p>
              <p className="text-xs text-gray-500">{r.crit}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </WindowFrame>
  );
}

const focusMock: Record<Sector["key"], () => JSX.Element> = {
  saad: HasMock,
  ssiad: VigilanceMock,
  "lieux-de-vie": TechMock,
};
// Le module déjà présenté dans la section « focus » n'est pas répété dans les onglets.
const focusModule: Record<Sector["key"], string> = { saad: "", ssiad: "vigilance", "lieux-de-vie": "technique" };

export default function SectorPage({ sector: s }: { sector: Sector }) {
  const FocusMock = focusMock[s.key];
  const tabs = s.modules.filter((m) => m !== focusModule[s.key]);

  return (
    <main className="min-h-screen overflow-x-hidden bg-white">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pt-44">
        <div className="absolute inset-0 bg-hero-grid bg-grid [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="absolute right-0 top-20 h-[460px] w-[520px] rounded-full bg-brand-100/60 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <nav aria-label="Fil d'Ariane" className="flex items-center gap-1.5 text-xs text-gray-400">
              <Link href="/" className="hover:text-gray-700">Accueil</Link>
              <span>/</span>
              <Link href="/#solutions" className="hover:text-gray-700">Solutions</Link>
              <span>/</span>
              <span className="text-gray-600">{s.label}</span>
            </nav>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{s.hero.eyebrow}</p>
            <h1 className="mt-4 text-balance font-display text-[2.4rem] font-extrabold leading-[1.04] text-gray-900 sm:text-5xl lg:text-6xl">
              {s.hero.headline}
              <br />
              <span className="text-brand-600">{s.hero.highlight}</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-500">{s.hero.subheadline}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DemoButton withArrow className="px-7 py-3.5 text-base">Demander une démo</DemoButton>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-7 py-3.5 text-base font-semibold text-gray-700 hover:border-gray-300"
              >
                <Icon name="phone" className="h-4 w-4" /> Être rappelé
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-gray-500">
              {["Hébergement HDS", "Données en France", "Aucune app à installer"].map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <Icon name="check" className="h-4 w-4 text-brand-600" /> {b}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-sm"
          >
            <div className="absolute inset-0 -z-10 scale-110 rounded-[3rem] bg-gradient-to-tr from-[#8DC63F]/30 to-brand-100 blur-3xl" />
            <PhoneRecorder />
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-20 -left-6 w-80 max-w-[calc(100vw-2rem)] sm:-left-28"
            >
              <VoiceNoteCard title={`Transmission vocale · ${s.example.author}`} meta={s.example.role} text={s.example.text} tags={s.example.tags} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <TrustedBy />

      {/* ── Votre quotidien ── */}
      <section className="bg-brand-50/60 py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.pains.eyebrow} headline={s.pains.headline} />
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {s.pains.items.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
                <div className="flex h-full gap-4 rounded-2xl bg-white p-6 ring-1 ring-gray-900/5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8DC63F] text-sm font-bold text-night">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-display text-lg font-bold text-gray-900">{p.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-500">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 text-center font-display text-xl font-bold text-brand-700">{s.pains.conclusion}</Reveal>
        </div>
      </section>

      {/* ── Ce que Cockpit change ── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading eyebrow={s.benefits.eyebrow} headline={s.benefits.headline} />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.benefits.items.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-brand-50/70 p-6">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#8DC63F]">
                    <Icon name={b.icon as IconName} className="h-5 w-5 text-night" />
                  </span>
                  <p className="mt-5 font-display text-lg font-bold leading-snug text-gray-900">{b.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mx-auto mt-12 h-px max-w-6xl bg-gray-100" />
          <Reveal className="mt-8 text-center font-display text-xl font-bold text-brand-700">{s.benefits.conclusion}</Reveal>
        </div>
      </section>

      {/* ── Chacun parle (transmission vocale + intervenants) ── */}
      <section className="bg-brand-50/60 py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading align="left" eyebrow="TRANSMISSION VOCALE" headline="Chacun parle." highlight="Tout le monde sait." />
            <ol className="mt-8 space-y-5">
              {[
                ["Il scanne le QR code", "À l'entrée du domicile ou du logement. Aucune application à installer."],
                ["Il raconte à voix haute ce qu'il a vécu", "En moins d'une minute, comme à un collègue."],
                ["Cockpit rédige la transmission", "Il fait ressortir l'essentiel et la range dans le suivi de la personne."],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.08}>
                  <li className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-brand-700 ring-1 ring-brand-100">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{t}</p>
                      <p className="text-sm text-gray-500">{d}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal className="mt-10 space-y-4 border-t border-brand-100 pt-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{s.people.teamLabel}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.people.team.map((p) => (
                    <span key={p} className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-gray-800">{p}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-600">{s.people.externalLabel}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {s.people.external.map((p) => (
                    <span key={p} className="rounded-full bg-night px-3 py-1.5 text-sm font-semibold text-white">{p}</span>
                  ))}
                </div>
              </div>
              <p className="pt-2 font-semibold text-brand-700">{s.people.note}</p>
            </Reveal>
          </div>
          <Reveal direction="left" className="relative flex justify-center">
            <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 sm:flex">
              <div className="rounded-3xl bg-white p-5 shadow-xl shadow-gray-900/10">
                <Icon name="qr" className="h-20 w-20 text-night" strokeWidth={1.4} />
              </div>
              <p className="text-center text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">
                QR code
                <br />
                {s.key === "lieux-de-vie" ? "dans le logement" : "au domicile"}
              </p>
            </div>
            <div className="sm:ml-36">
              <PhoneRecorder />
            </div>
          </Reveal>
        </div>
      </section>

      <Traceability />

      {/* ── Focus secteur ── */}
      <section className="py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHeading align="left" eyebrow={s.focus.eyebrow} headline={s.focus.headline} highlight={s.focus.highlight} subheadline={s.focus.subheadline} />
            <div className="mt-8 space-y-4">
              {s.focus.items.map((it, i) => (
                <Reveal key={it.title} delay={i * 0.08}>
                  <div className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-700">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-semibold text-gray-900">{it.title}</p>
                      <p className="text-sm leading-relaxed text-gray-500">{it.desc}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal direction="left" className="rounded-3xl bg-gradient-to-br from-brand-100/70 to-brand-50 px-6 py-12 sm:px-12">
            <FocusMock />
          </Reveal>
        </div>
      </section>

      {/* ── Sous-publics (lieux de vie) ── */}
      {s.subAudiences && (
        <section className="pb-24">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            {s.subAudiences.map((a, i) => (
              <Reveal key={a.title} delay={i * 0.1}>
                <div className={`h-full rounded-3xl p-8 ${i === 0 ? "bg-night text-white" : "bg-brand-50/80 text-gray-900"}`}>
                  <p className={`text-xs font-bold uppercase tracking-[0.14em] ${i === 0 ? "text-[#a8d660]" : "text-brand-600"}`}>Pour les</p>
                  <h3 className="mt-2 font-display text-2xl font-extrabold">{a.title}</h3>
                  <p className={`mt-2 text-sm ${i === 0 ? "text-white/60" : "text-gray-500"}`}>{a.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {a.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-sm font-medium">
                        <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-[#8DC63F]" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <ModuleTabs only={tabs} eyebrow="LES MODULES" headline="Ce que Cockpit fait" highlight="de chaque information." subheadline="" showFor={false} />
      {s.showProof && <ProofTimeline />}
      <Options />
      <div className="pb-24">
        <KeyFacts />
      </div>
      {s.key === "saad" && <Integrations />}
      <Security />
      <Onboarding note={s.onboardingNote} />
      <Faq items={s.faq} />
      <FinalCTA headline={s.cta.headline} highlight={s.cta.highlight} />
      <Footer />
    </main>
  );
}
