import { onSlideEnter, onSlideLeave, useSlideContext } from '@slidev/client'
import { computed, inject, provide, ref, type ComputedRef, type Ref } from 'vue'

export interface Adegan { aktif: Ref<boolean>, k: ComputedRef<number>, cetak: boolean, diam: boolean, pratinjau: boolean }
const KUNCI = 'adegan'
export const kurangiGerak = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Dipanggil di akar setiap slide. `aktif` naik saat slide tampil, jadi gambarnya digores ulang. */
export function buatAdegan(): Adegan {
  const { $clicks, $nav, $renderContext } = useSlideContext() as any
  const nav = $nav.value, cetak = !!nav.isPrintMode
  const konteks = $renderContext?.value ?? $renderContext
  const pratinjau = ['previewNext', 'overview'].includes(konteks)
  const aktif = ref(cetak || pratinjau)
  const k = computed(() => cetak && !nav.isPrintWithClicks ? 99 : Number($clicks?.value ?? $clicks ?? 0))
  if (!cetak && !pratinjau) {
    onSlideEnter(() => { aktif.value = true })
    onSlideLeave(() => { aktif.value = false })
  }
  const a: Adegan = { aktif, k, cetak, pratinjau, diam: cetak || pratinjau || kurangiGerak() }
  provide(KUNCI, a)
  return a
}
export const pakaiAdegan = () => inject<Adegan>(KUNCI)!
