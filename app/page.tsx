// Home central de JR Group: divide entre Seguros y Prepagas.
// Las fotos estan en public/img/home (bajadas de la web vieja).
import NextImage from "next/image";
import NextLink from "next/link";
import { contacto, linkWhatsapp } from "@/data/contacto";

// Colores oficiales de la marca (paleta del duenio)
const VERDE = "#1D4447";
const FRANJA = "rgba(15, 47, 107, 0.45)";
const VERDE_OSCURO = "#122d2f";
const DORADO = "#B59963";

// Seguros que se muestran en la home (foto + nombre + bajada corta)
const seguros = [
  { nombre: "Auto", bajada: "Terceros y todo riesgo", foto: "/img/home/auto.jpg", destacado: true, href: "/seguros/seguro-de-auto" },
  { nombre: "Hogar", bajada: "Incendio, robo y más", foto: "/img/home/hogar.jpg", destacado: true, href: "/seguros/seguro-de-hogar" },
  { nombre: "Vida y ahorro", bajada: "Protegé a tu familia", foto: "/img/home/vida.jpg", destacado: false, href: "/seguros/seguros-de-vida-y-ahorro" },
  { nombre: "Retiro", bajada: "Tu jubilación privada", foto: "/img/home/retiro.jpg", destacado: false, href: "/seguros/seguros-de-vida-y-ahorro" },
  { nombre: "Comercio", bajada: "Integral para tu local", foto: "/img/home/comercio.jpg", destacado: false, href: "/seguros/seguro-integral-de-comercio" },
  { nombre: "ART", bajada: "Para tus empleados", foto: "/img/home/art.jpg", destacado: false, href: "/seguros/seguros-art" },
  { nombre: "Viaje", bajada: "Asistencia al viajero", foto: "/img/home/viaje.webp", destacado: false, href: "/seguros/seguro-de-viaje" },
  { nombre: "Caución y otros", bajada: "Alquileres, RC y más", foto: "/img/home/caucion.jpg", destacado: false, href: "/seguros" },
];

// Las 10 prepagas: nombre, pagina y logo (ya existen en el proyecto)
const prepagas = [
  { nombre: "SanCor Salud", slug: "sancor-salud" },
  { nombre: "Avalian", slug: "avalian" },
  { nombre: "Medifé", slug: "medife" },
  { nombre: "Galeno", slug: "galeno" },
  { nombre: "Premedic", slug: "premedic" },
  { nombre: "Omint", slug: "omint" },
  { nombre: "Swiss Medical", slug: "swiss-medical" },
  { nombre: "Prevención Salud", slug: "prevencion-salud" },
  { nombre: "Hominis", slug: "hominis" },
  { nombre: "DoctoRed", slug: "doctored" },
];

const aseguradoras = ["La Caja", "Meridional", "SMG Life", "La Segunda", "Allianz", "Provincia ART"];

const waSeguro = linkWhatsapp("Hola JR Group! Quiero cotizar un seguro.");
const waPrepaga = linkWhatsapp("Hola JR Group! Quiero cotizar una prepaga.");
const waRetiro = linkWhatsapp("Hola JR Group! Quiero armar un plan de retiro.");

