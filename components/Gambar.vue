<script setup lang="ts">
import { computed } from 'vue'
import { GAMBAR, KEPALA, type Lapis } from '../logika/gambar'

// Memasang gambar bernama. Lapis digores berurutan supaya terlihat sedang digambar.
const props = withDefaults(defineProps<{ nama?: string, kepala?: number, x?: number, y?: number, s?: number, r?: number, balik?: boolean, didih?: boolean, di?: number, sampai?: number, tunda?: number, lama?: number, langsung?: boolean, w?: number }>(), { x: 0, y: 0, s: 1, r: 0, di: 0, tunda: 0, lama: 0.7, w: 4.6 })
const lapis = computed<Lapis[]>(() => props.nama ? GAMBAR[props.nama] : KEPALA[props.kepala ?? 0])
</script>

<template>
  <g :transform="`translate(${x} ${y}) rotate(${r}) scale(${balik ? -s : s} ${s})`">
    <Gores v-for="(q, i) in lapis" :key="i" :d="q.d" :isi="q.isi" :w="q.w ?? w" :warna="q.warna" :didih="didih" :di="di" :sampai="sampai" :langsung="langsung" :tunda="tunda + i / lapis.length * lama" :lama="lama / lapis.length * 1.6" />
  </g>
</template>
