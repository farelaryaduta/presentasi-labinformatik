<script setup lang="ts">
import { WARNA } from '../logika/tinta'
const TIM = [['Aldi Hermansyah', '312310200'], ['Andrian Lusmana', '312310199'], ['Arya Wiratama', '312310224'], ['Dzikry Eza Yusuf', '312310731'], ['Farel Arya Duta Daniswara', '312310810']]
</script>

<template>
  <Lembar>
    <h1>Portal Lab Informatika</h1>
    <p class="satu">Jadwal, absensi, tugas, nilai, dan sertifikat praktikum di satu tempat.</p>
    <ul><li v-for="[nama, nim] in TIM" :key="nim">{{ nama }}<span>{{ nim }}</span></li></ul>
    <p class="matkul"><img src="/logo-upb.png" alt="Universitas Pelita Bangsa">Proyek Sistem Informasi, Universitas Pelita Bangsa</p>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M112 452 C330 436 640 438 806 444" :w="12" :warna="WARNA.biru" :tunda=".25" :lama=".5" />
      <Gores d="M136 470 C320 450 520 452 622 454 C470 464 300 468 210 480" :w="6.4" :warna="WARNA.kuning" :tunda=".6" :lama=".5" />
      <Gores :d="['M1246 330 L1218 300', 'M1230 398 L1190 390', 'M1290 268 L1278 230', 'M1742 214 L1766 180', 'M1786 268 L1822 246', 'M1196 470 L1168 478']" :w="6" didih :tunda="1.9" :lama=".5" />
      <Gambar nama="bintang" :x="1160" :y="330" :s=".8" didih :tunda="2.1" /><Gambar nama="bintang" :x="1836" :y="160" :s="1" didih :tunda="2.2" /><Gambar nama="bintang" :x="1240" :y="180" :s=".6" didih :tunda="2.3" />
    </svg>
  </Lembar>
</template>

<style scoped>
h1 { position: absolute; left: 106px; top: 128px; width: 900px; font-size: 146px; line-height: 1.02; }
.satu { position: absolute; left: 112px; top: 524px; width: 860px; font-size: 40px; line-height: 1.4; color: var(--redup); }
ul { position: absolute; left: 112px; top: 700px; width: 900px; columns: 2; column-gap: 40px; font-size: 29px; font-weight: 600; line-height: 1.1; }
li { display: block; break-inside: avoid; padding-bottom: 20px !important; }
li span { display: block; margin-top: 4px; font-size: 24px; font-weight: 400; color: var(--redup); }
.matkul { position: absolute; left: 112px; bottom: 54px; display: flex; align-items: center; gap: 18px; font-size: 26px; color: var(--redup); }
.matkul img { height: 52px; }
</style>
