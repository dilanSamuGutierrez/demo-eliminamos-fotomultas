"use client";

import Odometer from "./Odometer";
import { FadeUp } from "./Reveal";
import { marqueeCities, tickerStats } from "@/lib/content";

function Stat({
  value,
  label,
  i,
}: {
  value: string;
  label: string;
  i: number;
}) {
  return (
    <FadeUp
      delay={i * 0.07}
      className="border-t border-bone/12 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0 md:first:border-l-0 md:first:pl-0"
    >
      <p className="display text-[13vw] leading-none tracking-tightest text-bone md:text-[4.2vw]">
        <Odometer value={value} />
      </p>
      <p className="mt-3 max-w-[16ch] text-[13px] leading-snug text-bone/45">
        {label}
      </p>
    </FadeUp>
  );
}

export default function TrustBand() {
  return (
    <section className="relative border-y border-bone/10 bg-carbon py-20 md:py-24">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6 pb-12">
          <p className="overline text-gold/70">Registro del despacho</p>
          <p className="max-w-sm text-[13px] leading-relaxed text-bone/40">
            Cifras acumuladas desde noviembre de 2019, verificables con el
            número de radicado de cada expediente.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-9 md:grid-cols-4 md:gap-0">
          {tickerStats.map((s, i) => (
            <Stat key={s.label} value={s.value} label={s.label} i={i} />
          ))}
        </div>
      </div>

      {/* Marquee de ciudades — full bleed */}
      <div className="bleed mt-20 overflow-hidden border-y border-bone/10 py-5">
        <div className="marquee-track animate-marquee gap-10">
          {[...marqueeCities, ...marqueeCities].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="flex shrink-0 items-center gap-10 font-mono text-[13px] uppercase tracking-[0.2em] text-bone/35"
            >
              {c}
              <span className="text-gold/50">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
