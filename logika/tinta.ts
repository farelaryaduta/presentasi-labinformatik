/**
 * Mesin tinta: mengubah garis tengah menjadi goresan spidol yang tebalnya berubah dan tepinya kasar.
 * Setiap goresan punya tiga versi. Bergantian menampilkannya membuat gambar "hidup" seperti animasi tangan.
 */
export const WARNA = {
  kertas: '#faf8f4', putih: '#fffefb', tinta: '#2b2620', redup: '#857b6e', garis: '#cfc6b8',
  biru: '#2f49d1', kuning: '#fcc039', oker: '#b87a00', hijau: '#1b7a55', merah: '#d6402b',
} as const
export type Titik = [number, number]
export interface Goresan { ki: Titik[], ka: Titik[], tengah: Titik[], panjang: number }
export const VERSI = 3

export function acak(biji: number) {
  let a = (biji * 2654435761) >>> 0
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
}
/** Derau halus satu dimensi, nilainya sekitar -1 sampai 1. */
function derau(biji: number) {
  const r = acak(biji), v = Array.from({ length: 64 }, () => r() * 2 - 1)
  return (x: number) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return v[i & 63] * (1 - u) + v[(i + 1) & 63] * u }
}
export function biji(teks: string) { let h = 7; for (let i = 0; i < teks.length; i++) h = (Math.imul(h, 31) + teks.charCodeAt(i)) | 0; return Math.abs(h) % 99991 }

/** Titik-titik di sepanjang garis tengah menjadi satu goresan. */
export function gores(p: Titik[], tebal: number, b: number, versi = 0, goyang = 1): Goresan {
  const n = p.length, dx = derau(b + 11), dy = derau(b + 23), vx = derau(b + 101 * (versi + 1)), vy = derau(b + 211 * (versi + 1)), dw = derau(b + 37 + versi * 5), r = acak(b + versi * 977 + 3)
  const tengah: Titik[] = [], ki: Titik[] = [], ka: Titik[] = []
  let s = 0
  for (let i = 0; i < n; i++) {
    if (i) s += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])
    const g = goyang * Math.min(1.5, 0.55 + tebal * 0.13)
    tengah.push([p[i][0] + (dx(s / 46) * 1.15 + vx(s / 30) * 0.5) * g, p[i][1] + (dy(s / 46) * 1.15 + vy(s / 30) * 0.5) * g])
  }
  let jarak = 0
  for (let i = 0; i < n; i++) {
    const a = tengah[Math.max(0, i - 1)], c = tengah[Math.min(n - 1, i + 1)]
    const L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1, nx = -(c[1] - a[1]) / L, ny = (c[0] - a[0]) / L
    if (i) jarak += Math.hypot(tengah[i][0] - tengah[i - 1][0], tengah[i][1] - tengah[i - 1][1])
    const ujung = n < 8 ? 0.95 : Math.min(1, 0.62 + Math.min(i, n - 1 - i) * 0.2)
    const h = tebal / 2 * (1 + dw(jarak / 24) * 0.17) * ujung, e = Math.min(1.7, tebal * 0.13)
    ki.push([tengah[i][0] + nx * (h + (r() - 0.5) * e), tengah[i][1] + ny * (h + (r() - 0.5) * e)])
    ka.push([tengah[i][0] - nx * (h + (r() - 0.5) * e), tengah[i][1] - ny * (h + (r() - 0.5) * e)])
  }
  return { ki, ka, tengah, panjang: s }
}
const f = (v: number) => v.toFixed(1)
/** Poligon goresan sampai bagian ke-k (0 sampai 1), dipakai untuk efek menggambar. */
export function poligon(g: Goresan, k = 1) {
  const m = Math.max(2, Math.round(g.ki.length * k))
  let d = 'M'
  for (let i = 0; i < m; i++) d += `${f(g.ki[i][0])} ${f(g.ki[i][1])} `
  for (let i = m - 1; i >= 0; i--) d += `${f(g.ka[i][0])} ${f(g.ka[i][1])} `
  return `${d}Z`
}
export const bidang = (g: Goresan) => `M${g.tengah.map(t => `${f(t[0])} ${f(t[1])}`).join(' ')}Z`

