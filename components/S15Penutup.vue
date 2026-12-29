<script setup lang="ts">
import QRCode from 'qrcode'
import { WARNA } from '../logika/tinta'
const { modules } = QRCode.create('https://labinformatika.com', { errorCorrectionLevel: 'M' })
let titik = ''
for (let y = 0; y < modules.size; y++) for (let x = 0; x < modules.size; x++) if (modules.get(y, x)) titik += `M${x} ${y}h1v1h-1z`
const n = modules.size
</script>

<template>
  <Lembar>
    <h1>Terima kasih</h1>
    <p class="alamat">labinformatika.com, sudah live dengan 500+ pengguna</p>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M112 520 C330 504 640 506 848 512" :w="12" :warna="WARNA.biru" :tunda=".25" :lama=".5" /><Gores d="M140 538 C320 518 520 520 640 522 C480 532 310 536 220 548" :w="6.4" :warna="WARNA.kuning" :tunda=".6" :lama=".5" />
      <svg x="118" y="706" width="230" height="230" :viewBox="`0 0 ${n} ${n}`" shape-rendering="crispEdges"><path :d="titik" :fill="WARNA.tinta" /></svg>
      <Gores d="M1040 96 C1200 82 1640 84 1800 98 C1836 108 1838 262 1802 280 C1700 290 1600 288 1520 288 C1500 312 1476 330 1452 338 C1458 320 1460 304 1456 290 C1300 292 1140 292 1042 282 C1004 262 1004 110 1040 96 Z" :isi="WARNA.putih" :w="6" didih :tunda="1.3" />
    </svg>
    <p class="tanya">Ada yang mau ditanyakan?</p>
  </Lembar>
</template>

<style scoped>
h1 { position: absolute; left: 106px; top: 330px; font-size: 150px; }
.alamat { position: absolute; left: 114px; top: 604px; font-size: 42px; color: var(--redup); }
.tanya { position: absolute; left: 1010px; top: 152px; width: 820px; text-align: center; font: 700 56px/1.2 var(--tulis); }
.aktif .tanya { animation: ada 260ms ease 1.7s both; }
@keyframes ada { from { opacity: 0; } }

</style>
