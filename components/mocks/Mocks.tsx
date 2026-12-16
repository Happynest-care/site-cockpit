"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Icon, { type IconName } from "../ui/Icon";
import VoiceWaveform from "../ui/VoiceWaveform";
import { comment, pilotage, reconciliation } from "@/lib/content";
import { useBoucle } from "../anim/useBoucle";
import Dictee, { dureeDictee } from "../anim/Dictee";

// Petites maquettes d'interface réutilisées sur l'accueil et les pages secteur.
// Elles reprennent les écrans des présentations commerciales.

export function WindowFrame({
  children,
  className = "",
  title,
}: {
  children: React.ReactNode;
  className?: string;
  title?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xl shadow-gray-900/[0.06] ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50/80 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        <span className="h-2.5 w-2.5 rounded-full bg-gray-200" />
        {title && <span className="ml-3 text-[11px] font-medium text-gray-400">{title}</span>}
      </div>
      {children}
    </div>
  );
}

function tagStyle(t: string) {
  const k = t.toLowerCase();
  if (k.startsWith("attention")) return "bg-red-50 text-red-700";
  if (k.startsWith("vigilance")) return "bg-amber-50 text-amber-700 ring-1 ring-amber-200";
  return "bg-brand-50 text-brand-700";
}

// Carte « Transmission vocale » avec lecteur et étiquettes
export function VoiceNoteCard({
  title,
  meta,
  text,
  tags = [],
  className = "",
  dictee = false,
}: {
  title: string;
  meta: string;
  text?: string;
  tags?: string[];
  className?: string;
  /** Le texte apparaît mot à mot, puis les étiquettes (ce que Cockpit en retient) */
  dictee?: boolean;
}) {
  const finDictee = dictee && text ? dureeDictee(text, 70) / 1000 : 0;
  return (
    <div className={`rounded-2xl border border-gray-100 bg-white p-4 shadow-xl shadow-gray-900/10 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]">
          <Icon name="play" className="ml-0.5 h-4 w-4 fill-white text-white" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug text-gray-900">{title}</p>
          <p className="truncate text-xs text-gray-500">{meta}</p>
        </div>
      </div>
      {text && (
        <p className="mt-3 rounded-xl bg-gray-50 p-3 text-[13px] leading-relaxed text-gray-600">
          {dictee ? <Dictee texte={text} vitesse={70} /> : text}
        </p>
      )}
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t, i) => (
            <motion.span
              key={t}
              initial={dictee ? { opacity: 0, scale: 0.85 } : false}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ delay: finDictee + 0.2 + i * 0.15 }}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tagStyle(t)}`}
            >
              {t}
            </motion.span>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Proches : fil « Des nouvelles de Marianne » ──────────────
export function FamilyMock() {
  const items = [
    { day: "VENDREDI · 11 h 15", who: "Sylviane · aide à domicile", lines: ["Repas pris avec appétit.", "Un moment de discussion agréable."], color: "bg-violet-50" },
    { day: "JEUDI · 17 h 08", who: "Karim · infirmier", lines: ["Pansement refait, la plaie cicatrise bien.", "Tension contrôlée : normale."], color: "bg-brand-50" },
    { day: "MERCREDI · 15 h 26", who: "Animation · Atelier mémoire", lines: ["Marianne a participé et a beaucoup ri."], color: "bg-amber-50" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md">
      <WindowFrame>
        <div className="p-5">
          <div className="flex items-center gap-3 rounded-xl bg-brand-50 p-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#8DC63F]">
              <Icon name="play" className="ml-0.5 h-3.5 w-3.5 fill-white text-white" />
            </span>
            <div className="flex-1">
              <p className="text-xs font-semibold text-brand-800">Écouter les dernières nouvelles</p>
              <p className="text-[11px] text-brand-700/70">Résumé audio des derniers jours</p>
            </div>
            <VoiceWaveform bars={12} height={18} className="w-16" />
          </div>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-wider text-[#8DC63F]">● En direct</p>
          <p className="font-display text-lg font-bold text-gray-900">
            Des nouvelles de <span className="text-brand-600">Marianne</span>
          </p>
          <div className="mt-3 space-y-2.5">
            {items.map((it) => (
              <div key={it.day} className={`rounded-xl ${it.color} p-3`}>
                <div className="flex items-center justify-between">
                  <p className="text-[10px] font-bold tracking-wider text-gray-500">{it.day}</p>
                  <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-gray-500 ring-1 ring-gray-200">+ Réagir</span>
                </div>
                <p className="mt-1 text-xs font-semibold text-gray-800">{it.who}</p>
                {it.lines.map((l) => (
                  <p key={l} className="text-xs text-gray-600">{l}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </WindowFrame>
      <Notif className="-bottom-10 -left-4 sm:-left-10" icon="chat" title="11 h 15 · Cockpit" sub="Des nouvelles de Marianne" />
    </div>
  );
}

// ─── Synthèse pour la direction ───────────────────────────────
function MiniBars({ values, strong }: { values: number[]; strong: number[] }) {
  return (
    <div className="mt-3 flex h-16 items-end gap-1.5">
      {values.map((h, i) => (
        <motion.span
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: i * 0.06 }}
          className={`flex-1 rounded-t ${strong.includes(i) ? "bg-[#8DC63F]" : "bg-[#8DC63F]/35"}`}
        />
      ))}
    </div>
  );
}

// Deux écrans en alternance : la newsletter de la direction, puis le tableau de bord.
const DUREES_PILOTAGE = [5200, 6800] as const;

function Courbe({ points, rejouer }: { points: readonly number[]; rejouer: number }) {
  const d = points.map((v, i) => `${i === 0 ? "M" : "L"}${(i * 100) / (points.length - 1)} ${32 - (v - 28) * 0.75}`).join(" ");
  // Révélée de gauche à droite (clip-path) : fiable avec un trait non déformé
  return (
    <motion.div
      key={rejouer}
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      animate={{ clipPath: "inset(0 0% 0 0)" }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      className="mt-1"
    >
      <svg viewBox="0 0 100 34" preserveAspectRatio="none" className="h-12 w-full overflow-visible">
        <path d={`${d} L100 34 L0 34 Z`} fill="#8DC63F" fillOpacity={0.15} />
        <path
          d={d}
          fill="none"
          stroke="#8DC63F"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </motion.div>
  );
}

export function SynthesisMock() {
  const { ref, phase, tour } = useBoucle<HTMLDivElement>(DUREES_PILOTAGE);
  const N = pilotage.newsletter;
  const T = pilotage.tableau;
  const ecran = (i: number) =>
    `[grid-area:1/1] transition-opacity duration-500 ${phase === i ? "opacity-100" : "pointer-events-none opacity-0"}`;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md pt-14" aria-hidden="true">
      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xl shadow-gray-900/[0.06]">
        {/* Les deux écrans */}
        <div className="flex gap-1 border-b border-gray-100 bg-gray-50/80 p-1.5">
          {pilotage.onglets.map((o, i) => (
            <span
              key={o}
              className={`flex-1 rounded-lg px-3 py-1.5 text-center text-[11px] font-semibold transition-colors duration-500 ${
                phase === i ? "bg-white text-gray-900 shadow-sm" : "text-gray-400"
              }`}
            >
              <Icon name={i === 0 ? "mail" : "chart"} className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />
              {o}
            </span>
          ))}
        </div>

        <div className="grid">
          {/* Écran 1 : la newsletter */}
          <div className={ecran(0)}>
            <div className="p-5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{N.frequence}</p>
              <p className="font-display text-base font-bold text-gray-900">{N.titre}</p>
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-brand-600">{N.pointsLabel}</p>
              <div className="mt-2 space-y-1.5">
                {N.points.map((t) => (
                  <div key={t} className="flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-[11px] font-semibold text-gray-800">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                    {t}
                  </div>
                ))}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-gray-100 p-3">
                  <p className="text-[10px] text-gray-500">{N.activite[0]}</p>
                  <MiniBars values={[40, 48, 44, 72, 92, 66]} strong={[3, 4, 5]} />
                </div>
                <div className="rounded-xl border border-gray-100 p-3">
                  <p className="text-[10px] text-gray-500">{N.activite[1]}</p>
                  <MiniBars values={[88, 70, 95, 42, 55, 48]} strong={[0, 2]} />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-semibold text-brand-800">
                <Icon name="doc" className="h-3.5 w-3.5" /> {N.pdf}
              </div>
            </div>
          </div>

          {/* Écran 2 : le tableau de bord */}
          <div className={ecran(1)}>
            <div className="p-5">
              <div className="flex items-center justify-between">
                <p className="font-display text-base font-bold text-gray-900">{T.titre}</p>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-gray-500">{T.exemple}</span>
              </div>

              {/* Synthèse personnalisée */}
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {T.synthese.filtres.map((f) => (
                  <span key={f} className="rounded-full border border-gray-200 px-2 py-0.5 text-[10px] font-medium text-gray-600">
                    {f}
                  </span>
                ))}
                <span className="ml-auto inline-flex items-center gap-1 rounded-full bg-night px-2.5 py-1 text-[10px] font-semibold text-white">
                  <Icon name="sparkles" className="h-3 w-3 text-[#8DC63F]" />
                  {T.synthese.label}
                </span>
              </div>

              {/* Mesures d'impact */}
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-brand-600">{T.impactLabel}</p>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {T.courbes.map((c) => (
                  <div key={c.nom} className="rounded-xl border border-gray-100 p-3">
                    <div className="flex items-baseline justify-between gap-1">
                      <p className="text-[11px] font-semibold text-gray-800">{c.nom}</p>
                      <p className="text-[9px] font-semibold text-brand-700">{c.tendance}</p>
                    </div>
                    <Courbe points={c.points} rejouer={phase === 1 ? tour : -1} />
                  </div>
                ))}
              </div>

              {/* Réconciliation HAS */}
              <p className="mt-4 text-[10px] font-bold uppercase tracking-wider text-brand-600">{T.hasLabel}</p>
              <div className="mt-2 space-y-2">
                {T.criteres.map((c, i) => (
                  <div key={c.nom}>
                    <div className="flex justify-between text-[10px] text-gray-600">
                      <span>{c.nom}</span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-gray-100">
                      <motion.div
                        key={phase === 1 ? tour : -1}
                        className="h-full rounded-full bg-[#8DC63F]"
                        initial={{ width: 0 }}
                        animate={{ width: phase === 1 ? `${c.part}%` : 0 }}
                        transition={{ duration: 0.9, delay: 0.5 + i * 0.15 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-[10px] text-gray-400">{T.hasNote}</p>
            </div>
          </div>
        </div>
      </div>
      <Notif className="-right-3 -top-4 sm:-right-8" icon="mail" title={N.notif.titre} sub={N.notif.sub} />
    </div>
  );
}

// ─── Points de vigilance ──────────────────────────────────────
export function VigilanceMock() {
  const rows = [
    { when: "Mar. 9 h 12", what: "Chute signalée", status: "Nouveau", cls: "bg-night text-white" },
    { when: "Mar. 9 h 14", what: "Responsable notifié", status: "En cours", cls: "bg-[#8DC63F] text-night" },
    { when: "Mar. 9 h 16", what: "Vu par la direction", status: "Vu", cls: "bg-brand-50 text-brand-700" },
    { when: "Jeu. 14 h 30", what: "Plan d'action clos", status: "Clos", cls: "bg-gray-100 text-gray-500" },
  ];
  return (
    <div className="mx-auto w-full max-w-md space-y-3">
      <VoiceNoteCard title="Transmission vocale · Mme Martin · 9 h 12" meta="« Mme Martin a fait une chute dans la cuisine, je reste avec elle. »" />
      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-xl shadow-gray-900/[0.06]">
        <div className="flex items-center justify-between">
          <p className="font-display text-base font-bold text-gray-900">Points de vigilance</p>
          <p className="text-xs text-gray-500">Cette semaine</p>
        </div>
        <div className="mt-2 divide-y divide-gray-100">
          {rows.map((r, i) => (
            <motion.div
              key={r.when}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 + i * 0.15 }}
              className="flex items-center gap-3 py-2.5"
            >
              <span className="w-20 shrink-0 text-xs font-bold text-gray-800">{r.when}</span>
              <span className="flex-1 text-xs text-gray-500">{r.what}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${r.cls}`}>{r.status}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Plans d'action ───────────────────────────────────────────
export function ActionPlanMock() {
  const rows = [
    { a: "Prévenir le médecin traitant", who: "Claire L. · Responsable", when: "mardi", done: true },
    { a: "Décaler l'heure du lever", who: "Planning", when: "mercredi", done: true },
    { a: "Rappeler la famille", who: "Claire L. · Responsable", when: "jeudi", done: false },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md space-y-3">
      <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-lg shadow-gray-900/5">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">01 · Les signaux</p>
        <div className="mt-2 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-gray-50 p-2.5">
            <span className="rounded-full bg-night px-2 py-0.5 text-[9px] font-semibold text-[#a8d660]">Transmission</span>
            <p className="mt-1.5 text-[11px] font-medium text-gray-700">« Vertiges au lever, repas pris en partie. »</p>
          </div>
          <div className="rounded-lg bg-gray-50 p-2.5">
            <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[9px] font-semibold text-brand-800">Appel</span>
            <p className="mt-1.5 text-[11px] font-medium text-gray-700">« Inquiète de la fatigue de sa mère. »</p>
          </div>
        </div>
        <div className="mt-2 flex items-center gap-2 rounded-lg bg-brand-50 px-2.5 py-2 text-[11px] font-semibold text-brand-800">
          <Icon name="sparkles" className="h-3.5 w-3.5" /> Risque détecté : chute
        </div>
      </div>
      <div className="rounded-2xl border-2 border-[#8DC63F] bg-white p-4 shadow-lg shadow-[#8DC63F]/10">
        <div className="flex items-center justify-between">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">02 · Validé par la responsable</p>
          <span className="text-[10px] font-semibold text-brand-700">2 / 3 actions</span>
        </div>
        <p className="mt-1 font-display text-sm font-bold text-gray-900">Prévenir le risque de chute de Mme Martin</p>
        <div className="mt-3 space-y-1.5">
          {rows.map((r) => (
            <div key={r.a} className="flex items-center gap-2.5 rounded-lg border border-gray-100 px-2.5 py-2">
              <span className={`flex h-4 w-4 items-center justify-center rounded ${r.done ? "bg-[#8DC63F]" : "border border-gray-300"}`}>
                {r.done && <Icon name="check" className="h-3 w-3 text-white" />}
              </span>
              <span className="flex-1 text-[11px] font-medium text-gray-800">{r.a}</span>
              <span className="hidden text-[10px] text-gray-400 sm:inline">{r.when}</span>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold ${r.done ? "bg-brand-50 text-brand-700" : "bg-amber-50 text-amber-700"}`}>
                {r.done ? "Fait" : "À faire"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Le vocal : carte partagée par les maquettes « cœur » et « DUI » ─────
// Étapes : 0 QR code scanné · 1 dictée · 2 la transmission part · 3 tout est en place.
export const DUREES_VOCAL = [3400, dureeDictee(comment.maquette.texte, 110) + 1200, 3200, 3400] as const;

// Motif de QR code (21 × 21) : trois repères d'angle et des modules fixes, pour l'illustration
const QR_MODULES = (() => {
  const n = 21;
  const cases: [number, number][] = [];
  const repere = (x: number, y: number) => x < 7 && y < 7 && (x === 0 || x === 6 || y === 0 || y === 6 || (x > 1 && x < 5 && y > 1 && y < 5));
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const dansRepere =
        (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (dansRepere) {
        if (repere(x, y) || repere(x - (n - 7), y) || repere(x, y - (n - 7))) cases.push([x, y]);
      } else if ((x * 7 + y * 13 + x * y) % 5 < 2) cases.push([x, y]);
    }
  return cases;
})();

function QrCode({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 21 21" className={className} shapeRendering="crispEdges">
      {QR_MODULES.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="#0F1A14" />
      ))}
    </svg>
  );
}

// Étape « Scanner » : le viseur du téléphone arrive sur le QR code du logement, le lit, puis le reconnaît.
function ScenarioScan() {
  const s = comment.maquette.scan;
  const [reconnu, setReconnu] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setReconnu(true), 1700);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="absolute inset-0 z-10 flex items-center gap-5 rounded-2xl bg-night px-5">
      <div className="relative shrink-0">
        {/* L'autocollant QR code sur la porte du logement */}
        <div className="rounded-lg bg-white p-1.5">
          <QrCode className="h-[4.5rem] w-[4.5rem]" />
        </div>
        <p className="mt-1 text-center text-[10px] font-semibold text-white/60">{comment.maquette.vocal.ou}</p>
        {/* Le viseur du téléphone */}
        <motion.div
          initial={{ opacity: 0, scale: 1.5, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="absolute -left-2 -top-2 h-[6.25rem] w-[6.25rem]"
        >
          {["left-0 top-0 border-l-[3px] border-t-[3px] rounded-tl-lg", "right-0 top-0 border-r-[3px] border-t-[3px] rounded-tr-lg", "bottom-0 left-0 border-b-[3px] border-l-[3px] rounded-bl-lg", "bottom-0 right-0 border-b-[3px] border-r-[3px] rounded-br-lg"].map((c) => (
            <span key={c} className={`absolute h-5 w-5 transition-colors duration-300 ${reconnu ? "border-[#8DC63F]" : "border-white"} ${c}`} />
          ))}
          {!reconnu && (
            <motion.span
              className="absolute inset-x-1.5 h-0.5 rounded-full bg-[#8DC63F] shadow-[0_0_8px_2px_rgba(141,198,63,0.7)]"
              initial={{ top: "12%" }}
              animate={{ top: ["12%", "82%", "12%"] }}
              transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.75 }}
            />
          )}
          {reconnu && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#8DC63F] text-night shadow"
            >
              <Icon name="check" className="h-3.5 w-3.5" />
            </motion.span>
          )}
        </motion.div>
      </div>

      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-sm font-bold">
          {reconnu ? (
            <>
              <Icon name="check" className="h-4 w-4 text-[#8DC63F]" />
              {s.reconnu}
            </>
          ) : (
            <>
              <Icon name="qr" className="h-4 w-4 text-white/70" />
              {s.enCours}
            </>
          )}
        </p>
        <motion.p
          initial={false}
          animate={{ opacity: reconnu ? 1 : 0 }}
          className="mt-0.5 text-[13px] text-white/80"
        >
          {s.personne}
        </motion.p>
        <p className="mt-2 text-xs text-white/50">{s.note}</p>
      </div>
    </div>
  );
}

function CarteVocale({ phase, pastille }: { phase: number; pastille: string }) {
  const m = comment.maquette;
  const part = phase >= 2;
  return (
    <>
      <div className="relative z-10 mx-4 rounded-2xl bg-night p-4 text-white shadow-xl sm:mx-10">
        {phase === 0 && <ScenarioScan />}
        <div className="flex items-center gap-4">
          <span
            className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${
              phase === 1 ? "bg-red-500" : "bg-[#8DC63F]"
            }`}
          >
            {phase === 0 && <span className="absolute inset-x-0 top-0 h-0.5 animate-scan bg-white/90" />}
            {phase === 1 && <span className="absolute inset-0 animate-ping rounded-full bg-red-500/50" />}
            <Icon name={phase === 0 ? "qr" : "mic"} className={`relative h-5 w-5 ${phase === 1 ? "text-white" : "text-night"}`} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">
              {m.vocal.qui} · {m.vocal.ou}
            </p>
            <div className="mt-1 h-[22px]">
              {phase === 1 ? (
                <VoiceWaveform bars={24} height={22} className="justify-start" />
              ) : (
                <p className="text-xs text-white/60">{phase === 0 ? "Aucune application, aucun compte" : "Transmission rédigée"}</p>
              )}
            </div>
          </div>
          <span className="text-xs font-semibold text-white/70">{phase === 0 ? "" : m.vocal.duree}</span>
        </div>
        <p className="mt-3 min-h-[3.6rem] text-[13px] leading-relaxed text-white/80">
          <Dictee
            key={phase === 1 ? "dicte" : phase === 0 ? "vide" : "plein"}
            texte={m.texte}
            etat={phase === 0 ? "vide" : phase === 1 ? "dicte" : "plein"}
            vitesse={110}
            motsCles={m.motsCles}
            classeCle="font-semibold text-[#a8d660]"
          />
        </p>
      </div>

      <motion.div
        animate={phase === 2 ? { scale: [1, 1.1, 1] } : { scale: 1 }}
        transition={{ duration: 0.6 }}
        className={`relative z-10 mx-auto -my-1 flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold shadow-md transition-colors duration-500 ${
          part ? "bg-[#8DC63F] text-night" : "bg-white text-gray-500"
        }`}
      >
        <Icon name="sparkles" className="h-3.5 w-3.5" />
        {pastille}
      </motion.div>
    </>
  );
}

// ─── Le cœur : la transmission partagée avec tous les acteurs et leurs logiciels ─────
// Accueil, bloc « Le cœur de Cockpit » (piloté par CoeurSequence).
export function InteropMock({ phase }: { phase: number }) {
  const m = comment.maquette;
  const part = phase >= 2;
  return (
    <div className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <CarteVocale phase={phase} pastille={m.pastilleCoeur} />
      <div className="-mt-3 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 pt-7 shadow-xl shadow-gray-900/[0.06] ring-1 ring-gray-900/5">
        {m.destinations.map((d, i) => (
          <div
            key={d.nom}
            className={`relative rounded-xl border p-3 transition-colors duration-500 ${part ? "border-brand-100 bg-brand-50/60" : "border-gray-100 bg-gray-50/60"}`}
            style={{ transitionDelay: part ? `${i * 350}ms` : "0ms" }}
          >
            <div className="flex items-center gap-2">
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
                  part ? "bg-[#8DC63F] text-night" : "bg-white text-gray-400 ring-1 ring-gray-900/5"
                }`}
                style={{ transitionDelay: part ? `${i * 350}ms` : "0ms" }}
              >
                <Icon name={d.icon as IconName} className="h-4 w-4" />
              </span>
              <p className="min-w-0 text-xs font-bold leading-tight text-gray-900">{d.nom}</p>
            </div>
            <motion.p
              initial={false}
              animate={part ? { opacity: 1, y: 0 } : { opacity: 0, y: 4 }}
              transition={{ duration: 0.35, delay: part ? 0.2 + i * 0.35 : 0 }}
              className="mt-2 flex items-center gap-1 text-[11px] font-semibold text-brand-800"
            >
              <Icon name="check" className="h-3 w-3" />
              {d.detail}
            </motion.p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Connexion au DUI : la transmission ventilée dans les observations ─────
// Module « Connexion au DUI » (accueil) et page Lieux de vie : boucle autonome, ou étape imposée.
export function DuiMock({ phase: phaseImposee }: { phase?: number } = {}) {
  const boucle = useBoucle<HTMLDivElement>(DUREES_VOCAL);
  const phase = phaseImposee ?? boucle.phase;
  const m = comment.maquette;
  const ventile = phase >= 2;
  return (
    <div ref={boucle.ref} className="relative mx-auto w-full max-w-lg" aria-hidden="true">
      <CarteVocale phase={phase} pastille={m.pastille} />

      {/* Le DUI : les observations attendent, puis se remplissent une à une */}
      <WindowFrame title={m.logiciel} className="-mt-3 pt-3">
        <div className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-gray-500">Dossier · {m.personne}</p>
            <span
              className={`inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-800 transition-opacity duration-500 ${
                phase === 3 ? "opacity-100" : "opacity-0"
              }`}
            >
              <Icon name="check" className="h-3 w-3" />
              {m.recu}
            </span>
          </div>
          <ul className="mt-3 space-y-2">
            {m.observations.map((o, i) => (
              <li
                key={o.type}
                className={`flex items-start gap-3 rounded-xl border p-3 transition-colors duration-500 ${
                  ventile ? "border-brand-100 bg-brand-50/50" : "border-gray-100 bg-gray-50/60"
                }`}
                style={{ transitionDelay: ventile ? `${i * 450}ms` : "0ms" }}
              >
                <span className="w-24 shrink-0 text-[11px] font-bold uppercase tracking-wide text-brand-800">{o.type}</span>
                <span className="relative min-h-[1.25rem] flex-1 text-sm leading-snug text-gray-800">
                  <span
                    className={`absolute left-0 top-1 h-3 w-3/4 rounded-full bg-gray-200 transition-opacity duration-300 ${ventile ? "opacity-0" : "opacity-100"}`}
                    style={{ transitionDelay: ventile ? `${i * 450}ms` : "0ms" }}
                  />
                  <motion.span
                    className="block"
                    initial={false}
                    animate={ventile ? { opacity: 1, x: 0 } : { opacity: 0, x: -14 }}
                    transition={{ duration: 0.45, delay: ventile ? 0.15 + i * 0.45 : 0 }}
                  >
                    {o.text}
                  </motion.span>
                </span>
              </li>
            ))}
          </ul>
          {/* Correspondance HAS : chaque observation rattachée au référentiel */}
          <p
            className={`mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-gray-600 transition-opacity duration-500 ${phase === 3 ? "opacity-100" : "opacity-0"}`}
          >
            <Icon name="shield" className="h-3.5 w-3.5 text-brand-600" />
            {m.has}
          </p>
        </div>
      </WindowFrame>
    </div>
  );
}

// ─── Réconciliation avec le DUI ───────────────────────────────
// Module « Connexion au DUI » : la dictée est reconnue phrase par phrase,
// et chaque phrase pointe la tâche prévue au plan d'accompagnement du DUI, avec son commentaire.
// Étapes : 0 phrase 1 dictée · 1 tâche 1 pointée · 2 phrase 2 dictée · 3 tâche 2 pointée · 4 réconcilié.
const R = reconciliation;
export const DUREES_RECONCILIATION = [
  dureeDictee(R.phrases[0], 100) + 500,
  1900,
  dureeDictee(R.phrases[1], 100) + 500,
  1900,
  3400,
] as const;

export function ReconciliationMock() {
  const { ref, phase } = useBoucle<HTMLDivElement>(DUREES_RECONCILIATION);
  const dicte = phase === 0 || phase === 2;
  // Une phrase est « reconnue » (surlignée) dès que sa tâche est pointée
  const reconnue = (p: number) => phase >= (p === 0 ? 1 : 3);
  const etatPhrase = (p: number): "vide" | "dicte" | "plein" =>
    p === 0 ? (phase === 0 ? "dicte" : "plein") : phase < 2 ? "vide" : phase === 2 ? "dicte" : "plein";

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-md" aria-hidden="true">
      {/* La dictée */}
      <div className="rounded-2xl bg-night p-4 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <span
            className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
              dicte ? "bg-red-500" : "bg-[#8DC63F]"
            }`}
          >
            {dicte && <span className="absolute inset-0 animate-ping rounded-full bg-red-500/50" />}
            <Icon name={phase === 4 ? "check" : "mic"} className={`relative h-4 w-4 ${dicte ? "text-white" : "text-night"}`} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold">
              {R.vocal.qui} · {R.vocal.ou}
            </p>
            <div className="h-[18px]">{dicte && <VoiceWaveform bars={20} height={18} className="justify-start" />}</div>
          </div>
          <span className={`text-[11px] font-semibold ${dicte ? "text-red-300" : "text-[#a8d660]"}`}>{phase === 4 ? R.vocal.fini : R.vocal.enCours}</span>
        </div>
        <p className="mt-3 min-h-[4.2rem] text-[13px] leading-relaxed text-white/85">
          {R.phrases.map((ph, p) => (
            <span
              key={p}
              className={`rounded px-0.5 transition-colors duration-500 [box-decoration-break:clone] ${reconnue(p) ? "bg-[#8DC63F]/30 text-white" : ""}`}
            >
              <Dictee key={etatPhrase(p)} texte={ph} etat={etatPhrase(p)} vitesse={100} />
            </span>
          ))}
        </p>
      </div>

      {/* Le plan d'accompagnement du DUI */}
      <div className="mt-3 rounded-2xl bg-white p-4 shadow-xl shadow-gray-900/10 ring-1 ring-gray-900/5">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-night px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white">{R.plan.source}</span>
          <p className="truncate text-xs font-bold text-gray-900">{R.plan.titre}</p>
        </div>
        <ul className="mt-3 space-y-2">
          {R.taches.map((t) => {
            const faite = t.phrase !== null && reconnue(t.phrase);
            // Éclat au moment où la tâche est pointée
            const eclat = (t.phrase === 0 && phase === 1) || (t.phrase === 1 && phase === 3);
            return (
              <li key={t.nom}>
                <div
                  className={`flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-500 ${
                    faite ? "border-[#8DC63F] bg-brand-50/60" : "border-gray-100 bg-white"
                  } ${eclat ? "ring-4 ring-[#8DC63F]/25" : ""}`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                      faite ? "bg-[#8DC63F] text-night" : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    <Icon name={t.icon as IconName} className="h-3.5 w-3.5" />
                  </span>
                  <span className="flex-1 text-sm font-semibold text-gray-900">{t.nom}</span>
                  <motion.span
                    key={faite ? "fait" : "afaire"}
                    initial={faite ? { scale: 0.6, opacity: 0 } : false}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 420, damping: 18 }}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      faite ? "bg-[#8DC63F] text-night" : "border border-dashed border-gray-300 text-gray-500"
                    }`}
                  >
                    {faite ? R.fait : R.aFaire}
                  </motion.span>
                </div>
                {/* Commentaire repris de la dictée : sa place est réservée, la carte ne saute pas */}
                {t.commentaire && (
                  <p
                    className={`px-3 pt-1 text-[11.5px] italic leading-snug text-gray-600 transition-opacity duration-500 ${faite ? "opacity-100" : "opacity-0"}`}
                    style={{ transitionDelay: faite ? "250ms" : "0ms" }}
                  >
                    « {t.commentaire} »
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p
          className={`mt-3 flex items-center gap-1.5 text-[11px] font-semibold text-brand-800 transition-opacity duration-500 ${phase === 4 ? "opacity-100" : "opacity-0"}`}
        >
          <Icon name="shield" className="h-3.5 w-3.5 text-brand-600" />
          {R.final}
        </p>
      </div>
    </div>
  );
}

export function Notif({
  icon,
  title,
  sub,
  className = "",
}: {
  icon: "chat" | "mail" | "bell";
  title: string;
  sub: string;
  className?: string;
}) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className={`absolute z-10 flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 pr-5 shadow-xl shadow-gray-900/10 ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8DC63F]">
        <Icon name={icon} className="h-4 w-4 text-white" />
      </span>
      <div>
        <p className="text-xs font-bold text-gray-900">{title}</p>
        <p className="text-[11px] text-gray-500">{sub}</p>
      </div>
    </motion.div>
  );
}

export const moduleMocks: Record<string, () => JSX.Element> = {
  dui: ReconciliationMock,
  proches: FamilyMock,
  synthese: SynthesisMock,
  plans: ActionPlanMock,
};
