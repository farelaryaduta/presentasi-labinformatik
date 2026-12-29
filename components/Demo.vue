<script setup lang="ts">
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { buatAdegan } from '../logika/adegan'
import { demo, kirimAksi } from '../logika/panggung'
import { WARNA, kotak, lingkar, panah } from '../logika/tinta'

/** Coretan di atas video. Waktu dalam detik klip, posisi dalam piksel layar 1360 x 765. */
export interface Tanda { t: number, z: number, x: number, y: number, rx: number, ry: number, warna?: 'merah' | 'hijau' | 'biru', teks?: string, tx?: number, ty?: number, lengkung?: number }
const props = defineProps<{ judul: string, klip: string, jeda: number[], teks: string[], tanda?: Tanda[], aksi?: [number, string][], tahan: number[], catatan: string }>()

// Demo mengalir seperti video. `tahan` adalah detik diam sesudah tiap adegan; adegan tanpa `tahan` menunggu klik.
// LAJU di atas 1 mempercepat semuanya, di bawah 1 memperlambat.
const LAJU = 1
const { aktif, k: klik, cetak, diam, pratinjau } = buatAdegan()
const nav = useSlideContext().$nav as any
const k = computed(() => Math.min(klik.value, props.jeda.length - 1)), lewat = ref(0)
const lama = props.jeda.map((z, i) => (z - (props.jeda[i - 1] ?? 0) + (props.tahan[i] ?? 0)) / LAJU), total = lama.reduce((a, b) => a + b, 0)
const lanjut = computed(() => props.tahan[k.value] !== undefined)
const garisWaktu = computed(() => Math.min(1, (lama.slice(0, k.value).reduce((a, b) => a + b, 0) + Math.min(lewat.value, lama[k.value])) / total))
const video = ref<HTMLVideoElement>(), waktu = ref(cetak ? props.jeda.at(-1)! : 0)
const LX = 470, LY = 100, LW = 1360, LH = 765
let lalu = 0, raf = 0, jam = 0, sudah = false
function mainkan(v: HTMLVideoElement) {
  v.playbackRate = LAJU
  if (!demo.jeda) v.play().catch(() => {})
}
function maju(v: HTMLVideoElement, dt: number) {
  if (demo.jeda || sudah) return
  lewat.value += dt
  if (!lanjut.value) return
  const tiba = v.currentTime >= props.jeda[k.value] - 0.08
  // Bila video macet, demo tetap lanjut setelah 12 detik.
  if (lewat.value >= lama[k.value] && (tiba || lewat.value > lama[k.value] + 12)) { sudah = true; nav.value.next() }
}
function pantau(kini: number) {
  const v = video.value, dt = Math.min(0.25, Math.max(0, (kini - jam) / 1000))
  jam = kini
  if (v && aktif.value && !pratinjau) {
    maju(v, dt)
    demo.main = !v.paused
    // Waktu coretan tidak boleh mundur di titik berhenti; mundur satu bingkai saja membuat coretannya berkedip.
    const batas = props.jeda[k.value], t = v.currentTime
    if (!v.paused) {
      for (const [w, a] of props.aksi ?? []) if (w > lalu && w <= t) kirimAksi(a)
      if (t >= batas) v.pause()
    }
    lalu = t; waktu.value = t
  }
  raf = requestAnimationFrame(pantau)
}
watch(k, (baru, dulu) => {
  const v = video.value
  lewat.value = 0; sudah = false
  if (!v || !aktif.value) return
  if (baru > dulu && baru > 0) {
    const mulai = props.jeda[baru - 1]
    if (Math.abs(v.currentTime - mulai) > 0.25) v.currentTime = mulai
    lalu = mulai
    mainkan(v)
  }
  else { v.pause(); v.currentTime = lalu = props.jeda[baru] }
})
watch(aktif, (ya) => {
  const v = video.value
  if (!v) return
  lewat.value = 0; sudah = false
  v.pause()
  if (!ya) demo.main = false
  if (ya) v.currentTime = lalu = props.jeda[k.value]
})
watch(() => demo.jeda, (berhenti) => {
  const v = video.value
  if (!v || !aktif.value || pratinjau) return
  if (berhenti) v.pause()
  else if (k.value > 0 && v.currentTime < props.jeda[k.value] - 0.08) mainkan(v)
})
onMounted(() => { if (!cetak) raf = requestAnimationFrame(pantau) })
onUnmounted(() => cancelAnimationFrame(raf))
const warna = { merah: WARNA.merah, hijau: WARNA.hijau, biru: WARNA.biru }
</script>

