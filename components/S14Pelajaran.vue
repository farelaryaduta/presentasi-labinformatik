<script setup lang="ts">
import { WARNA } from '../logika/tinta'
const ISI = [
  { x: 110, j: 'Uji dengan hak akses yang sama', t: 'Migrasi kami lancar di akun pemilik, lalu gagal di akun aplikasi.' },
  { x: 710, j: 'Hubungkan lewat ID, bukan nama', t: 'Beda ejaan membuat profil ganda. Merapikannya butuh empat migrasi.' },
  { x: 1310, j: 'Target harus punya cara ukur', t: 'Cakupan uji baru kami ukur di hari terakhir: 6,1% dari target 70%.' },
]
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Tiga hal yang kami pelajari.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gambar nama="kunci" :x="376" :y="424" :s="1.5" didih :tunda=".2" :r="-10" /><Gambar nama="gembok" :x="184" :y="420" :s="1.35" didih :tunda=".45" />
      <Gambar nama="label" :x="826" :y="372" :s="1.42" didih :di="1" :r="-5" /><Gambar nama="label" :x="944" :y="470" :s="1.42" didih :di="1" :tunda=".2" :r="4" />
      <Gambar nama="penggaris" :x="1494" :y="430" :s="1.7" didih :di="2" :r="-8" />
      <Gores :d="['M1336 404 L1346 474', 'M1330 344 C1326 362 1328 376 1334 394', 'M1322 380 L1335 396 L1344 377']" :w="6" :warna="WARNA.merah" :di="2" :tunda=".6" />
      <Gores :d="['M1566 372 L1576 440', 'M1574 306 C1568 324 1566 340 1568 360', 'M1556 346 L1568 362 L1580 345']" :w="6" :warna="WARNA.hijau" :di="2" :tunda=".9" />
    </svg>
    <p class="tag" :class="{ ada: k >= 1 }" style="left:736px;top:372px;rotate:-5deg">M. Rizky</p><p class="tag" :class="{ ada: k >= 1 }" style="left:852px;top:472px;rotate:4deg">Muh. Rizki</p>
    <p class="tag" :class="{ ada: k >= 2 }" style="left:1238px;top:292px;color:var(--merah)">6,1%</p><p class="tag" :class="{ ada: k >= 2 }" style="left:1484px;top:254px;color:var(--hijau-tua)">70%</p>
    <div v-for="(q, i) in ISI" :key="q.j" class="kolom" :class="{ ada: k >= i }" :style="{ left: `${q.x}px` }"><h3>{{ q.j }}</h3><p>{{ q.t }}</p></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.kolom { position: absolute; top: 606px; width: 500px; opacity: 0; } .kolom.ada { opacity: 1; transition: opacity 280ms ease 120ms; }
.kolom h3 { font: 500 48px/1.16 var(--judul); letter-spacing: -.015em; text-wrap: balance; }
.kolom p { margin-top: 22px; font-size: 34px; line-height: 1.42; color: var(--redup); }
.tag { position: absolute; width: 190px; text-align: center; font: 700 34px/1.2 var(--tulis); opacity: 0; } .tag.ada { opacity: 1; transition: opacity 260ms ease 500ms; }
</style>
