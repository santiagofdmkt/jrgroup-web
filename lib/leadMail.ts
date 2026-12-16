export type LeadMail = {
  nombre: string
  telefono: string
  localidad?: string | null
  tipo_ingreso?: string | null
  grupo_familiar?: string | null
  plan_interes?: string | null
  utm_campaign?: string | null
  gclid?: string | null
  prepaga?: string | null
}

// Escapa texto antes de meterlo en el HTML del mail
export function esc(v: unknown): string {
  return String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export function asuntoLead(l: LeadMail): string {
  return `Nuevo lead JR Group: ${l.prepaga ?? 'Consulta'} - ${l.nombre}${l.localidad ? ` - ${l.localidad}` : ''}`
}

// "extra" es HTML opcional que se pega al final (lo usamos para los botones de derivar)
export function htmlLead(l: LeadMail, extra = ''): string {
  const tel = String(l.telefono ?? '').replace(/\D/g, '')
  return `
    <div style="font-family:sans-serif;max-width:480px;margin:0 auto;padding:24px;border:1px solid #e0e0f0;border-radius:12px">
      <h2 style="color:#0D2461;margin-bottom:16px">Nuevo lead</h2>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        <tr><td style="padding:8px 0;color:#666;width:140px">Nombre</td><td style="padding:8px 0;font-weight:600;color:#1a1a2e">${esc(l.nombre)}</td></tr>
        <tr><td style="padding:8px 0;color:#666">Teléfono</td><td style="padding:8px 0;font-weight:600;color:#1a1a2e">${esc(tel)}</td></tr>
        <tr><td style="padding:8px 0;color:#666">Localidad</td><td style="padding:8px 0;font-weight:600;color:#1a1a2e">${esc(l.localidad) || '—'}</td></tr>
        <tr><td style="padding:8px 0;color:#666">Tipo ingreso</td><td style="padding:8px 0;color:#1a1a2e">${esc(l.tipo_ingreso) || '—'}</td></tr>
        <tr><td style="padding:8px 0;color:#666">Grupo familiar</td><td style="padding:8px 0;color:#1a1a2e">${esc(l.grupo_familiar) || '—'}</td></tr>
        ${l.prepaga ? `<tr><td style="padding:8px 0;color:#666">Prepaga</td><td style="padding:8px 0;font-weight:600;color:#1D4447">${esc(l.prepaga)}</td></tr>` : ''}
        ${l.plan_interes ? `<tr><td style="padding:8px 0;color:#666">Plan interés</td><td style="padding:8px 0;font-weight:600;color:#F56400">${esc(l.plan_interes)}</td></tr>` : ''}
        ${l.utm_campaign ? `<tr><td style="padding:8px 0;color:#666">Campaña</td><td style="padding:8px 0;color:#1a1a2e">${esc(l.utm_campaign)}</td></tr>` : ''}
        ${l.gclid ? `<tr><td style="padding:8px 0;color:#666">Google Ads</td><td style="padding:8px 0;color:#0F9D58;font-size:12px">Vino de un anuncio</td></tr>` : ''}
      </table>
      <a href="https://wa.me/54${esc(tel)}" style="display:inline-block;margin-top:20px;background:#25D366;color:white;padding:12px 28px;border-radius:8px;text-decoration:none;font-weight:700;font-size:14px">Contactar por WhatsApp</a>
      ${extra}
    </div>
  `
}