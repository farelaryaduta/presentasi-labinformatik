<script setup lang="ts">
import { WARNA, kotak, panah } from '../logika/tinta'
const API = [{ f: 'jadwal', n: 'Jadwal Praktikum', x: 370, d: 'jadwal dan asisten' }, { f: 'tugas', n: 'Tugas Praktikum', x: 960, d: 'tugas dan nilai' }, { f: 'cbt', n: 'CBT', x: 1550, d: 'nilai ujian' }]
const TAUTAN = [{ f: 'modul', n: 'Modul Praktikum', x: 500 }, { f: 'hiring', n: 'Recruitment Asisten Lab', x: 960 }, { f: 'astraea', n: 'Astraea', x: 1420 }]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Terhubung dengan portal lab lainnya.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores v-for="(p, i) in API" :key="p.f" :d="kotak(p.x - 220, 226, 440, 148, i + 12)" :isi="WARNA.putih" :w="4.6" :warna="WARNA.oker" :tunda=".15 + i * .14" />
      <Gores :d="kotak(520, 556, 880, 150, 7)" :w="5.6" :warna="WARNA.biru" :tunda=".5" :lama=".7" />
      <Gores :d="panah([400, 392], [640, 540], 26, 4, 24)" :w="4.8" :warna="WARNA.redup" :tunda=".8" />
      <Gores :d="panah([938, 392], [938, 540], 0, 5, 24)" :w="4.8" :warna="WARNA.redup" :tunda=".92" /><Gores :d="panah([982, 540], [982, 392], 0, 6, 24)" :w="4.8" :warna="WARNA.redup" :tunda="1.02" />
      <Gores :d="panah([1520, 392], [1280, 540], -26, 7, 24)" :w="4.8" :warna="WARNA.redup" :tunda="1.12" />
      <Gores d="M330 806 C700 800 1240 810 1590 804" :w="3" :warna="WARNA.garis" :di="1" />
    </svg>
    <img v-for="(p, i) in API" :key="p.f" :src="`/logo/${p.f}.png`" :alt="p.n" class="logo api" :style="{ left: `${p.x}px`, animationDelay: `${.35 + i * .14}s` }">
    <p class="d" style="left:96px;width:330px;text-align:right">{{ API[0].d }}</p><p class="d" style="left:1012px">{{ API[1].d }}</p><p class="d" style="left:1500px">{{ API[2].d }}</p>
    <p class="portal">Portal Lab Informatika</p><p class="lewat">datanya tersambung lewat API</p>
    <div class="bawah" :class="{ ada: k >= 1 }"><p class="klik">Portal lain dibuka langsung dari beranda</p>
      <img v-for="p in TAUTAN" :key="p.f" :src="`/logo/${p.f}.png`" :alt="p.n" class="logo tautan" :style="{ left: `${p.x}px` }"></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.logo { position: absolute; transform: translate(-50%, -50%); }
.api { top: 300px; width: 350px; } .tautan { top: 950px; width: 288px; }
.aktif .api { animation: ada 260ms ease both; }
.d { position: absolute; top: 442px; font: 400 34px/1.2 var(--tulis); color: var(--oker); white-space: nowrap; }
.portal, .lewat { position: absolute; left: 520px; width: 880px; text-align: center; }
.portal { top: 580px; font: 700 54px/1.2 var(--tulis); color: var(--biru-tua); } .lewat { top: 648px; font-size: 29px; color: var(--redup); }
.bawah { opacity: 0; } .bawah.ada { opacity: 1; transition: opacity 280ms ease 120ms; }
.klik { position: absolute; left: 0; top: 826px; width: 1920px; text-align: center; font: 700 38px/1.2 var(--tulis); color: var(--redup); }
@keyframes ada { from { opacity: 0; } }
</style>
