<script setup lang="ts">
import { WARNA, kotak, panah } from '../logika/tinta'
const PERAN = [
  { x: 340, k: 4, nama: 'Mahasiswa', isi: ['ajukan NIM', 'lihat jadwal, tugas, nilai', 'unduh kartu dan sertifikat'] },
  { x: 960, k: 0, nama: 'Asisten', isi: ['pindai absensi', 'nilai tugas', 'putuskan kelayakan'] },
  { x: 1580, k: 5, nama: 'Pengelola', isi: ['atur praktikum dan staf', 'atur jadwal pengganti', 'unduh laporan Excel'] },
]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Satu portal untuk tiga peran.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="kotak(520, 318, 880, 132, 7)" :isi="undefined" :w="5.6" :warna="WARNA.biru" :tunda=".2" :lama=".7" />
      <g v-for="(p, i) in PERAN" :key="p.nama">
        <Gores :d="panah([p.x, 566], [[640, 462], [960, 462], [1280, 462]][i] as any, [-26, 0, 26][i], i + 4, 24)" :w="4.8" :warna="WARNA.redup" :di="i + 1" :tunda=".35" />
        <Gambar :kepala="p.k" :x="p.x" :y="752" :s="1.62" didih :di="i + 1" />
      </g>
    </svg>
    <p class="portal">Portal Lab Informatika</p>
    <div v-for="(p, i) in PERAN" :key="p.nama" class="peran" :class="{ ada: k > i }" :style="{ left: `${p.x - 300}px` }"><b>{{ p.nama }}</b><span v-for="s in p.isi" :key="s">{{ s }}</span></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.portal { position: absolute; left: 520px; top: 352px; width: 880px; text-align: center; font: 700 54px/1.2 var(--tulis); color: var(--biru-tua); }
.peran { position: absolute; top: 778px; width: 600px; text-align: center; opacity: 0; }
.peran.ada { opacity: 1; transition: opacity 260ms ease 220ms; }
.peran b { display: block; margin-bottom: 8px; font: 700 44px/1.2 var(--tulis); }
.peran span { display: block; font-size: 32px; line-height: 1.42; }
</style>
