<script setup lang="ts">
import { WARNA, kotak } from '../logika/tinta'
// Ikon berangkat dari tempatnya di slide sebelumnya, menyebar, lalu berkumpul saat diklik.
const IKON = [
  { n: 'kalender', dari: [194, 366, 0], sebar: [250, 190, -12], kumpul: 750 }, { n: 'dokumen', dari: [632, 366, 0], sebar: [300, 846, 9], kumpul: 890 },
  { n: 'ujian', dari: [1070, 366, 0], sebar: [1670, 184, 10], kumpul: 1030 }, { n: 'lembar', dari: [1508, 366, 0], sebar: [1630, 850, -8], kumpul: 1170 },
]
const letak = (p: typeof IKON[number], aktif: boolean, k: number) => { const [x, y, r] = k >= 1 ? [p.kumpul, 846, 0] : aktif ? p.sebar : p.dari; return `translate(${x}px, ${y}px) rotate(${r}deg) scale(${k >= 1 ? 1 : aktif ? 1.5 : 1.05})` }
</script>

<template>
  <Lembar v-slot="{ k, aktif }">
    <h1>Bagaimana kalau semuanya<br>ada di <em>satu tempat?</em></h1>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M794 640 C980 626 1270 628 1500 635" :w="12" :warna="WARNA.biru" :tunda="1.1" :lama=".5" /><Gores d="M836 658 C990 642 1170 644 1290 646 C1140 654 1000 657 910 668" :w="6.4" :warna="WARNA.kuning" :tunda="1.45" :lama=".45" />
      <Gores :d="kotak(650, 752, 620, 188, 9)" :w="6" :warna="WARNA.biru" :di="1" :tunda=".45" :lama=".7" />
      <g v-for="(p, i) in IKON" :key="p.n" class="ikon" :style="{ transform: letak(p, aktif, k), transitionDelay: `${(k >= 1 ? 0 : .25) + i * .06}s` }"><Gambar :nama="p.n" didih langsung /></g>
    </svg>
  </Lembar>
</template>

<style scoped>
h1 { position: absolute; left: 110px; top: 342px; z-index: 1; width: 1700px; text-align: center; font-size: 126px; line-height: 1.08; }
h1 em { font-style: normal; color: var(--biru-tua); white-space: nowrap; }
.aktif h1 { animation: naik 420ms ease 200ms both; }
.ikon { transition: transform 720ms cubic-bezier(.22, .9, .24, 1); }
@keyframes naik { from { opacity: 0; transform: translateY(18px); } }
</style>