let alat: SVGPathElement | undefined
const simpan = new Map<string, Titik[]>()
export function contoh(d: string, langkah = 3): Titik[] {
  const kunci = `${langkah}|${d}`
  const ada = simpan.get(kunci)
  if (ada) return ada
  alat ??= document.createElementNS('http://www.w3.org/2000/svg', 'path')
  alat.setAttribute('d', d)
  const L = alat.getTotalLength(), n = Math.max(3, Math.round(L / langkah)), out: Titik[] = []
  for (let i = 0; i <= n; i++) { const q = alat.getPointAtLength(L * i / n); out.push([q.x, q.y]) }
  simpan.set(kunci, out)
  return out
}
/** Memecah "M... M..." menjadi goresan terpisah. */
export const pecah = (d: string | string[]) => (Array.isArray(d) ? d : [d]).flatMap(x => x.split(/(?=M)/)).map(x => x.trim()).filter(Boolean)

export function lengkung(a: Titik, b: Titik, c: Titik, n = 18): Titik[] {
  const o: Titik[] = []
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]) }
  return o
}

/** Kotak bergaris dobel yang sisinya sedikit lewat dari sudut, seperti dicoret cepat dengan spidol. */
export function kotak(x: number, y: number, w: number, h: number, b = 1, dobel = true) {
  const r = acak(b + 5), j = (s: number) => (r() - 0.5) * 2 * s, out: string[] = []
  for (let k = 0; k < (dobel ? 2 : 1); k++) {
    const l = 3.6 + k * 1.6
    const sisi = (x1: number, y1: number, x2: number, y2: number) => {
      const mx = (x1 + x2) / 2 + j(l * 0.8), my = (y1 + y2) / 2 + j(l * 0.8)
      return `M${f(x1 + j(l))} ${f(y1 + j(l))} Q${f(mx)} ${f(my)} ${f(x2 + j(l))} ${f(y2 + j(l))}`
    }
    out.push(sisi(x - 3, y, x + w + 3, y), sisi(x + w, y - 3, x + w, y + h + 3), sisi(x + w + 3, y + h, x - 3, y + h), sisi(x, y + h + 3, x, y - 3))
  }
  return out
}
/** Panah dobel dari a ke b dengan kelengkungan tertentu. */
export function panah(a: Titik, b: Titik, lengkungan = 0, bj = 1, kepala = 20) {
  const r = acak(bj + 9), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L
  const c = (g: number): Titik => [(a[0] + b[0]) / 2 + nx * (lengkungan + g), (a[1] + b[1]) / 2 + ny * (lengkungan + g)]
  const c1 = c(0), c2 = c((r() - 0.5) * 12)
  const sudut = Math.atan2(b[1] - c1[1], b[0] - c1[0]), ek = (s: number) => `${f(b[0] - Math.cos(sudut + s) * kepala)} ${f(b[1] - Math.sin(sudut + s) * kepala)}`
  return [`M${a.map(f).join(' ')} Q${c1.map(f).join(' ')} ${b.map(f).join(' ')}`, `M${f(a[0] + r() * 5)} ${f(a[1] + r() * 5)} Q${c2.map(f).join(' ')} ${b.map(f).join(' ')}`, `M${ek(0.46)} L${b.map(f).join(' ')} L${ek(-0.46)}`]
}
/** Lingkaran penanda yang digambar lebih dari satu putaran. */
export function lingkar(cx: number, cy: number, rx: number, ry: number, bj = 1, putaran = 1.14) {
  const r = acak(bj + 3), n = 40, a0 = -2.3 + r() * 0.4
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n, a = a0 + t * Math.PI * 2 * putaran, k = 1 + (t - 0.5) * 0.09 + Math.sin(a * 2 + r() * 0.1) * 0.012
    d += `${i ? 'L' : 'M'}${f(cx + Math.cos(a) * rx * k)} ${f(cy + Math.sin(a) * ry * k)} `
  }
  return d
}
