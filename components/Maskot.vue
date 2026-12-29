<script setup lang="ts">
import gsap from 'gsap'
import { onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { BAHU_KA, BAHU_KI, KARTU, PINGGUL_KA, PINGGUL_KI } from '../logika/badan'
import { type Titik, WARNA, contoh, gores, lengkung, pecah, poligon, bidang, VERSI, biji } from '../logika/tinta'

export type Gaya = 'diam' | 'lambai' | 'tunjuk' | 'kaget' | 'geleng' | 'girang' | 'pegang' | 'bingung' | 'dada' | 'sodor'
const props = withDefaults(defineProps<{ gaya?: Gaya, jalan?: boolean, arah?: number, lihat?: [number, number], diamSaja?: boolean, bawa?: '' | 'laptop', ketik?: boolean, topeng?: boolean }>(), { gaya: 'diam', arah: 0, lihat: () => [0, 0], bawa: '' })

const TEBAL = 6.4
const statis = (d: string, w = TEBAL) => pecah(d).map(x => Array.from({ length: VERSI }, (_, v) => gores(contoh(x, 4), w, biji(x), v)))
const garis = (d: string, w = TEBAL) => statis(d, w).map(g => g.map(x => poligon(x)))
const isi = (d: string) => bidang(statis(d)[0][0])
const G = { badan: garis(KARTU.badan), lubang: garis(KARTU.lubang, 4), api: garis(KARTU.api, 4), mata: garis(`${KARTU.mataKi} ${KARTU.mataKa}`, 7.5), nama: garis(KARTU.nama, 6), modul: KARTU.modul.flatMap(m => garis(m, 9)) }
const I = { badan: isi(KARTU.badan), ki: isi(KARTU.sudutKi), ka: isi(KARTU.sudutKa), bw: isi(KARTU.sudutBawah), api: isi(KARTU.api) }

// Seluruh sikap tubuh adalah angka. GSAP menggeser angkanya, lalu lengan dan kaki digores ulang.
const s = reactive({ kiX: -150, kiY: -70, kaX: 152, kaY: -70, fkX: -48, fkY: 78, fkaX: 48, fkaY: 78, miring: 0, naik: 0, pupX: 0, pupY: 0, kedip: 1, mulut: 1, geser: 0 })
const LAPTOP = { layar: garis('M-70 -112 C-76 -112 -80 -108 -80 -102 L-84 -18 L84 -19 L80 -103 C80 -109 76 -113 70 -113 Z', 5.4), alas: garis('M-102 -18 L102 -20 C104 -10 100 -5 92 -5 L-92 -4 C-100 -4 -104 -10 -102 -18 Z', 5) }
const ISI_LAPTOP = { layar: bidang(statis('M-70 -112 C-76 -112 -80 -108 -80 -102 L-84 -18 L84 -19 L80 -103 C80 -109 76 -113 70 -113 Z')[0][0]), alas: bidang(statis('M-102 -18 L102 -20 C104 -10 100 -5 92 -5 L-92 -4 C-100 -4 -104 -10 -102 -18 Z')[0][0]) }
// Kantong kertas berlubang dua: maskot ikut anonim.
const POLA_KANTONG = 'M-122 -352 L-112 -362 L-88 -354 L-62 -364 L-34 -355 L-6 -365 L24 -355 L52 -364 L80 -354 L108 -363 L122 -351 L126 -112 L98 -122 L68 -110 L38 -121 L8 -109 L-24 -121 L-54 -110 L-86 -121 L-126 -110 Z'
const KANTONG = { isi: bidang(statis(POLA_KANTONG)[0][0]), garis: garis(POLA_KANTONG, 6), lipat: garis('M-98 -340 L-96 -300 M100 -338 L97 -296 M-30 -146 C-12 -152 12 -152 32 -145', 4) }
const kantong = reactive({ y: props.topeng ? 0 : -520, ada: !!props.topeng })
watch(() => props.topeng, (ya) => {
  gsap.killTweensOf(kantong)
  if (props.diamSaja) { Object.assign(kantong, { y: ya ? 0 : -520, ada: !!ya }); return }
  if (ya) { kantong.ada = true; gsap.fromTo(kantong, { y: -520 }, { y: 0, duration: 0.6, delay: 1.1, ease: 'bounce.out' }) }
  else gsap.to(kantong, { y: -520, duration: 0.3, ease: 'power2.in', onComplete: () => { kantong.ada = false } })
})
const PEGANG_LAPTOP = { kiX: -98, kiY: -28, kaX: 98, kaY: -29 }
const laptop = reactive({ s: props.bawa === 'laptop' ? 1 : 0 }), jari = reactive({ ki: 0, ka: 0 })
const target = (g: Gaya) => ({ ...SIKAP[g], ...(props.bawa === 'laptop' ? PEGANG_LAPTOP : {}) })
const versi = ref(0), akar = ref<SVGGElement>()
let tl: gsap.core.Timeline | undefined, langkah: gsap.core.Tween | undefined, kedipan: gsap.core.Tween | undefined, detak = 0
// Siku selalu menekuk ke luar badan dan sedikit ke bawah; lutut menekuk ke dalam.
const siku = (a: Titik, b: Titik, luar: number, turun: number): Titik => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), q = Math.sqrt(Math.max(400, 122 ** 2 - (L / 2) ** 2)) * 0.8; return [(a[0] + b[0]) / 2 + luar * q, (a[1] + b[1]) / 2 + turun * q] }
const tungkai = (a: Titik, b: Titik, luar: number, b1: number, turun = 0) => poligon(gores(lengkung(a, siku(a, b, luar, turun), b, 16), TEBAL + 0.4, b1, versi.value, 0.8))
const sepatu = (x: number, y: number, k: number) => { const d = `M${-13 * k} -8 C${-13 * k} 4 ${-14 * k} 9 ${-8 * k} 10 L${26 * k} 10 C${34 * k} 8 ${30 * k} -3 ${20 * k} -5 L${-2 * k} -9 Z`; return { d: bidang(gores(contoh(d, 4), 5, 77, versi.value)), t: `translate(${x} ${y})` } }
const mulut = () => { const m = s.mulut; return m > 0 ? `M-19 -132 C-10 ${-132 + 15 * m} 10 ${-132 + 15 * m} 19 -133` : `M-13 -127 C-9 ${-127 + 14 * m} 9 ${-127 + 14 * m} 13 -127` }

