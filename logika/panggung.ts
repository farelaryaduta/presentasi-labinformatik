import { reactive } from 'vue'
import type { Gaya } from '../components/Maskot.vue'

export { kurangiGerak } from './adegan'
/** Kejadian dari video demo yang harus diikuti maskot. `ke` naik setiap kejadian baru. */
export const aksi = reactive({ nama: '', ke: 0 })
export function kirimAksi(nama: string) { aksi.nama = nama; aksi.ke++ }

export interface Pose { x: number, y: number, s: number, gaya: Gaya, lihat?: [number, number] }
const LUAR: Pose = { x: -190, y: 1000, s: 0.9, gaya: 'diam' }, LUAR_KANAN: Pose = { ...LUAR, x: 2110 }
const DEMO: Pose = { x: 238, y: 838, s: 0.92, gaya: 'diam', lihat: [1, 0] }

/** Tempat dan sikap maskot di setiap adegan. x dan y adalah titik di antara kedua kakinya. */
export function pose(adegan: string, k: number): Pose {
  switch (adegan) {
    case 'pembuka': return { x: 1490, y: 962, s: 1.72, gaya: 'lambai' }
    // Adegan "dulu": kartunya belum ada, jadi maskot menunggu di luar panggung.
    case 'panggil': case 'tersebar': return LUAR
    case 'solusi': return { x: 1330, y: 318, s: 0.46, gaya: k >= 3 ? 'girang' : 'lambai', lihat: [k === 1 ? -1 : k === 3 ? 1 : 0, k ? 1 : 0] }
    case 'arsitektur': return { x: 222, y: 968, s: 0.62, gaya: k >= 2 ? 'tunjuk' : 'diam', lihat: [1, -0.6] }
    case 'jalan': return { x: 236, y: 912, s: 0.62, gaya: 'lambai', lihat: [1, -0.4] }
    // Kartunya baru jadi di akhir klip ini, jadi maskot belum ada.
    case 'demo-kartu': return { ...LUAR, y: DEMO.y }
    case 'demo-absensi': return DEMO
    case 'demo-tugas': return { ...DEMO, gaya: 'diam' }
    case 'demo-sertifikat': return { ...DEMO, gaya: k >= 3 ? 'sodor' : 'diam' }
    case 'tujuan': return { x: 1640, y: 962, s: 1.02, gaya: k ? 'bingung' : 'girang', lihat: [-1, 0] }
    case 'mutu': return LUAR_KANAN
    case 'evaluasi': return { x: 1740, y: 246, s: 0.36, gaya: k ? 'geleng' : 'diam', lihat: [-1, 0.6] }
    case 'pelajaran': return LUAR_KANAN
    case 'penutup': return { x: 1420, y: 980, s: 1.4, gaya: 'dada' }
  }
  return LUAR
}
