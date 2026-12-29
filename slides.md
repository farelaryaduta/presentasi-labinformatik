---
theme: none
layout: none
title: Portal Lab Informatika
favicon: /logo-upb.png
canvasWidth: 1920
aspectRatio: 16/9
colorSchema: light
fonts:
  provider: none
drawings:
  enabled: false
transition: lembar
duration: 15min
adegan: pembuka
---

<S01Pembuka />

<!--
**0:00, target 30 detik**

Selamat pagi, Bapak dan Ibu dosen serta teman-teman. Kami akan memperkenalkan Portal Lab Informatika, satu tempat untuk jadwal, absensi, tugas, nilai, dan sertifikat praktikum.

*(Sebutkan nama anggota.)*

Yang melambai ini kartu praktikan kami. Dua matanya diambil dari kode QR di kartu aslinya. Sebentar lagi kita lihat dari mana dia berasal.
-->

---
layout: none
adegan: panggil
---

<S02Panggil />

<!--
**0:30, target 45 detik**

Sebelum ada dia, absensi praktikum berjalan seperti ini. Asisten berdiri di depan kelas, memanggil nama satu per satu, lalu memberi tanda di kertas.

*(Diam beberapa detik. Biarkan animasinya berjalan sampai penonton ikut merasa lama.)*

Kami mengamati langsung satu sesi praktikum. Untuk 30 sampai 40 mahasiswa, panggilan nama saja makan waktu sekitar sepuluh menit. Itu belum selesai, karena hasilnya masih disalin lagi ke spreadsheet. Mahasiswa yang datang di tengah panggilan juga tidak dicatat dengan cara yang sama.
-->

---
layout: none
adegan: tersebar
clicks: 1
---

<S03Tersebar />

<!--
**1:15, target 45 detik**

Masalahnya bukan cuma absensi. Kami mewawancarai pengelola, koordinator, asisten, dan mahasiswa. Keluhannya bertemu di satu titik: datanya tersebar.

Jadwal ada di satu aplikasi, tugas di Portal Tugas, nilai ujian di Portal CBT, dan absensi di kertas. Untuk tahu tenggat tugasnya saja, mahasiswa harus membuka portal lain.

[click] Yang paling berat terasa di akhir semester. Rekap kehadiran dan syarat sertifikat disusun ulang dari semua tempat itu, dan dikerjakan dengan tangan.
-->

---
layout: none
adegan: solusi
clicks: 3
---

<S04Solusi />

<!--
**2:00, target 2 menit**

Jadi kami membuat satu portal untuk tiga peran. Semua orang masuk lewat alamat yang sama dengan akun Google, lalu melihat halaman sesuai perannya.

[click] Yang pertama mahasiswa. Dia mengajukan NIM, dan kalau NIM itu ada di daftar resmi, aksesnya langsung terbuka. Setelah itu dia bisa melihat kelas berikutnya, tugas yang belum dikumpulkan, dan persentase kehadirannya. Kartu dan sertifikat diunduh sendiri. Sebagian besar mahasiswa membuka situs dari ponsel, jadi semua halaman kami rancang supaya tetap terbaca di layar kecil.

[click] Yang kedua asisten. Pekerjaan utamanya memindai absensi, menilai tugas, dan memutuskan siapa yang layak mendapat sertifikat. Kalau berhalangan, asisten mengajukan pengganti di portal, asisten lain menawarkan diri, lalu koordinator menyetujui. Dulu semua itu lewat grup percakapan dan tidak ada catatannya. Pertanyaan mahasiswa juga masuk lewat tiket, bukan lagi ke pesan pribadi.

[click] Yang ketiga pengelola lab. Data inti seperti periode dan praktikum hanya bisa diubah oleh pengelola. Hari libur diatur satu kali dan berlaku untuk semua kelas. Laporan untuk pimpinan, yang dulu disusun manual, sekarang tinggal diunduh dalam bentuk Excel lengkap dengan grafiknya.
-->

---
layout: none
adegan: arsitektur
clicks: 2
---

<S05Arsitektur />

<!--
**4:00, target 1 menit 30 detik**

Sekarang cara kerjanya. Portal ini satu aplikasi Next.js. Tim kami kecil dan hostingnya satu, jadi kami tidak memecahnya menjadi banyak layanan. Pengguna masuk dengan akun Google, sehingga kami tidak menyimpan kata sandi siapa pun.

[click] Bagian yang paling kami jaga ada di sini, yaitu basis datanya. Setiap permintaan membawa identitas penggunanya, lalu PostgreSQL menyaring baris yang boleh dibaca. Asisten hanya mendapat kelas yang dia ampu. Kalau suatu saat ada kode halaman yang salah, data kelas lain tidak langsung ikut terbuka. Aturan penting seperti mencatat pindaian juga dijalankan di basis data, jadi absensi tidak pernah tersimpan setengah jadi.

