<script setup lang="ts">
import { WARNA, kotak } from '../logika/tinta'
const ISI = [
  ['NIM peserta diverifikasi dulu', ''], ['Akses sesuai peran dan kelas', ''], ['Syarat sertifikat dihitung sistem', ''], ['Pertanyaan dan pergantian asisten tercatat', ''], ['Laporan Excel siap unduh', ''],
  ['Informasi praktikum di satu portal', 'tugas dan nilai baru diuji dengan API tiruan'], ['Absensi lebih cepat', 'waktu di kelas nyata belum diukur'],
]
const Y = (i: number) => 236 + i * 102 + (i > 4 ? 22 : 0) + (i > 5 ? 18 : 0)
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Lima dari tujuh tujuan tercapai.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <g v-for="(q, i) in ISI" :key="i">
        <Gores :d="kotak(116, Y(i), 54, 54, i + 31)" :w="4.6" :tunda="i > 4 ? .1 + (i - 5) * .12 : .15 + i * .1" :di="i > 4 ? 1 : 0" />
        <Gores v-if="i < 5" :d="`M126 ${Y(i) + 26} C134 ${Y(i) + 34} 140 ${Y(i) + 42} 144 ${Y(i) + 50} C154 ${Y(i) + 18} 170 ${Y(i)} 190 ${Y(i) - 14}`" :w="9" :warna="WARNA.hijau" :tunda=".7 + i * .16" :lama=".26" />
        <Gores v-else :d="`M126 ${Y(i) + 30} C136 ${Y(i) + 24} 148 ${Y(i) + 34} 160 ${Y(i) + 26}`" :w="9" :warna="WARNA.oker" :di="1" :tunda=".45 + (i - 5) * .16" :lama=".26" />
      </g>
    </svg>
    <p v-for="([a, b], i) in ISI" :key="a" class="baris" :class="{ sebagian: i > 4, ada: k >= 1 || i < 5 }" :style="{ top: `${Y(i) - 1}px` }">{{ a }}<span v-if="b">Sebagian: {{ b }}</span></p>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.baris { position: absolute; left: 218px; font-size: 40px; line-height: 1.35; opacity: 0; }
.baris.ada { opacity: 1; transition: opacity 260ms ease; }
.baris span { display: block; margin-top: -2px; font: 400 31px/1.3 var(--tulis); color: var(--oker); }
</style>
