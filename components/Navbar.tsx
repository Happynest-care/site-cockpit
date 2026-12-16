"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/lib/content";
import Logo from "./ui/Logo";
import DemoButton from "./ui/DemoButton";
import Icon, { type IconName } from "./ui/Icon";

type NavLink = { label: string; href: string; desc?: string; icon?: string };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50" onMouseLeave={() => setOpenMenu(null)}>
      {/* Bandeau de confiance */}
      <div
        className={`hidden overflow-hidden bg-night text-white/80 transition-all duration-300 sm:block ${
          scrolled ? "max-h-0" : "max-h-10"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-6xl items-center justify-center gap-6 px-4 text-[11px] font-medium">
          {nav.trustStrip.map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <Icon name="check" className="h-3.5 w-3.5 text-[#8DC63F]" />
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="px-3 pt-3 sm:px-4">
        <div
          className={`mx-auto max-w-6xl rounded-2xl transition-all duration-300 ${
            scrolled || openMenu
              ? "bg-white/95 shadow-lg shadow-gray-900/5 ring-1 ring-gray-900/5 backdrop-blur-xl"
              : "bg-white/80 ring-1 ring-gray-900/[0.04] backdrop-blur-md"
          }`}
        >
          <div className="flex h-16 items-center justify-between px-4 sm:px-6">
            <Logo />

            <nav className="hidden items-center gap-1 lg:flex">
              {nav.menus.map((menu) => (
                <button
                  key={menu.label}
                  onMouseEnter={() => setOpenMenu(menu.label)}
                  onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
                  aria-expanded={openMenu === menu.label}
                  className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    openMenu === menu.label ? "bg-brand-50 text-brand-700" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {menu.label}
                  <Icon
                    name="arrow"
                    className={`h-3.5 w-3.5 transition-transform ${openMenu === menu.label ? "-rotate-90" : "rotate-90"}`}
                  />
                </button>
              ))}
            </nav>

            <div className="hidden items-center gap-2 lg:flex">
              <a
                href="/#contact"
                className="rounded-full px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-100"
              >
                {nav.callback}
              </a>
              <DemoButton withArrow>{nav.cta}</DemoButton>
            </div>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="rounded-lg p-2 transition-colors hover:bg-gray-100 lg:hidden"
              aria-label="Menu"
              aria-expanded={mobileOpen}
            >
              <div className="flex h-4 w-5 flex-col justify-between">
                <span className={`block h-0.5 bg-gray-800 transition-all ${mobileOpen ? "translate-y-1.5 rotate-45" : ""}`} />
                <span className={`block h-0.5 bg-gray-800 transition-all ${mobileOpen ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 bg-gray-800 transition-all ${mobileOpen ? "-translate-y-2 -rotate-45" : ""}`} />
              </div>
            </button>
          </div>

          {/* Méga-menu */}
          <AnimatePresence>
            {openMenu && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.18 }}
                className="hidden overflow-hidden border-t border-gray-100 px-6 pb-6 pt-5 lg:block"
              >
                {nav.menus
                  .filter((m) => m.label === openMenu)
                  .map((menu) => (
                    <div
                      key={menu.label}
                      className="grid gap-6"
                      style={{ gridTemplateColumns: `repeat(${Math.max(menu.columns.length, 2)}, minmax(0,1fr))` }}
                    >
                      {menu.columns.map((col) => (
                        <div key={col.title} className={menu.label === "Solutions" ? "col-span-2" : ""}>
                          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-brand-600">{col.title}</p>
                          <ul className={menu.label === "Solutions" ? "grid grid-cols-3 gap-3" : "space-y-1"}>
                            {(col.links as NavLink[]).map((link) => (
                              <li key={link.label}>
                                <Link
                                  href={link.href}
                                  onClick={() => setOpenMenu(null)}
                                  className={`group flex gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-brand-50 ${
                                    link.icon ? "border border-gray-100 p-4" : ""
                                  }`}
                                >
                                  {link.icon && (
                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8DC63F] text-white">
                                      <Icon name={link.icon as IconName} className="h-5 w-5" />
                                    </span>
                                  )}
                                  <span>
                                    <span className="block text-sm font-semibold text-gray-800 group-hover:text-brand-700">
                                      {link.label}
                                    </span>
                                    {link.desc && <span className="block text-xs text-gray-400">{link.desc}</span>}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Menu mobile */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-auto mt-2 max-h-[75vh] max-w-6xl overflow-y-auto rounded-2xl bg-white p-3 shadow-xl ring-1 ring-gray-900/5 lg:hidden"
            >
              {nav.menus.map((menu) => (
                <div key={menu.label} className="border-b border-gray-50 last:border-0">
                  <button
                    onClick={() => setMobileSub(mobileSub === menu.label ? null : menu.label)}
                    className="flex w-full items-center justify-between px-3 py-3 text-sm font-semibold text-gray-800"
                  >
                    {menu.label}
                    <Icon name="arrow" className={`h-4 w-4 transition-transform ${mobileSub === menu.label ? "-rotate-90" : "rotate-90"}`} />
                  </button>
                  <AnimatePresence>
                    {mobileSub === menu.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3 pb-3">
                          {menu.columns.map((col) => (
                            <div key={col.title}>
                              <p className="px-5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-brand-600">
                                {col.title}
                              </p>
                              <div className="space-y-0.5">
                                {(col.links as NavLink[]).map((link) => (
                                  <Link
                                    key={link.label}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className="block rounded-lg px-5 py-2 text-sm text-gray-600 hover:bg-gray-50"
                                  >
                                    {link.label}
                                    {link.desc && <span className="block text-xs text-gray-400">{link.desc}</span>}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="grid gap-2 px-3 pt-3">
                <DemoButton withArrow className="w-full">
                  {nav.cta}
                </DemoButton>
                <a
                  href="/#contact"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-gray-200 py-3 text-center text-sm font-semibold text-gray-700"
                >
                  {nav.callback}
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
