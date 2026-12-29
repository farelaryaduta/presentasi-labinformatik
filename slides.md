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
adegan: pertanyaan
clicks: 1
---

<S03bPertanyaan />

<!--
**2:00, target 15 detik**

Dari situ muncul satu pertanyaan. *(Baca pelan, lalu beri jeda.)* Bagaimana kalau semuanya ada di satu tempat?

[click] Jadwal, tugas, nilai, dan absensi. Satu alamat, satu akun.
-->

---
layout: none
adegan: perkenalan
---

<S03cPerkenalan />

<!--
**2:15, target 25 detik**

Perkenalkan, Lab Informatika. Ini sistem terintegrasi untuk para praktikan, yang dirancang khusus untuk mempermudah jalannya praktikum. Mulai dari melihat jadwal, absensi, mengumpulkan tugas, sampai mengunduh sertifikat, semuanya dilakukan di labinformatika.com.
-->

---
layout: none
adegan: solusi
clicks: 3
---

<S04Solusi />

<!--
**2:40, target 1 menit 20 detik**

Satu portal ini dipakai tiga peran. Semua masuk dengan akun Google, lalu melihat halaman sesuai perannya.

[click] Yang pertama mahasiswa. Dia mengajukan NIM, dan kalau NIM itu ada di daftar resmi, aksesnya langsung terbuka. Setelah itu dia bisa melihat kelas berikutnya, tugas yang belum dikumpulkan, dan persentase kehadirannya. Kartu dan sertifikat diunduh sendiri. Semua halaman tetap terbaca di ponsel.

[click] Yang kedua asisten. Pekerjaan utamanya memindai absensi, menilai tugas, dan memutuskan siapa yang layak mendapat sertifikat. Kalau berhalangan, asisten mengajukan pengganti di portal, asisten lain menawarkan diri, lalu koordinator menyetujui. Pertanyaan mahasiswa masuk lewat tiket, bukan lagi ke pesan pribadi.

[click] Yang ketiga pengelola lab. Data inti seperti periode dan praktikum hanya bisa diubah oleh pengelola. Hari libur diatur satu kali dan berlaku untuk semua kelas. Laporan untuk pimpinan, yang dulu disusun manual, sekarang tinggal diunduh dalam bentuk Excel lengkap dengan grafiknya.
-->

---
layout: none
adegan: arsitektur
clicks: 1
---

<S05Arsitektur />

<!--
**4:00, target 1 menit**

Sekarang cara kerjanya. Portal ini satu aplikasi Next.js. Tim kami kecil dan hostingnya satu, jadi kami tidak memecahnya menjadi banyak layanan. Pengguna masuk dengan akun Google, sehingga kami tidak menyimpan kata sandi siapa pun.

[click] Bagian yang paling kami jaga ada di sini, yaitu basis datanya. Setiap permintaan membawa identitas penggunanya, lalu PostgreSQL menyaring baris yang boleh dibaca. Asisten hanya mendapat kelas yang dia ampu. Kalau suatu saat ada kode halaman yang salah, data kelas lain tidak langsung ikut terbuka. Aturan penting seperti mencatat pindaian juga dijalankan di basis data, jadi absensi tidak pernah tersimpan setengah jadi.
-->

---
layout: none
adegan: integrasi
clicks: 1
---

<S05bIntegrasi />

<!--
**5:00, target 30 detik**

Portal ini terintegrasi dengan sistem lab yang sudah ada. Jadwal dan asisten pengampu datang dari Jadwal Praktikum. Tugas tersambung dua arah: mahasiswa mengunggah dari portal kami, berkasnya masuk ke Tugas Praktikum, lalu nilainya kembali lagi. Nilai ujian dibaca dari CBT. Kalau salah satunya sedang mati, halaman kami tetap tampil dengan catatan.

[click] Modul Praktikum, Recruitment Asisten Lab, dan Astraea bisa dibuka langsung dari beranda. Jadi mahasiswa cukup mengingat satu alamat.
-->

---
layout: none
adegan: jalan
---

<S06Jalan />

<!--
**5:30, target 15 detik**

Supaya jelas, kita ikuti satu mahasiswa bernama Rina selama satu semester. Dia mendaftar, hadir di kelas, mengumpulkan tugas, lalu menerima sertifikat.

*(Klik sekali untuk masuk ke demo. Slide 10 sampai 13 lalu berjalan sendiri. Garis di bawah layar menunjukkan jalannya demo. Tombol A untuk jeda, panah kanan untuk melewati.)*
-->

---
layout: none
adegan: demo-kartu
clicks: 3
---

<S07Kartu />

<!--
**5:45, otomatis 26 detik**

Rina baru pertama kali masuk.

[click] Dia mengetik NIM, lalu sistem mencocokkannya dengan daftar resmi. Kelas dan angkatannya langsung terisi, dan QR absensinya sudah jadi.

