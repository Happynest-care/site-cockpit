import { A_FOURNIR } from "@/lib/publiable";

/** Étiquette visible en développement sur un contenu de preuve sans source (masqué en production). */
export default function AFournir({ quoi, className = "" }: { quoi?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ${className}`}
      title="Contenu sans source : masqué en production"
    >
      {A_FOURNIR}
      {quoi ? ` · ${quoi}` : ""}
    </span>
  );
}
