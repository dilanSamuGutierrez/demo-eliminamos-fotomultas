"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { servicios, type Servicio } from "@/lib/content";
import { waLink } from "@/lib/site";

function Bloque({ s, i }: { s: Servicio; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.12, 1, 1.06]);

  const flip = i % 2 === 1;

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 items-stretch lg:min-h-[86vh] lg:grid-cols-2"
    >
      {/* Imagen full-bleed hasta el borde del viewport */}
      <div
        className={`relative h-[52vh] overflow-hidden lg:h-auto ${
          flip ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <motion.div style={{ y, scale }} className="absolute inset-[-10%]">
          <Image
            src={s.img}
            alt={s.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/40 lg:bg-gradient-to-r lg:from-ink/70 lg:to-transparent" />
        <div className="absolute left-6 top-6 flex items-center gap-3 lg:left-8 lg:top-8">
          <span className="font-mono text-[11px] tracking-[0.24em] text-gold">
            {s.n}
          </span>
          <span className="h-[1px] w-10 bg-gold/40" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/60">
            {s.linea}
          </span>
        </div>
      </div>

      {/* Texto */}
      <div
        className={`flex items-center bg-ink px-6 py-16 lg:px-16 ${
          flip ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-lg"
        >
          <h3 className="display text-[14vw] leading-[0.85] tracking-tightest text-bone lg:text-[4.6vw]">
            {s.titulo}
          </h3>
          <p className="mt-7 text-[16px] leading-relaxed text-bone/55">
            {s.cuerpo}
          </p>

          <ul className="mt-9 space-y-0">
            {s.bullets.map((b) => (
              <li
                key={b}
                className="flex items-center gap-4 border-t border-bone/12 py-4 text-[14px] text-bone/70"
              >
                <span className="font-mono text-[11px] text-gold">✕</span>
                {b}
              </li>
            ))}
          </ul>

          <a
            href={waLink(`Hola. Mi caso es de ${s.titulo.toLowerCase()}. Quiero el diagnóstico.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex items-center gap-3 text-[14px] text-bone transition-colors hover:text-gold"
          >
            <span className="border-b border-bone/25 pb-1 transition-colors group-hover:border-gold">
              Cuéntanos tu caso de {s.titulo.toLowerCase()}
            </span>
            <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1">
              →
            </span>
          </a>
        </motion.div>
      </div>
    </div>
  );
}

export default function Servicios() {
  return (
    <section id="casos" className="relative bg-ink">
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h2 className="display max-w-2xl text-[11vw] leading-[0.88] tracking-tightest text-bone md:text-[5.2vw]">
            Cuatro frentes.
            <br />
            <span className="italic text-gold">Un mismo criterio.</span>
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-bone/45">
            No perseguimos volumen. Estudiamos si hay un vicio real de
            procedimiento y solo ahí actuamos. Es la única forma de sostener una
            tasa de éxito honesta.
          </p>
        </div>
      </div>

      <div className="bleed">
        {servicios.map((s, i) => (
          <Bloque key={s.n} s={s} i={i} />
        ))}
      </div>
    </section>
  );
}
