<script setup lang="ts">
import { buatAdegan } from '../logika/adegan'

const a = buatAdegan()
</script>

<template>
  <section class="lembar" :class="{ aktif: a.aktif.value, diam: a.diam }"><slot :k="a.k.value" :aktif="a.aktif.value" :cetak="a.cetak" /></section>
</template>

<style scoped>
.lembar { position: absolute; inset: 0; background: transparent; }
</style>
