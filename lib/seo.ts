import type { Metadata } from "next";
import { buscarPrepaga } from "@/data/prepagas";

// Arma el titulo y la descripcion de Google de cada landing de prepaga
// usando tituloSeo y descripcionSeo de data/prepagas.ts.
export function metadataPrepaga(slug: string): Metadata {
  const p = buscarPrepaga(slug);
  if (!p) return {};
  return {
    title: p.tituloSeo,
    description: p.descripcionSeo,
    alternates: { canonical: `/${p.slug}` },
  };
}