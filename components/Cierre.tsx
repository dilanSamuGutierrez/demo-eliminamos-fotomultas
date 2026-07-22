"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import PlateInput from "./PlateInput";
import { LineReveal, FadeUp } from "./Reveal";
import { site, waLink } from "@/lib/site";

const datos = [
  { k: "WhatsApp", v: site.phonePretty, mono: true },
  { k: "Horario", v: site.hours, mono: false },
  { k: "Oficina", v: site.address, mono: false },
];

const garantias = [
  "El diagnóstico no se cobra",
  "Te decimos si tu caso no tiene defensa",
  "Precio cerrado antes de radicar",
];

export default function Cierre() {
  const ref = useRef<HTMLElement>(null);

  // El bloque es lo último antes del footer: la animación tiene que completarse
  // cuando la sección termina de entrar, no cuando sale por arriba.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end 60%"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-8%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.18, 1]);
  const veil = useTransform(scrollYProgress, [0, 1], [0.95, 0.62]);

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink"
    >
      {/* Fondo full-bleed: solo parallax + escala. Sin blur animado (costoso en
          móvil y enturbiaba la imagen en el primer paint). */}
      <div className="absolute inset-0 -z-10">
        <motion.div style={{ y, scale }} className="absolute inset-[-10%]">
          <Image
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2400&auto=format&fit=crop"
            alt="BRIEF: foto horizontal a sangre completa — carretera colombiana despejada al amanecer vista desde el capó, punto de fuga central, niebla baja y luz dorada naciente, tonos ámbar, verde profundo y asfalto húmedo, sensación de camino libre"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <motion.div
          style={{ opacity: veil }}
          className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/70"
        />
        <div className="grain absolute inset-0" aria-hidden />
      </div>

      {/* Titular */}
      <div className="mx-auto w-full max-w-[1400px] px-6 pt-32 md:pt-40">
        <FadeUp>
          <p className="overline mb-8 text-gold/70">
            Último paso, y es corto
          </p>
        </FadeUp>

        <h2 className="display max-w-[16ch] text-[13.5vw] leading-[0.92] tracking-tightest text-bone md:max-w-[18ch] md:text-[6.4vw]">
          <LineReveal>Mándanos la placa.</LineReveal>
          <LineReveal delay={0.1} className="italic text-gold">
            Del resto nos ocupamos.
          </LineReveal>
        </h2>
      </div>

      {/* Acción */}
      <div className="mx-auto w-full max-w-[1400px] px-6 pb-16 pt-20 md:pb-20">
        <div className="grid grid-cols-1 gap-x-16 gap-y-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <PlateInput id="placa-cierre" cta="Revisar mi placa" />
            </FadeUp>

            <FadeUp delay={0.08}>
              <p className="mt-5 max-w-md text-[13.5px] leading-relaxed text-bone/45">
                Escribes la placa, se abre WhatsApp con el mensaje ya redactado
                y nosotros te devolvemos el listado de comparendos. En horario
                de oficina solemos contestar en menos de dos horas; si escribes
                de noche, tendrás respuesta a primera hora.
              </p>
            </FadeUp>

            <FadeUp delay={0.14}>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-bone/40">
                <span>¿Prefieres que te llamemos?</span>
                <a
                  href={waLink(
                    "Hola. Prefiero que me llamen. Mi número es: "
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-bone/25 pb-0.5 text-bone transition-colors hover:border-gold hover:text-gold"
                >
                  Déjanos tu número
                </a>
              </div>
            </FadeUp>
          </div>

          {/* Datos de contacto: lista vertical con filete, no dos columnas
              apretadas. Se lee igual en móvil y en desktop. */}
          <div className="lg:col-span-5">
            <dl className="border-t border-bone/15">
              {datos.map((d, i) => (
                <FadeUp
                  key={d.k}
                  delay={i * 0.06}
                  className="flex items-start justify-between gap-8 border-b border-bone/15 py-4"
                >
                  <dt className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em] text-bone/35">
                    {d.k}
                  </dt>
                  <dd
                    className={`max-w-[26ch] text-right leading-snug ${
                      d.mono
                        ? "font-mono text-[17px] text-gold"
                        : "text-[13.5px] text-bone/70"
                    }`}
                  >
                    {d.mono ? (
                      <a
                        href={waLink("Hola. Quiero información.")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-opacity hover:opacity-70"
                      >
                        {d.v}
                      </a>
                    ) : (
                      d.v
                    )}
                  </dd>
                </FadeUp>
              ))}
            </dl>

            <FadeUp delay={0.2}>
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-3 text-[13px] text-bone/50 transition-colors hover:text-gold"
              >
                <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-gold">
                  Ver casos en @eliminamosfotomultas
                </span>
                <span className="transition-transform duration-500 ease-expo group-hover:translate-x-1">
                  →
                </span>
              </a>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Cierre de confianza a lo ancho */}
      <div className="relative border-t border-bone/12 bg-ink/40 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] flex-col divide-y divide-bone/10 px-6 md:flex-row md:divide-x md:divide-y-0">
          {garantias.map((g, i) => (
            <FadeUp
              key={g}
              delay={i * 0.07}
              className="flex flex-1 items-center gap-3 py-5 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="font-mono text-[11px] text-gold">✓</span>
              <span className="text-[13.5px] leading-snug text-bone/65">
                {g}
              </span>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
