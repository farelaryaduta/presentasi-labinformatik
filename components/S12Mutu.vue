<script setup lang="ts">
import { WARNA } from '../logika/tinta'
const ISI = [
  ['Halaman terbuka', 'di bawah 3 detik', '0,996 detik', 'centang'], ['Satu pindai tercatat', 'di bawah 1 detik', '0,150 detik', 'centang'], ['Permintaan gagal', 'di bawah 1%', '0 dari 666', 'centang'],
  ['Kode yang diuji', 'minimal 70%', '6,1%', 'silang'], ['Skor kemudahan (SUS)', 'minimal 68', 'belum diukur', 'tanya'], ['Server tersedia', 'minimal 99%', 'belum diukur', 'tanya'],
]
const Y = (i: number) => 330 + i * 98 + (i > 2 ? 22 : 0)
</script>

<template>
  <Lembar v-slot="{ k }">
    <h2>Cepat di laptop, tapi buktinya belum lengkap.</h2>
    <p class="kepala" style="left:830px">Target</p><p class="kepala" style="left:1290px">Hasil</p>
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores d="M112 296 C600 288 1300 292 1806 290" :w="5" :tunda=".1" />
      <Gores v-for="i in 5" :key="i" :d="`M116 ${Y(i) - 18} C700 ${Y(i) - 21} 1300 ${Y(i) - 16} 1800 ${Y(i) - 19}`" :w="2.6" :warna="WARNA.garis" :tunda=".2 + i * .05" :di="i > 2 ? 1 : 0" />
      <Gambar v-for="(q, i) in ISI" :key="q[0]" :nama="q[3]" :x="1760" :y="Y(i) + 32" :s="1.15" :didih="i > 3" :di="i > 2 ? 1 : 0" :tunda=".5 + (i % 3) * .2" />
    </svg>
    <div v-for="([a, t, h, s], i) in ISI" :key="a" class="baris" :class="[s, { ada: k >= 1 || i < 3 }]" :style="{ top: `${Y(i)}px` }"><span class="a">{{ a }}</span><span class="t">{{ t }}</span><b>{{ h }}</b></div>
    <p class="sumber">Halaman dan pindai diukur di laptop, bukan di hosting. Angka halaman adalah persentil ke-95 dengan sepuluh pengguna bersamaan.</p>
  </Lembar>
</template>

<style scoped>
h2 { position: absolute; left: 110px; top: 80px; font-size: 76px; }
.kepala { position: absolute; top: 236px; font: 400 32px/1.3 var(--tulis); color: var(--redup); }
.baris { position: absolute; left: 0; width: 1920px; height: 64px; opacity: 0; line-height: 64px; }
.baris.ada { opacity: 1; transition: opacity 260ms ease; }
.baris > * { position: absolute; white-space: nowrap; }
.a { left: 116px; font-size: 40px; } .t { left: 830px; font-size: 36px; color: var(--redup); }
b { left: 1290px; font: 700 46px/68px var(--tulis); color: var(--hijau-tua); }
.silang b { color: var(--merah); } .tanya b { color: var(--oker); }
.sumber { position: absolute; left: 116px; bottom: 44px; font-size: 25px; color: var(--redup); }
</style>
