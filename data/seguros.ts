// Datos de cada seguro. Textos tomados de la web vieja de JR Group (backup 08/12/2026).
// Para sumar o cambiar un seguro, se edita solo este archivo.
// El "slug" es la direccion: /seguros/<slug> (las mismas URLs que tenia la web vieja).

export type Seguro = {
  slug: string;
  nombre: string; // como aparece en tarjetas y menu
  titulo: string; // titulo grande de la pagina
  lema: string; // frase corta debajo del titulo
  bajada: string; // texto corto para la tarjeta
  foto: string;
  intro: string[];
  bloques: { titulo: string; items: string[] }[];
  cierre: string;
};

export const seguros: Seguro[] = [
  {
    slug: "seguro-de-auto",
    nombre: "Auto",
    titulo: "Seguro de Auto",
    lema: "La mejor cobertura al mejor precio, en cada kilómetro.",
    bajada: "Terceros y todo riesgo",
    foto: "/img/home/auto.jpg",
    intro: [
      "En JR Group te ayudamos a proteger tu vehículo de la forma más simple y conveniente.",
      "Te asesoramos de forma personalizada, comparando entre las principales aseguradoras del país, para que elijas la póliza que mejor se adapte a tus necesidades y presupuesto.",
    ],
    bloques: [
      { titulo: "Tipos de cobertura", items: ["Responsabilidad Civil", "Terceros Completo", "Todo Riesgo con Franquicia"] },
      { titulo: "Modalidades de contratación", items: ["Pólizas individuales", "Flotas para empresas"] },
      {
        titulo: "¿Qué te ofrecemos?",
        items: [
          "Amplia variedad de coberturas personalizadas",
          "Opciones con las aseguradoras más reconocidas",
          "Servicios adicionales que suman valor y tranquilidad",
          "Asesoramiento cercano, rápido y sin vueltas",
        ],
      },
    ],
    cierre: "Contactanos hoy y descubrí tu Seguro de Auto hecho a medida.",
  },
  {
    slug: "seguro-de-hogar",
    nombre: "Hogar",
    titulo: "Seguro de Hogar",
    lema: "Tu casa es tu refugio. Protegela como se merece.",
    bajada: "Incendio, robo y más",
    foto: "/img/home/hogar.jpg",
    intro: [
      "Disfrutá de tu casa con la tranquilidad de saber que está protegida ante imprevistos como incendios, roturas, fenómenos climáticos o daños a terceros.",
      "Te ofrecemos planes flexibles, asistencia las 24 hs y la posibilidad de ampliar tu cobertura cuando lo necesites.",
    ],
    bloques: [
      {
        titulo: "¿Qué incluye tu seguro de hogar?",
        items: [
          "Incendio: daños por fuego, explosión, vendavales o granizo",
          "Remoción de escombros",
          "Honorarios profesionales para reconstrucción",
          "Cristales: vidrios, espejos o cerramientos",
          "Daños estéticos sobre la estructura",
          "Gastos de hospedaje si la casa queda inhabitable",
          "Responsabilidad Civil por daños a terceros",
          "Daños a linderos por fuego o explosión",
          "Urgencias domiciliarias 24/7",
        ],
      },
    ],
    cierre: "Te asesoramos para que elijas la mejor opción según tu vivienda, zona y estilo de vida.",
  },
  {
    slug: "seguros-de-vida-y-ahorro",
    nombre: "Vida y ahorro",
    titulo: "Seguro de Vida y Ahorro",
    lema: "Protección hoy, tranquilidad mañana.",
    bajada: "Protegé a tu familia",
    foto: "/img/home/vida.jpg",
    intro: [
      "Cuidá a quienes más querés incluso cuando ya no estés, y construí un respaldo económico para vos y tus proyectos.",
      "Un Seguro de Vida con Capitalización protege a tu familia ante lo inesperado y te permite generar un ahorro planificado, con beneficios reales en vida.",
    ],
    bloques: [
      {
        titulo: "Beneficios para vos",
        items: [
          "Capital acumulado al final del plazo, para usarlo como quieras",
          "Cobertura ante fallecimiento o invalidez",
          "Actualización del capital asegurado y del ahorro",
          "Diagnóstico de enfermedad terminal",
          "Cobertura para trasplantes",
        ],
      },
      {
        titulo: "Beneficios para tu familia",
        items: ["Indemnización inmediata, sin trabas", "Estabilidad financiera para mantener su estilo de vida", "Tranquilidad, sabiendo que pensaste en ellos"],
      },
      {
        titulo: "Beneficios fiscales",
        items: ["Las primas son deducibles del impuesto a las ganancias", "El capital por fallecimiento está exento de impuesto a la herencia"],
      },
    ],
    cierre: "Solicitá tu asesoramiento personalizado y empezá a capitalizar tu tranquilidad.",
  },
  {
    slug: "seguro-de-retiro",
    nombre: "Retiro",
    titulo: "Seguro de Retiro",
    lema: "Tu jubilación, la armás vos.",
    bajada: "Complementá tu jubilación",
    foto: "/img/home/retiro-banner.jpg",
    intro: [
      "Un Seguro de Retiro te permite ahorrar mes a mes para tener un ingreso extra cuando dejes de trabajar, además de tu jubilación.",
      "Vos elegís cuánto aportar y hasta qué edad. Te ayudamos a comparar las opciones de las aseguradoras con las que trabajamos.",
    ],
    bloques: [
      {
        titulo: "¿Cómo funciona?",
        items: [
          "Aportás un monto mensual que elegís vos",
          "Tu ahorro se capitaliza con el paso del tiempo",
          "Al llegar a la edad de retiro, cobrás el capital o una renta mensual",
          "Podés aumentar, bajar o pausar los aportes según la póliza",
        ],
      },
      {
        titulo: "¿Para quién es?",
        items: [
          "Monotributistas y autónomos",
          "Empleados que quieren sumar a su jubilación",
          "Profesionales independientes",
          "Empresas que quieren dar un beneficio a su personal",
        ],
      },
      {
        titulo: "Beneficios",
        items: [
          "Un ingreso extra para cuando dejes de trabajar",
          "Si fallecés antes, el ahorro queda para tus beneficiarios",
          "Las primas pueden deducirse de Ganancias, dentro de los topes vigentes",
          "Asesoramiento sin costo para elegir el plan",
        ],
      },
    ],
    cierre: "Pedí tu asesoramiento y empezá hoy a armar tu retiro.",
  },
  {
    slug: "seguro-integral-de-comercio",
    nombre: "Comercio",
    titulo: "Seguro Integral de Comercio",
    lema: "Tu comercio es tu esfuerzo y tu futuro.",
    bajada: "Integral para tu local",
    foto: "/img/home/comercio.jpg",
    intro: [
      "Te ayudamos a proteger tu negocio con un seguro integral que se adapta a tu actividad: local, oficina o pyme.",
      "Una póliza flexible que reúne en un solo plan todas las protecciones que necesitás.",
    ],
    bloques: [
      {
        titulo: "Coberturas principales",
        items: ["Incendio de edificio y contenido", "Responsabilidad Civil Comprensiva", "Robo de contenido y valores en caja", "Todo riesgo para equipos electrónicos", "Cristales", "Daños por agua"],
      },
      { titulo: "Coberturas adicionales", items: ["Pérdida de beneficios", "Rotura de maquinarias", "Terrorismo, terremoto e inundación", "Equipos específicos según rubro"] },
      {
        titulo: "Planes por tipo de negocio",
        items: ["Restaurantes y bares", "Concesionarias de autos", "Garages y estacionamientos", "Hoteles", "Oficinas", "Colegios e institutos", "Negocios minoristas", "Stands y espacios comerciales"],
      },
    ],
    cierre: "Contanos tu rubro y te armamos la cobertura a medida.",
  },
  {
    slug: "seguros-art",
    nombre: "ART",
    titulo: "Seguro ART",
    lema: "Cuidá a tus empleados. Protegé tu empresa.",
    bajada: "Para tus empleados",
    foto: "/img/seguros/art.jpg",
    intro: [
      "Trabajamos con las principales ART del país para darte la mejor cobertura al mejor costo.",
      "Nos encargamos de todo el proceso para que cumplas con la normativa y te enfoques en tu negocio.",
    ],
    bloques: [
      {
        titulo: "¿Por qué contratar ART?",
        items: [
          "Es obligatoria si tenés personal en relación de dependencia (Ley 24.557)",
          "Cubre accidentes de trabajo, enfermedades profesionales e in itinere",
          "Protege al trabajador y al empleador",
        ],
      },
      {
        titulo: "Beneficios para tu empresa",
        items: [
          "Relevamiento de mercado para encontrar la mejor aseguradora",
          "Análisis de riesgos y mejora de costos",
          "Gestión integral de siniestros, ILT y judicialidad",
          "Back office para auditorías, informes y trámites",
          "Certificados de cobertura, cláusulas y seguimiento mensual",
        ],
      },
    ],
    cierre: "Pedí tu cotización sin cargo y recibí una propuesta en pocas horas.",
  },
  {
    slug: "seguros-de-responsabilidad-civil",
    nombre: "Responsabilidad civil",
    titulo: "Seguro de Responsabilidad Civil",
    lema: "Protegé tu actividad ante reclamos de terceros.",
    bajada: "Profesionales y empresas",
    foto: "/img/seguros/responsabilidad-civil.webp",
    intro: [
      "Respaldo ante daños que puedas ocasionar a terceros en tu actividad profesional, comercial o industrial.",
    ],
    bloques: [
      {
        titulo: "RC General",
        items: ["RC Comprensiva", "RC Operativa", "RC por Hechos Privados", "RC por Carteles y Letreros", "RC por Ascensores y Montacargas", "RC en Demoliciones, Construcciones y Refacciones"],
      },
      { titulo: "RC Contractual", items: ["RC por Productos", "RC Cruzada", "RC en depósitos", "RC en garajes y locales similares"] },
      {
        titulo: "RC Profesional",
        items: [
          "Para abogados, contadores, arquitectos, ingenieros, escribanos y más",
          "Defensa legal en sede civil, penal y administrativa",
          "Indemnizaciones por daños financieros a terceros",
          "Reposición automática del capital asegurado",
        ],
      },
    ],
    cierre: "Consultanos y recibí una propuesta a tu medida.",
  },
  {
    slug: "seguros-de-caucion",
    nombre: "Caución",
    titulo: "Seguro de Caución",
    lema: "Garantizá tus obligaciones con respaldo asegurador.",
    bajada: "Alquileres y garantías",
    foto: "/img/home/caucion.jpg",
    intro: [
      "Una póliza que garantiza el cumplimiento de compromisos frente al Estado, empresas o propietarios.",
      "Para alquilar, reemplaza la garantía propietaria y protege al dueño si el inquilino no cumple.",
    ],
    bloques: [
      {
        titulo: "Caución para alquileres: qué cubre",
        items: ["Alquileres impagos", "Sustitución del depósito en garantía", "Expensas comunes impagas", "Impuestos y servicios impagos", "Ocupación indebida al vencer el contrato"],
      },
      {
        titulo: "Otras garantías",
        items: ["Contractuales y cumplimiento de contrato", "Aduaneras", "Judiciales", "Impositivas", "Mantenimiento de oferta", "Anticipo financiero"],
      },
    ],
    cierre: "Propietario, inquilino o empresa: te ayudamos a elegir la caución ideal.",
  },
  {
    slug: "seguro-de-accidentes-personales",
    nombre: "Accidentes personales",
    titulo: "Seguro de Accidentes Personales",
    lema: "Protección las 24 horas, estés donde estés.",
    bajada: "Monotributistas y autónomos",
    foto: "/img/seguros/accidentes.jpg",
    intro: [
      "Respaldo económico ante un accidente: gastos médicos, días sin trabajar o consecuencias permanentes.",
      "Para personas, empresas, asociaciones u organizaciones.",
    ],
    bloques: [
      {
        titulo: "¿Para quién es?",
        items: [
          "Monotributistas y autónomos sin ART",
          "Profesionales independientes",
          "Trabajadores con tareas riesgosas",
          "Empresas que aseguran tareas puntuales",
          "Personas que hacen deporte",
          "Estudiantes y adultos mayores activos",
        ],
      },
      { titulo: "Coberturas", items: ["Muerte accidental", "Asistencia médica y farmacéutica", "Gastos de sepelio"] },
    ],
    cierre: "Consultanos y recibí una propuesta adaptada a tu actividad.",
  },
  {
    slug: "seguro-de-viaje",
    nombre: "Viaje",
    titulo: "Seguro de Viaje",
    lema: "Viajá con la tranquilidad de no estar solo.",
    bajada: "Asistencia al viajero",
    foto: "/img/home/viaje.webp",
    intro: ["Estés donde estés, contás con respaldo ante cualquier imprevisto: un problema médico, la pérdida de equipaje o una emergencia legal."],
    bloques: [
      {
        titulo: "¿Qué cubre?",
        items: [
          "Asistencia médica por enfermedad o accidente",
          "Enfermedades preexistentes",
          "Accidentes deportivos",
          "Medicación y urgencias odontológicas",
          "Traslado y repatriación sanitaria",
          "Pérdida y demora de equipaje",
          "Asistencia legal y adelanto de fianza",
          "Pérdida de documentos o tarjetas",
        ],
      },
    ],
    cierre: "Cotizá tu asistencia al viajero y viajá con respaldo en todo el mundo.",
  },
  {
    slug: "seguro-de-sepelio",
    nombre: "Sepelio",
    titulo: "Seguro de Sepelio",
    lema: "Acompañamos a tu familia cuando más lo necesita.",
    bajada: "Asistencia inmediata",
    foto: "/img/seguros/sepelio.jpg",
    intro: ["Asistencia inmediata y un servicio humano, ágil y sin complicaciones. Vos elegís la modalidad."],
    bloques: [
      {
        titulo: "Características",
        items: ["Cobertura dentro y fuera del país", "Contratación individual o colectiva", "Podés incluir a tu grupo familiar", "Atención 24 horas, 365 días", "Fallecimiento por cualquier causa"],
      },
      {
        titulo: "Modalidades",
        items: ["Prestacional: un prestador se ocupa de todo el servicio", "Reintegro de gastos: la familia gestiona y luego se reintegra hasta el tope de la póliza"],
      },
    ],
    cierre: "Solicitá asesoramiento sin compromiso.",
  },
];

export function buscarSeguro(slug: string): Seguro | undefined {
  return seguros.find((s) => s.slug === slug);
}

// Orden de las tarjetas en /seguros. Sepelio no aparece en la grilla, pero su pagina sigue viva.
const ORDEN_TARJETAS = [
  "seguros-de-vida-y-ahorro",
  "seguro-de-retiro",
  "seguro-de-auto",
  "seguro-de-hogar",
  "seguro-integral-de-comercio",
  "seguros-art",
  "seguros-de-responsabilidad-civil",
  "seguros-de-caucion",
  "seguro-de-accidentes-personales",
  "seguro-de-viaje",
];

export const segurosTarjetas: Seguro[] = ORDEN_TARJETAS.map((slug) => buscarSeguro(slug)).filter(
  (s): s is Seguro => Boolean(s)
);