export const tickerStats = [
  { value: "2.140", label: "expedientes radicados desde 2019" },
  { value: "$1.980M", label: "en multas dejadas sin efecto" },
  { value: "31", label: "ciudades donde hemos actuado" },
  { value: "72 h", label: "para radicar tu recurso" },
];

export const marqueeCities = [
  "Bogotá",
  "Medellín",
  "Cali",
  "Barranquilla",
  "Bucaramanga",
  "Cartagena",
  "Pereira",
  "Ibagué",
  "Villavicencio",
  "Cúcuta",
  "Manizales",
  "Santa Marta",
  "Neiva",
  "Armenia",
  "Popayán",
  "Tunja",
];

export type Servicio = {
  n: string;
  titulo: string;
  linea: string;
  cuerpo: string;
  bullets: string[];
  img: string;
  alt: string;
};

export const servicios: Servicio[] = [
  {
    n: "01",
    titulo: "Fotomultas",
    linea: "Cámaras de fotodetección",
    cuerpo:
      "La foto no basta. La notificación tiene plazos, el comparendo tiene requisitos de forma y el equipo tiene que estar calibrado y certificado. Cuando algo de eso falla, la sanción se cae.",
    bullets: [
      "Notificación fuera de término",
      "Equipo sin certificado de calibración vigente",
      "Vehículo vendido antes del hecho",
      "Placa mal leída o duplicada",
    ],
    img: "https://images.unsplash.com/photo-1573883431205-98b5f10aaedb?q=80&w=1600&auto=format&fit=crop",
    alt: "BRIEF: foto horizontal a sangre completa — cámara de fotodetección sobre poste en avenida urbana al atardecer, contrapicado, luz dorada rasante, tonos ámbar y asfalto azulado, sensación de vigilancia impersonal",
  },
  {
    n: "02",
    titulo: "Comparendos",
    linea: "Impuestos en vía",
    cuerpo:
      "El agente firma, pero el procedimiento también se revisa. Falta de descripción de la conducta, ausencia de testigo, imposición sin presencia del conductor: cada vicio abre una puerta.",
    bullets: [
      "Comparendo sin motivación suficiente",
      "Imposición sin flagrancia",
      "Errores en la identificación del conductor",
      "Doble sanción por un mismo hecho",
    ],
    img: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=1600&auto=format&fit=crop",
    alt: "BRIEF: foto vertical — agente de tránsito de espaldas junto a vehículo detenido en vía urbana, plano medio con teleobjetivo, luz de mediodía dura, tonos concreto y amarillo señalización, ambiente tenso y documental",
  },
  {
    n: "03",
    titulo: "Audiencias",
    linea: "Defensa ante el inspector",
    cuerpo:
      "Vamos por ti. Con poder firmado no tienes que pedir permiso en el trabajo ni viajar a otra ciudad: nosotros comparecemos, alegamos y aportamos pruebas.",
    bullets: [
      "Poder especial y radicación el mismo día",
      "Comparecencia presencial o virtual",
      "Alegatos de conclusión por escrito",
      "Recurso de apelación si el fallo es adverso",
    ],
    img: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1600&auto=format&fit=crop",
    alt: "BRIEF: foto horizontal — abogado de traje oscuro revisando expediente en sala de audiencias vacía, plano medio corto, luz lateral de ventanal, tonos madera, negro y dorado tenue, ambiente solemne",
  },
  {
    n: "04",
    titulo: "Bloqueos y embargos",
    linea: "RUNT · SIMIT · cobro coactivo",
    cuerpo:
      "Cuando la deuda ya escaló a cobro coactivo hay medidas cautelares en camino. Ahí se trabaja contra reloj: excepciones, prescripción y levantamiento de la medida.",
    bullets: [
      "Prescripción de la acción de cobro",
      "Excepciones al mandamiento de pago",
      "Levantamiento de embargo de cuentas",
      "Desbloqueo para trámites de traspaso",
    ],
    img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1600&auto=format&fit=crop",
    alt: "BRIEF: foto horizontal a sangre — escritorio con carpetas de expediente, sello y lupa sobre documento oficial, cenital parcial, luz dura de escritorio, tonos sepia y negro, ambiente burocrático",
  },
];

export const pasos = [
  {
    k: "Día 0",
    titulo: "Nos mandas la placa",
    cuerpo:
      "Un mensaje de WhatsApp con la placa y la cédula del propietario. Nada más. Consultamos SIMIT, RUNT y el sistema del organismo de tránsito que impuso la sanción.",
  },
  {
    k: "Día 1",
    titulo: "Te decimos la verdad",
    cuerpo:
      "Te llamamos con el diagnóstico: qué comparendos tienes, en qué etapa está cada uno y cuáles son realmente atacables. Si un caso no tiene salida, te lo decimos y no te cobramos por intentarlo.",
  },
  {
    k: "Día 2–3",
    titulo: "Radicamos",
    cuerpo:
      "Firmas el poder por documento digital. Radicamos el recurso o la solicitud con el sustento probatorio: certificados de calibración, trazabilidad de la notificación, historial del vehículo.",
  },
  {
    k: "Seguimiento",
    titulo: "Te enteras primero",
    cuerpo:
      "Cada movimiento del expediente te llega por WhatsApp con el número de radicado. Sin tener que preguntar, sin quedarte esperando.",
  },
];

