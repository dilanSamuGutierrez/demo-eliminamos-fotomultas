"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { waLink } from "@/lib/site";

const money = (n: number) =>
  "$" + Math.round(n).toLocaleString("es-CO", { maximumFractionDigits: 0 });

export default function Coste() {
  const [valor, setValor] = useState(604100);
  const [meses, setMeses] = useState(18);

  const { total, intereses } = useMemo(() => {
    // Tasa moratoria mensual aproximada usada solo con fines ilustrativos.
    const tasa = 0.0198;
    const t = valor * Math.pow(1 + tasa, meses);
    return { total: t, intereses: t - valor };
  }, [valor, meses]);

  return (
    <section className="relative overflow-hidden bg-carbon py-24 md:py-32">
      <div className="absolute inset-0 hairline-grid opacity-30" aria-hidden />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <p className="overline mb-6 text-gold/70">Haz la cuenta tú mismo</p>
          <h2 className="display text-[11vw] leading-[0.88] tracking-tightest text-bone md:text-[4.6vw]">
            Esperar también
            <br />
            <span className="italic text-gold">tiene precio.</span>
          </h2>
          <p className="mt-7 max-w-md text-[15px] leading-relaxed text-bone/50">
            Mueve los controles y mira qué pasa con una multa que se deja
            correr. El cálculo es ilustrativo, con una tasa moratoria mensual
            aproximada del 1,98 %: tu caso concreto lo verificamos en el
            diagnóstico.
          </p>

          <div className="mt-10 space-y-8">
            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label
                  htmlFor="valor"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone/45"
                >
                  Valor de la multa
                </label>
                <span className="font-mono text-[15px] text-bone">
                  {money(valor)}
                </span>
              </div>
              <input
                id="valor"
                type="range"
                min={150000}
                max={4000000}
                step={50000}
                value={valor}
                onChange={(e) => setValor(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-bone/15 accent-[#C8A233]"
              />
            </div>

            <div>
              <div className="mb-3 flex items-baseline justify-between">
                <label
                  htmlFor="meses"
                  className="font-mono text-[11px] uppercase tracking-[0.18em] text-bone/45"
                >
                  Meses sin resolverla
                </label>
                <span className="font-mono text-[15px] text-bone">
                  {meses} meses
                </span>
              </div>
              <input
                id="meses"
                type="range"
                min={1}
                max={48}
                step={1}
                value={meses}
                onChange={(e) => setMeses(Number(e.target.value))}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-bone/15 accent-[#C8A233]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="gold-edge rounded-3xl bg-ink/70 p-8 backdrop-blur-xl md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-bone/40">
              Lo que terminarías pagando
            </p>

            <motion.p
              key={Math.round(total)}
              initial={{ opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="display mt-5 text-[16vw] leading-[0.85] tracking-tightest text-bone md:text-[6.4vw]"
            >
              {money(total)}
            </motion.p>

            <div className="mt-10 grid grid-cols-1 gap-0 sm:grid-cols-3">
              <div className="border-t border-bone/12 py-5 sm:border-r sm:pr-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/35">
                  Multa original
                </p>
                <p className="mt-2 font-mono text-xl text-bone/80">
                  {money(valor)}
                </p>
              </div>
              <div className="border-t border-bone/12 py-5 sm:border-r sm:px-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/35">
                  Solo en intereses
                </p>
                <p className="mt-2 font-mono text-xl text-alert">
                  +{money(intereses)}
                </p>
              </div>
              <div className="border-t border-bone/12 py-5 sm:pl-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone/35">
                  Incremento
                </p>
                <p className="mt-2 font-mono text-xl text-bone/80">
                  {Math.round((intereses / valor) * 100)} %
                </p>
              </div>
            </div>

            <div className="mt-10 flex flex-col gap-4 border-t border-bone/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-sm text-[13.5px] leading-relaxed text-bone/45">
                Y esto sin contar el bloqueo en el RUNT, que te impide traspasar
                el vehículo o renovar la licencia.
              </p>
              <a
                href={waLink(
                  `Hola. Tengo una multa de aproximadamente ${money(valor)} con unos ${meses} meses. Quiero saber si todavía se puede atacar.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex shrink-0 items-center gap-3 rounded-full bg-bone py-3 pl-6 pr-3 text-[13px] font-semibold text-ink transition-colors hover:bg-gold-bright"
              >
                Frenar esto ahora
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-bone transition-transform duration-500 ease-expo group-hover:rotate-45">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
