import Logo from "./Logo";
import { nav, site, waLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-bone/10 bg-carbon pb-32 pt-20 lg:pb-16">
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <Logo className="h-11 w-11 text-gold" />
              <span className="font-mono text-[12px] uppercase leading-tight tracking-[0.2em] text-bone">
                Eliminamos
                <br />
                Fotomultas
              </span>
            </div>
            <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-bone/45">
              Abogados en tránsito y contravenciones. Fotomultas, comparendos,
              audiencias y cobro coactivo en toda Colombia.
            </p>
            <a
              href={waLink("Hola. Quiero información.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-gold/40 py-2.5 pl-5 pr-4 text-[13px] text-gold transition-colors hover:bg-gold hover:text-ink"
            >
              {site.phonePretty}
              <span>→</span>
            </a>
          </div>

          <nav className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/30">
              Secciones
            </p>
            <ul className="mt-5 space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="text-[14px] text-bone/60 transition-colors hover:text-gold"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-bone/30">
              Oficina
            </p>
            <p className="mt-5 max-w-xs text-[14px] leading-relaxed text-bone/60">
              {site.address}
            </p>
            <p className="mt-3 text-[14px] text-bone/45">{site.hours}</p>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-block text-[14px] text-bone/60 transition-colors hover:text-gold"
            >
              @eliminamosfotomultas
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-bone/10 pt-8 text-[12px] text-bone/30 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {site.brand}. Todos los derechos
            reservados.
          </p>
          <p className="max-w-2xl leading-relaxed">
            La información de este sitio es divulgativa y no constituye asesoría
            jurídica para un caso concreto. El resultado de cada expediente
            depende de sus circunstancias y de la decisión de la autoridad de
            tránsito competente.
          </p>
        </div>
      </div>
    </footer>
  );
}
