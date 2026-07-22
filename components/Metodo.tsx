"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { pasos } from "@/lib/content";
import { LineReveal } from "./Reveal";

function Paso({
  paso,
  i,
  total,
}: {
  paso: (typeof pasos)[number];
  i: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "start 35%"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.25, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <motion.div
      ref={ref}
      style={{ opacity, x }}
      className="relative min-h-[52vh] border-t border-bone/12 pt-8 md:min-h-[58vh]"
    >
      <div className="flex items-baseline justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-gold">
          {paso.k}
        </span>
        <span className="font-mono text-[11px] text-bone/25">
          {i + 1} / {total}
        </span>
      </div>
      <h3 className="display mt-5 text-[9vw] leading-[0.92] tracking-tightest text-bone md:text-[3.6vw]">
        {paso.titulo}
      </h3>
      <p className="mt-5 max-w-lg text-[16px] leading-relaxed text-bone/50">
        {paso.cuerpo}
      </p>
    </motion.div>
  );
}

export default function Metodo() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const clip = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(18% 0% 18% 0% round 2px)", "inset(0% 0% 0% 0% round 2px)"]
  );

  return (
    <section id="metodo" ref={ref} className="relative bg-carbon py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="mb-20 max-w-4xl">
          <p className="overline mb-7 text-gold/70">
            Cómo se ve por dentro un caso
          </p>
          <h2 className="display text-[11vw] leading-[0.92] tracking-tightest text-bone md:text-[5.6vw]">
            <LineReveal>Cuatro días desde tu</LineReveal>
            <LineReveal delay={0.08}>
              mensaje hasta la <span className="italic text-gold">radicación</span>.
            </LineReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <motion.div
                style={{ clipPath: clip }}
                className="relative aspect-[3/4] overflow-hidden bg-ink"
              >
                <motion.div style={{ y: imgY }} className="absolute inset-[-8%]">
                  <Image
                    src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop"
                    alt="BRIEF: foto vertical — dos abogados revisando un expediente físico sobre mesa de reuniones, plano medio en escorzo, luz suave de ventanal lateral, tonos carbón, madera oscura y dorado tenue, ambiente profesional y concentrado"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gold">
                    Sin costo hasta el diagnóstico
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-bone/70">
                    Si tu caso no tiene defensa, no te cobramos por decírtelo.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {pasos.map((p, i) => (
              <Paso key={p.k} paso={p} i={i} total={pasos.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
