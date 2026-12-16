import { NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { Resend } from 'resend'
import { asuntoLead, htmlLead } from '@/lib/leadMail'

const resend = new Resend(process.env.RESEND_API_KEY)

const FROM = process.env.RESEND_FROM ?? 'Leads <info@elegisancor.com.ar>'
const TO = (process.env.LEADS_EMAIL ?? '').split(',').map((m) => m.trim()).filter(Boolean)

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const {
      tipoIngreso,
      grupoFamiliar,
      nombre,
      localidad,
      telefono,
      planInteres,
      prepaga,
      prepagas,
      gclid,
      utm_source,
      utm_medium,
      utm_campaign,
      utm_term,
      utm_content,
      origen_url,
    } = body

    const tel = String(telefono ?? '').replace(/\D/g, '')

    if (!nombre || !String(nombre).trim()) {
      return NextResponse.json({ error: 'Faltan datos obligatorios' }, { status: 400 })
    }

    // Aceptamos de 8 a 13 numeros para no perder consultas por un formato raro
    if (tel.length < 8 || tel.length > 13) {
      return NextResponse.json({ error: 'Revisa el telefono' }, { status: 400 })
    }

    // El formulario de /prepagas puede mandar varias prepagas en una lista
    const listaPrepagas = Array.isArray(prepagas) ? prepagas.join(', ') : prepagas || null

    const { error } = await supabaseAdmin.from('jrgroup_leads').insert({
      nombre: String(nombre).trim(),
      telefono: tel,
      localidad: localidad || null,
      tipo_ingreso: tipoIngreso || null,
      grupo_familiar: grupoFamiliar || null,
      plan_interes: planInteres || null,
      prepaga: prepaga || null,
      prepagas: listaPrepagas,
      gclid: gclid || null,
      utm_source: utm_source || null,
      utm_medium: utm_medium || null,
      utm_campaign: utm_campaign || null,
      utm_term: utm_term || null,
      utm_content: utm_content || null,
      origen_url: origen_url || null,
    })

    if (error) {
      console.error('Error Supabase:', error)
      return NextResponse.json({ error: 'No se pudo guardar' }, { status: 500 })
    }

    // La consulta ya quedo guardada. Si el mail falla, no rompemos la respuesta.
    try {
      const lead = {
        nombre: String(nombre).trim(),
        telefono: tel,
        localidad,
        tipo_ingreso: tipoIngreso,
        grupo_familiar: grupoFamiliar,
        plan_interes: planInteres,
        prepaga: listaPrepagas || prepaga,
        utm_campaign,
        gclid,
      }

      const { error: mailError } = await resend.emails.send({
        from: FROM,
        to: TO,
        subject: asuntoLead(lead),
        html: htmlLead(lead, ''),
      })
      if (mailError) {
        console.error('Error Resend (consulta ya guardada):', mailError)
      }
    } catch (mailErr) {
      console.error('Error Resend (consulta ya guardada):', mailErr)
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('Error ruta contacto:', err)
    return NextResponse.json({ error: 'Error del servidor' }, { status: 500 })
  }
}