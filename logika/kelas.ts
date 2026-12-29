/** 36 peserta fiktif, sama dengan data pada rekaman demo. */
export const PESERTA = [
  'Rina Maharani', 'Sari Wulandari', 'Andi Saputra', 'Dewi Lestari', 'Fajar Nugroho', 'Gita Permata', 'Hendra Wijaya', 'Intan Safitri',
  'Agus Pranata', 'Bella Oktavia', 'Cahyo Ramadhan', 'Dinda Prameswari', 'Eko Setiawan', 'Fitri Handayani', 'Galih Purnomo', 'Hana Maulida',
  'Ilham Firdaus', 'Jihan Aulia', 'Krisna Aditya', 'Laras Kusuma', 'Mega Utami', 'Naufal Hidayat', 'Olivia Tanjung', 'Panji Kurnia',
  'Qori Amalia', 'Rizky Maulana', 'Salsa Nabila', 'Taufik Hidayat', 'Umar Fadillah', 'Vina Melati', 'Wahyu Santoso', 'Yoga Pratama',
  'Zahra Kirana', 'Bagas Wicaksono', 'Citra Nurani', 'Doni Irawan',
].sort((a, b) => a.localeCompare(b, 'id'))
const LELAKI = ['Andi', 'Fajar', 'Hendra', 'Agus', 'Cahyo', 'Eko', 'Galih', 'Ilham', 'Krisna', 'Naufal', 'Panji', 'Rizky', 'Taufik', 'Umar', 'Wahyu', 'Yoga', 'Bagas', 'Doni']
/** Nomor kepala untuk tiap nama; bentuknya hanya variasi gambar. */
export const kepala = (nama: string, i: number) => LELAKI.includes(nama.split(' ')[0]) ? [0, 3, 5][i % 3] : [1, 2, 4][i % 3]
export const RINA = PESERTA.indexOf('Rina Maharani')
