"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const DIGITS = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

function Digit({ char, delay }: { char: string; delay: number }) {
  const isNum = /\d/.test(char);
  if (!isNum) {
    return <span className="inline-block">{char}</span>;
  }
  const index = Number(char);
  return (
    <span className="inline-block h-[1em] overflow-hidden align-bottom">
      <span
        className="flex flex-col transition-transform duration-[1400ms] ease-expo"
        style={{ transform: `translateY(-${index}em)`, transitionDelay: `${delay}ms` }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1em] leading-[1em]">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function Odometer({
  value,
  className = "",
}: {
  value: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [shown, setShown] = useState("");

  useEffect(() => {
    if (inView) {
      const t = setTimeout(() => setShown(value), 60);
      return () => clearTimeout(t);
    }
  }, [inView, value]);

  const chars = (shown || value.replace(/\d/g, "0")).split("");

  return (
    <span ref={ref} className={`inline-flex tabular-nums ${className}`}>
      {chars.map((c, i) => (
        <Digit key={`${i}-${c}`} char={c} delay={i * 70} />
      ))}
    </span>
  );
}