const SIKAP: Record<Gaya, Partial<typeof s>> = {
  diam: { kiX: -146, kiY: -62, kaX: 148, kaY: -62, mulut: 1, miring: 0 },
  lambai: { kiX: -146, kiY: -62, kaX: 190, kaY: -262, mulut: 1.4, miring: -2 },
  tunjuk: { kiX: -146, kiY: -62, kaX: 218, kaY: -172, mulut: 1, miring: 3 },
  kaget: { kiX: -170, kiY: -226, kaX: 172, kaY: -226, mulut: -1, miring: 0 },
  geleng: { kiX: -132, kiY: -84, kaX: 134, kaY: -84, mulut: -0.8, miring: 0 },
  girang: { kiX: -176, kiY: -272, kaX: 178, kaY: -272, mulut: 1.7, miring: 0 },
  pegang: { kiX: -60, kiY: -64, kaX: 66, kaY: -64, mulut: 1.2, miring: 0 },
  sodor: { kiX: -160, kiY: -82, kaX: 162, kaY: -98, mulut: 1.5, miring: 0 },
  bingung: { kiX: -146, kiY: -62, kaX: 118, kaY: -330, mulut: -0.5, miring: 5 },
  dada: { kiX: -150, kiY: -190, kaX: 190, kaY: -262, mulut: 1.5, miring: 0 },
}
function sikap(g: Gaya, lama = 0.42) {
  tl?.kill()
  gsap.killTweensOf(s, 'kiX,kiY,kaX,kaY,miring,mulut,geser,naik')
  s.geser = 0
  if (props.diamSaja) { Object.assign(s, target(g), { naik: 0 }); return }
  tl = gsap.timeline().to(s, { ...target(g), naik: 0, duration: lama, ease: 'back.out(1.6)' })
  if ((g === 'lambai' || g === 'dada') && props.bawa !== 'laptop') tl.to(s, { kaX: 226, kaY: -238, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5 }).to(s, { kaX: 190, kaY: -262, duration: 0.3 })
  if (g === 'geleng') tl.to(s, { keyframes: { geser: [0, -15, 13, -10, 7, 0] }, duration: 0.62, ease: 'sine.inOut' }, 0.1)
  if (g === 'girang') tl.to(s, { naik: -46, duration: 0.22, ease: 'power2.out', yoyo: true, repeat: 3 }, 0.12)
  if (g === 'kaget') tl.to(s, { naik: -20, duration: 0.12, ease: 'power2.out', yoyo: true, repeat: 1 }, 0)
}
watch(() => props.gaya, g => { if (!props.jalan) sikap(g) })
watch(() => props.bawa, (b) => {
  if (!props.jalan) sikap(props.gaya)
  if (props.diamSaja) laptop.s = b === 'laptop' ? 1 : 0
  else gsap.to(laptop, { s: b === 'laptop' ? 1 : 0, duration: b === 'laptop' ? 0.42 : 0.2, ease: b === 'laptop' ? 'back.out(1.8)' : 'power2.in', overwrite: true })
})
watch(() => props.lihat, ([x, y]) => gsap.to(s, { pupX: x * 9, pupY: y * 9, duration: props.diamSaja ? 0 : 0.3, ease: 'power2.out' }), { immediate: true, deep: true })
watch(() => props.jalan, (ya) => {
  langkah?.kill()
  if (!ya) { gsap.to(s, { fkX: -48, fkY: 78, fkaX: 48, fkaY: 78, duration: 0.16 }); sikap(props.gaya); return }
  tl?.kill()
  const o = { f: 0 }, a = props.arah || 1
  langkah = gsap.to(o, { f: Math.PI * 2, duration: 0.46, ease: 'none', repeat: -1, onUpdate: () => {
    const S = Math.sin(o.f), C = Math.cos(o.f)
    s.fkX = -34 + S * 52 * a; s.fkY = 78 - Math.max(0, C) * 30; s.fkaX = 34 - S * 52 * a; s.fkaY = 78 - Math.max(0, -C) * 30
    s.kiX = -140 - S * 34 * a; s.kiY = -72 - Math.abs(S) * 10; s.kaX = 142 + S * 34 * a; s.kaY = -72 - Math.abs(S) * 10
    if (props.bawa === 'laptop') Object.assign(s, PEGANG_LAPTOP)
    s.naik = -Math.abs(C) * 11; s.miring = a * 5 + S * 1.6; s.mulut = 1.2; s.geser = 0
  } })
})
function kedip() { kedipan = gsap.to(s, { kedip: 0.08, duration: 0.07, yoyo: true, repeat: 1, delay: 2.2 + Math.random() * 3, onComplete: kedip }) }
onMounted(() => {
  Object.assign(s, target(props.gaya))
  if (props.diamSaja) return
  sikap(props.gaya); kedip()
  detak = window.setInterval(() => { versi.value = (versi.value + 1) % VERSI; const t = props.ketik && props.bawa === 'laptop' ? Math.floor(Math.random() * 3) : 2; jari.ki = t === 0 ? -13 : 0; jari.ka = t === 1 ? -13 : 0 }, 145)
})
onUnmounted(() => { clearInterval(detak); tl?.kill(); langkah?.kill(); kedipan?.kill(); gsap.killTweensOf(s); gsap.killTweensOf(laptop); gsap.killTweensOf(kantong) })
defineExpose({ akar })
</script>

