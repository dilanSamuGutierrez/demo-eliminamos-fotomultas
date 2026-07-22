"use client";

import Image from "next/image";
import { LineReveal, FadeUp } from "./Reveal";

const escalada = [
  {
    t: "Llega la resolución",
    d: "Muchos ni se enteran: la notificación se surte por correo o por publicación en la página del organismo. El plazo para recurrir corre igual.",
  },
  {
    t: "Se acumulan intereses",
    d: "La deuda no se queda quieta. Los intereses moratorios corren mes a mes y una multa de $604.100 se convierte en algo muy distinto en dos años.",
  },
  {
    t: "Aparece en el SIMIT",
    d: "Y ahí empiezan los bloqueos: no puedes hacer el traspaso, renovar la licencia ni sacar el SOAT sin arrastrar el problema.",
  },
  {
    t: "Cobro coactivo",
    d: "La secretaría de tránsito libra mandamiento de pago. Después vienen las medidas cautelares sobre cuentas y sobre el vehículo.",
  },
];

export default function Tension() {
  return (
    <section className="relative bg-ink py-24 md:py-36">
      {/* Banda full-bleed */}
      <div className="bleed relative mb-24 h-[46vh] min-h-[300px] overflow-hidden md:h-[62vh]">
        <Image
          src="https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2400&auto=format&fit=crop"
          alt="BRIEF: foto horizontal a sangre completa — sobre de correo certificado sin abrir sobre una mesa oscura junto a llaves de carro, plano cenital cerrado, luz dura lateral con sombra larga, tonos papel manila, negro y ámbar, ambiente de tensión doméstica"
          fill
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink" />
        <div className="absolute inset-0 flex items-center justify-center px-6">
          <h2 className="display max-w-4xl text-center text-[10vw] leading-[0.92] tracking-tightest text-bone md:text-[5.4vw]">
            <LineReveal>La multa no se queda quieta</LineReveal>
            <LineReveal delay={0.1}>
              <span className="italic text-gold">mientras tú la ignoras.</span>
            </LineReveal>
          </h2>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-16 px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <FadeUp>
              <p className="text-[17px] leading-relaxed text-bone/60">
                Casi nadie llega a nosotros el primer día. Llegan cuando ya hay
                cuatro comparendos, el RUNT bloqueado y una carta que no
                entienden.
              </p>
              <p className="mt-5 text-[17px] leading-relaxed text-bone/60">
                Todavía se puede hacer algo en casi todas esas etapas. Pero cada
                mes que pasa te quita herramientas.
              </p>
            </FadeUp>
          </div>
        </div>

        <ol className="lg:col-span-8">
          {escalada.map((e, i) => (
            <FadeUp
              key={e.t}
              delay={i * 0.05}
              className="group grid grid-cols-[auto_1fr] gap-6 border-t border-bone/12 py-9 transition-colors hover:border-gold/40 md:gap-10"
            >
              <span className="font-mono text-[13px] text-gold/70">
                0{i + 1}
              </span>
              <div>
                <h3 className="display text-[7vw] leading-none tracking-tightest text-bone transition-colors group-hover:text-gold md:text-[3vw]">
                  {e.t}
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-bone/45">
                  {e.d}
                </p>
              </div>
            </FadeUp>
          ))}
        </ol>
      </div>
    </section>
  );
}
