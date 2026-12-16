"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { finalCta } from "@/lib/content";
import Icon from "./ui/Icon";
import DemoButton from "./ui/DemoButton";
import { Eyebrow } from "./ui/SectionHeading";
import Photo from "./ui/Photo";
import { imagesDispo, type ImageName } from "@/data/images";

interface FormState {
  name: string;
  structure: string;
  email: string;
  phone: string;
}

export default function FinalCTA({
  headline = finalCta.headline,
  highlight = finalCta.highlight,
}: {
  headline?: string;
  highlight?: string;
}) {
  const [form, setForm] = useState<FormState>({ name: "", structure: "", email: "", phone: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Une erreur est survenue.");
      }
      setStatus("success");
      setForm({ name: "", structure: "", email: "", phone: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Une erreur est survenue.");
    }
  };

  const inputCls =
    "w-full rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-300 transition-colors focus:border-[#8DC63F] focus:outline-none focus:ring-2 focus:ring-[#8DC63F]/30";
  const f = finalCta.fields;

  return (
    <section id="contact" className="relative overflow-hidden bg-night py-24 text-white">
      <div className="absolute inset-0 bg-night-grid bg-grid opacity-50" />
      <div className="absolute left-0 top-0 h-[400px] w-[500px] rounded-full bg-[#8DC63F]/12 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6 }}>
          <Eyebrow dark>{finalCta.eyebrow}</Eyebrow>
          <h2 className="mt-5 text-balance font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
            {headline} <span className="text-[#a8d660]">{highlight}</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/60">{finalCta.subheadline}</p>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {finalCta.checklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#8DC63F]/20">
                  <Icon name="check" className="h-3 w-3 text-[#8DC63F]" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.14em] text-white/40">Vos contacts</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {finalCta.contacts.map((c) => (
              <div key={c.email} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                {/* Photo réelle du fondateur ; initiales tant que le fichier manque */}
                {imagesDispo[c.photo as ImageName] ? (
                  <span className="block w-12 shrink-0">
                    <Photo name={c.photo as ImageName} sizes="48px" rounded="rounded-full" />
                  </span>
                ) : (
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#8DC63F] text-sm font-bold text-night">{c.initials}</span>
                )}
                <div className="min-w-0">
                  <p className="font-display font-bold">{c.name}</p>
                  <a href={`mailto:${c.email}`} className="block truncate text-sm text-[#a8d660] hover:underline">{c.email}</a>
                  <a href={`tel:${c.phone.replace(/\s/g, "")}`} className="text-sm text-white/60">{c.phone}</a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          {/* Choix 1 — créneau */}
          <div className="flex flex-col gap-4 rounded-3xl bg-[#8DC63F] p-6 text-night sm:flex-row sm:items-center sm:p-7">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/40">
              <Icon name="calendar" className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="font-display text-lg font-extrabold">{finalCta.choices.slot.title}</p>
              <p className="text-sm text-night/70">{finalCta.choices.slot.desc}</p>
            </div>
            <DemoButton variant="dark" withArrow>
              {finalCta.choices.slot.cta}
            </DemoButton>
          </div>

          {/* Choix 2 — rappel */}
          <div className="rounded-3xl bg-white p-6 text-gray-900 shadow-2xl sm:p-8">
            {status === "success" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-50">
                  <Icon name="check" className="h-8 w-8 text-brand-600" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold">Demande envoyée !</h3>
                <p className="mt-2 text-gray-500">{finalCta.successMessage}</p>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50">
                    <Icon name="phone" className="h-5 w-5 text-brand-600" />
                  </span>
                  <div>
                    <p className="font-display text-lg font-extrabold">{finalCta.choices.callback.title}</p>
                    <p className="text-sm text-gray-500">{finalCta.choices.callback.desc}</p>
                  </div>
                </div>
                <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
                  {(["name", "structure", "email", "phone"] as const).map((k) => (
                    <div key={k}>
                      <label htmlFor={`cta-${k}`} className="mb-1.5 block text-sm font-medium text-gray-700">{f[k].label}</label>
                      <input
                        id={`cta-${k}`}
                        type={k === "email" ? "email" : k === "phone" ? "tel" : "text"}
                        name={k}
                        required={k !== "phone"}
                        value={form[k]}
                        onChange={handleChange}
                        placeholder={f[k].placeholder}
                        className={inputCls}
                      />
                    </div>
                  ))}
                  {status === "error" && <p className="text-sm text-red-500 sm:col-span-2">{errorMsg}</p>}
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-night px-6 py-3.5 text-sm font-semibold text-white transition-all hover:bg-night-50 disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
                  >
                    {status === "loading" ? "Envoi en cours…" : finalCta.submitLabel}
                  </button>
                  <p className="text-center text-xs text-gray-400 sm:col-span-2">Vos données sont confidentielles et ne seront jamais revendues.</p>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
