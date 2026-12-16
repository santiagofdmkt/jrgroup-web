import type { MetadataRoute } from "next";
import { prepagas } from "@/data/prepagas";
import { seguros } from "@/data/seguros";

const BASE = "https://jrgroup.com.ar";

export default function sitemap(): MetadataRoute.Sitemap {
  const fijas = ["", "/prepagas", "/seguros"].map((ruta) => ({
    url: `${BASE}${ruta}`,
    changeFrequency: "monthly" as const,
    priority: ruta === "" ? 1 : 0.8,
  }));

  const paginasPrepagas = prepagas.map((p) => ({
    url: `${BASE}/${p.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const paginasSeguros = seguros.map((s) => ({
    url: `${BASE}/seguros/${s.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...fijas, ...paginasPrepagas, ...paginasSeguros];
}