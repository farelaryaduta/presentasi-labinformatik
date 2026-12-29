<script setup lang="ts">
import QRCode from 'qrcode'
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { kurangiGerak } from '../logika/adegan'
import { demo } from '../logika/panggung'
import { WARNA, bidang, contoh, gores, poligon } from '../logika/tinta'

// Etalase: tampilan HP asli tiap situs. Berganti sendiri tiap GANTI detik; panah kanan dan kiri memilih, A menjeda.
const GANTI = 8
const APP = [
  { f: 'portal', a: 'labinformatika.com', j: 'Semua urusan praktikum, satu akun.', c: '#cfd8ff' },
  { f: 'jadwal', a: 'jadwallab.labinformatika.com', j: 'Hari ini praktikum jam berapa?', c: '#ffd9ef' },
  { f: 'modul', a: 'modul.labinformatika.com', j: 'Baca modulnya dulu, baru praktik.', c: '#cdeaea' },
  { f: 'tugas', a: 'tugas.labinformatika.com', j: 'Tugasnya dikumpulkan di sini.', c: '#d5e2ff' },
  { f: 'cbt', a: 'cbt.labinformatika.com', j: 'Waktunya ujian praktikum.', c: '#ffe3a6' },
  { f: 'astraea', a: 'code.labinformatika.com', j: 'Ngoding langsung dari browser.', c: '#ddd0ff' },
  { f: 'hiring', a: 'hiring.labinformatika.com', j: 'Mau jadi asisten lab?', c: '#ffeb9c' },
  { f: 'me', a: 'me.labinformatika.com', j: 'Sertifikatnya jadi CV dan portofolio.', c: '#c9d2ff' },
  { f: 'kritik', a: 'kritik.labinformatika.com', j: 'Ada yang kurang? Tulis, tanpa nama.', c: '#ffd8cc' },
]
const N = APP.length, L = 372, T = 662, CX = 1338, CY = 520
const kode = APP.map(({ a }) => { const { modules: m } = QRCode.create(`https://${a}`, { errorCorrectionLevel: 'M' }); let d = ''; for (let y = 0; y < m.size; y++) for (let x = 0; x < m.size; x++) if (m.get(y, x)) d += `M${x} ${y}h1v1h-1z`; return { n: m.size, d } })
const BINGKAI = [31, 77].map(b => poligon(gores(contoh(`M46 3 L${L - 46} 2 C${L - 14} 2 ${L - 3} 14 ${L - 3} 46 L${L - 2} ${T - 46} C${L - 3} ${T - 14} ${L - 14} ${T - 3} ${L - 46} ${T - 3} L46 ${T - 2} C14 ${T - 3} 3 ${T - 14} 3 ${T - 46} L2 46 C3 14 14 3 46 3 Z`, 5), 6.4, b)))
const NODA = bidang(gores(contoh('M-540 60 C-600 -120 -470 -300 -300 -330 C-170 -440 40 -350 170 -400 C330 -440 420 -300 500 -230 C600 -110 560 60 540 150 C520 300 380 330 270 372 C120 420 -30 350 -180 384 C-340 420 -500 260 -540 60 Z', 7), 14, 12, 0, 3))

const { $nav, $clicks, $renderContext } = useSlideContext() as any
const cetak = !!$nav.value.isPrintMode, konteks = $renderContext?.value ?? $renderContext, pratinjau = ['previewNext', 'overview'].includes(konteks)
const klik = computed(() => cetak && !$nav.value.isPrintWithClicks ? 0 : Number($clicks?.value ?? $clicks ?? 0))
const giliran = ref(0), lewat = ref(0), tampak = computed(() => $nav.value.currentSlideRoute?.meta?.slide?.frontmatter?.adegan === 'cobain')
const i = computed(() => (klik.value + giliran.value) % N), app = computed(() => APP[i.value])
watch(klik, () => { lewat.value = 0 }); watch(tampak, (ya) => { if (ya) { giliran.value = 0; lewat.value = 0 } })
let bingkai = 0, dulu = 0
function detak(t: number) {
  const dt = Math.min(0.1, (t - dulu) / 1000); dulu = t
  if (tampak.value && !demo.jeda && (lewat.value += dt) >= GANTI) { lewat.value = 0; giliran.value++ }
  bingkai = requestAnimationFrame(detak)
}
onMounted(() => { if (!cetak && !pratinjau && !kurangiGerak()) { dulu = performance.now(); bingkai = requestAnimationFrame(detak) } })
onUnmounted(() => cancelAnimationFrame(bingkai))

