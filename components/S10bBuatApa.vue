<script setup lang="ts">
import { WARNA, kotak, panah } from '../logika/tinta'
// Sertifikat berangkat dari ukuran penuhnya di akhir demo, mengecil, lalu diarahkan ke me.labinformatika.com saat diklik.
const L = 1136, T = 786
const letak = (aktif: boolean, k: number) => k >= 1 ? 'translate(742px, 742px) rotate(-3deg) scale(.4)' : aktif ? 'translate(1010px, 742px) rotate(-3deg) scale(.52)' : 'translate(1150px, 478px) rotate(-1deg) scale(1)'
</script>

<template>
  <Lembar v-slot="{ k, aktif }">
    <h1>Praktikum selesai.<br>Sertifikatnya <em>buat apa?</em></h1>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M1088 446 C1230 432 1440 434 1606 441" :w="12" :warna="WARNA.biru" :tunda=".9" :lama=".4" /><Gores d="M1124 464 C1240 450 1360 451 1470 454 C1370 461 1270 464 1200 472" :w="6.4" :warna="WARNA.kuning" :tunda="1.2" :lama=".4" />
      <Gambar nama="tanya" :x="1430" :y="650" :s="1.25" :r="8" didih :sampai="1" :tunda=".9" /><Gambar nama="tanya" :x="1580" :y="810" :s=".9" :r="-9" didih :sampai="1" :tunda="1.15" />
      <g class="sertif" :style="{ transform: letak(aktif, k) }"><image href="/sertifikat-rina.png" :x="-L / 2" :y="-T / 2" :width="L" :height="T" /><Gores :d="kotak(-L / 2, -T / 2, L, T, 33)" :w="9" langsung /></g>
      <Gores :d="panah([1000, 742], [1178, 742], -26, 8, 34)" :w="8" :warna="WARNA.biru" :di="1" :tunda=".45" />
      <Gores :d="kotak(1206, 588, 580, 308, 15)" :isi="WARNA.putih" :w="6" :warna="WARNA.biru" :di="1" :tunda=".6" :lama=".6" />
    </svg>
    <div class="tuju" :class="{ ada: k >= 1 }"><img src="/logo/me.png" alt="Logo me."><p>me.labinformatika.com</p></div>
  </Lembar>
</template>

<style scoped>
h1 { position: absolute; left: 110px; top: 146px; z-index: 1; width: 1700px; text-align: center; font-size: 126px; line-height: 1.08; }
h1 em { font-style: normal; color: var(--biru-tua); white-space: nowrap; }
.aktif h1 { animation: naik 420ms ease 200ms both; }
.sertif { transition: transform 760ms cubic-bezier(.22, .9, .24, 1); }
.tuju { position: absolute; left: 1206px; top: 588px; width: 580px; text-align: center; opacity: 0; } .tuju.ada { opacity: 1; transition: opacity 280ms ease 900ms; }
.tuju img { display: block; width: 340px; margin: 48px auto 26px; } .tuju p { font: 700 38px/1.2 var(--tulis); color: var(--biru-tua); }
@keyframes naik { from { opacity: 0; transform: translateY(18px); } }
</style>
