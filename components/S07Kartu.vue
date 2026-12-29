<template>
  <Demo
    judul="Semuanya mulai dari satu NIM." klip="kartu" :jeda="[0, 8.45, 15.8, 20]" :tahan="[2, 1.8, 1, 1.4]"
    :teks="['NIM Rina dicocokkan dengan daftar resmi.', 'Praktikumnya dikonfirmasi, dashboard terbuka.', 'Kartunya langsung bisa diunduh.']"
    :aksi="[[17.7, 'kartu']]"
    :tanda="[{ t: 6.3, z: 7.05, x: 1182, y: 313, rx: 92, ry: 30, warna: 'hijau' }, { t: 7.9, z: 9.1, x: 513, y: 681, rx: 76, ry: 72, warna: 'hijau', teks: 'QR-nya sudah jadi', tx: 700, ty: 560, lengkung: 24 }]"
    catatan="Rekaman portal di komputer lokal. Semua nama dan NIM fiktif."
  />
</template>
