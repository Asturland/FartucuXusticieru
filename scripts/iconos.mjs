// Genera los iconos PNG de la PWA (plato sobre fondo verde) sin dependencias.
import { writeFileSync } from 'node:fs'
import { deflateSync } from 'node:zlib'

const crcTabla = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})
const crc = (b) => { let c = ~0; for (const x of b) c = crcTabla[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0 }
const trozo = (tipo, datos) => {
  const t = Buffer.concat([Buffer.from(tipo), datos])
  const len = Buffer.alloc(4); len.writeUInt32BE(datos.length)
  const c = Buffer.alloc(4); c.writeUInt32BE(crc(t))
  return Buffer.concat([len, t, c])
}

function png(lado) {
  const filas = []
  const centro = lado / 2
  for (let y = 0; y < lado; y++) {
    const fila = [0]
    for (let x = 0; x < lado; x++) {
      const r = Math.hypot(x + 0.5 - centro, y + 0.5 - centro) / lado
      // fondo verde, plato blanco, borde crema y "comida" mostaza
      const color = r < 0.17 ? [224, 165, 38] : r < 0.25 ? [255, 253, 249] : r < 0.31 ? [240, 232, 216] : r < 0.33 ? [255, 253, 249] : [47, 107, 69]
      fila.push(...color)
    }
    filas.push(Buffer.from(fila))
  }
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(lado, 0); ihdr.writeUInt32BE(lado, 4); ihdr[8] = 8; ihdr[9] = 2
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), trozo('IHDR', ihdr), trozo('IDAT', deflateSync(Buffer.concat(filas))), trozo('IEND', Buffer.alloc(0))])
}

for (const lado of [192, 512]) writeFileSync(new URL(`../public/icon-${lado}.png`, import.meta.url), png(lado))
