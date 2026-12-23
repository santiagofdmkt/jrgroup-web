// Pagina /seguros: todos los seguros en tarjetas. Los datos salen de data/seguros.ts
// v2 (20/12): hero partido con foto, fondo todo azul, tarjetas con mas luz, cierre con aseguradoras.
import type { Metadata } from "next";
import NextImage from "next/image";
import NextLink from "next/link";
import { linkWhatsapp } from "@/data/contacto";
import { segurosTarjetas } from "@/data/seguros";

export const metadata: Metadata = {
  title: "Seguros | JR Group",
  description: "Seguros de auto, hogar, vida, comercio, ART, caución y más. Comparamos las principales aseguradoras del país por vos.",
};

const waSeguro = linkWhatsapp("Hola JR Group! Quiero cotizar un seguro.");
const aseguradoras = ["La Caja", "Meridional", "SMG Life", "La Segunda", "Allianz", "Provincia ART"];

// Boton dorado grande: sube, se marca el borde y la flecha se mueve
const BOTON_DORADO =
  "group/btn inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] px-8 py-4 text-lg font-bold text-[#0b1b36] shadow-lg ring-0 ring-[#C2A46D]/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4";

export default function PaginaSeguros() {
  return (
    <div className="relative overflow-clip bg-gradient-to-b from-[#0b1b36] via-[#0e2547] to-[#0b1b36]">
      {/* Luces difusas de fondo: azul y dorado, sin verde */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.38),transparent_70%)]" />
        <div className="absolute -right-40 top-[400px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.3),transparent_70%)]" />
        <div className="absolute -left-40 top-[1000px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.18),transparent_70%)]" />
      </div>

      {/* 1. HERO partido: texto a la izquierda, foto a la derecha */}
      <section className="relative py-12 text-white md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 md:grid-cols-2 md:gap-12">
          <div>
            <span className="inline-block rounded-md bg-[#B59963] px-3 py-1.5 text-xs font-extrabold tracking-[0.18em] text-[#0b1b36]">SEGUROS</span>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">
              Asegurá <span className="text-[#C2A46D]">lo tuyo</span>
            </h1>
            <p className="mt-3 max-w-xl text-lg text-white/80 md:text-xl">
              Comparamos las principales aseguradoras del país y te asesoramos <strong className="text-white">antes y después</strong> de contratar.
            </p>
            <a href={waSeguro} target="_blank" rel="noopener noreferrer" className={`${BOTON_DORADO} mt-7`}>
              Cotizar un seguro
              <span className="transition group-hover/btn:translate-x-1.5">→</span>
            </a>
            {/* Datos de confianza */}
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
              <span><strong className="text-white">6</strong> aseguradoras</span>
              <span><strong className="text-white">+10 años</strong> asesorando</span>
              <span><strong className="text-white">Sin costo</strong> para vos</span>
            </div>
          </div>

          {/* Foto grande con un detalle dorado detras */}
          <div className="relative">
            <div aria-hidden className="absolute -inset-3 -z-0 rotate-2 rounded-3xl bg-gradient-to-br from-[#B59963]/50 to-transparent" />
            <div className="relative h-64 overflow-hidden rounded-3xl shadow-2xl ring-1 ring-white/10 md:h-[24rem]">
              <NextImage src="/img/home/hero-seguros-familia.jpg" alt="Familia protegida con seguros JR Group" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b1b36]/80 to-transparent" />
              <p className="absolute bottom-4 left-5 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#0b1b36] shadow">
                Vida y retiro: protegé tu futuro
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TARJETAS: todos los seguros */}
      <section className="relative pb-14 md:pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-6 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
          <h2 className="mb-6 text-2xl font-extrabold text-white md:text-3xl">¿Qué querés asegurar?</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
            {segurosTarjetas.map((s) => (
              <NextLink
                key={s.slug}
                href={`/seguros/${s.slug}`}
                className="group relative h-52 overflow-hidden rounded-2xl shadow-lg shadow-black/30 ring-0 ring-[#B59963] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 md:h-64"
              >
                <NextImage src={s.foto} alt={s.titulo} fill sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw" className="object-cover brightness-110 transition duration-700 group-hover:scale-110" />
                {/* Velo solo en la mitad de abajo: la foto queda viva arriba */}
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0b1b36]/95 via-[#0b1b36]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="text-xl font-extrabold drop-shadow md:text-2xl">{s.nombre}</p>
                  <p className="text-sm text-white/90 drop-shadow">{s.bajada}</p>
                  <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-bold text-[#0b1b36] transition group-hover:bg-[#B59963]">
                    Ver más <span className="transition group-hover:translate-x-1">→</span>
                  </span>
                </div>
              </NextLink>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CIERRE: aseguradoras + boton de WhatsApp */}
      <section className="relative pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl px-4">
          <div className="rounded-3xl border border-white/10 bg-white/5 px-6 py-10 text-center text-white backdrop-blur md:px-12">
            <p className="text-xs font-bold tracking-[0.16em] text-[#C2A46D]">TRABAJAMOS CON</p>
            <div className="mt-4 flex flex-wrap justify-center gap-x-10 gap-y-3 text-base font-bold text-white/85 md:text-lg">
              {aseguradoras.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
            <h2 className="mt-8 text-2xl font-extrabold md:text-3xl">¿No sabés cuál te conviene?</h2>
            <p className="mt-2 text-white/75">Contanos qué necesitás y te pasamos opciones comparadas.</p>
            <a href={waSeguro} target="_blank" rel="noopener noreferrer" className={`${BOTON_DORADO} mt-6`}>
              Hablar por WhatsApp
              <span className="transition group-hover/btn:translate-x-1.5">→</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}