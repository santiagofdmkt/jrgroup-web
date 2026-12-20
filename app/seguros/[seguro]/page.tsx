// Pagina de cada seguro: /seguros/<slug>. Los textos salen de data/seguros.ts
import type { Metadata } from "next";
import NextImage from "next/image";
import NextLink from "next/link";
import { notFound } from "next/navigation";
import { linkWhatsapp } from "@/data/contacto";
import { seguros, buscarSeguro } from "@/data/seguros";

const AZUL = "#0b1b36";
const DORADO = "#B59963";

// Genera las 10 paginas al compilar
export function generateStaticParams() {
  return seguros.map((s) => ({ seguro: s.slug }));
}

// Titulo y descripcion para Google
export async function generateMetadata({ params }: { params: Promise<{ seguro: string }> }): Promise<Metadata> {
  const { seguro } = await params;
  const s = buscarSeguro(seguro);
  if (!s) return {};
  return { title: `${s.titulo} | JR Group`, description: `${s.lema} ${s.intro[0]}` };
}

export default async function PaginaSeguro({ params }: { params: Promise<{ seguro: string }> }) {
  const { seguro } = await params;
  const s = buscarSeguro(seguro);
  if (!s) notFound();

  const wa = linkWhatsapp(`Hola JR Group! Quiero cotizar un ${s.titulo}.`);
  const otros = seguros.filter((o) => o.slug !== s.slug).slice(0, 4);

  return (
    <div className="relative overflow-clip bg-gradient-to-b from-[#0b1b36] via-[#0e2547] to-[#0b1b36]">
      {/* Luces difusas de fondo: azul y dorado, sin verdes (paleta azul 20/12) */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[450px] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.38),transparent_70%)]" />
        <div className="absolute -right-40 top-[900px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(56,130,230,0.25),transparent_70%)]" />
        <div className="absolute -left-32 top-[1500px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.2),transparent_70%)]" />
        <div className="absolute -right-32 top-[2100px] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(42,111,214,0.3),transparent_70%)]" />
      </div>

      {/* 1. HERO con foto */}
      <section className="relative flex min-h-[460px] items-end overflow-hidden md:min-h-[540px]">
        <NextImage src={s.foto} alt={s.titulo} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1b36] via-[#0b1b36]/60 to-[#0b1b36]/10" />
        <div className="relative mx-auto w-full max-w-6xl px-4 pb-12 text-white md:pb-16">
          <p className="text-sm text-white/70">
            <NextLink href="/" className="hover:text-[#C2A46D]">Inicio</NextLink> ›{" "}
            <NextLink href="/seguros" className="hover:text-[#C2A46D]">Seguros</NextLink> › {s.nombre}
          </p>
          <span className="mt-4 inline-block rounded-md px-3 py-1.5 text-xs font-extrabold tracking-[0.18em]" style={{ backgroundColor: DORADO, color: AZUL }}>SEGUROS</span>
          <h1 className="mt-3 text-4xl font-extrabold leading-tight drop-shadow md:text-6xl">{s.titulo}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/85 md:text-xl">{s.lema}</p>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] px-8 py-4 text-lg font-bold text-[#0b1b36] shadow-lg ring-0 ring-[#C2A46D]/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4"
          >
            Cotizar por WhatsApp
            <span className="transition group-hover/btn:translate-x-1.5">→</span>
          </a>
        </div>
      </section>

      {/* 2. INTRO + BLOQUES de cobertura (tarjetas de vidrio) */}
      <section className="relative py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed text-white/80">
            {s.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {s.bloques.map((b) => (
              <div
                key={b.titulo}
                className={`${s.bloques.length === 1 ? "md:col-span-2 lg:col-span-3" : ""} rounded-2xl border-t-4 border-[#B59963] bg-white/5 p-6 shadow-xl ring-1 ring-white/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:bg-white/10`}
              >
                <h2 className="text-xl font-extrabold text-[#C2A46D]">{b.titulo}</h2>
                <ul className={`mt-4 grid gap-2.5 ${s.bloques.length === 1 ? "md:grid-cols-2 md:gap-x-10" : ""}`}>
                  {b.items.map((i) => (
                    <li key={i} className="flex gap-2.5 text-white/85">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#B59963] text-xs font-bold text-[#0b1b36]">✓</span>
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BANDA DE COTIZACION (azul, boton dorado) */}
      <section className="relative px-4 pb-14 md:pb-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-r from-[#0f2f6b] to-[#1550a8] p-8 text-white shadow-2xl ring-1 ring-[#B59963]/30 md:p-12">
          <div>
            <h2 className="text-3xl font-extrabold md:text-4xl">¿Cotizamos tu {s.titulo}?</h2>
            <p className="mt-2 text-lg text-white/80">{s.cierre}</p>
          </div>
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] px-8 py-4 text-lg font-bold text-[#0b1b36] shadow-lg ring-0 ring-[#C2A46D]/40 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-4"
          >
            Pedir cotización
            <span className="transition group-hover/btn:translate-x-1.5">→</span>
          </a>
        </div>
      </section>

      {/* 4. OTROS SEGUROS */}
      <section className="relative pb-16 md:pb-20">
        <div className="mx-auto max-w-6xl px-4">
          <div className="mb-8 h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />
          <h2 className="text-2xl font-extrabold text-white md:text-3xl">Otros seguros</h2>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {otros.map((o) => (
              <NextLink
                key={o.slug}
                href={`/seguros/${o.slug}`}
                className="group relative h-40 overflow-hidden rounded-2xl shadow-lg ring-0 ring-[#B59963] transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:ring-2 md:h-48"
              >
                <NextImage src={o.foto} alt={o.titulo} fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-[#0b1b36]/95 via-[#0b1b36]/45 to-transparent" />
                <span className="absolute bottom-4 left-4 text-lg font-extrabold text-white">{o.nombre}</span>
              </NextLink>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}