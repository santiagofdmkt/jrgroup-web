"use client";

import NextLink from "next/link";
import NextImage from "next/image";
import { contacto, linkWhatsapp } from "@/data/contacto";
import { prepagas } from "@/data/prepagas";

// Colores de la marca: verde petroleo y dorado (paleta del duenio)
const titulo = "mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#C2A46D]";
const enlace = "group inline-flex items-center gap-1.5 text-white/75 transition hover:text-white";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#122d2f] text-white">
      {/* Luces de fondo y linea dorada arriba */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#1D4447] via-[#B59963] to-[#1D4447]" />
        <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(45,110,114,0.5),transparent_70%)]" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(181,153,99,0.2),transparent_70%)]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-4 pb-10 pt-14 sm:gap-12 lg:grid-cols-[1.3fr_1.2fr_1fr_0.8fr] lg:pb-12 lg:pt-16">
        {/* Marca */}
        <div className="col-span-2 sm:col-span-1">
          <div className="inline-flex rounded-2xl bg-white px-4 py-3 shadow-lg shadow-black/20">
            <NextImage src="/img/logo-jr-group.png" alt="JR Group Seguros y Prepagas" width={174} height={64} className="h-12 w-auto" />
          </div>
          <p className="mt-6 text-sm leading-relaxed text-white/70">
            <strong className="text-white">Asesores de Seguros y Prepagas.</strong> Comparamos las principales
            aseguradoras y prepagas del país para que elijas <strong className="text-white">lo que más te conviene</strong>.
            Sin costo extra: pedí tu cotización y <strong className="text-[#C2A46D]">recibila en minutos</strong>.
          </p>
        </div>

        {/* Prepagas */}
        <div className="col-span-2 sm:col-span-1">
          <h3 className={titulo}>Prepagas</h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {prepagas.map((p) => (
              <li key={p.slug}>
                <NextLink href={`/${p.slug}`} className={enlace}>
                  <span className="text-[#C2A46D] transition group-hover:translate-x-0.5">›</span>
                  {p.nombre}
                </NextLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h3 className={titulo}>Contacto</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <a
                href={linkWhatsapp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-4 py-2 font-bold text-white shadow-lg shadow-emerald-500/20 transition hover:-translate-y-0.5 hover:bg-emerald-400"
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-white" />
                WhatsApp
              </a>
              <p className="mt-2 font-semibold text-white">{contacto.whatsappVisible}</p>
            </li>
            <li>
              <a href={`mailto:${contacto.email}`} className={enlace}>
                <span className="text-[#C2A46D]">✉</span>
                {contacto.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Redes */}
        <div>
          <h3 className={titulo}>Seguinos</h3>
          <div className="flex flex-wrap gap-2">
            <a
              href={contacto.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#B59963] hover:bg-[#B59963]"
            >
              Instagram
            </a>
            <a
              href={contacto.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:border-[#B59963] hover:bg-[#B59963]"
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Datos legales (obligatorios para productores de seguros) */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto grid max-w-6xl gap-4 px-4 py-5 text-xs text-white/60 sm:grid-cols-3">
          <p><strong className="text-white/85">N.° de inscripción en SSN:</strong> 106938</p>
          <p><strong className="text-white/85">Atención al asegurado:</strong> 0800 666 8400</p>
          <p><strong className="text-white/85">Organismo de control:</strong> www.argentina.gob.ar/ssn</p>
        </div>
      </div>

      {/* Barra final */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-5 text-xs text-white/60 sm:flex-row sm:justify-between">
          <p>
            &copy; 2026 <strong className="text-white">JR Group</strong> · Asesores de seguros y prepagas
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Volver arriba"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-gradient-to-br from-[#C2A46D] to-[#B59963] text-lg font-bold text-white shadow-lg shadow-[#B59963]/30 transition hover:-translate-y-1"
          >
            ↑
          </button>
          <p>
            Asesoramiento <strong className="text-[#C2A46D]">gratuito y sin compromiso</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}