[click] Praktikumnya tinggal dikonfirmasi, lalu dashboard terbuka. Angkanya masih nol karena semester baru mulai.

[click] Kartu praktikannya langsung bisa diunduh. Ini kartu aslinya.
-->

---
layout: none
adegan: demo-absensi
clicks: 3
---

<S08Absensi />

<!--
**6:10, otomatis 20 detik**

Sekarang Rina datang ke kelas.

[click] Bima, asistennya, membuka sesi absensi kelas yang dia ampu.

[click] Kartu Rina dipindai, dan statusnya langsung hadir, lengkap dengan jamnya.

[click] Dipindai sekali lagi? Sistem menolak, karena Rina sudah tercatat.
-->

---
layout: none
adegan: demo-tugas
clicks: 2
---

<S09Tugas />

<!--
**6:30, otomatis 25 detik**

Berikutnya, tugas.

[click] Tugas keempat Rina belum dikumpulkan. Dia memilih berkas ZIP, lalu menekan kumpulkan. Server memeriksa kelas dan tenggatnya, dan statusnya langsung berubah.

[click] Tugas yang sudah diperiksa menampilkan nilainya. Nilai ujian dari CBT ada di menu sebelahnya, lengkap dengan rata-ratanya.
-->

---
layout: none
adegan: demo-sertifikat
clicks: 3
---

<S10Sertifikat />

<!--
**6:55, otomatis 25 detik, lalu 25 detik bicara**

Lalu akhir semester.

[click] Kehadiran dan nilai sudah dihitung sistem. Izin tidak dihitung bolos, jadi 9 dari 9.

[click] Keputusannya tetap di tangan asisten. Bima menetapkan Rina layak.

[click] Rina langsung mengunduh sertifikatnya sendiri.

*(Demo berhenti di sini. Sambil layar diam:)* Yang tadi data contoh, supaya nilai mahasiswa asli tidak ikut tampil. Di labinformatika.com, tugasnya tersambung ke Portal Tugas dan nilai ujiannya ke CBT. NIM dari luar kelas ditolak, dan peserta yang tidak datang tanpa keterangan otomatis dicatat alpha.

*(Klik untuk lanjut.)*
-->

---
layout: none
adegan: buat-apa
clicks: 1
---

<S10bBuatApa />

<!--
**7:45, target 15 detik**

Praktikumnya selesai, sertifikatnya sudah di tangan. *(Beri jeda.)* Terus, sertifikatnya buat apa? Disimpan di folder saja?

[click] Jangan. Bawa ke me.labinformatika.com.
-->

---
layout: none
adegan: me
---

<S10cMe />

<!--
**8:00, target 30 detik**

Di sini Rina membuat CV dan portofolio. Dia masuk dengan akun Google yang sama. Karena akunnya sudah terdaftar di portal kami, nama dan NIM-nya langsung terisi.

Sertifikat praktikumnya dia tambahkan ke CV, lengkap dengan nama lab sebagai penerbitnya. CV-nya memakai teks asli supaya terbaca sistem ATS, yaitu penyaring lamaran sebelum sampai ke HRD. Dari profil yang sama, dia juga dapat portofolio dengan alamatnya sendiri.

*(Kalau ditanya: sertifikat diisi sendiri oleh mahasiswa, belum ditarik otomatis dari portal.)*
-->

---
layout: none
adegan: kritik
clicks: 1
---

<S10dKritik />

<!--
**8:30, target 30 detik**

Itu untuk mahasiswanya. Lalu untuk labnya sendiri? Kalau ada yang kurang dari praktikumnya, mahasiswa sering ragu. Mau bilang, tapi takut namanya ketahuan.

[click] Karena itu ada kritik.labinformatika.com. Mahasiswa memilih praktikumnya, memberi nilai, lalu menulis kritik dan saran. Formulirnya tidak menanyakan nama atau NIM. Jadi praktikan lebih bebas dan demokratis menyuarakan pendapatnya, dan lab tahu apa yang perlu dibenahi.
-->

---
layout: none
adegan: tujuan
clicks: 1
---

<S11Tujuan />

<!--
**9:00, target 1 menit**

Lalu, apakah tujuan kami tercapai? Di awal proyek kami menulis tujuh tujuan, dan ketujuhnya tercapai. NIM diperiksa sebelum fitur terbuka. Asisten tidak bisa membaca kelas lain. Syarat sertifikat dihitung sistem. Pertanyaan dan pergantian asisten punya catatan. Laporan Excel tinggal diunduh.

[click] Dua yang terakhir adalah alasan proyek ini dimulai. Informasi praktikum sekarang ada di satu portal, dan portalnya sudah live di labinformatika.com dengan lebih dari 500 pengguna. Absensi juga lebih cepat. Dulu asisten memanggil nama satu per satu, lalu menyalin hasilnya ke spreadsheet. Sekarang mahasiswa menunjukkan kartu, kartunya dipindai, dan kehadirannya langsung tersimpan.