[click] Portal lama tidak kami matikan, karena itu permintaan pengelola. Jadwal, tugas, dan nilai ujian tetap di tempatnya, lalu kami baca lewat API. Kalau salah satunya sedang mati, halaman kami tetap tampil dengan catatan.
-->

---
layout: none
adegan: jalan
---

<S06Jalan />

<!--
**5:30, target 15 detik**

Supaya jelas, kita ikuti satu mahasiswa bernama Rina selama satu semester. Dia mendaftar, hadir di kelas, mengumpulkan tugas, lalu menerima sertifikat.

*(Video berhenti sendiri di tiap adegan. Klik untuk melanjutkan.)*
-->

---
layout: none
adegan: demo-kartu
clicks: 3
---

<S07Kartu />

<!--
**5:45, target 1 menit**

Ini halaman yang dilihat Rina setelah pertama kali masuk. Menu praktikumnya masih terkunci sampai NIM-nya diperiksa.

[click] Rina mengetik NIM. Sistem mencocokkannya dengan daftar resmi, dan memastikan NIM itu belum dipakai akun lain. Kelas dan angkatannya langsung terisi, jadi Rina tidak bisa salah memilih kelas. Di bagian bawah, QR absensinya juga sudah jadi.

[click] Praktikumnya mengikuti kelas. Rina tinggal mengonfirmasi, dan dashboard terbuka. Angkanya masih nol semua karena semesternya baru mulai.

[click] Dari sini dia mengunduh kartu praktikannya. *(Tunggu kartunya jatuh.)* Nah, ini kartu aslinya, lengkap dengan nama, kelas, dan kode QR.
-->

---
layout: none
adegan: demo-absensi
clicks: 3
---

<S08Absensi />

<!--
**6:45, target 1 menit 15 detik**

Dan dari sinilah teman kita tadi berasal. Sekarang Rina datang ke kelas, dan dia cukup menunjukkan kartu ini.

[click] Ini layar Bima, asisten lab. Jadwal hari ini sudah muncul, jadi Bima tinggal menekan mulai. Sesi hanya bisa dibuka untuk kelas yang memang dia ampu.

[click] Kartu Rina dipindai. Perhatikan baris paling atas. Statusnya langsung menjadi hadir, lengkap dengan jamnya. Kalau alat pemindainya tidak ada, Bima bisa mengetik NIM di kolom yang sama. Bandingkan dengan panggilan nama yang tadi.

[click] Bagaimana kalau kartu yang sama dipindai dua kali? Sistem menolak dan memberi tahu bahwa Rina sudah tercatat. NIM dari luar kelas juga ditolak. Setelah kelas selesai, Bima mengakhiri sesi. Peserta yang tidak datang tanpa keterangan otomatis dicatat alpha.
-->

---
layout: none
adegan: demo-tugas
clicks: 2
---

<S09Tugas />

<!--
**8:00, target 1 menit**

Semester berjalan, dan tugas mulai berdatangan. Supaya jujur sejak awal: data tugas dan nilai di video ini berasal dari API tiruan, bukan dari Portal Tugas yang asli.

[click] Tugas keempat Rina belum dikumpulkan. Dia memilih berkas ZIP, lalu menekan kumpulkan. Sebelum diteruskan, server memeriksa identitas, kelas, dan tenggatnya. Setelah itu statusnya berubah menjadi dikumpulkan. Rina tidak perlu membuka portal lain.

[click] Tugas yang sudah diperiksa langsung menampilkan nilainya, misalnya 78 dan 81. Nilai ujian dari CBT ada di menu sebelahnya, lengkap dengan rata-ratanya.
-->

---
layout: none
adegan: demo-sertifikat
clicks: 3
---

<S10Sertifikat />

<!--
**9:00, target 45 detik**

Kita lompat ke akhir semester, bagian yang dulu paling melelahkan.

[click] Bima membuka rekap kelas. Kehadiran dan nilai Rina sudah dihitung. Rina pernah izin satu kali, dan pertemuan itu tidak ikut menjadi pembagi. Jadi hadirnya 9 dari 9, bukan 9 dari 10.

[click] Sistem hanya menghitung. Keputusannya tetap di tangan asisten, dan Bima menetapkan Rina layak.

[click] Di halaman Rina, tombol unduhnya langsung terbuka. Dia mengambil sertifikatnya sendiri. Ceritanya selesai di sini.
-->

---
layout: none
adegan: tujuan
clicks: 1
---

