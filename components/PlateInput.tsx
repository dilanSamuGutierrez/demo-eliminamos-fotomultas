"use client";

import { useState } from "react";
import { waLink } from "@/lib/site";

export default function PlateInput({
  variant = "dark",
  id = "plate",
  cta = "Ver qué tengo",
}: {
  variant?: "dark" | "light";
  /** Debe ser único por página: se usa como id del input. */
  id?: string;
  cta?: string;
}) {
  const [plate, setPlate] = useState("");
  const clean = plate.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);
  const valid = clean.length >= 5;

  const href = waLink(
    `Hola. Quiero el diagnóstico de la placa ${clean || "___"}. ¿Qué comparendos tengo y cuáles se pueden atacar?`
  );

  const light = variant === "light";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (valid) window.open(href, "_blank", "noopener,noreferrer");
      }}
      className={`gold-edge flex w-full max-w-lg items-center gap-2 rounded-full p-2 backdrop-blur-xl ${
        light ? "bg-ink/5" : "bg-carbon/70"
      }`}
    >
      <label htmlFor={id} className="sr-only">
        Placa del vehículo
      </label>
      <input
        id={id}
        value={clean}
        onChange={(e) => setPlate(e.target.value)}
        placeholder="ABC123"
        autoComplete="off"
        spellCheck={false}
        className={`min-w-0 flex-1 bg-transparent px-5 py-3 font-mono text-lg uppercase tracking-[0.2em] outline-none placeholder:tracking-[0.2em] ${
          light
            ? "text-ink placeholder:text-ink/25"
            : "text-bone placeholder:text-bone/25"
        }`}
      />
      <button
        type="submit"
        disabled={!valid}
        className="group flex shrink-0 items-center gap-2 rounded-full bg-gold py-3 pl-6 pr-4 text-[13px] font-semibold text-ink transition-all duration-500 ease-expo enabled:hover:bg-gold-bright disabled:cursor-not-allowed disabled:opacity-35"
      >
        <span className="hidden sm:inline">{cta}</span>
        <span className="sm:hidden">Ver</span>
        <span className="transition-transform duration-500 ease-expo group-enabled:group-hover:translate-x-1">
          →
        </span>
      </button>
    </form>
  );
}
