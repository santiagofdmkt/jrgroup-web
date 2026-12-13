// Pagina /seguros: todos los seguros en tarjetas. Los datos salen de data/seguros.ts
import type { Metadata } from "next";
import NextImage from "next/image";
import NextLink from "next/link";
import { linkWhatsapp } from "@/data/contacto";
import { seguros } from "@/data/seguros";

export const metadata: Metadata = {
  title: "Seguros | JR Group",
  description: "Seguros de auto, hogar, vida, comercio, ART, caución y más. Comparamos las principales aseguradoras del país por vos.",
};

export default function PaginaSeguros() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#0b1b36] via-[#0f2a3a] to-[#122d2f]">
      {/* Luces difusas de fondo, igual que la home y el footer */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.38),transparent_70%)]" />
        <div className="absolute -right-40 top-[400px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(23,179,166,0.28),transparent_70%)]" />
        <div className="absolute -left-40 top-[1000px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.2),transparent_70%)]" />
      </div>

      <section className="relative py-14 text-white md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <span className="inline-block rounded-md bg-[#B59963] px-3 py-1.5 text-xs font-extrabold tracking-[0.18em] text-[#122d2f]">SEGUROS</span>
          <h1 className="mt-4 text-4xl font-extrabold md:text-6xl">Asegurá lo tuyo</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80 md:text-xl">Comparamos las principales aseguradoras del país y te asesoramos antes y después de contratar.</p>
          <a
            href={linkWhatsapp("Hola JR Group! Quiero cotizar un seguro.")}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] px-8 py-4 text-lg font-bold text-[#122d2f] shadow-lg ring-0 ring-[#C2A46D]/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4"
          >
            Cotizar un seguro
            <span className="transition group-hover/btn:translate-x-1.5">→</span>
          </a>
        </div>
      </section>

      <section className="relative pb-16 md:pb-24">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 px-4 md:grid-cols-3 md:gap-5 lg:grid-cols-5">
          {seguros.map((s) => (
            <NextLink
              key={s.slug}
              href={`/seguros/${s.slug}`}
              className="group relative h-52 overflow-hidden rounded-2xl shadow-lg ring-0 ring-[#B59963] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 md:h-64"
            >
              <NextImage src={s.foto} alt={s.titulo} fill sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#122d2f] via-[#122d2f]/50 to-transparent" />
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
      </section>
    </div>
  );
}