<S11Tujuan />

<!--
**9:45, target 1 menit**

Lalu, apakah tujuan kami tercapai? Di awal proyek kami menulis tujuh tujuan, dan lima di antaranya tercapai. NIM diperiksa sebelum fitur terbuka. Asisten tidak bisa membaca kelas lain. Syarat sertifikat dihitung sistem. Pertanyaan dan pergantian asisten punya catatan. Laporan Excel tinggal diunduh.

[click] Dua lagi baru tercapai sebagian. Tugas dan nilai baru kami uji dengan API tiruan. Untuk absensi, sistem mencatat 33 kehadiran dalam 7,88 detik, tetapi NIM-nya diketik oleh skrip. Itu waktu kerja sistem, bukan waktu mengantre di kelas. Target kami tiga menit per kelas, dan kami belum mau menyebutnya tercapai sebelum diukur di kelas sungguhan.
-->

---
layout: none
adegan: mutu
clicks: 1
---

<S12Mutu />

<!--
**10:45, target 1 menit**

Sekarang mutunya. Sepuluh pengguna membuka portal bersamaan, dan 95 persen permintaan selesai dalam waktu kurang dari satu detik. Pindaian yang paling lambat hanya 0,15 detik. Dari 666 permintaan, tidak ada yang gagal. Semua ini diukur di laptop kami, bukan di hosting. Selain itu, 345 pemeriksaan hak akses sesuai harapan, termasuk mahasiswa yang mengaku sebagai admin. Dia tetap ditolak.

[click] Yang belum tercapai juga kami tulis. Kode yang tersentuh uji unit baru 6,1 persen dari target 70, terutama karena halaman dan komponennya belum punya uji otomatis. Skor SUS dan ketersediaan server belum kami ukur sama sekali, jadi kami tidak menulis angka apa pun.
-->

---
layout: none
adegan: evaluasi
clicks: 1
---

<S13Evaluasi />

<!--
**11:45, target 1 menit 30 detik**

Kalau dirangkum, ada tiga hal yang menurut kami sudah kuat. Absensinya tahan salah input, karena pindai ganda dan peserta dari luar kelas ditolak. Hak aksesnya dijaga dua lapis, di aplikasi dan di basis data. Halamannya juga tetap tampil waktu portal lain mati.

[click] Yang masih kurang kami urutkan menurut dampaknya.

Pertama, sistem ini belum diuji oleh penggunanya. Semua kebutuhan wajib sudah dibuat, tetapi 22 dari 74 skenario uji belum terbukti lulus. Jadi langkah berikutnya adalah uji bersama pengelola, asisten, dan mahasiswa, sekaligus menghitung skor SUS.

Kedua, cadangan basis data baru dibuat waktu ada rilis. Kami akan menjadwalkannya setiap hari dan melatih pemulihannya, supaya cadangannya benar-benar bisa dipakai.

Ketiga, sistem tahu sebuah NIM terdaftar, tetapi belum bisa memastikan bahwa yang mengajukan memang pemiliknya. Rencananya kami mewajibkan email kampus, atau asisten mengonfirmasi di pertemuan pertama.
-->

---
layout: none
adegan: pelajaran
clicks: 2
---

<S14Pelajaran />

<!--
**13:15, target 1 menit 15 detik**

Tiga pelajaran ini benar-benar terjadi di proyek kami.

Pertama, soal hak akses. Kami memasang sebuah migrasi, dan semuanya lancar. Ternyata kami mengujinya sebagai pemilik basis data. Begitu dipakai aplikasi, pengumuman baru tidak bisa diterbitkan sampai kami memasang perbaikannya. Sejak itu kami tahu, ujinya harus memakai akun dengan hak yang sama seperti aplikasi.

[click] Kedua, kami sempat mencocokkan asisten lewat nama. Ejaan yang sedikit berbeda dianggap orang baru, jadi muncul profil ganda. Butuh empat migrasi untuk merapikannya. Nama bisa berubah, sedangkan ID tetap.

[click] Ketiga, kami menulis target 70 persen tanpa menentukan alat ukur, tanggal, dan siapa yang mengukur. Akibatnya selisihnya baru ketahuan di hari terakhir, waktu sudah terlambat untuk mengejarnya.
-->

---
layout: none
adegan: penutup
---

<S15Penutup />

<!--
**14:30, target 30 detik**

Itu Portal Lab Informatika. Rina mendaftar, hadir, mengumpulkan tugas, dan menerima sertifikat di satu tempat. Sistemnya sudah bisa dibuka di labinformatika.com, silakan pindai kodenya. Terima kasih atas perhatiannya. Kami siap menerima pertanyaan.
-->
