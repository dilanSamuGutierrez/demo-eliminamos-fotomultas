"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import PlateInput from "./PlateInput";
import { site } from "@/lib/site";

type Ficha = {
  id: string;
  codigo: string;
  infraccion: string;
  valor: string;
  ciudad: string;
  motivo: string;
};

const fichas: Ficha[] = [
  {
    id: "f1",
    codigo: "C29",
    infraccion: "Exceso de velocidad — fotodetección",
    valor: "$604.100",
    ciudad: "Bogotá D.C.",
    motivo: "Notificada al día 17. El término eran 10 días hábiles.",
  },
  {
    id: "f2",
    codigo: "C14",
    infraccion: "Transitar por carril exclusivo",
    valor: "$302.050",
    ciudad: "Medellín",
    motivo: "Certificado de calibración del equipo vencido.",
  },
  {
    id: "f3",
    codigo: "D02",
    infraccion: "Estacionar en zona prohibida",
    valor: "$1.208.200",
    ciudad: "Cali",
    motivo: "Vehículo traspasado 40 días antes del hecho.",
  },
  {
    id: "f4",
    codigo: "C35",
    infraccion: "No respetar señal de tránsito",
    valor: "$604.100",
    ciudad: "Barranquilla",
    motivo: "Comparendo sin descripción de la conducta.",
  },
];

function FichaCard({
  data,
  stamped,
  gone,
  index,
}: {
  data: Ficha;
  stamped: boolean;
  gone: boolean;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 60, rotate: index % 2 ? 2.5 : -3 }}
      animate={
        gone
          ? { opacity: 0, y: -140, x: 90, rotate: 14, scale: 0.92 }
          : {
              opacity: 1,
              y: index * -14,
              x: index * 10,
              rotate: index % 2 ? 2.5 : -3,
              scale: 1 - index * 0.02,
            }
      }
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      style={{ zIndex: 10 - index }}
      className="paper absolute inset-x-0 top-0 rounded-[4px] p-5 sm:p-6"
      aria-hidden={gone}
    >
      <div className="flex items-start justify-between border-b border-ink/15 pb-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-ink/50">
            Orden de comparendo
          </p>
          <p className="mt-1 font-mono text-sm font-bold text-ink">
            {data.codigo} · {data.ciudad}
          </p>
        </div>
        <p className="font-mono text-lg font-bold text-ink">{data.valor}</p>
      </div>

      <p className="paper-lines mt-3 py-2 text-[13px] leading-[22px] text-ink/75">
        {data.infraccion}
      </p>

      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="text-[11px] leading-snug text-ink/55">{data.motivo}</p>
        <AnimatePresence>
          {stamped && (
            <motion.span
              initial={{ scale: 2.4, opacity: 0, rotate: -22 }}
              animate={{ scale: 1, opacity: 1, rotate: -12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="shrink-0 rounded-[3px] border-[3px] border-alert px-3 py-1 font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-alert"
            >
              Anulado
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scaleBg = useTransform(scrollYProgress, [0, 1], [1, 1.14]);
  const opacityFg = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const [step, setStep] = useState(-1);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(fichas.length);
      return;
    }
    let i = -1;
    const id = setInterval(() => {
      i = i + 1;
      if (i > fichas.length) {
        i = -1;
      }
      setStep(i);
    }, 1700);
    return () => clearInterval(id);
  }, []);

  const anuladas = Math.max(0, Math.min(step, fichas.length));

  return (
    <section
      ref={ref}
      id="top"
      className="grain relative min-h-[100svh] overflow-hidden bg-ink pt-28 lg:pt-32"
    >
      {/* Fondo full-bleed */}
      <motion.div
        style={{ y: yBg, scale: scaleBg }}
        className="absolute inset-0 -z-10"
      >
        <Image
          src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=2400&auto=format&fit=crop"
          alt="BRIEF: foto horizontal a sangre completa — avenida urbana nocturna vista desde el interior de un carro, estelas de luz de tráfico, plano frontal a través del parabrisas con lluvia leve, iluminación ámbar y azul profundo, tonos negro carbón y dorado, ambiente cinematográfico y silencioso"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-[0.28]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
        <div className="absolute inset-0 hairline-grid opacity-60" />
      </motion.div>

      <motion.div
        style={{ opacity: opacityFg }}
        className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 pb-32 lg:grid-cols-12 lg:gap-10 lg:pb-24"
      >
        {/* Columna de texto */}
        <div className="lg:col-span-7">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9, duration: 0.8 }}
            className="overline text-gold/80"
          >
            Bogotá · atención en toda Colombia
          </motion.p>

          <h1 className="display mt-6 text-[15vw] leading-[0.92] tracking-tightest text-bone sm:text-[11vw] lg:text-[7.6vw]">
            {["No pagues", "lo que", "no procede."].map((line, i) => (
              <span key={line} className="line-mask block">
                <motion.span
                  className={`block ${i === 2 ? "italic text-gold" : ""}`}
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: 1.95 + i * 0.11,
                    duration: 1.05,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 max-w-xl text-[17px] leading-relaxed text-bone/60"
          >
            Somos abogados en tránsito y contravenciones. Revisamos comparendo
            por comparendo: notificación, motivación, calibración del equipo y
            plazos. Cuando el procedimiento falla, la sanción se cae. Cuando no,
            te lo decimos de frente.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.55, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10 space-y-4"
          >
            <PlateInput id="placa-hero" />
            <p className="text-[12px] text-bone/35">
              Escribe tu placa. Te devolvemos el listado real de comparendos y
              cuáles son atacables. Sin costo y sin compromiso.
            </p>
          </motion.div>
        </div>

        {/* Mecanismo: la pila de comparendos */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="relative h-[300px] sm:h-[330px]">
              {fichas.map((f, i) => (
                <FichaCard
                  key={f.id}
                  data={f}
                  index={i}
                  stamped={step >= i}
                  gone={step > i}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.8 }}
              className="gold-edge mt-6 rounded-2xl bg-carbon/60 p-5 backdrop-blur-xl"
            >
              <div className="flex items-baseline justify-between">
                <span className="overline text-bone/40">
                  Anuladas en esta pila
                </span>
                <span className="font-mono text-2xl text-gold">
                  {anuladas}/{fichas.length}
                </span>
              </div>
              <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-bone/10">
                <motion.div
                  className="h-full bg-gold"
                  animate={{ width: `${(anuladas / fichas.length) * 100}%` }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-bone/45">
                Casos reales de nuestro despacho, con los datos del titular
                omitidos. Cada uno cayó por una razón distinta.
              </p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <div className="pointer-events-none absolute bottom-20 left-6 hidden items-center gap-3 lg:flex">
        <span className="h-10 w-[1px] bg-gradient-to-b from-transparent to-gold/60" />
        <span className="overline text-bone/30">Desliza · {site.city}</span>
      </div>
    </section>
  );
}
