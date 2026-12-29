<script setup lang="ts">
import gsap from 'gsap'
import { computed, onUnmounted, ref, watch } from 'vue'
import { pakaiAdegan } from '../logika/adegan'
import { VERSI, WARNA, bidang, biji, contoh, gores, pecah, poligon } from '../logika/tinta'

// Satu gambar tinta. `di` menentukan klik keberapa gambar ini mulai digores.
const props = withDefaults(defineProps<{ d: string | string[], w?: number, warna?: string, isi?: string, didih?: boolean, di?: number, sampai?: number, tunda?: number, lama?: number, goyang?: number, langsung?: boolean }>(), { w: 4.5, warna: WARNA.tinta, di: 0, tunda: 0, goyang: 1 })
const { aktif, k, diam } = pakaiAdegan()
const garis = computed(() => pecah(props.d).map((d) => {
  const b = biji(d), p = contoh(d, Math.min(7, Math.max(2.4, props.w * 0.62)))
  return Array.from({ length: props.didih ? VERSI : 1 }, (_, v) => gores(p, props.w, b, v, props.goyang))
}))
const total = computed(() => garis.value.reduce((a, g) => a + g[0].panjang, 0))
const tampil = computed(() => aktif.value && k.value >= props.di && (props.sampai === undefined || k.value < props.sampai))
const maju = ref(tampil.value && (diam || props.langsung) ? 1 : 0)
const o = { m: maju.value }
let jalan: gsap.core.Tween | undefined

watch(tampil, (ya) => {
  jalan?.kill()
  if (!ya) { o.m = maju.value = 0; return }
  if (diam || props.langsung) { o.m = maju.value = 1; return }
  o.m = maju.value = 0
  jalan = gsap.to(o, { m: 1, duration: props.lama ?? Math.min(1.1, Math.max(0.22, total.value / 2400)), delay: props.tunda, ease: 'power1.inOut', onUpdate: () => { maju.value = o.m } })
}, { immediate: true })
onUnmounted(() => jalan?.kill())

/** Goresan digambar berurutan; bagian waktunya sebanding dengan panjangnya. */
const bagian = computed(() => { let a = 0; return garis.value.map((g) => { const m = a / total.value; a += g[0].panjang; return [m, a / total.value] }) })
const jalur = computed(() => garis.value.map((g, i) => {
  const [a, z] = bagian.value[i], t = maju.value >= 1 ? 1 : Math.min(1, Math.max(0, (maju.value - a) / (z - a)))
  return t <= 0 ? null : t >= 1 ? g.map(x => poligon(x)) : [poligon(g[0], t)]
}))
const dasar = computed(() => props.isi ? garis.value.map(g => bidang(g[0])) : [])
</script>

<template>
  <g>
    <template v-if="isi"><path v-for="(d, i) in dasar" :key="`i${i}`" :d="d" :fill="isi" :style="{ opacity: Math.min(1, Math.max(0, maju * 3 - 1.4)) }" /></template>
    <template v-for="(v, i) in jalur" :key="i">
      <path v-for="(d, j) in v ?? []" :key="j" :d="d" :fill="warna" :class="v!.length > 1 ? `didih v${j}` : ''" />
    </template>
  </g>
</template>
