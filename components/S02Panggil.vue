<script setup lang="ts">
import gsap from 'gsap'
import { computed, onUnmounted, ref, watch } from 'vue'
import { buatAdegan } from '../logika/adegan'
import { PESERTA, kepala } from '../logika/kelas'
import { WARNA } from '../logika/tinta'

const { aktif, diam } = buatAdegan()
const N = PESERTA.length, sudah = ref(diam ? N : 0), jarum = ref(diam ? 1 : 0)
const menit = computed(() => Math.round(sudah.value / N * 10))
const tempat = (i: number) => ({ x: 712 + (i % 9) * 132, y: 474 + Math.floor(i / 9) * 156 })
let jalan: gsap.core.Tween | undefined
watch(aktif, (ya) => {
  jalan?.kill()
  if (diam || !ya) return
  const o = { n: 0 }
  sudah.value = 0; jarum.value = 0
  // Jarak antarnama sengaja rata: slide ini tentang menunggu.
  jalan = gsap.to(o, { n: N, duration: N * 0.2, delay: 1.5, ease: 'none', onUpdate: () => { sudah.value = Math.ceil(o.n); jarum.value = o.n / N } })
}, { immediate: true })
onUnmounted(() => jalan?.kill())
</script>

<template>
  <section>
    <h2>Dulu, asisten memanggil nama satu per satu.</h2>
    <p class="menit">{{ menit }} menit</p>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gambar nama="stopwatch" :x="1530" :y="146" :s=".92" didih :lama=".5" />
      <g :transform="`translate(1530 146) rotate(${jarum * 300})`"><path d="M-3 4 L0 -42 L4 4 Z" :fill="WARNA.merah" /><circle r="5.5" :fill="WARNA.merah" /></g>
      <Gambar nama="bima" :x="250" :y="960" :s="1.12" didih :tunda=".15" />
      <Gores d="M346 494 C330 408 344 340 420 332 C500 322 560 330 600 344 C640 362 640 440 596 462 C540 478 470 474 420 470 C400 486 372 496 346 494 Z" :isi="WARNA.putih" :w="5" :tunda=".7" didih />
      <g v-for="(nama, i) in PESERTA" :key="nama" :style="{ opacity: i < sudah ? 1 : .3 }" class="orang">
        <Gambar :kepala="kepala(nama, i)" v-bind="tempat(i)" :s="1.04" :tunda="i * .012" :lama=".3" />
      </g>
      <g v-for="(nama, i) in PESERTA" :key="`c${nama}`"><Gores v-if="i < sudah" :d="`M${tempat(i).x + 26} ${tempat(i).y - 96} l9 11 l22 -30`" :w="7" :warna="WARNA.hijau" :lama=".16" /></g>
    </svg>
    <p v-if="sudah > 0" class="nama">{{ PESERTA[Math.min(sudah, N) - 1] }}?</p>
    <p class="sumber">Pengamatan satu sesi: 30 sampai 40 mahasiswa, sekitar sepuluh menit. Nama dan gambar fiktif.</p>
  </section>
</template>

<style scoped>
section { position: absolute; inset: 0; }
h2 { position: absolute; left: 110px; top: 80px; width: 1300px; font-size: 76px; }
.menit { position: absolute; left: 1622px; top: 110px; font: 700 64px/1.2 var(--tulis); color: var(--merah); white-space: nowrap; }
.nama { position: absolute; left: 362px; top: 372px; width: 262px; text-align: center; font: 700 30px/1.15 var(--tulis); white-space: nowrap; }
.orang { transition: opacity 180ms ease; }
.sumber { position: absolute; left: 650px; bottom: 40px; font-size: 25px; color: var(--redup); }
</style>
