<script setup lang="ts">
import gsap from 'gsap'
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import Maskot, { type Gaya } from './components/Maskot.vue'
import { type Pose, aksi, demo, gantiJeda, kurangiGerak, pose } from './logika/panggung'
import { contoh, gores, kotak, poligon } from './logika/tinta'

/** Satu maskot untuk seluruh presentasi. Saat slide berganti, dia berjalan ke tempat berikutnya. */
const { $nav } = useSlideContext()
const nav = $nav as any
const cetak = !!nav.value.isPrintMode
const adegan = computed<string>(() => nav.value.currentSlideRoute?.meta?.slide?.frontmatter?.adegan ?? '')
const klik = computed<number>(() => cetak && !nav.value.isPrintWithClicks ? 99 : nav.value.clicks)
const p = reactive({ x: -300, y: 1000, s: 1 })
const m = reactive({ gaya: 'diam' as Gaya, jalan: false, arah: 1, lihat: [0, 0] as [number, number] })
const sinar = ref(-1)
// Benda asli dari sistem: kartu di akhir klip pertama, sertifikat di akhir klip terakhir.
const barang = reactive({ apa: '' as '' | 'kartu' | 'sertifikat', y: 0, r: 0, s: 1, o: 1, besar: 0 })
// Sertifikat dipegang dulu, lalu membesar penuh di atas layar demo.
const SL = 1136, ST = 786, sertif = computed(() => { const b = barang.besar; return `translate(${238 + 912 * b} ${734 - 256 * b + barang.y}) rotate(${barang.r}) scale(${0.23 + 0.77 * b})` })
const bingkaiSertif = kotak(-SL / 2, -ST / 2, SL, ST, 33).map(d => poligon(gores(contoh(d, 7), 5.4, 12)))
const laptop = computed(() => adegan.value.startsWith('demo-') && barang.apa !== 'sertifikat')
const bingkaiKartu = kotak(-123, -209, 246, 418, 44).map(d => poligon(gores(contoh(d, 5), 5, 9)))
let gerak: gsap.core.Tween | undefined, pulang: gsap.core.Tween | gsap.core.Timeline | undefined

