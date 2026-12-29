<script setup lang="ts">
import { WARNA, kotak, lingkar, panah } from '../logika/tinta'
// CV dibuat dengan pembuat PDF me.labinformatika.com, portofolio dari contoh di berandanya. Semua isinya data fiktif.
const CX = 780, CY = 112, CL = 600, CT = Math.round(CL * 640 / 595), s = CL / 595
const PX = 1210, PY = 600, PL = 640, B = 50, PT = Math.round(PL * 1016 / 2132)
</script>

<template>
  <Lembar>
    <img class="logo" src="/logo/me.png" alt="Logo me.">
    <h1>Masuk ke CV dan portofolio.</h1>
    <p class="isi">Isi profil sekali. Nama dan NIM langsung terisi dari Portal Lab Informatika.</p>
    <p class="alamat">me.labinformatika.com</p>
    <img class="cv" src="/cv-rina.png" alt="Contoh CV Rina dengan bagian Sertifikat" :style="{ left: `${CX}px`, top: `${CY}px`, width: `${CL}px`, height: `${CT}px` }">
    <svg class="kanvas" viewBox="0 0 1920 1080">
      <Gores :d="kotak(CX - 2, CY - 2, CL + 4, CT + 4, 18)" :w="5.4" :tunda=".1" :lama=".7" />
      <g class="kecil"><image href="/sertifikat-rina.png" x="1500" y="128" width="318" height="220" /></g><Gores :d="kotak(1498, 126, 322, 224, 9)" :w="4.6" :tunda=".7" />
      <Gores :d="panah([1560, 370], [CX + 392 * s, CY + 322 * s], 12, 6, 26)" :w="6" :warna="WARNA.hijau" :tunda="1.15" />
      <Gores :d="lingkar(CX + 190 * s, CY + 327 * s, 190, 57, 4)" :w="5.4" :warna="WARNA.hijau" :tunda="1.55" :lama=".45" />
    </svg>
    <div class="porto">
      <img src="/portofolio-rina.png" alt="Contoh portofolio Rina" :style="{ left: `${PX}px`, top: `${PY + B}px`, width: `${PL}px`, height: `${PT}px` }"><i :style="{ left: `${PX}px`, top: `${PY}px`, width: `${PL}px`, height: `${B}px` }" />
      <svg class="kanvas" viewBox="0 0 1920 1080">
        <Gores :d="kotak(PX - 2, PY, PL + 4, B + PT + 2, 25)" :w="5.4" :tunda="2.1" :lama=".6" /><Gores :d="`M${PX} ${PY + B - 1} L${PX + PL} ${PY + B - 2}`" :w="4.2" :tunda="2.3" />
        <Gores v-for="(c, i) in [WARNA.merah, WARNA.kuning, WARNA.hijau]" :key="c" :d="lingkar(PX + 28 + i * 28, PY + 25, 8, 8, i + 2, 1.05)" :isi="c" :w="3.4" :tunda="2.4 + i * .06" />
      </svg>
      <p class="url" :style="{ left: `${PX + 100}px`, top: `${PY + 8}px`, width: `${PL - 110}px` }">me.labinformatika.com/rina-maharani</p>
    </div>
    <p class="catatan">CV dan portofolio contoh. Semua datanya fiktif.</p>
  </Lembar>
</template>

<style scoped>
.logo { position: absolute; left: 110px; top: 136px; width: 300px; }
h1 { position: absolute; left: 106px; top: 318px; width: 620px; font-size: 88px; line-height: 1.04; }
.isi { position: absolute; left: 112px; top: 552px; width: 600px; font-size: 38px; line-height: 1.4; }
.alamat { position: absolute; left: 112px; top: 736px; font: 700 40px/1.2 var(--tulis); color: var(--biru-tua); }
.cv, .porto img, .porto i { position: absolute; } .cv { background: #fff; } .porto i { background: var(--putih); }
.url { position: absolute; text-align: center; font: 400 25px/1.4 var(--tulis); color: var(--redup); white-space: nowrap; }
.catatan { position: absolute; left: 1210px; top: 966px; font-size: 25px; color: var(--redup); }
.aktif .cv { animation: ada 320ms ease 300ms both; } .aktif .isi, .aktif .alamat { animation: ada 320ms ease 500ms both; }
.aktif .kecil { animation: ada 260ms ease 850ms both; } .aktif .porto { animation: ada 260ms ease 2050ms both; }
@keyframes ada { from { opacity: 0; } }
</style>
