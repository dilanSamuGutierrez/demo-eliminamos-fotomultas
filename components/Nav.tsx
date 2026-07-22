"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { nav, site, waLink } from "@/lib/site";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > 420 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      {/* Dock inferior en móvil / barra colgante en desktop */}
      <motion.header
        animate={{ y: hidden ? -110 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[80] hidden px-6 pt-5 lg:block"
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between">
          <a
            href="#top"
            className="flex items-center gap-3 text-bone transition-colors hover:text-gold"
          >
            <Logo className="h-9 w-9 text-gold" />
            <span className="font-mono text-[11px] uppercase leading-tight tracking-[0.2em]">
              Eliminamos
              <br />
              Fotomultas
            </span>
          </a>

          <nav className="gold-edge flex items-center gap-1 rounded-full bg-carbon/70 px-2 py-2 backdrop-blur-xl">
            {nav.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="rounded-full px-4 py-2 text-[13px] text-bone/70 transition-colors hover:bg-bone/5 hover:text-bone"
              >
                {n.label}
              </a>
            ))}
          </nav>

          <a
            href={waLink(
              "Hola. Quiero que revisen mi placa y me digan qué comparendos tengo."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-full bg-bone py-2 pl-6 pr-2 text-[13px] font-medium text-ink transition-colors hover:bg-gold-bright"
          >
            Revisar mi placa
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone transition-transform duration-500 ease-expo group-hover:rotate-45">
              ↗
            </span>
          </a>
        </div>
      </motion.header>

      {/* Móvil: dock inferior */}
      <div className="fixed inset-x-0 bottom-0 z-[80] flex items-center justify-between gap-3 border-t border-bone/10 bg-ink/85 px-4 py-3 backdrop-blur-xl lg:hidden">
        <a href="#top" className="flex items-center gap-2 text-bone">
          <Logo className="h-7 w-7 text-gold" />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
            E/F
          </span>
        </a>
        <a
          href={waLink("Hola. Quiero revisar mi placa.")}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-full bg-gold py-3 text-center text-[13px] font-semibold text-ink"
        >
          Revisar mi placa gratis
        </a>
        <button
          onClick={() => setOpen(true)}
          aria-label="Abrir menú"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 text-bone"
        >
          <span className="flex flex-col gap-[5px]">
            <span className="block h-[1.5px] w-4 bg-current" />
            <span className="block h-[1.5px] w-4 bg-current" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[95] flex flex-col justify-between bg-carbon px-6 py-8"
          >
            <div className="flex items-center justify-between">
              <Logo className="h-9 w-9 text-gold" />
              <button
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                className="font-mono text-xs uppercase tracking-[0.2em] text-bone/60"
              >
                Cerrar
              </button>
            </div>

            <nav className="flex flex-col gap-1">
              {nav.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                  className="display border-b border-bone/10 py-4 text-[13vw] text-bone"
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-2 text-sm text-bone/50">
              <p className="font-mono text-gold">{site.phonePretty}</p>
              <p>{site.hours}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