export const resultados = [
  {
    placa: "WXY·41D",
    ciudad: "Bogotá",
    monto: "$2.320.000",
    motivo: "Cinco fotomultas notificadas fuera del término legal",
    estado: "Sin efecto",
  },
  {
    placa: "KJT·88H",
    ciudad: "Medellín",
    monto: "$614.000",
    motivo: "Equipo de fotodetección sin certificado vigente",
    estado: "Revocado",
  },
  {
    placa: "SDR·902",
    ciudad: "Cali",
    monto: "$1.045.000",
    motivo: "Vehículo traspasado 40 días antes del hecho",
    estado: "Sin efecto",
  },
  {
    placa: "HNM·17F",
    ciudad: "Bucaramanga",
    monto: "$3.180.000",
    motivo: "Prescripción de la acción de cobro coactivo",
    estado: "Archivado",
  },
  {
    placa: "TQV·55C",
    ciudad: "Barranquilla",
    monto: "$780.000",
    motivo: "Comparendo sin descripción de la conducta",
    estado: "Revocado",
  },
  {
    placa: "GBP·233",
    ciudad: "Pereira",
    monto: "$1.410.000",
    motivo: "Embargo levantado tras excepciones al mandamiento",
    estado: "Levantado",
  },
];

export const testimonios = [
  {
    nombre: "Andrés Villamil",
    rol: "Conductor de plataforma · Bogotá",
    texto:
      "Tenía siete fotomultas y el RUNT bloqueado. No podía trabajar. Me explicaron cuáles se podían tumbar y cuáles no, sin venderme humo. Cinco cayeron.",
  },
  {
    nombre: "Marcela Ospina",
    rol: "Gerente de flota, 22 vehículos · Medellín",
    texto:
      "Manejo una flota y esto se me había vuelto un dolor de cabeza mensual. Ahora les mando el consolidado y ellos se encargan. El reporte me llega antes de que yo pregunte.",
  },
  {
    nombre: "Jorge Iván Rueda",
    rol: "Propietario · Cali",
    texto:
      "Vendí el carro en marzo y en agosto me llegó una multa de ese carro. Yo no sabía ni por dónde empezar. Ellos radicaron en dos días.",
  },
  {
    nombre: "Diana Carolina P.",
    rol: "Independiente · Bucaramanga",
    texto:
      "Lo que más valoro es que me dijeron que dos de mis comparendos no tenían defensa. Prefiero eso a que me cobren por perder.",
  },
];

export const faqs = [
  {
    q: "¿La sentencia C-321 me obliga a pagar todas las fotomultas?",
    a: "No. Esa sentencia se pronunció sobre la solidaridad del propietario del vehículo, no sobre la validez de cada comparendo. Cada sanción sigue estando sujeta a requisitos de notificación, motivación y soporte técnico. Si alguno falla, el comparendo es atacable. Circula mucha desinformación sobre este punto.",
  },
  {
    q: "¿Ustedes borran la multa del sistema?",
    a: "No borramos nada, y desconfía de quien diga que sí. Lo que hacemos es un trabajo jurídico: presentamos los recursos que la ley permite para que la autoridad de tránsito revoque, archive o declare sin efecto la sanción. Cuando eso ocurre, el organismo la retira del SIMIT.",
  },
  {
    q: "¿Cuánto cobran?",
    a: "El diagnóstico inicial no se cobra. A partir de ahí trabajamos con una tarifa fija por expediente que te decimos antes de empezar, o con un esquema mixto de anticipo más porcentaje sobre el valor efectivamente evitado. Tú eliges. Nunca hay cobros que no hayas aprobado por escrito.",
  },
  {
    q: "¿Tengo que ir a la audiencia?",
    a: "No. Con el poder especial firmado comparecemos nosotros. Solo te pediríamos estar presente si el despacho ordena expresamente tu comparecencia personal, lo cual es poco frecuente.",
  },
  {
    q: "¿Atienden fuera de Bogotá?",
    a: "Sí. La mayoría de actuaciones se radican de forma virtual ante el organismo de tránsito competente, así que la ciudad no es un obstáculo. Hemos actuado en 31 municipios.",
  },
  {
    q: "¿Y si pierdo el caso?",
    a: "Te lo decimos desde el diagnóstico si el caso es débil. Si aun así decides intentarlo y el fallo es adverso, evaluamos apelación. No te vamos a decir que ganamos siempre, porque no es cierto y lo sabrías apenas nos conozcas.",
  },
];
