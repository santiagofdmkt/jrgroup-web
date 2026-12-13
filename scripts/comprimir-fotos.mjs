// Achica y comprime las fotos de public/img/home y public/img/seguros.
// Deja cada foto con 1920 px de ancho como maximo y calidad 78.
// Uso (una sola vez, desde la carpeta del proyecto): node scripts/comprimir-fotos.mjs
import sharp from "sharp";
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const carpetas = ["public/img/home", "public/img/seguros"];
const ANCHO_MAX = 1920;

for (const carpeta of carpetas) {
  for (const nombre of await readdir(carpeta)) {
    const ext = path.extname(nombre).toLowerCase();
    if (![".jpg", ".jpeg", ".webp", ".png"].includes(ext)) continue;

    const archivo = path.join(carpeta, nombre);
    const original = await readFile(archivo);
    let foto = sharp(original).rotate().resize({ width: ANCHO_MAX, withoutEnlargement: true });

    if (ext === ".webp") foto = foto.webp({ quality: 78 });
    else if (ext === ".png") foto = foto.png({ compressionLevel: 9 });
    else foto = foto.jpeg({ quality: 78, mozjpeg: true });

    const nueva = await foto.toBuffer();
    if (nueva.length < original.length) {
      await writeFile(archivo, nueva);
      console.log(`${archivo}: ${Math.round(original.length / 1024)} KB -> ${Math.round(nueva.length / 1024)} KB`);
    } else {
      console.log(`${archivo}: ya estaba liviana (${Math.round(original.length / 1024)} KB)`);
    }
  }
}