function taruh(apa: 'kartu' | 'sertifikat', langsung = false) {
  gsap.killTweensOf(barang)
  Object.assign(barang, { apa, y: 0, r: apa === 'kartu' ? -3 : -4, s: 1, o: 1, besar: 0 })
  if (langsung || cetak || kurangiGerak()) { if (apa === 'sertifikat') Object.assign(barang, { besar: 1, r: -1 }); return }
  gsap.from(barang, { y: apa === 'kartu' ? -860 : -760, duration: 0.85, ease: 'bounce.out' })
  gsap.from(barang, { r: 9, duration: 1.1, ease: 'elastic.out(1, .45)' })
}
/** Kartu asli jatuh ke maskot, karena maskot adalah kartu itu. */
function hidup(t: Pose) {
  gerak?.kill(); pulang?.kill()
  Object.assign(p, { x: t.x, y: t.y, s: t.s }); Object.assign(m, { jalan: false, gaya: 'diam', lihat: [0, -1] })
  gsap.killTweensOf(barang)
  gsap.to(barang, { y: 330, r: 0, s: 0.5, o: 0, duration: 0.5, ease: 'power2.in', onComplete: () => { barang.apa = '' } })
  pulang = gsap.timeline().call(() => { m.gaya = 'girang' }, [], 0.7).call(() => { Object.assign(m, { gaya: t.gaya, lihat: t.lihat ?? [0, 0] }) }, [], 2.2)
}
function pergi(t: Pose, langsung = false) {
  gerak?.kill(); pulang?.kill()
  const dx = t.x - p.x, jauh = Math.hypot(dx, t.y - p.y)
  const luar = (x: number) => x < -150 || x > 2080 // pindah antarsisi luar layar tidak perlu terlihat
  if (langsung || cetak || kurangiGerak() || (luar(p.x) && luar(t.x))) { Object.assign(p, { x: t.x, y: t.y, s: t.s }); Object.assign(m, { jalan: false, gaya: t.gaya, lihat: t.lihat ?? [0, 0] }); return }
  if (jauh < 50) {
    gerak = gsap.to(p, { x: t.x, y: t.y, s: t.s, duration: 0.3, ease: 'power2.out' })
    Object.assign(m, { jalan: false, gaya: t.gaya, lihat: t.lihat ?? [0, 0] })
    return
  }
  m.arah = dx < 0 ? -1 : 1; m.lihat = [m.arah, 0]; m.jalan = true
  gerak = gsap.to(p, { x: t.x, y: t.y, s: t.s, duration: gsap.utils.clamp(0.55, 1.5, jauh / 950), ease: 'sine.inOut', onComplete: () => Object.assign(m, { jalan: false, gaya: t.gaya, lihat: t.lihat ?? [0, 0] }) })
}
onMounted(() => {
  const mulai = pose(adegan.value, klik.value)
  if (!cetak && !kurangiGerak() && adegan.value === 'pembuka') { Object.assign(p, { x: 2160, y: mulai.y, s: mulai.s }); gsap.delayedCall(0.35, () => pergi(pose(adegan.value, klik.value))) }
  else pergi(mulai, true)
  const BENDA: Record<string, 'kartu' | 'sertifikat'> = { 'demo-kartu': 'kartu', 'demo-sertifikat': 'sertifikat' }
  if (klik.value >= 3 && BENDA[adegan.value]) taruh(BENDA[adegan.value], true)
  watch([adegan, klik], ([a, k], [la]) => {
    const adaKartu = barang.apa === 'kartu', masuk = a === 'demo-absensi' && la === 'demo-kartu' && adaKartu && !cetak && !kurangiGerak()
    if (masuk) return hidup(pose(a, k))
    if (k < 3 || !BENDA[a]) barang.apa = ''
    else if (a !== la || cetak) taruh(BENDA[a], true)
    pergi(pose(a, k))
  })
  watch(() => aksi.ke, () => {
    if (kurangiGerak()) return
    const dasar = pose(adegan.value, klik.value)
    pulang?.kill()
    if (aksi.nama === 'sertifikat') {
      taruh('sertifikat'); m.gaya = 'sodor'
      pulang = gsap.timeline().to(barang, { besar: 1, r: -1, duration: 0.75, ease: 'power3.inOut' }, 1.15).call(() => { Object.assign(m, { gaya: 'girang', lihat: [1, -0.3] }) }, [], 1.6).call(() => { m.gaya = dasar.gaya }, [], 3)
      return
    }
    if (aksi.nama === 'kartu') {
      taruh('kartu'); m.lihat = [0, -1]
      pulang = gsap.timeline().call(() => { m.gaya = 'girang' }, [], 0.7).call(() => { m.gaya = dasar.gaya }, [], 2.6)
      return
    }
    if (aksi.nama === 'pindai') { m.gaya = 'pegang'; const o = { t: 0 }; gsap.to(o, { t: 1, duration: 0.5, ease: 'power1.inOut', onUpdate: () => { sinar.value = o.t }, onComplete: () => { sinar.value = -1 } }) }
    else if (aksi.nama === 'kembali') Object.assign(m, { gaya: dasar.gaya, lihat: dasar.lihat ?? [0, 0] })
    else { m.gaya = aksi.nama as Gaya; pulang = gsap.delayedCall(2.4, () => { m.gaya = dasar.gaya }) }
  })
})
// Mata turun ke laptop saat mengetik, lalu kembali ke layar demo saat videonya berhenti.
watch(() => demo.main, (ya) => { if (laptop.value && !kurangiGerak()) m.lihat = ya ? [0.25, 1] : barang.apa === 'kartu' ? [0, -1] : pose(adegan.value, klik.value).lihat ?? [0, 0] })
const tombol = (e: KeyboardEvent) => { if (e.key.toLowerCase() === 'a' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && (adegan.value.startsWith('demo-') || adegan.value === 'cobain') && !(e.target as HTMLElement)?.closest?.('input, textarea, [contenteditable]')) gantiJeda() }
onMounted(() => { if (!cetak) window.addEventListener('keydown', tombol) })
onUnmounted(() => {
  window.removeEventListener('keydown', tombol)
  gerak?.kill(); pulang?.kill() })
</script>

<template>
  <svg class="maskot" viewBox="0 0 1920 1080" aria-hidden="true">
    <g :transform="`translate(${p.x} ${p.y}) scale(${p.s})`">
      <Maskot :gaya="m.gaya" :jalan="m.jalan" :arah="m.arah" :lihat="m.lihat" :bawa="laptop ? 'laptop' : ''" :ketik="demo.main" :topeng="adegan === 'kritik' && klik >= 1" :diam-saja="cetak || kurangiGerak()">
        <g v-if="sinar >= 0"><rect x="-98" :y="-335 + sinar * 300 - 34" width="198" height="34" fill="#fcc039" opacity=".38" /><rect x="-124" :y="-335 + sinar * 300" width="250" height="7" rx="3" fill="#d6402b" /></g>
      </Maskot>
    </g>
    <g v-if="barang.apa === 'kartu'" :transform="`translate(236 ${226 + barang.y}) rotate(${barang.r}) scale(${0.86 * barang.s})`" :opacity="barang.o"><rect x="-123" y="-209" width="246" height="418" fill="#fff" /><image href="/kartu-rina.png" x="-123" y="-209" width="246" height="418" /><path v-for="d in bingkaiKartu" :key="d" :d="d" fill="#2b2620" /></g>
    <template v-if="barang.apa === 'sertifikat'"><rect x="474" y="102" width="1352" height="760" fill="#faf8f4" :opacity="0.8 * barang.besar" />
      <g :transform="sertif"><image href="/sertifikat-rina.png" :x="-SL / 2" :y="-ST / 2" :width="SL" :height="ST" /><path v-for="d in bingkaiSertif" :key="d" :d="d" fill="#2b2620" /></g></template>
  </svg>
</template>

<style scoped>
.maskot { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; }
</style>
