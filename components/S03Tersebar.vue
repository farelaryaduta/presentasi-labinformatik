<script setup lang="ts">
import { WARNA, kotak, panah } from '../logika/tinta'
const ISI = [['kalender', 'Jadwal', 'di aplikasi jadwal'], ['dokumen', 'Tugas', 'di Portal Tugas'], ['ujian', 'Nilai ujian', 'di Portal CBT'], ['lembar', 'Absensi', 'di kertas, lalu disalin']] as const
const X = [110, 548, 986, 1424]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Datanya ada di empat tempat.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <g v-for="([g], i) in ISI" :key="g">
        <Gores :d="kotak(X[i], 256, 386, 218, i + 3)" :w="4.6" :warna="WARNA.oker" :tunda=".25 + i * .16" />
        <Gambar :nama="g" :x="X[i] + 84" :y="366" :s="1.05" :tunda=".4 + i * .16" />
        <Gores :d="panah([[846, 700], [916, 640], [1004, 640], [1076, 700]][i] as any, [X[i] + 193, 494], [70, 26, -26, -70][i], i + 2, 24)" :w="4.6" :warna="WARNA.redup" :tunda=".95 + i * .12" />
      </g>
      <Gambar nama="mahasiswa" :x="960" :y="950" :s=".92" didih :tunda=".6" />
      <Gambar nama="tanya" :x="1110" :y="800" :s="1.1" didih :tunda="1.6" :r="12" /><Gambar nama="tanya" :x="806" :y="826" :s=".86" didih :tunda="1.75" :r="-14" />
    </svg>
    <div v-for="([g, a, b], i) in ISI" :key="g" class="label" :style="{ left: `${X[i] + 154}px` }"><b>{{ a }}</b><span>{{ b }}</span></div>
    <p class="akhir" :class="{ ada: k >= 1 }">Akhir semester, rekapnya disusun ulang dari semuanya.</p>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.label { position: absolute; top: 312px; width: 224px; }
.label b { display: block; font: 700 40px/1.15 var(--tulis); color: var(--oker); }
.label span { display: block; margin-top: 6px; font-size: 27px; line-height: 1.25; color: var(--redup); }
.akhir { position: absolute; left: 0; width: 1920px; top: 986px; text-align: center; font: 500 46px/1.2 var(--judul); color: var(--biru); opacity: 0; }
.akhir.ada { opacity: 1; transition: opacity 320ms ease; }
</style>
