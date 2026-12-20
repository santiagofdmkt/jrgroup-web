"use client";

import NextImage from "next/image";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const menu = [
  { texto: "Inicio", href: "/" },
  { texto: "Seguros", href: "/#seguros" },
  { texto: "Prepagas", href: "/prepagas" },
  { texto: "Quiénes somos", href: "/#quienes-somos" },
  { texto: "Contacto", href: "/#contacto" },
];

export default function Header() {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();

  // Links a secciones de la home (/#seguros, /#contacto...): si ya estamos en la home,
  // bajamos a la seccion a mano, asi funciona aunque se toque el mismo link dos veces
  function irA(e: React.MouseEvent, href: string) {
    setAbierto(false);
    if (pathname === "/" && href.startsWith("/#")) {
      const seccion = document.getElementById(href.slice(2));
      if (seccion) {
        e.preventDefault();
        seccion.scrollIntoView({ behavior: "smooth" });
        history.replaceState(null, "", href);
      }
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-[#0b1b36]/90 shadow-lg shadow-black/20 backdrop-blur-md">
      {/* Barra principal: logo escudo + menu + boton dorado */}
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <NextLink href="/" onClick={() => setAbierto(false)}>
          <NextImage
            src="/img/logo-jr-escudo-claro.png"
            alt="JR Group - Protección integral, salud y retiro"
            width={776}
            height={200}
            priority
            className="h-12 w-auto md:h-14"
          />
        </NextLink>

        <nav className="hidden items-center gap-7 md:flex">
          {menu.map((item) => (
            <NextLink
              key={item.href}
              href={item.href}
              onClick={(e) => irA(e, item.href)}
              className="group/item relative py-2 text-sm font-semibold uppercase tracking-wide text-white/85 transition hover:text-[#C2A46D]"
            >
              {item.texto}
              {/* Rayita dorada que crece al pasar el mouse */}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#B59963] transition duration-300 group-hover/item:scale-x-100" />
            </NextLink>
          ))}
          <NextLink
            href="/#contacto"
            onClick={(e) => irA(e, "/#contacto")}
            className="rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#0b1b36] shadow-md ring-0 ring-[#C2A46D]/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:ring-4"
          >
            Cotizá gratis
          </NextLink>
        </nav>

        {/* Boton hamburguesa (solo celular) */}
        <button
          type="button"
          aria-label="Abrir menú"
          onClick={() => setAbierto(!abierto)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className="block h-0.5 w-6 bg-[#C2A46D]" />
          <span className="block h-0.5 w-6 bg-[#C2A46D]" />
          <span className="block h-0.5 w-6 bg-[#C2A46D]" />
        </button>
      </div>

      {/* Linea dorada fina abajo del header */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#B59963]/60 to-transparent" />

      {/* Menu desplegable del celular */}
      {abierto && (
        <nav className="bg-[#0b1b36] px-4 pb-4 md:hidden">
          {menu.map((item) => (
            <NextLink
              key={item.href}
              href={item.href}
              onClick={(e) => irA(e, item.href)}
              className="block border-b border-white/10 py-3 text-sm font-semibold uppercase text-white/85 hover:text-[#C2A46D]"
            >
              {item.texto}
            </NextLink>
          ))}
          <NextLink
            href="/#contacto"
            onClick={(e) => irA(e, "/#contacto")}
            className="mt-4 block rounded-xl bg-gradient-to-r from-[#B59963] to-[#C2A46D] py-3 text-center text-sm font-bold uppercase text-[#0b1b36]"
          >
            Cotizá gratis
          </NextLink>
        </nav>
      )}
    </header>
  );
}