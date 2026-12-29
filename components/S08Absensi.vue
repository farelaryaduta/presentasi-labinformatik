<template>
  <Demo
    judul="Rina cukup menunjukkan kartunya." klip="absensi" :jeda="[0, 4.4, 10.1, 15.1]" :tahan="[1.8, 0.8, 1, 1.4]"
    :teks="['Bima, asisten lab, membuka sesi absensi.', 'Kartu dipindai. Rina langsung tercatat hadir.', 'Kartu yang sama dipindai lagi? Ditolak.']"
    :aksi="[[7.28, 'pindai'], [8, 'girang'], [11.34, 'pindai'], [11.9, 'geleng']]"
    :tanda="[{ t: 8.6, z: 10.35, x: 1012, y: 616, rx: 82, ry: 32, warna: 'hijau', teks: 'langsung hadir', tx: 1080, ty: 480, lengkung: 20 }, { t: 12.4, z: 99, x: 398, y: 210, rx: 300, ry: 33, teks: 'sudah tercatat', tx: 780, ty: 268 }]"
    catatan="Rekaman portal di komputer lokal. Semua nama dan NIM fiktif."
  />
</template>
