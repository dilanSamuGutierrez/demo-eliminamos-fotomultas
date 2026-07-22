import type { Metadata } from "next";
import { Instrument_Serif, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import ScrollProgress from "@/components/ScrollProgress";
import Nav from "@/components/Nav";
import WhatsappFab from "@/components/WhatsappFab";
import BackToTop from "@/components/BackToTop";
import Footer from "@/components/Footer";

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default:
      "Eliminamos Fotomultas | Abogados en tránsito y comparendos en Colombia",
    template: "%s | Eliminamos Fotomultas",
  },
  description:
    "Abogados especializados en fotomultas, comparendos, audiencias de tránsito y levantamiento de embargos. Atención en toda Colombia. Diagnóstico de tu placa sin costo por WhatsApp.",
  keywords: [
    "eliminar fotomultas",
    "abogado de tránsito Colombia",
    "impugnar comparendo",
    "audiencia de tránsito",
    "quitar comparendos SIMIT",
    "prescripción comparendos",
    "abogado fotomultas Bogotá",
  ],
  alternates: { canonical: site.url },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: site.url,
    siteName: site.brand,
    title: "Eliminamos Fotomultas | Abogados en tránsito y contravenciones",
    description:
      "Revisamos tu placa, te decimos la verdad y radicamos en 72 horas. Atención nacional.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    name: site.legalName,
    url: site.url,
    telephone: "+57" + site.whatsapp.slice(2),
    areaServed: "CO",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Cra. 13 #93-40, oficina 502",
      addressLocality: "Bogotá",
      addressRegion: "Cundinamarca",
      addressCountry: "CO",
    },
    openingHours: "Mo-Fr 08:00-18:00, Sa 09:00-13:00",
    sameAs: [site.instagram],
    priceRange: "$$",
  };

  return (
    <html lang="es-CO" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-ink font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Preloader />
        <SmoothScroll />
        <ScrollProgress />
        <div className="grain-fixed" aria-hidden />
        <Nav />
        <main>{children}</main>
        <Footer />
        <WhatsappFab />
        <BackToTop />
      </body>
    </html>
  );
}