// Estilo comun de los botones grandes: suben, se marca el borde y la flecha se mueve
const BOTON =
  "group/btn inline-flex items-center gap-3 rounded-xl px-8 py-4 text-lg font-bold shadow-lg ring-0 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4";

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0b1b36] via-[#0f2a3a] to-[#122d2f]">
      {/* Luces difusas de fondo en toda la home, igual que el footer */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.38),transparent_70%)]" />
        <div className="absolute -right-40 top-[500px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(23,179,166,0.28),transparent_70%)]" />
        <div className="absolute -left-40 top-[1100px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.2),transparent_70%)]" />
        <div className="absolute -right-32 top-[1800px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.38),transparent_70%)]" />
        <div className="absolute -left-40 top-[2500px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(23,179,166,0.28),transparent_70%)]" />
        <div className="absolute -right-40 top-[3200px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.2),transparent_70%)]" />
        <div className="absolute -left-32 top-[3900px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(45,110,114,0.5),transparent_70%)]" />
        <div className="absolute -right-32 top-[4500px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(23,179,166,0.28),transparent_70%)]" />
      </div>
      {/* 1. HERO: dos ramas del negocio bien identificadas */}
      <section className="relative px-3 pb-3 pt-3 md:px-4 md:pb-4">
        <p className="py-3 text-center text-sm font-bold tracking-[0.2em] text-white/70 md:py-4">¿QUÉ ESTÁS BUSCANDO?</p>
        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {/* RAMA SEGUROS */}
          <div className="relative flex min-h-[520px] items-end overflow-hidden rounded-3xl border-t-4 p-5 md:min-h-[600px] md:p-10" style={{ borderColor: "#ffffff" }}>
            <NextImage src="/img/home/hero-seguros.jpg" alt="Seguros JR Group" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#122d2f] via-[#122d2f]/55 to-[#122d2f]/5" />
            <div className="relative w-full max-w-xl rounded-2xl border border-white/20 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md md:p-8">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold text-white/40">01</span>
                <span className="rounded-md bg-white px-3 py-1.5 text-xs font-extrabold tracking-[0.18em]" style={{ color: VERDE }}>SEGUROS</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight drop-shadow md:text-5xl">Asegurá lo tuyo</h1>
              <div className="mt-4 flex flex-wrap gap-2">
                {["Auto", "Hogar", "Vida", "Retiro", "Comercio"].map((t) => (
                  <span key={t} className="rounded-full border border-white/30 bg-black/20 px-3 py-1 text-sm font-semibold">{t}</span>
                ))}
              </div>
              <a href="#seguros" className={`${BOTON} mt-6 bg-white ring-white/40`} style={{ color: VERDE }}>
                Ver seguros
                <span className="transition group-hover/btn:translate-x-1.5">→</span>
              </a>
            </div>
          </div>

          {/* RAMA PREPAGAS */}
          <div className="relative flex min-h-[520px] items-end overflow-hidden rounded-3xl border-t-4 p-5 md:min-h-[600px] md:p-10" style={{ borderColor: DORADO }}>
            <NextImage src="/img/home/hero-prepagas.jpg" alt="Prepagas JR Group" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D4447] via-[#1D4447]/55 to-[#1D4447]/5" />
            <div className="relative w-full max-w-xl rounded-2xl border border-white/20 bg-white/10 p-6 text-white shadow-2xl backdrop-blur-md md:p-8">
              <div className="flex items-center gap-3">
                <span className="text-4xl font-extrabold text-white/40">02</span>
                <span className="rounded-md px-3 py-1.5 text-xs font-extrabold tracking-[0.18em] text-white" style={{ backgroundColor: DORADO }}>PREPAGAS</span>
              </div>
              <h2 className="mt-4 text-4xl font-extrabold leading-tight drop-shadow md:text-5xl">Elegí tu prepaga</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {["SanCor Salud", "Avalian", "Medifé", "Galeno", "+6 más"].map((t) => (
                  <span key={t} className="rounded-full border border-white/30 bg-black/20 px-3 py-1 text-sm font-semibold">{t}</span>
                ))}
              </div>
              <NextLink href="/prepagas" className={`${BOTON} mt-6 text-white ring-[#B59963]/40`} style={{ backgroundColor: DORADO }}>
                Cotizar prepaga
                <span className="transition group-hover/btn:translate-x-1.5">→</span>
              </NextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SEGUROS: tarjetas con foto y texto destacado */}
      <section id="seguros" className="relative scroll-mt-24 py-16 md:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.16em]" style={{ color: DORADO }}>01 · SEGUROS</p>
              <h2 className="mt-1 text-3xl font-extrabold text-white md:text-4xl">¿Qué querés asegurar?</h2>
            </div>
            <a href={waSeguro} target="_blank" rel="noopener noreferrer" className={`${BOTON} bg-white ring-white/30`} style={{ color: VERDE }}>
              Cotizar un seguro
              <span className="transition group-hover/btn:translate-x-1.5">→</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {seguros.map((s) => (
              <NextLink
                key={s.nombre}
                href={s.href}
                className="group relative h-52 overflow-hidden rounded-2xl shadow-lg shadow-black/30 ring-[#B59963] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 md:h-64"
              >
                <NextImage src={s.foto} alt={`Seguro de ${s.nombre}`} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#122d2f] via-[#122d2f]/50 to-transparent" />
                {s.destacado && (
                  <span className="absolute right-3 top-3 rounded-md px-2 py-1 text-[11px] font-bold text-white shadow" style={{ backgroundColor: DORADO }}>Más pedido</span>
                )}
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xl font-extrabold drop-shadow md:text-2xl">{s.nombre}</p>
                  <p className="text-sm text-white/80">{s.bajada}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-sm font-bold backdrop-blur transition group-hover:bg-[#B59963]">
                    Ver más <span className="transition group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </NextLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PREPAGAS: logos a tarjeta completa sobre fondo verde */}
      <section id="prepagas" className="relative scroll-mt-24 overflow-hidden py-16 md:py-20" style={{ backgroundColor: FRANJA }}>
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.3),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.16em]" style={{ color: DORADO }}>02 · PREPAGAS</p>
              <h2 className="mt-1 text-3xl font-extrabold text-white md:text-4xl">10 prepagas, un solo asesor</h2>
              <p className="mt-2 text-white/70">Tocá una y mirá sus planes.</p>
            </div>
            <NextLink href="/prepagas" className={`${BOTON} text-white ring-white/30`} style={{ backgroundColor: DORADO }}>
              Cotizar prepaga
              <span className="transition group-hover/btn:translate-x-1.5">→</span>
            </NextLink>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-5 md:gap-4">
            {prepagas.map((p) => (
              <NextLink
                key={p.slug}
                href={`/${p.slug}`}
                className="group relative aspect-[3/2] overflow-hidden rounded-2xl bg-white shadow-lg ring-[#B59963] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4"
              >
                <NextImage src={`/img/logo-${p.slug}.png`} alt={p.nombre} fill sizes="(min-width: 768px) 20vw, 50vw" className="object-cover transition duration-500 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#122d2f]/90 py-2 text-center text-sm font-bold text-white transition duration-300 group-hover:translate-y-0">
                  Ver planes →
                </span>
              </NextLink>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {["Soy empleado", "Soy monotributista", "Joven o con hijos"].map((t) => (
              <NextLink key={t} href="/prepagas" className="rounded-full border-2 border-white/40 px-5 py-2.5 text-sm font-bold text-white transition hover:-translate-y-0.5 hover:border-[#B59963] hover:bg-[#B59963]">
                {t}
              </NextLink>
            ))}
          </div>
        </div>
      </section>

      {/* 4. QUIENES SOMOS: foto + 3 numeros */}
      <section id="quienes-somos" className="relative scroll-mt-24 py-16 md:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
        <div className="mx-auto max-w-6xl px-4">
          <div className="grid overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-black/30 md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <NextImage src="/img/home/nosotros.jpg" alt="Asesoramiento JR Group" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="bg-white/5 p-8 text-white backdrop-blur md:p-14">
              <p className="text-xs font-bold tracking-[0.16em]" style={{ color: DORADO }}>QUIÉNES SOMOS</p>
              <h2 className="mt-2 text-3xl font-extrabold md:text-4xl">Asesores, no vendedores</h2>
              <p className="mt-3 text-lg text-white/80">Trabajamos para vos, no para una compañía.</p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
                <div><p className="text-4xl font-extrabold" style={{ color: DORADO }}>+10</p><p className="text-sm text-white/75">años asesorando</p></div>
                <div><p className="text-4xl font-extrabold" style={{ color: DORADO }}>6</p><p className="text-sm text-white/75">aseguradoras</p></div>
                <div><p className="text-4xl font-extrabold" style={{ color: DORADO }}>10</p><p className="text-sm text-white/75">prepagas</p></div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-around gap-4 rounded-2xl border border-white/10 bg-white/5 px-6 py-5 text-sm font-bold text-white/60 md:text-base">
            {aseguradoras.map((a) => (
              <span key={a}>{a}</span>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RETIRO: banner con foto */}
      <section className="relative pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="relative flex h-80 items-center overflow-hidden rounded-3xl px-8 md:h-96 md:px-14">
            <NextImage src="/img/home/retiro-banner.jpg" alt="Plan de retiro" fill sizes="100vw" className="object-cover object-[center_60%]" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#122d2f]/90 via-[#122d2f]/55 to-transparent" />
            <div className="relative max-w-md text-white">
              <p className="text-xs font-bold tracking-[0.16em]" style={{ color: DORADO }}>RETIRO</p>
              <h2 className="mt-2 text-3xl font-extrabold leading-tight md:text-4xl">¿Cuánto podés juntar para tu retiro?</h2>
              <p className="mt-2 text-lg text-white/85">Te armamos el plan con tus números.</p>
              <a href={waRetiro} target="_blank" rel="noopener noreferrer" className={`${BOTON} mt-5 text-white ring-[#B59963]/40`} style={{ backgroundColor: DORADO }}>Quiero mi plan</a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CONTACTO */}
      <section id="contacto" className="relative scroll-mt-24 py-16 text-white md:py-20">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
        <div className="mx-auto max-w-6xl px-4 text-center">
          <h2 className="text-3xl font-extrabold md:text-4xl">Hablemos</h2>
          <p className="mt-2 text-lg text-white/75">Te respondemos hoy. ¿Qué estás buscando?</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={waSeguro} target="_blank" rel="noopener noreferrer" className={`${BOTON} bg-white ring-white/30`} style={{ color: VERDE }}>Consultar por un seguro</a>
            <a href={waPrepaga} target="_blank" rel="noopener noreferrer" className={`${BOTON} text-white ring-[#B59963]/40`} style={{ backgroundColor: DORADO }}>Consultar por una prepaga</a>
          </div>
          <p className="mt-6 text-sm text-white/60">
            WhatsApp {contacto.whatsappVisible} · <a href={`mailto:${contacto.email}`} className="underline">{contacto.email}</a>
          </p>
        </div>
      </section>
    </div>
  );
}