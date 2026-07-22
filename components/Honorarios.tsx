"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FadeUp } from "./Reveal";
import { waLink } from "@/lib/site";

const planes = [
  {
    id: "fijo",
    nombre: "Tarifa fija",
    precio: "$280.000",
    unidad: "por expediente",
    resumen:
      "Sabes exactamente cuánto vas a pagar antes de que empecemos. Sin porcentajes ni sorpresas.",
    incluye: [
      "Diagnóstico completo de la placa",
      "Redacción y radicación del recurso",
      "Seguimiento hasta el fallo de primera instancia",
      "Reporte por WhatsApp con número de radicado",
    ],
    ideal: "Uno o dos comparendos claros",
  },
  {
    id: "mixto",
    nombre: "Anticipo + éxito",
    precio: "$120.000",
    unidad: "anticipo + 18% de lo evitado",
    resumen:
      "Pagas poco al inicio y el grueso solo si conseguimos que la sanción quede sin efecto.",
    incluye: [
      "Todo lo del plan de tarifa fija",
      "Recurso de apelación incluido",
      "Gestión de levantamiento en SIMIT",
      "Prioridad de radicación en 48 horas",
    ],
    ideal: "Multas altas o acumuladas",
    destacado: true,
  },
  {
    id: "flota",
    nombre: "Flotas y empresas",
    precio: "A convenir",
    unidad: "desde 5 vehículos",
    resumen:
      "Revisión mensual de todo el parque automotor y un solo interlocutor para la empresa.",
    incluye: [
      "Auditoría mensual de placas",
      "Panel consolidado por vehículo y conductor",
      "Defensa en audiencias en cualquier ciudad",
      "Capacitación al equipo de conductores",
    ],
    ideal: "Logística, taxis, plataformas",
  },
];

export default function Honorarios() {
  const [activo, setActivo] = useState("mixto");

  return (
    <section
      id="honorarios"
      className="relative overflow-hidden border-y border-bone/10 bg-carbon py-24 md:py-32"
    >
      <div className="absolute inset-0 hairline-grid opacity-40" aria-hidden />

      <div className="relative mx-auto max-w-[1400px] px-6">
        <div className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="overline mb-6 text-gold/70">Lo que cuesta</p>
            <h2 className="display text-[11vw] leading-[0.88] tracking-tightest text-bone md:text-[5vw]">
              Precio dicho antes,
              <br />
              <span className="italic text-gold">no después.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:pt-16">
            <p className="text-[15px] leading-relaxed text-bone/45">
              El diagnóstico no se cobra nunca. A partir de ahí eliges cómo
              quieres trabajar. Lo que acordemos queda por escrito en el contrato
              de prestación de servicios antes de radicar nada.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {planes.map((p) => {
            const on = activo === p.id;
            return (
              <motion.article
                key={p.id}
                onMouseEnter={() => setActivo(p.id)}
                onFocus={() => setActivo(p.id)}
                tabIndex={0}
                animate={{
                  backgroundColor: on ? "#16161A" : "rgba(22,22,26,0.35)",
                }}
                transition={{ duration: 0.4 }}
                className={`gold-edge relative flex flex-col rounded-2xl p-7 outline-none transition-shadow md:p-9 ${
                  on ? "shadow-[0_40px_90px_-50px_rgba(240,206,92,0.6)]" : ""
                }`}
              >
                {p.destacado && (
                  <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink">
                    El más pedido
                  </span>
                )}

                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/50">
                  {p.nombre}
                </p>

                <div className="mt-6 flex items-baseline gap-2">
                  <span className="display text-[10vw] leading-none tracking-tightest text-bone lg:text-[3.4vw]">
                    {p.precio}
                  </span>
                </div>
                <p className="mt-2 text-[13px] text-gold/80">{p.unidad}</p>

                <p className="mt-6 text-[14px] leading-relaxed text-bone/50">
                  {p.resumen}
                </p>

                <ul className="mt-7 flex-1 space-y-0">
                  {p.incluye.map((it) => (
                    <li
                      key={it}
                      className="flex gap-3 border-t border-bone/10 py-3 text-[13.5px] leading-snug text-bone/70"
                    >
                      <span className="mt-[3px] font-mono text-[10px] text-gold">
                        ✓
                      </span>
                      {it}
                    </li>
                  ))}
                </ul>

                <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-bone/30">
                  Ideal si: {p.ideal}
                </p>

                <a
                  href={waLink(
                    `Hola. Me interesa el esquema "${p.nombre}". Quiero que revisen mi placa.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-7 flex items-center justify-between rounded-full py-3 pl-6 pr-3 text-[13px] font-medium transition-colors ${
                    p.destacado
                      ? "bg-gold text-ink hover:bg-gold-bright"
                      : "border border-bone/20 text-bone hover:border-gold hover:text-gold"
                  }`}
                >
                  Empezar con este
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink/15">
                    →
                  </span>
                </a>
              </motion.article>
            );
          })}
        </div>

        <FadeUp className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-[12.5px] text-bone/35">
          <span>Contrato de prestación de servicios firmado</span>
          <span className="text-gold/40">·</span>
          <span>Facturación electrónica DIAN</span>
          <span className="text-gold/40">·</span>
          <span>Tarjeta profesional verificable ante el Consejo Superior</span>
        </FadeUp>
      </div>
    </section>
  );
}
