<script setup lang="ts">
import { WARNA, kotak, lingkar } from '../logika/tinta'
const X = 790, Y = 214, L = 1020, B = 54, T = Math.round(L * 719 / 1912)
</script>

<template>
  <Lembar>
    <p class="kenal">Perkenalkan,</p>
    <h1>Lab Informatika</h1>
    <p class="isi">Sistem terintegrasi untuk para praktikan, dirancang khusus untuk mempermudah jalannya praktikum.</p>
    <img src="/beranda.png" alt="Beranda Lab Informatika di labinformatika.com" :style="{ left: `${X}px`, top: `${Y + B}px`, width: `${L}px`, height: `${T}px` }">
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="kotak(X - 2, Y, L + 4, B + T + 2, 21)" :w="5.4" :tunda=".15" :lama=".7" /><Gores :d="`M${X} ${Y + B - 2} L${X + L} ${Y + B - 3}`" :w="4.4" :tunda=".5" />
      <Gores v-for="(c, i) in [WARNA.merah, WARNA.kuning, WARNA.hijau]" :key="c" :d="lingkar(X + 32 + i * 32, Y + 27, 9, 9, i + 2, 1.05)" :isi="c" :w="3.6" :tunda=".6 + i * .07" />
      <Gores d="M112 552 C300 538 520 540 690 546" :w="12" :warna="WARNA.biru" :tunda=".7" :lama=".5" /><Gores d="M136 570 C300 552 450 554 530 556 C410 566 280 568 200 580" :w="6.4" :warna="WARNA.kuning" :tunda="1.05" :lama=".45" />
    </svg>
    <p class="alamat">labinformatika.com</p>
  </Lembar>
</template>

<style scoped>
.kenal { position: absolute; left: 114px; top: 224px; font: 700 52px/1.2 var(--tulis); color: var(--oker); }
h1 { position: absolute; left: 106px; top: 284px; width: 660px; font-size: 112px; line-height: 1.02; }
.isi { position: absolute; left: 114px; top: 626px; width: 620px; font-size: 41px; line-height: 1.4; }
img { position: absolute; object-fit: cover; }
.alamat { position: absolute; left: 790px; top: 223px; width: 1020px; text-align: center; font: 400 27px/1.4 var(--tulis); color: var(--redup); }
.aktif img { animation: ada 320ms ease 420ms both; } .aktif .isi { animation: ada 320ms ease 700ms both; }
@keyframes ada { from { opacity: 0; } }
</style>
