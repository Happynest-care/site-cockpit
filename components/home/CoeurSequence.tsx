"use client";

import { comment } from "@/lib/content";
import Icon, { type IconName } from "../ui/Icon";
import { useBoucle } from "../anim/useBoucle";
import { InteropMock, DUREES_VOCAL } from "../mocks/Mocks";

// Le cœur de Cockpit : les 3 gestes à gauche, la transmission partagée à droite, synchronisés.
// L'étape active est mise en avant avec une barre de progression ; la maquette montre la même étape.
// Étape 3 (tout est en place) : nos promesses s'allument, dont la correspondance HAS.
export default function CoeurSequence() {
  const { ref, phase, tour, choisir, reduit, duree } = useBoucle<HTMLDivElement>(DUREES_VOCAL);
  const active = Math.min(phase, 2);

  return (
    <div ref={ref} className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <ol className="space-y-3">
          {comment.steps.map((s, i) => {
            const on = i === active;
            const fait = i < active || phase === 3;
            return (
              <li key={s.n}>
                <button
                  type="button"
                  onClick={() => choisir(i)}
                  aria-current={on ? "step" : undefined}
                  className={`relative flex w-full items-start gap-4 overflow-hidden rounded-2xl p-4 text-left transition-all duration-500 ${
                    on ? "bg-white shadow-lg shadow-gray-900/5 ring-1 ring-gray-900/5" : "opacity-60 hover:opacity-100"
                  }`}
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl transition-colors duration-500 ${
                      on || fait ? "bg-[#8DC63F] text-night" : "bg-white text-brand-700 ring-1 ring-gray-900/5"
                    }`}
                  >
                    <Icon name={(fait && !on ? "check" : s.icon) as IconName} className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block font-display text-2xl font-extrabold text-gray-900">{s.title}</span>
                    <span className="mt-1 block text-gray-600">{s.desc}</span>
                  </span>
                  {/* Barre de progression de l'étape en cours */}
                  {on && !reduit && phase < 3 && (
                    <span
                      key={tour}
                      className="absolute inset-x-0 bottom-0 h-1 origin-left animate-progress bg-[#8DC63F]"
                      style={{ animationDuration: `${duree}ms` }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 text-[11px] font-bold uppercase tracking-[0.14em] text-gray-500">{comment.promessesTitre}</p>
        <ul className="mt-2 flex flex-wrap gap-2">
          {comment.promesses.map((p, i) => (
            <li
              key={p}
              className={`rounded-full px-3.5 py-1.5 text-sm font-semibold ring-1 transition-colors duration-500 ${
                phase === 3 ? "bg-[#8DC63F] text-night ring-[#8DC63F]" : "bg-white text-gray-800 ring-gray-900/5"
              }`}
              style={{ transitionDelay: phase === 3 ? `${i * 250}ms` : "0ms" }}
            >
              {phase === 3 && <Icon name="check" className="-mt-0.5 mr-1.5 inline h-3.5 w-3.5" />}
              {p}
            </li>
          ))}
        </ul>
      </div>

      <InteropMock phase={phase} />
    </div>
  );
}
