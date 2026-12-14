// Arma una tarjeta prolija (600x400) por cada logo de prepaga:
// recorta el borde sobrante del logo, lo centra y rellena con su color de fondo.
// Uso: node scripts/tarjetas-prepagas.mjs
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const ANCHO = 600;
const ALTO = 400;
const MARGEN = 0.18; // aire alrededor del logo (18% de cada lado)

// Logos con fondo degradado: se les fuerza un fondo liso
const fondoFijo = { avalian: { r: 255, g: 255, b: 255 } };

const slugs = [
  "sancor-salud", "avalian", "medife", "galeno", "premedic",
  "omint", "swiss-medical", "prevencion-salud", "hominis", "doctored",
];

const salida = path.join("public", "img", "tarjetas");
fs.mkdirSync(salida, { recursive: true });

for (const slug of slugs) {
  const origen = path.join("public", "img", `logo-${slug}.png`);
  if (!fs.existsSync(origen)) {
    console.log(`${origen}: NO EXISTE, se saltea`);
    continue;
  }
  // Color de fondo = pixel de la esquina de arriba a la izquierda
  const { data } = await sharp(origen).removeAlpha().extract({ left: 1, top: 1, width: 1, height: 1 }).raw().toBuffer({ resolveWithObject: true });
  const fondo = fondoFijo[slug] ?? { r: data[0], g: data[1], b: data[2] };

  // Pinta del color de fondo los pixeles casi iguales al fondo (borra recuadros y degradados suaves)
  const img = await sharp(origen).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = img.data;
  for (let i = 0; i < px.length; i += 3) {
    const dif = Math.max(Math.abs(px[i] - fondo.r), Math.abs(px[i + 1] - fondo.g), Math.abs(px[i + 2] - fondo.b));
    if (dif < 45) { px[i] = fondo.r; px[i + 1] = fondo.g; px[i + 2] = fondo.b; }
  }
  const limpio = sharp(px, { raw: { width: img.info.width, height: img.info.height, channels: 3 } });

  // Recorta el fondo sobrante alrededor del logo
  const recortado = await limpio.trim({ background: fondo, threshold: 10 }).png().toBuffer();

  // Lo achica para que entre con margen y lo centra en la tarjeta
  const logo = await sharp(recortado)
    .resize({ width: Math.round(ANCHO * (1 - 2 * MARGEN)), height: Math.round(ALTO * (1 - 2 * MARGEN)), fit: "inside" })
    .toBuffer();

  const destino = path.join(salida, `${slug}.png`);
  await sharp({ create: { width: ANCHO, height: ALTO, channels: 3, background: fondo } })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toFile(destino);

  const hex = "#" + [fondo.r, fondo.g, fondo.b].map((n) => n.toString(16).padStart(2, "0")).join("");
  console.log(`${destino}: listo (fondo ${hex})`);
}