<template>
  <g ref="akar" :transform="`translate(${s.geser} ${s.naik - 88}) rotate(${s.miring})`">
    <g :transform="`rotate(${-s.miring}) translate(0 ${-s.naik})`">
      <path :d="tungkai([PINGGUL_KI[0], PINGGUL_KI[1] + s.naik], [s.fkX, s.fkY], 0.12, 5)" :fill="WARNA.tinta" /><path :d="tungkai([PINGGUL_KA[0], PINGGUL_KA[1] + s.naik], [s.fkaX, s.fkaY], -0.12, 6)" :fill="WARNA.tinta" />
      <path v-for="(q, i) in [sepatu(s.fkX, s.fkY, arah < 0 || !jalan ? -1 : 1), sepatu(s.fkaX, s.fkaY, arah < 0 && jalan ? -1 : 1)]" :key="i" :d="q.d" :transform="q.t" :fill="WARNA.tinta" />
    </g>
    <path :d="I.badan" :fill="WARNA.putih" /><path :d="I.ki" :fill="WARNA.biru" /><path :d="I.ka" :fill="WARNA.biru" /><path :d="I.bw" :fill="WARNA.kuning" /><path :d="I.api" :fill="WARNA.kuning" />
    <path v-for="(x, i) in [...G.badan, ...G.api, ...G.nama, ...G.modul]" :key="i" :d="x[versi]" :fill="WARNA.tinta" />
    <path :d="poligon(gores(contoh(mulut(), 3), 6.2, 31, versi, .5))" :fill="WARNA.tinta" />
    <g v-if="kantong.ada" :transform="`translate(0 ${kantong.y})`" :opacity="kantong.y < -500 ? 0 : 1"><path :d="KANTONG.isi" fill="#e2c598" /><path v-for="(x, i) in [...KANTONG.garis, ...KANTONG.lipat]" :key="`k${i}`" :d="x[versi]" :fill="WARNA.tinta" /><path d="M-73 -240 L-17 -241 L-16 -184 L-74 -183 Z M17 -241 L74 -240 L73 -183 L18 -184 Z" :fill="WARNA.putih" /></g>
    <path v-for="(x, i) in G.mata" :key="`m${i}`" :d="x[versi]" :fill="WARNA.tinta" />
    <g v-for="x in [-45, 46]" :key="x" :transform="`translate(${x + s.pupX} ${-212 + s.pupY}) scale(1 ${s.kedip})`"><path d="M-13 -13 L13 -14 L14 13 L-13 14 Z" :fill="WARNA.tinta" /></g>
    <slot />
    <g v-if="laptop.s > .02" :transform="`translate(0 -20) scale(${laptop.s}) translate(0 20)`">
      <path :d="ISI_LAPTOP.layar" :fill="WARNA.biru" /><path v-for="(x, i) in LAPTOP.layar" :key="`l${i}`" :d="x[versi]" :fill="WARNA.tinta" />
      <g transform="translate(-1 142) scale(.72)"><path :d="I.api" :fill="WARNA.kuning" transform="translate(0 -12)" /></g>
      <path :d="ISI_LAPTOP.alas" :fill="WARNA.putih" /><path v-for="(x, i) in LAPTOP.alas" :key="`a${i}`" :d="x[versi]" :fill="WARNA.tinta" />
    </g>
    <path :d="tungkai(BAHU_KI, [s.kiX, s.kiY + jari.ki], -0.62, 7, 0.3)" :fill="WARNA.tinta" /><path :d="tungkai(BAHU_KA, [s.kaX, s.kaY + jari.ka], 0.62, 8, 0.3)" :fill="WARNA.tinta" />
    <circle :cx="s.kiX" :cy="s.kiY + jari.ki" r="9.5" :fill="WARNA.tinta" /><circle :cx="s.kaX" :cy="s.kaY + jari.ka" r="9.5" :fill="WARNA.tinta" />
  </g>
</template>
