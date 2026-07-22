# Eliminamos Fotomultas — Demo web

Demo de sitio para **Eliminamos Fotomultas** (abogados en tránsito y contravenciones, Colombia).
Next.js 15 · TypeScript · Tailwind · Framer Motion · Lenis.

## Ejecutar

```bash
npm install
npm run dev
# http://localhost:3000
```

## Dirección creativa

- **Estilo:** Creative Awwwards × Dark Premium editorial. Negro carbón, oro apagado (#C8A233) y hueso.
- **Tipografía:** Instrument Serif (titulares, con itálica como acento de marca) + Inter Tight (texto) + JetBrains Mono (datos, placas, radicados).
- **Voz:** seca, directa, sin promesas mágicas. La credibilidad se construye admitiendo lo que NO se puede hacer.
- **Mecanismo del hero:** una pila de comparendos reales que se sella *ANULADO* uno a uno en bucle, con el motivo jurídico visible en cada ficha, mientras el usuario escribe su placa al lado.

## Evolución de marca propuesta

El logo actual (búho en blanco y negro) se mantiene en esencia y se traduce a un trazo lineal más fino,
con el oro como color de autoridad. Se conserva el nombre. Se abandona el amarillo saturado de las
publicaciones de Instagram por un oro apagado: la misma familia cromática, pero legible como despacho
jurídico y no como aviso publicitario.

## Estructura (10 bloques)

1. **Hero** — pila de comparendos que se anulan + input de placa.
2. **TrustBand** — cifras con odómetro + marquee de ciudades a sangre.
3. **Tension** — banda full-bleed + escalada de consecuencias con sticky.
4. **Metodo** — 4 días de proceso, imagen sticky con clip-path que se abre al scroll.
5. **Servicios** — 4 bloques full-bleed alternados con parallax por sección.
6. **Honorarios** — 3 esquemas de cobro, precio dicho antes.
7. **Resultados** — tabla editorial de expedientes + testimonios en notas inclinadas.
8. **Coste** — simulador interactivo de intereses de mora.
9. **Faq** — acordeón con FAQPage JSON-LD.
10. **Cierre** — carretera a sangre completa, zoom-out con desenfoque, input de placa.

Globales: preloader con contador, barra de progreso de scroll, nav en píldora (desktop) / dock inferior
+ menú a pantalla completa (móvil), FAB de WhatsApp con mensaje precargado, back-to-top, footer completo.

## CRO

- La conversión primaria es **una sola**: escribir la placa → abre WhatsApp con el mensaje ya redactado
  (incluye la placa que el usuario tecleó). Aparece 3 veces en la página.
- Cada CTA secundario lleva contexto propio en el mensaje de WhatsApp (servicio, plan u hora de cálculo).
- El simulador de intereses genera la urgencia con la propia aritmética del usuario, no con copy.
- Se responde de frente al mito de la sentencia C-321 que ya circula en su Instagram.

## SEO

- Metadata + Open Graph en `es-CO`, canonical.
- JSON-LD `LegalService` (layout) y `FAQPage` (sección de dudas).
- Jerarquía H1 → H2 limpia, un solo H1.
- Todos los `alt` están escritos como brief de producción fotográfica: sustitúyelos por texto descriptivo
  normal antes de publicar en producción.

## Antes de publicar — reemplazar

Los datos son **verosímiles pero de demostración**. Hay que sustituir por información real y verificable:

- Cifras de `lib/content.ts` (`tickerStats`, `resultados`) y testimonios.
- Precios de `components/Honorarios.tsx`.
- Dirección y horario en `lib/site.ts`.
- La tasa moratoria del simulador (`components/Coste.tsx`) debe ajustarse a la tasa vigente certificada.
- Las imágenes de Unsplash son marcadores: sustituir por fotografía propia del despacho.

El WhatsApp (317 562 3523) y el Instagram sí son los reales del perfil.
"# demo-eliminamos-fotomultas" 
