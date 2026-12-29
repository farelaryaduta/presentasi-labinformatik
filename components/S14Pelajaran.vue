<script setup lang="ts">
import { WARNA, panah } from '../logika/tinta'
const ISI = [
  { x: 110, j: 'Tiap API punya bahasa sendiri', t: 'Cara menulis jamnya saja beda. Kami samakan dulu, baru datanya nyambung.' },
  { x: 710, j: 'Alurnya harus masuk akal', t: 'Jadwal, absensi, tugas, nilai, lalu sertifikat. Urutannya sama dengan yang dijalani praktikan.' },
  { x: 1310, j: 'Yang penting praktikan nyaman', t: 'Kumpul tugas tanpa pindah aplikasi. Kalau API lain mati, halamannya tetap terbuka.' },
]
// Delapan aplikasi di luar portal: baris kiri dan kanan mengikuti urutan pengucapan di naskah.
const APLIKASI = [['jadwal', 'Jadwal Praktikum'], ['tugas', 'Tugas Praktikum'], ['cbt', 'CBT'], ['me', 'me.'], ['modul', 'Modul Praktikum'], ['hiring', 'Recruitment Asisten Lab'], ['astraea', 'Astraea'], ['kritik', 'kritik.']]
const ALUR = [{ g: 'kalender', x: 768, y: 330, s: .8 }, { g: 'pindai', x: 954, y: 330, s: .8 }, { g: 'dokumen', x: 1140, y: 330, s: .8 }, { g: 'nilai', x: 1052, y: 500, s: .8 }, { g: 'sertifikat', x: 846, y: 500, s: .74 }]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Pelajaran dari menyatukan 8 aplikasi.</h2>
    <div class="apl"><span v-for="([f, n], i) in APLIKASI" :key="f" :style="{ animationDelay: `${.2 + i * .07}s` }"><img :src="`/logo/${f}.png`" :alt="n"></span></div>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gambar v-for="(a, i) in ALUR" :key="a.g" :nama="a.g" :x="a.x" :y="a.y" :s="a.s" didih :di="1" :tunda="i * .22" :lama=".4" />
      <Gores :d="panah([828, 330], [892, 330], -8, 3, 16)" :w="5" :warna="WARNA.biru" :di="1" :tunda=".25" /><Gores :d="panah([1014, 330], [1078, 330], -8, 4, 16)" :w="5" :warna="WARNA.biru" :di="1" :tunda=".47" />
      <Gores :d="panah([1132, 398], [1104, 446], -10, 5, 16)" :w="5" :warna="WARNA.biru" :di="1" :tunda=".69" /><Gores :d="panah([990, 500], [926, 500], -8, 6, 16)" :w="5" :warna="WARNA.biru" :di="1" :tunda=".91" />
    </svg>
    <div v-for="(q, i) in ISI" :key="q.j" class="kolom" :class="{ ada: k >= i }" :style="{ left: `${q.x}px` }"><h3>{{ q.j }}</h3><p>{{ q.t }}</p></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.apl { position: absolute; left: 110px; top: 256px; width: 480px; height: 304px; display: grid; grid-template: repeat(4, 1fr) / 1fr 1fr; grid-auto-flow: column; column-gap: 34px; }
.apl span { display: flex; align-items: center; } .apl img { max-width: 216px; max-height: 54px; }
.aktif .apl span { animation: ada 260ms ease both; }
.kolom { position: absolute; top: 624px; width: 500px; opacity: 0; } .kolom.ada { opacity: 1; transition: opacity 280ms ease 120ms; }
.kolom h3 { font: 500 48px/1.16 var(--judul); letter-spacing: -.015em; text-wrap: balance; }
.kolom p { margin-top: 22px; font-size: 34px; line-height: 1.42; color: var(--redup); }
@keyframes ada { from { opacity: 0; } }
</style>
