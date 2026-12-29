<script setup lang="ts">
import { WARNA, kotak, panah } from '../logika/tinta'
const LAMA = [['API Jadwal', 470], ['Portal Tugas', 800], ['Portal CBT', 1130]] as const
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Satu aplikasi, aturan aksesnya di basis data.</h2>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gambar nama="laptop" :x="222" :y="410" :s="1.3" :tunda=".2" /><Gambar nama="ponsel" :x="330" :y="452" :s=".92" :tunda=".4" />
      <Gores :d="panah([420, 410], [676, 410], -16, 2, 26)" :w="5" :warna="WARNA.oker" :tunda=".7" /><Gores :d="panah([676, 466], [420, 466], -16, 3, 26)" :w="5" :warna="WARNA.oker" :tunda=".95" />
      <Gores :d="kotak(700, 306, 520, 250, 5)" :w="6" :warna="WARNA.biru" :tunda=".45" :lama=".7" />
      <Gores :d="panah([1240, 434], [1476, 434], -14, 5, 26)" :w="5" :di="1" /><Gambar nama="basisdata" :x="1590" :y="434" :s="1.22" didih :di="1" :tunda=".25" /><Gambar nama="gembok" :x="1690" :y="532" :s=".86" didih :di="1" :tunda=".7" />
      <g v-for="([, x], i) in LAMA" :key="x">
        <Gores :d="kotak(x, 806, 290, 112, i + 12)" :w="4.4" :warna="WARNA.redup" :di="2" :tunda="i * .12" />
        <Gores :d="panah([x + 145, 796], [860 + i * 100, 570], [-24, 0, 24][i], i + 8, 24)" :w="4.6" :warna="WARNA.redup" :di="2" :tunda=".3 + i * .12" />
      </g>
    </svg>
    <p class="t oker" style="left:110px;top:556px;width:420px">Ponsel dan laptop</p><p class="s" style="left:110px;top:606px;width:420px">masuk dengan akun Google</p>
    <p class="t biru besar" style="left:700px;top:370px;width:520px">Aplikasi Next.js</p><p class="s" style="left:700px;top:448px;width:520px">halaman disiapkan di server</p>
    <div class="muncul" :class="{ ada: k >= 1 }"><p class="t" style="left:1380px;top:610px;width:420px">PostgreSQL</p><p class="s" style="left:1380px;top:660px;width:420px">asisten hanya bisa membaca kelas yang dia ampu</p></div>
    <div class="muncul" :class="{ ada: k >= 2 }"><p v-for="[n, x] in LAMA" :key="n" class="t redup" :style="{ left: `${x}px`, top: '838px', width: '290px' }">{{ n }}</p><p class="s" style="left:470px;top:942px;width:950px">Portal lama tetap dipakai. Datanya dibaca lewat API.</p></div>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.t, .s { position: absolute; text-align: center; }
.t { font: 700 40px/1.2 var(--tulis); } .besar { font-size: 56px; } .oker { color: var(--oker); } .biru { color: var(--biru-tua); } .redup { color: var(--redup); }
.s { font-size: 29px; line-height: 1.3; color: var(--redup); text-wrap: balance; }
.muncul { opacity: 0; } .muncul.ada { opacity: 1; transition: opacity 260ms ease 260ms; }
</style>
