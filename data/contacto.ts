// Datos de contacto de JR Group. Si cambia un numero o mail, se cambia solo aca.

export const contacto = {
  whatsapp: "5491121625672", // sin +, sin espacios ni guiones
  whatsappVisible: "+54 9 11 2162-5672",
  mensajeWhatsapp: "Hola JR Group! Quiero cotizar una prepaga.",
  email: "info@jrgroup.com.ar",
  instagram: "https://www.instagram.com/jr_group__vida_retiro_salud/",
  facebook: "https://www.facebook.com/jrgroup",
};

export function linkWhatsapp(mensaje: string = contacto.mensajeWhatsapp): string {
  return `https://wa.me/${contacto.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}