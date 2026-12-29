<template>
  <Demo
    judul="Akhir semester, tanpa rekap manual." klip="sertifikat" :jeda="[0, 5.1, 10.8, 19]" :tahan="[1.8, 1.8, 1]"
    :teks="['Kehadiran dan nilai Rina sudah direkap sistem.', 'Bima memutuskan: Rina layak.', 'Rina mengunduh sertifikatnya sendiri.']"
    :aksi="[[9, 'girang'], [15.9, 'sertifikat']]"
    :tanda="[{ t: 4.4, z: 5.9, x: 344, y: 409, rx: 50, ry: 28, warna: 'hijau', teks: 'hadir 9 dari 9', tx: 420, ty: 300, lengkung: -20 }, { t: 4.6, z: 5.9, x: 922, y: 409, rx: 54, ry: 28, warna: 'hijau' }, { t: 8.9, z: 10.9, x: 351, y: 200, rx: 150, ry: 27, warna: 'hijau' }]"
    catatan="Rekaman portal di komputer lokal. Semua nama dan nilai fiktif."
  />
</template>
