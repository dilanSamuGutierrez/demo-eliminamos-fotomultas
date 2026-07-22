"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { resultados, testimonios } from "@/lib/content";
import { LineReveal } from "./Reveal";

export default function Resultados() {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <section id="resultados" className="relative bg-ink py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-8">
          <h2 className="display max-w-3xl text-[11vw] leading-[0.92] tracking-tightest text-bone md:text-[5vw]">
            <LineReveal>Expedientes que</LineReveal>
            <LineReveal delay={0.08}>
              <span className="italic text-gold">terminaron bien.</span>
            </LineReveal>
          </h2>
          <p className="max-w-xs text-[13px] leading-relaxed text-bone/40">
            Placas parcialmente ocultas por reserva profesional. Cada fila
            corresponde a un radicado real de nuestro archivo.
          </p>
        </div>

        {/* Tabla editorial */}
        <div className="relative">
          <div className="hidden grid-cols-12 gap-4 border-b border-bone/15 pb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/35 md:grid">
            <span className="col-span-2">Placa</span>
            <span className="col-span-2">Ciudad</span>
            <span className="col-span-5">Fundamento</span>
            <span className="col-span-2 text-right">Valor</span>
            <span className="col-span-1 text-right">Fallo</span>
          </div>

          {resultados.map((r, i) => (
            <div
              key={r.placa}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className="group grid grid-cols-2 gap-x-4 gap-y-1 border-b border-bone/10 py-6 transition-colors hover:bg-bone/[0.03] md:grid-cols-12 md:items-baseline"
            >
              <span className="col-span-1 font-mono text-[15px] text-bone md:col-span-2">
                {r.placa}
              </span>
              <span className="col-span-1 text-right text-[13px] text-bone/45 md:col-span-2 md:text-left">
                {r.ciudad}
              </span>
              <span className="col-span-2 mt-2 text-[14px] leading-snug text-bone/60 md:col-span-5 md:mt-0">
                {r.motivo}
              </span>
              <span className="col-span-1 mt-3 font-mono text-[16px] text-bone md:col-span-2 md:mt-0 md:text-right">
                {r.monto}
              </span>
              <span className="col-span-1 mt-3 text-right font-mono text-[11px] uppercase tracking-[0.14em] text-gold md:col-span-1 md:mt-0">
                {r.estado}
              </span>
            </div>
          ))}

          <AnimatePresence>
            {hover !== null && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="pointer-events-none absolute -right-4 top-0 hidden h-full w-px bg-gradient-to-b from-transparent via-gold/50 to-transparent xl:block"
              />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Banda full-bleed con testimonios en tarjetas tipo nota */}
      <div className="bleed relative mt-28 overflow-hidden py-20">
        <Image
          src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2400&auto=format&fit=crop"
          alt="BRIEF: foto horizontal a sangre completa — conductor apoyado en la puerta de su carro en una calle de barrio bogotano al amanecer, plano general, luz suave de contraluz, tonos grises azulados y ámbar, ambiente cotidiano y real"
          fill
          sizes="100vw"
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-ink" />

        <div className="relative mx-auto max-w-[1400px] px-6">
          <p className="overline mb-12 text-gold/70">Lo que nos dicen después</p>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {testimonios.map((t, i) => (
              <motion.blockquote
                key={t.nombre}
                initial={{ opacity: 0, y: 34, rotate: i % 2 ? 1.2 : -1.2 }}
                whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 0.8 : -0.8 }}
                viewport={{ once: true, margin: "-10%" }}
                whileHover={{ rotate: 0, y: -6 }}
                transition={{ duration: 0.8, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="gold-edge flex flex-col justify-between rounded-xl bg-carbon/80 p-6 backdrop-blur-md"
              >
                <p className="text-[15px] leading-relaxed text-bone/80">
                  “{t.texto}”
                </p>
                <footer className="mt-7 border-t border-bone/10 pt-4">
                  <p className="text-[13.5px] text-bone">{t.nombre}</p>
                  <p className="mt-1 text-[12px] text-bone/40">{t.rol}</p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
