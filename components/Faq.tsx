"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/lib/content";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="dudas" className="relative bg-ink py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <h2 className="display text-[11vw] leading-[0.88] tracking-tightest text-bone md:text-[4.4vw]">
              Lo que
              <br />
              <span className="italic text-gold">siempre preguntan.</span>
            </h2>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-bone/45">
              Si tu duda no está aquí, escríbenos. Respondemos aunque no
              terminemos trabajando juntos.
            </p>
          </div>
        </div>

        <div className="lg:col-span-8">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <div key={f.q} className="border-t border-bone/12 last:border-b">
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  className="flex w-full items-start justify-between gap-6 py-7 text-left"
                >
                  <span
                    className={`text-[18px] leading-snug transition-colors md:text-[22px] ${
                      on ? "text-gold" : "text-bone"
                    }`}
                  >
                    {f.q}
                  </span>
                  <span
                    className={`mt-1 shrink-0 font-mono text-lg transition-transform duration-500 ease-expo ${
                      on ? "rotate-45 text-gold" : "text-bone/40"
                    }`}
                  >
                    +
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-8 text-[15px] leading-relaxed text-bone/55">
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
