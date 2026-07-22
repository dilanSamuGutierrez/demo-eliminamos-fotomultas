export const site = {
  brand: "Eliminamos Fotomultas",
  legalName: "Eliminamos Fotomultas — Abogados en Tránsito y Contravenciones",
  claim: "Abogados en tránsito y contravenciones. Atención nacional.",
  whatsapp: "573175623523",
  phonePretty: "317 562 3523",
  instagram: "https://www.instagram.com/eliminamosfotomultas",
  url: "https://eliminamosfotomultas.co",
  city: "Bogotá D.C.",
  address: "Cra. 13 #93-40, oficina 502, Chapinero — Bogotá D.C.",
  hours: "Lunes a viernes 8:00–18:00 · Sábados 9:00–13:00",
};

export const waLink = (msg: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: "Cómo trabajamos", href: "#metodo" },
  { label: "Qué resolvemos", href: "#casos" },
  { label: "Resultados", href: "#resultados" },
  { label: "Honorarios", href: "#honorarios" },
  { label: "Dudas", href: "#dudas" },
];
