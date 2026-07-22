"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { waLink } from "@/lib/site";

export default function WhatsappFab() {
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setTimeout(() => setTip(true), 6000);
    const t2 = setTimeout(() => setTip(false), 14000);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ ease: [0.16, 1, 0.3, 1], duration: 0.5 }}
          className="fixed bottom-24 right-4 z-[85] flex items-center gap-3 lg:bottom-8 lg:right-8"
        >
          <AnimatePresence>
            {tip && (
              <motion.span
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="hidden rounded-full bg-carbon/90 px-4 py-2 text-[12px] text-bone/80 backdrop-blur-md md:block"
              >
                Mándanos la placa. Te decimos qué tienes.
              </motion.span>
            )}
          </AnimatePresence>

          <a
            href={waLink(
              "Hola. Quiero el diagnóstico de mi placa. Mi placa es: "
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-ink shadow-[0_18px_40px_-12px_rgba(37,211,102,0.6)]"
          >
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/40" />
            <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor">
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.16c-.24.68-1.4 1.3-1.94 1.34-.5.05-.98.24-3.3-.69-2.78-1.1-4.55-3.95-4.69-4.13-.14-.19-1.12-1.49-1.12-2.84s.71-2.01.96-2.29c.25-.28.55-.35.73-.35s.37 0 .53.01c.17.01.4-.06.62.48.24.57.8 1.97.87 2.11.07.14.12.31.02.5-.1.19-.15.31-.29.47-.14.17-.3.37-.43.5-.14.14-.29.29-.13.57.17.28.74 1.22 1.58 1.98 1.09.97 2 1.27 2.29 1.41.28.14.45.12.61-.07.17-.19.71-.83.9-1.11.19-.29.38-.24.62-.14.25.09 1.6.75 1.87.89.28.14.46.21.53.33.07.11.07.65-.17 1.33Z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
