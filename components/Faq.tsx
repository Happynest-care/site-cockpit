"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { homeFaq } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Faq({
  items = homeFaq.items,
  bg = "bg-gray-50/70",
}: {
  items?: { q: string; a: string }[];
  /** Fond de la section */
  bg?: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id={homeFaq.id} className={`scroll-mt-24 py-20 sm:py-24 ${bg}`}>
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.7fr_1.3fr] lg:px-8">
        <div>
          <SectionHeading align="left" eyebrow={homeFaq.eyebrow} headline={homeFaq.headline} highlight={homeFaq.highlight} />
          <p className="mt-6 text-sm text-gray-500">
            Vous ne trouvez pas la réponse ?{" "}
            <a href="/#contact" className="font-semibold text-brand-700 hover:underline">
              Écrivez-nous
            </a>
          </p>
          <Link href={homeFaq.more.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-brand-700">
            {homeFaq.more.label} <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </div>
        <div className="space-y-3">
          {items.map((f, i) => (
            <div key={f.q} className="overflow-hidden rounded-2xl bg-white ring-1 ring-gray-900/5">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center gap-4 px-5 py-4 text-left"
              >
                <span className="text-xs font-bold text-brand-600">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-semibold text-gray-900">{f.q}</span>
                <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-transform ${open === i ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                    <p className="px-5 pb-5 pl-12 text-sm leading-relaxed text-gray-500">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
