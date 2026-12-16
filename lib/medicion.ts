// Avisa a Google Tag Manager que un formulario se envio bien.
// En GTM, el activador "Formulario enviado" escucha este evento
// y la etiqueta lo manda a Analytics como generate_lead.

type VentanaConDataLayer = Window & { dataLayer?: Record<string, unknown>[] };

export function avisarLead(prepaga: string) {
  if (typeof window === "undefined") return;
  const w = window as VentanaConDataLayer;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push({ event: "formulario_enviado", prepaga });
}