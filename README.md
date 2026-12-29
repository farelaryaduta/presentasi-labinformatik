# Presentasi Portal Lab Informatika

22 slide, sekitar 14 menit. Slide 22 tampil selama tanya jawab dan berganti sendiri; `A` menahannya. Butuh Node.js 22 dan pnpm.

| Keperluan | Perintah atau berkas |
|---|---|
| Pasang sekali di laptop baru (perlu internet) | `pnpm install` |
| Mulai presentasi (tanpa internet) | `pnpm dev`, lalu tekan `F` untuk layar penuh |
| Naskah dan pewaktu | buka `http://localhost:3030/presenter` di layar kedua |
| Buat ulang PDF | `pnpm pdf` (memakai Google Chrome) |
| Cadangan bila laptop bermasalah | `presentasi.pdf` atau `cadangan-presentasi.mp4` |

Pindah slide memakai panah kanan dan kiri. Slide demo (10 sampai 13) berjalan sendiri seperti video sekitar 1 menit 35 detik, lalu berhenti di sertifikat dan menunggu klik. Tekan `A` untuk jeda atau lanjut, panah kanan untuk melewati adegan. Detik diam sesudah tiap adegan ada di `:tahan` pada `S07Kartu.vue` sampai `S10Sertifikat.vue`; `LAJU` di `Demo.vue` mengubah kecepatan semuanya sekaligus.

Teks slide ada di `components/S01Pembuka.vue` sampai `S15Penutup.vue` (slide tambahan: `S03bPertanyaan.vue`, `S03cPerkenalan.vue`, `S05bIntegrasi.vue`, `S10bBuatApa.vue`, `S10cMe.vue`, `S10dKritik.vue`, `S16Cobain.vue`). Naskah pembicara ada di `slides.md`, di dalam tanda `<!-- -->`.

Semua nama, NIM, dan nilai di video demo adalah data fiktif. Data Portal Tugas dan CBT berasal dari API tiruan.

Huruf Source Serif 4, Kalam, dan Radio Canada Big memakai lisensi SIL Open Font License.
