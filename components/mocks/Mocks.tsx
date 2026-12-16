"use client";

import { motion } from "framer-motion";
import Icon from "../ui/Icon";
import VoiceWaveform from "../ui/VoiceWaveform";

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
}: {
  title: string;
  meta: string;
  text?: string;
  tags?: string[];
  className?: string;
}) {
  return (
    <div className={`rounded-2xl border border-gray-100 bg-white p-4 shadow-xl shadow-gray-900/10 ${className}`}>
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]">
          <Icon name="play" className="ml-0.5 h-4 w-4 fill-white text-white" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold leading-snug text-gray-900">{title}</p>
          <p className="truncate text-xs text-gray-400">{meta}</p>
        </div>
      </div>
      {text && <p className="mt-3 rounded-xl bg-gray-50 p-3 text-[13px] leading-relaxed text-gray-600">{text}</p>}
      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span
              key={t}
              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${tagStyle(t)}`}
            >
              {t}
            </span>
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

export function SynthesisMock() {
  return (
    <div className="relative mx-auto w-full max-w-md pt-6">
      <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-xl shadow-gray-900/[0.06]">
        <div className="border-b border-gray-100 bg-gray-50/80 px-5 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Hebdomadaire · au choix de l&apos;agence</p>
          <p className="font-display text-base font-bold text-gray-900">Cockpit — synthèse de votre agence</p>
        </div>
        <div className="p-5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-brand-600">Points d&apos;attention</p>
          <div className="mt-2 space-y-1.5">
            {["2 points de vigilance ouverts depuis plus de 48 h", "1 personne accompagnée sans transmission depuis 5 jours"].map((t) => (
              <div key={t} className="flex items-center gap-2 rounded-lg bg-brand-50 px-3 py-2 text-[11px] font-semibold text-gray-800">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
                {t}
              </div>
            ))}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-gray-100 p-3">
              <p className="text-[10px] text-gray-500">Transmissions déposées</p>
              <MiniBars values={[40, 48, 44, 72, 92, 66]} strong={[3, 4, 5]} />
            </div>
            <div className="rounded-xl border border-gray-100 p-3">
              <p className="text-[10px] text-gray-500">Vigilances traitées</p>
              <MiniBars values={[88, 70, 95, 42, 55, 48]} strong={[0, 2]} />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-[10px] font-semibold text-brand-800">
            <Icon name="doc" className="h-3.5 w-3.5" /> PDF joint, archivable et transmissible à un financeur
          </div>
        </div>
      </div>
      <Notif className="-right-3 -top-4 sm:-right-8" icon="chat" title="Lundi 8 h · Cockpit" sub="2 points d'attention cette semaine" />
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
          <p className="text-xs text-gray-400">Cette semaine</p>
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

// ─── Gestion technique ────────────────────────────────────────
export function TechMock() {
  const rows = [
    { where: "Logt 4", what: "Fuite sous l'évier", status: "Nouveau", cls: "bg-night text-white" },
    { where: "Séjour", what: "Éclairage en panne", status: "En cours", cls: "bg-[#8DC63F] text-white" },
    { where: "Logt 2", what: "Volet bloqué", status: "Planifié", cls: "bg-brand-50 text-brand-700" },
    { where: "Ascenseur A", what: "Bruit anormal", status: "En cours", cls: "bg-[#8DC63F] text-white" },
    { where: "Logt 6", what: "Robinet qui goutte", status: "Résolu", cls: "bg-gray-100 text-gray-500" },
  ];
  return (
    <div className="relative mx-auto w-full max-w-md pt-8">
      <WindowFrame>
        <div className="p-5">
          <div className="flex items-center justify-between">
            <p className="font-display text-base font-bold text-gray-900">Demandes techniques</p>
            <p className="text-xs text-gray-400">Cette semaine</p>
          </div>
          <div className="mt-3 divide-y divide-gray-100">
            {rows.map((r) => (
              <div key={r.where} className="flex items-center gap-3 py-2.5">
                <span className="w-20 shrink-0 text-xs font-bold text-gray-800">{r.where}</span>
                <span className="flex-1 truncate text-xs text-gray-500">{r.what}</span>
                <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${r.cls}`}>{r.status}</span>
              </div>
            ))}
          </div>
        </div>
      </WindowFrame>
      <VoiceNoteCard
        className="absolute -top-2 left-4 right-4 sm:-left-8 sm:right-auto sm:w-72"
        title="Transmission vocale · Logt 4 · 9 h 42"
        meta="« Fuite sous l'évier, à traiter aujourd'hui. »"
      />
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
  vigilance: VigilanceMock,
  proches: FamilyMock,
  synthese: SynthesisMock,
  plans: ActionPlanMock,
  technique: TechMock,
};