<template>
  <section>
    <div class="layar" :style="{ left: `${LX}px`, top: `${LY}px`, width: `${LW}px`, height: `${LH}px` }">
      <img v-if="cetak" :src="`/demo/${klip}-akhir.jpg`" :alt="judul"><video v-else ref="video" :src="`/demo/${klip}.mp4`" :poster="`/demo/${klip}-awal.jpg`" muted playsinline preload="auto" />
    </div>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="kotak(LX - 2, 44, LW + 4, LY + LH - 42, 21)" :w="5.4" :lama=".7" :langsung="diam" /><Gores :d="`M${LX} ${LY - 2} L${LX + LW} ${LY - 3}`" :w="4.4" :tunda=".4" />
      <Gores v-for="(c, i) in [WARNA.merah, WARNA.kuning, WARNA.hijau]" :key="c" :d="lingkar(LX + 34 + i * 34, 72, 10, 10, i + 2, 1.05)" :isi="c" :w="3.6" :tunda=".5 + i * .07" />
      <template v-for="(q, i) in tanda" :key="i">
        <g v-if="waktu >= q.t && waktu < q.z">
          <Gores :d="lingkar(LX + q.x, LY + q.y, q.rx, q.ry, i + 5)" :w="6" :warna="warna[q.warna ?? 'merah']" :lama=".45" />
          <Gores v-if="q.teks" :d="panah([LX + q.tx!, LY + q.ty!], [LX + q.x + (q.tx! > q.x + q.rx ? q.rx + 12 : q.tx! < q.x - q.rx ? -q.rx - 12 : 0), LY + q.y + (Math.abs(q.tx! - q.x) > q.rx ? 0 : q.ty! > q.y ? q.ry + 12 : -q.ry - 12)], q.lengkung ?? 30, i + 3, 20)" :w="5" :warna="warna[q.warna ?? 'merah']" :tunda=".3" :lama=".35" />
        </g>
      </template>
    </svg>
    <template v-for="(q, i) in tanda" :key="i"><p v-if="q.teks && waktu >= q.t + .3 && waktu < q.z" class="coret" :style="{ left: `${LX + q.tx!}px`, top: `${LY + q.ty!}px`, color: warna[q.warna ?? 'merah'] }">{{ q.teks }}</p></template>
    <p class="alamat">Portal Lab Informatika</p>
    <h2 v-for="(t, i) in [judul, ...teks]" :key="i" :class="{ ada: k === i }">{{ t }}</h2>
    <p class="catatan">{{ catatan }}</p>
    <template v-if="!cetak"><i class="waktu" :style="{ transform: `scaleX(${garisWaktu})` }" /><p v-if="demo.jeda" class="jeda">dijeda, tekan A untuk lanjut</p></template>
  </section>
</template>

<style scoped>
section { position: absolute; inset: 0; }
.layar { position: absolute; overflow: hidden; background: #fff; }
.layar video, .layar img { display: block; width: 100%; height: 100%; }
.alamat { position: absolute; left: 470px; width: 1360px; top: 54px; text-align: center; font: 400 27px/1.4 var(--tulis); color: var(--redup); }
h2 { position: absolute; left: 470px; top: 900px; width: 1360px; font-size: 54px; line-height: 1.12; opacity: 0; transition: opacity 120ms ease; }
h2.ada { opacity: 1; transition: opacity 300ms ease 160ms; }
.catatan { position: absolute; left: 472px; top: 998px; font-size: 25px; color: var(--redup); }
.waktu { position: absolute; left: 472px; top: 1046px; width: 1356px; height: 4px; border-radius: 2px; background: var(--garis); transform-origin: left; }
.jeda { position: absolute; right: 90px; top: 992px; font: 700 30px/1.2 var(--tulis); color: var(--oker); }
.coret { position: absolute; padding: 2px 14px 0 !important; font: 700 36px/1.2 var(--tulis); white-space: nowrap; background: var(--kertas); border-radius: 12px; transform: translate(4px, -50%); }
</style>