/** Letak HP ke-n dihitung dari jaraknya ke HP yang aktif, melingkar tanpa ujung. */
function letak(n: number) {
  const d = ((n - i.value + N + 4) % N) - 4, m = Math.abs(d), s = Math.sign(d)
  const x = s * [0, 288, 470, 540, 540][m], putar = -s * [0, 34, 44, 50, 50][m], besar = [1, 0.8, 0.64, 0.5, 0.5][m]
  return { transform: `translate(-50%, -50%) translateX(${x}px) perspective(1500px) rotateY(${putar}deg) scale(${besar})`, zIndex: 10 - m, opacity: m > 2 ? 0 : 1, pointerEvents: m > 2 ? 'none' : 'auto' } as const
}
</script>

<template>
  <Lembar>
    <h2>Yuk, cobain aplikasinya.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080"><path :d="NODA" :transform="`translate(${CX} ${CY + 30})`" :fill="app.c" class="noda" /></svg>
    <a v-for="(p, n) in APP" :key="p.f" class="hp" :href="`https://${p.a}`" target="_blank" rel="noopener" tabindex="-1" :style="{ left: `${CX}px`, top: `${CY}px`, width: `${L}px`, height: `${T}px`, ...letak(n) }">
      <img :src="`/hp/${p.f}.webp`" :alt="`Tampilan ${p.a} di HP`"><i :style="{ opacity: n === i ? 0 : .28 }" />
      <svg :viewBox="`0 0 ${L} ${T}`"><path v-for="d in BINGKAI" :key="d" :d="d" :fill="WARNA.tinta" /></svg>
    </a>
    <div :key="app.f" class="ket">
      <img v-if="app.f !== 'portal'" :src="`/logo/${app.f}.png`" :alt="app.a"><p v-else class="nama">Lab Informatika</p>
      <p class="ajak">{{ app.j }}</p>
      <p class="alamat">{{ app.a }}</p>
      <svg class="qr" :viewBox="`0 0 ${kode[i].n} ${kode[i].n}`" shape-rendering="crispEdges"><path :d="kode[i].d" :fill="WARNA.tinta" /></svg>
    </div>
    <p class="pindai">pindai, langsung kebuka</p>
    <div class="titik"><span v-for="(p, n) in APP" :key="p.f" :class="{ kini: n === i }" /></div>
    <p v-if="demo.jeda && !cetak" class="jeda">dijeda, tekan A untuk lanjut</p>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 106px; top: 84px; z-index: 20; width: 660px; font-size: 92px; line-height: 1.04; }
.noda { transition: fill 600ms ease; }
.hp { position: absolute; display: block; border-radius: 46px; transition: transform 760ms cubic-bezier(.22, .9, .24, 1), opacity 420ms ease; }
.hp img, .hp i { position: absolute; inset: 3px; width: calc(100% - 6px); height: calc(100% - 6px); border-radius: 44px; object-fit: cover; object-position: top; } .hp i { background: var(--kertas); transition: opacity 500ms ease; }
.hp svg { position: absolute; inset: 0; overflow: visible; }
.ket { position: absolute; left: 0; top: 0; }
.ket img { position: absolute; left: 110px; top: 334px; max-width: 420px; height: 92px; object-fit: contain; object-position: left; }
.nama { position: absolute; left: 110px; top: 340px; white-space: nowrap; font: 600 66px/1.2 var(--judul); letter-spacing: -.02em; color: var(--biru-tua); }
.ajak { position: absolute; left: 112px; top: 456px; white-space: nowrap; font-size: 37px; line-height: 1.32; }
.alamat { position: absolute; left: 112px; top: 526px; white-space: nowrap; font: 700 38px/1.2 var(--tulis); color: var(--biru-tua); }
.qr { position: absolute; left: 412px; top: 652px; width: 316px; height: 316px; }
.pindai { position: absolute; left: 400px; top: 990px; width: 326px; text-align: center; font: 700 30px/1.2 var(--tulis); color: var(--redup); }
.aktif .ket { animation: masuk 380ms cubic-bezier(.22, .9, .24, 1) both; }
.titik { position: absolute; left: 1038px; top: 966px; width: 600px; display: flex; justify-content: center; gap: 14px; }
.titik span { width: 14px; height: 14px; border-radius: 9px; background: var(--garis); transition: width 300ms ease, background 300ms ease; } .titik .kini { width: 44px; background: var(--biru); }
.jeda { position: absolute; left: 1038px; top: 996px; width: 600px; text-align: center; font: 400 26px/1.4 var(--tulis); color: var(--redup); }
@keyframes masuk { from { opacity: 0; transform: translateX(-18px); } }
</style>
