# Presentasi Portal Lab Informatika

15 slide, target 15 menit. Butuh Node.js 22 dan pnpm.

| Keperluan | Perintah atau berkas |
|---|---|
| Pasang sekali di laptop baru (perlu internet) | `pnpm install` |
| Mulai presentasi (tanpa internet) | `pnpm dev`, lalu tekan `F` untuk layar penuh |
| Naskah dan pewaktu | buka `http://localhost:3030/presenter` di layar kedua |
| Buat ulang PDF | `pnpm pdf` (memakai Google Chrome) |
| Cadangan bila laptop bermasalah | `presentasi.pdf` atau `cadangan-presentasi.mp4` |

Pindah slide memakai panah kanan dan kiri. Di slide demo, video berhenti sendiri di tiap adegan dan lanjut setelah diklik.

Teks slide ada di `components/S01Pembuka.vue` sampai `S15Penutup.vue`. Naskah pembicara ada di `slides.md`, di dalam tanda `<!-- -->`.

Semua nama, NIM, dan nilai di video demo adalah data fiktif. Data Portal Tugas dan CBT berasal dari API tiruan.

Huruf Source Serif 4, Kalam, dan Radio Canada Big memakai lisensi SIL Open Font License.
