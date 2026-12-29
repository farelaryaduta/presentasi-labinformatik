<script setup lang="ts">
import { WARNA, kotak, lingkar } from '../logika/tinta'
const X = 800, Y = 206, L = 1010, B = 54, T = Math.round(L * 1620 / 2880)
</script>

<template>
  <Lembar v-slot="{ k }">
    <h1>Ada yang kurang dari praktikumnya?</h1>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M930 190 C1040 172 1330 174 1440 190 C1476 206 1478 330 1442 348 C1400 356 1370 356 1340 356 C1334 384 1346 408 1366 424 C1326 416 1296 392 1284 357 C1160 360 1040 360 932 350 C894 332 894 208 930 190 Z" :isi="WARNA.putih" :w="6" didih :sampai="1" :tunda=".9" />
    </svg>
    <p v-if="k < 1" class="ragu">Bilang nggak, ya?</p>
    <div class="situs" :class="{ ada: k >= 1 }">
      <img class="logo" src="/logo/kritik.png" alt="Logo kritik.">
      <p class="isi">Tulis saja, tanpa nama dan tanpa NIM. Setiap praktikan bebas bersuara.</p>
      <p class="alamat">kritik.labinformatika.com</p>
      <img class="layar" src="/kritik.png" alt="Halaman depan kritik.labinformatika.com" :style="{ left: `${X}px`, top: `${Y + B}px`, width: `${L}px`, height: `${T}px` }">
      <p class="url">kritik.labinformatika.com</p>
    </div>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="kotak(X - 2, Y, L + 4, B + T + 2, 21)" :w="5.4" :di="1" :tunda=".15" :lama=".7" /><Gores :d="`M${X} ${Y + B - 2} L${X + L} ${Y + B - 3}`" :w="4.4" :di="1" :tunda=".5" />
      <Gores v-for="(c, i) in [WARNA.merah, WARNA.kuning, WARNA.hijau]" :key="c" :d="lingkar(X + 32 + i * 32, Y + 27, 9, 9, i + 2, 1.05)" :isi="c" :w="3.6" :di="1" :tunda=".6 + i * .07" />
      <Gores :d="kotak(1382, Y + B + 118, 408, 102, 7)" :w="5" :warna="WARNA.merah" :di="1" :tunda="1.5" :lama=".5" />
    </svg>
  </Lembar>
</template>

<style scoped>
h1 { position: absolute; left: 106px; top: 158px; width: 660px; font-size: 92px; line-height: 1.04; }
.aktif h1 { animation: naik 420ms ease 160ms both; }
.ragu { position: absolute; left: 900px; top: 236px; width: 572px; text-align: center; font: 700 52px/1.2 var(--tulis); } .aktif .ragu { animation: ada 260ms ease 1.4s both; }
.situs { opacity: 0; } .situs.ada { opacity: 1; transition: opacity 300ms ease 350ms; }
.logo { position: absolute; left: 110px; top: 500px; width: 440px; }
.isi { position: absolute; left: 112px; top: 640px; width: 600px; font-size: 38px; line-height: 1.4; }
.alamat { position: absolute; left: 112px; top: 830px; font: 700 36px/1.2 var(--tulis); color: var(--biru-tua); }
.layar { position: absolute; object-fit: cover; }
.url { position: absolute; left: 800px; top: 215px; width: 1010px; text-align: center; font: 400 27px/1.4 var(--tulis); color: var(--redup); }
@keyframes ada { from { opacity: 0; } } @keyframes naik { from { opacity: 0; transform: translateY(18px); } }
</style>