*(Kalau ditanya angkanya: dalam uji di laptop, sistem mencatat 33 kehadiran dalam 7,88 detik. Itu waktu kerja sistem, belum termasuk antrean mahasiswa.)*
-->

---
layout: none
adegan: mutu
clicks: 1
---

<S12Mutu />

<!--
**10:00, target 1 menit**

Sekarang mutunya. Sepuluh pengguna membuka portal bersamaan, dan 95 persen permintaan selesai dalam waktu kurang dari satu detik. Pindaian yang paling lambat hanya 0,15 detik. Dari 666 permintaan, tidak ada yang gagal. Angka ini kami ambil di komputer uji dengan versi yang sama seperti yang live.

[click] Keamanannya juga kami uji. Ada 345 pemeriksaan hak akses dan semuanya sesuai peran, termasuk mahasiswa yang mengaku sebagai admin. Dia tetap ditolak. Sepuluh rangkaian uji basis data dan 236 uji unit juga lulus semua.
-->

---
layout: none
adegan: evaluasi
clicks: 1
---

<S13Evaluasi />

<!--
**11:00, target 1 menit 30 detik**

Kalau dirangkum, ada tiga hal yang menurut kami sudah kuat. Absensinya tahan salah input, karena pindai ganda dan peserta dari luar kelas ditolak. Hak aksesnya dijaga dua lapis, di aplikasi dan di basis data. Halamannya juga tetap tampil waktu portal lain mati.

[click] Setelah live, ada tiga hal yang kami kerjakan berikutnya.

Pertama, survei kemudahan pemakaian. Penggunanya sudah lebih dari 500, jadi kami akan membagikan kuesioner SUS dan memakai hasilnya untuk menentukan perbaikan.

Kedua, cadangan basis data. Sekarang cadangan dibuat otomatis di setiap rilis. Berikutnya kami jadwalkan setiap hari, lengkap dengan latihan pemulihannya.

Ketiga, konfirmasi pemilik NIM. NIM sudah dicocokkan dengan daftar resmi dan hanya bisa dipakai satu akun. Berikutnya kami tambah konfirmasi lewat email kampus atau asisten di pertemuan pertama.
-->

---
layout: none
adegan: pelajaran
clicks: 2
---

<S14Pelajaran />

<!--
**12:30, target 1 menit 15 detik**

Yang paling banyak mengajari kami adalah menyatukan aplikasinya. Di luar portal ini ada delapan aplikasi lab. Empat bertukar data lewat API, yaitu Jadwal, Tugas, CBT, dan me. Empat lagi, yaitu Modul, Recruitment, Astraea, dan kritik, dibuka di alamatnya sendiri.

Pelajaran pertama, tiap API punya bahasa sendiri. Jadwal menulis jam pakai titik, tenggat di Portal Tugas formatnya lain lagi, dan CBT mengirim semua nilai tanpa menyebut praktikumnya. Jadi kami samakan dulu, baru datanya bisa dipakai bersama.

[click] Kedua, data yang sudah nyambung belum tentu enak dipakai. Alurnya juga harus masuk akal. Makanya kami ikuti urutan yang dijalani praktikan: lihat jadwal, absen, kumpulkan tugas, lihat nilai, lalu ambil sertifikat.

[click] Ketiga, praktikan tidak perlu tahu serumit apa di belakangnya. Mereka mengumpulkan tugas tanpa pindah aplikasi. Kalau salah satu API lambat atau mati, halamannya tetap terbuka dan ada keterangannya. Buat kami, integrasinya berhasil kalau mahasiswa tidak merasa sedang memakai banyak aplikasi.
-->

---
layout: none
adegan: penutup
---

<S15Penutup />

<!--
**13:45, target 30 detik**

Itu Portal Lab Informatika. Rina mendaftar, hadir, mengumpulkan tugas, dan menerima sertifikat di satu tempat. Sistemnya sudah live di labinformatika.com dengan lebih dari 500 pengguna, silakan pindai kodenya. Terima kasih atas perhatiannya. Kami siap menerima pertanyaan.

*(Klik sekali lagi, lalu biarkan slide berikutnya tampil selama tanya jawab.)*
-->

---
layout: none
adegan: cobain
clicks: 8
---

<S16Cobain />

<!--
**Tampil selama tanya jawab**

Sambil bertanya, silakan dicoba langsung. Pindai kode di layar, nanti aplikasinya kebuka di HP masing-masing. Kodenya berganti mengikuti aplikasi yang sedang tampil.

*(Berganti sendiri tiap 8 detik dan berulang terus. Panah kanan dan kiri untuk memilih, tombol A untuk menahan satu aplikasi. HP di layar bisa diklik untuk membuka situsnya di laptop.)*
-->
