"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function BackToTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 2200);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Volver arriba"
          className="fixed bottom-[10.5rem] right-4 z-[84] flex h-11 w-11 items-center justify-center rounded-full border border-bone/15 bg-carbon/80 text-bone/70 backdrop-blur-md transition-colors hover:border-gold/50 hover:text-gold lg:bottom-28 lg:right-8"
        >
          ↑
        </motion.button>
      )}
    </AnimatePresence>
  );
}
