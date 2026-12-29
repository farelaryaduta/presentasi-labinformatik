import { reactive } from 'vue'
import type { Gaya } from '../components/Maskot.vue'

export { kurangiGerak } from './adegan'
/** Kejadian dari video demo yang harus diikuti maskot. `ke` naik setiap kejadian baru. */
export const aksi = reactive({ nama: '', ke: 0 })
export function kirimAksi(nama: string) { aksi.nama = nama; aksi.ke++ }

/** Demo berjalan sendiri. `main` menyala selama video bergerak, `jeda` dinyalakan dengan tombol A di jendela mana pun. */
export const demo = reactive({ main: false, jeda: false })
const saluran = typeof BroadcastChannel === 'undefined' ? undefined : new BroadcastChannel('demo-jeda')
if (saluran) saluran.onmessage = (e) => { demo.jeda = !!e.data }
export function gantiJeda() { demo.jeda = !demo.jeda; saluran?.postMessage(demo.jeda) }

export interface Pose { x: number, y: number, s: number, gaya: Gaya, lihat?: [number, number] }
const LUAR: Pose = { x: -190, y: 1000, s: 0.9, gaya: 'diam' }, LUAR_KANAN: Pose = { ...LUAR, x: 2110 }
const DEMO: Pose = { x: 238, y: 838, s: 0.92, gaya: 'diam', lihat: [1, 0] }

/** Tempat dan sikap maskot di setiap adegan. x dan y adalah titik di antara kedua kakinya. */
export function pose(adegan: string, k: number): Pose {
  switch (adegan) {
    case 'pembuka': return { x: 1490, y: 962, s: 1.72, gaya: 'lambai' }
    // Adegan "dulu": kartunya belum ada, jadi maskot menunggu di luar panggung.
    case 'panggil': case 'tersebar': return LUAR
    // Kartu masuk dari kanan saat sistemnya diperkenalkan.
    case 'pertanyaan': return LUAR_KANAN
    case 'perkenalan': return { x: 1300, y: 1010, s: 0.72, gaya: 'lambai' }
    case 'solusi': return { x: 1330, y: 318, s: 0.46, gaya: k >= 3 ? 'girang' : 'lambai', lihat: [k === 1 ? -1 : k === 3 ? 1 : 0, k ? 1 : 0] }
    case 'arsitektur': return { x: 960, y: 1000, s: 0.62, gaya: k ? 'tunjuk' : 'diam', lihat: [k ? 1 : 0, -0.6] }
    case 'integrasi': return { x: 270, y: 760, s: 0.5, gaya: k ? 'girang' : 'lambai', lihat: [1, k ? 0.5 : -0.4] }
    case 'jalan': return { x: 236, y: 912, s: 0.62, gaya: 'lambai', lihat: [1, -0.4] }
    // Selama demo maskot memegang laptop dan menjalankan aplikasinya.
    case 'demo-kartu': case 'demo-absensi': return DEMO
    case 'demo-tugas': return { ...DEMO, gaya: 'diam' }
    case 'demo-sertifikat': return { ...DEMO, gaya: k >= 3 ? 'tunjuk' : 'diam' }
    case 'buat-apa': return { x: 236, y: 950, s: 0.86, gaya: k ? 'tunjuk' : 'bingung', lihat: [1, k ? 0 : -0.3] }
    case 'me': return { x: 320, y: 1034, s: 0.5, gaya: 'tunjuk', lihat: [1, -0.4] }
    // Di situs kritik identitas tidak ditanyakan, jadi maskotnya memakai kantong kertas.
    case 'kritik': return k ? { x: 650, y: 1050, s: 0.54, gaya: 'girang', lihat: [1, -0.4] } : { x: 1330, y: 990, s: 1.2, gaya: 'bingung', lihat: [-0.6, -0.3] }
    case 'tujuan': return { x: 1640, y: 962, s: 1.02, gaya: k ? 'girang' : 'lambai', lihat: [-1, 0] }
    case 'mutu': return LUAR_KANAN
    case 'evaluasi': return { x: 1740, y: 246, s: 0.36, gaya: k ? 'girang' : 'diam', lihat: [-1, 0.6] }
    // Masuk saat pelajaran ketiga: praktikannya yang harus nyaman.
    case 'pelajaran': return k >= 2 ? { x: 1540, y: 574, s: 0.72, gaya: 'girang', lihat: [-0.4, 0.6] } : LUAR_KANAN
    case 'penutup': return { x: 1420, y: 980, s: 1.4, gaya: 'dada' }
    case 'cobain': return { x: 226, y: 1016, s: 0.72, gaya: 'tunjuk', lihat: [1, 0] }
  }
  return LUAR
}
