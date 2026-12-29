<script setup lang="ts">
import gsap from 'gsap'
import { useSlideContext } from '@slidev/client'
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import Maskot, { type Gaya } from './components/Maskot.vue'
import { type Pose, aksi, kurangiGerak, pose } from './logika/panggung'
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
const barang = reactive({ apa: '' as '' | 'kartu' | 'sertifikat', y: 0, r: 0, o: 1 })
const bingkaiKartu = kotak(-123, -209, 246, 418, 44).map(d => poligon(gores(contoh(d, 5), 5, 9)))
let gerak: gsap.core.Tween | undefined, pulang: gsap.core.Tween | gsap.core.Timeline | undefined

function taruh(apa: 'kartu' | 'sertifikat', langsung = false) {
  gsap.killTweensOf(barang)
  Object.assign(barang, { apa, y: 0, r: apa === 'kartu' ? -3 : -4, o: 1 })
  if (langsung || cetak || kurangiGerak()) return
  gsap.from(barang, { y: apa === 'kartu' ? -860 : -760, duration: 0.85, ease: 'bounce.out' })
  gsap.from(barang, { r: 9, duration: 1.1, ease: 'elastic.out(1, .45)' })
}
/** Kartu asli berubah menjadi maskot di tempat yang sama. */
function hidup(t: Pose) {
  gerak?.kill(); pulang?.kill()
  Object.assign(p, { x: t.x, y: t.y, s: t.s * 0.72 }); Object.assign(m, { jalan: false, gaya: 'kaget', lihat: [0, 0] })
  gsap.killTweensOf(barang); barang.apa = ''
  gerak = gsap.to(p, { s: t.s, duration: 0.5, ease: 'back.out(2.4)' })
  pulang = gsap.timeline().call(() => { m.gaya = 'girang' }, [], 0.7).call(() => { Object.assign(m, { gaya: t.gaya, lihat: t.lihat ?? [0, 0] }) }, [], 2.2)
}
function pergi(t: Pose, langsung = false) {
  gerak?.kill(); pulang?.kill()
  const dx = t.x - p.x, jauh = Math.hypot(dx, t.y - p.y)
  if (langsung || cetak || kurangiGerak()) { Object.assign(p, { x: t.x, y: t.y, s: t.s }); Object.assign(m, { jalan: false, gaya: t.gaya, lihat: t.lihat ?? [0, 0] }); return }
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
    const adaKartu = barang.apa === 'kartu'
    if (k < 3 || !BENDA[a]) barang.apa = ''
    else if (a !== la || cetak) taruh(BENDA[a], true)
    if (a === 'demo-absensi' && la === 'demo-kartu' && adaKartu && !cetak && !kurangiGerak()) return hidup(pose(a, k))
    pergi(pose(a, k))
  })
  watch(() => aksi.ke, () => {
    if (kurangiGerak()) return
    const dasar = pose(adegan.value, klik.value)
    pulang?.kill()
    if (aksi.nama === 'kartu' || aksi.nama === 'sertifikat') return taruh(aksi.nama)
    if (aksi.nama === 'pindai') { m.gaya = 'pegang'; const o = { t: 0 }; gsap.to(o, { t: 1, duration: 0.5, ease: 'power1.inOut', onUpdate: () => { sinar.value = o.t }, onComplete: () => { sinar.value = -1 } }) }
    else if (aksi.nama === 'kembali') Object.assign(m, { gaya: dasar.gaya, lihat: dasar.lihat ?? [0, 0] })
    else { m.gaya = aksi.nama as Gaya; pulang = gsap.delayedCall(2.4, () => { m.gaya = dasar.gaya }) }
  })
})
onUnmounted(() => { gerak?.kill(); pulang?.kill() })
</script>

<template>
  <svg class="maskot" viewBox="0 0 1920 1080" aria-hidden="true">
    <g :transform="`translate(${p.x} ${p.y}) scale(${p.s})`">
      <Maskot :gaya="m.gaya" :jalan="m.jalan" :arah="m.arah" :lihat="m.lihat" :diam-saja="cetak || kurangiGerak()">
        <g v-if="sinar >= 0"><rect x="-98" :y="-335 + sinar * 300 - 34" width="198" height="34" fill="#fcc039" opacity=".38" /><rect x="-124" :y="-335 + sinar * 300" width="250" height="7" rx="3" fill="#d6402b" /></g>
      </Maskot>
    </g>
    <g v-if="barang.apa === 'kartu'" :transform="`translate(236 ${520 + barang.y}) rotate(${barang.r})`"><rect x="-123" y="-209" width="246" height="418" fill="#fff" /><image href="/kartu-rina.png" x="-123" y="-209" width="246" height="418" /><path v-for="d in bingkaiKartu" :key="d" :d="d" fill="#2b2620" /></g>
    <g v-if="barang.apa === 'sertifikat'" :transform="`translate(238 ${734 + barang.y}) rotate(${barang.r})`"><image href="/sertifikat-rina.png" x="-150" y="-70" width="300" height="140" /></g>
  </svg>
</template>

<style scoped>
.maskot { position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden; pointer-events: none; }
</style>
