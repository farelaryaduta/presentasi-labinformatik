<script setup lang="ts">
import { WARNA, panah } from '../logika/tinta'
const KUAT = ['Pindai ganda dan peserta luar kelas ditolak', 'Akses dijaga di aplikasi dan di basis data', 'Halaman tetap tampil saat portal lain mati']
const KURANG = [['Belum diuji pengguna', 'uji bersama pengelola, asisten, dan mahasiswa'], ['Cadangan baru dibuat saat rilis', 'cadangan setiap hari dan latihan pemulihan'], ['Pemilik NIM belum dibuktikan', 'email kampus atau konfirmasi asisten']]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Yang sudah kuat dan yang masih kurang.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M112 356 C240 346 330 350 402 350" :w="9" :warna="WARNA.hijau" :tunda=".2" /><Gores d="M842 356 C980 346 1090 350 1172 350" :w="9" :warna="WARNA.merah" :di="1" />
      <Gambar v-for="(_, i) in KUAT" :key="i" nama="centang" :x="136" :y="446 + i * 186" :s="1" :tunda=".4 + i * .16" />
      <Gores v-for="(_, i) in KURANG" :key="`p${i}`" :d="panah([866, 494 + i * 186], [926, 512 + i * 186], 14, i + 40, 18)" :w="5" :warna="WARNA.biru" :di="1" :tunda=".4 + i * .16" />
    </svg>
    <p class="kepala" style="left:112px;color:var(--hijau-tua)">Sudah kuat</p>
    <p v-for="(t, i) in KUAT" :key="t" class="kuat" :style="{ top: `${412 + i * 186}px` }">{{ t }}</p>
    <div class="kanan" :class="{ ada: k >= 1 }"><p class="kepala" style="left:842px;color:var(--merah)">Masih kurang</p>
      <div v-for="([a, b], i) in KURANG" :key="a" class="kurang" :style="{ top: `${412 + i * 186}px` }">{{ a }}<span>{{ b }}</span></div></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; width: 1480px; font-size: 76px; }
.kepala { position: absolute; top: 284px; font: 700 48px/1.2 var(--tulis); }
.kuat { position: absolute; left: 190px; width: 520px; font-size: 40px; line-height: 1.32; }
.kanan { opacity: 0; } .kanan.ada { opacity: 1; transition: opacity 280ms ease; }
.kurang { position: absolute; left: 842px; width: 980px; font-size: 40px; line-height: 1.32; }
.kurang span { display: block; padding-left: 108px; margin-top: 8px; font: 700 37px/1.3 var(--tulis); color: var(--biru-tua); }
</style>
