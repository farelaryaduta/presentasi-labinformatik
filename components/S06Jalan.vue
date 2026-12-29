<script setup lang="ts">
import { WARNA } from '../logika/tinta'
const HENTI = [{ x: 560, y: 590, g: 'kartu', t: 'Dapat kartu' }, { x: 900, y: 806, g: 'pindai', t: 'Absensi' }, { x: 1250, y: 520, g: 'nilai', t: 'Tugas dan nilai' }, { x: 1660, y: 640, g: 'sertifikat', t: 'Sertifikat' }]
const TENGAH = 'M100 930 C300 930 380 720 560 700 C760 680 720 920 900 916 C1100 912 1060 640 1250 630 C1440 622 1420 760 1660 750 C1760 746 1850 720 1960 690'
</script>

<template>
  <Lembar>
    <h2>Kita ikuti Rina satu semester.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="TENGAH" :w="76" :warna="WARNA.tinta" :lama="1.3" :goyang=".5" /><Gores :d="TENGAH" :w="64" warna="#efe9dd" :lama="1.3" :goyang=".5" />
      <path :d="TENGAH" fill="none" :stroke="WARNA.redup" stroke-width="4" stroke-dasharray="26 24" stroke-linecap="round" class="putus" />
      <g v-for="(h, i) in HENTI" :key="h.t">
        <Gores :d="`M${h.x} ${h.y + 62} L${h.x + 2} ${h.y + 104}`" :w="7" :tunda=".5 + i * .28" /><Gambar :nama="h.g" :x="h.x" :y="h.y" :s="h.g === 'sertifikat' ? 1.05 : 1.2" didih :tunda=".55 + i * .28" />
      </g>
      <Gambar nama="bintang" :x="1050" :y="420" :s=".7" didih :tunda="1.9" /><Gambar nama="awan" :x="1610" :y="300" :s="1.1" didih :tunda="1.6" /><Gambar nama="awan" :x="820" :y="370" :s=".8" didih :tunda="1.7" />
    </svg>
    <p v-for="(h, i) in HENTI" :key="h.t" class="t" :style="{ left: `${h.x - 180}px`, top: `${h.y - 142}px`, animationDelay: `${.75 + i * .28}s` }">{{ h.t }}</p>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.t { position: absolute; width: 360px; text-align: center; font: 700 42px/1.2 var(--tulis); color: var(--biru-tua); }
.aktif .t { animation: ada 260ms ease both; } .aktif .putus { animation: ada 500ms ease 1.2s both; }
@keyframes ada { from { opacity: 0; } }

</style>
