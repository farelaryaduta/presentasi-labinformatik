import { WARNA, lingkar } from './tinta'

/** Satu lapis gambar: garis, isi, tebal, dan warna garis. Lapis digambar berurutan dari belakang ke depan. */
export interface Lapis { d: string | string[], isi?: string, w?: number, warna?: string }
const { putih, tinta, biru, kuning, hijau, merah, redup, kertas } = WARNA
const l = (d: string | string[], isi?: string, w?: number, warna?: string): Lapis => ({ d, isi, w, warna })
const bulat = (x: number, y: number, r: number) => `M${x - r} ${y} C${x - r} ${y - r * 1.33} ${x + r} ${y - r * 1.33} ${x + r} ${y} C${x + r} ${y + r * 1.33} ${x - r} ${y + r * 1.33} ${x - r} ${y - 1} Z`

// Kepala dan bahu, kotak kira-kira 100 x 112, titik asal di tengah bawah.
const muka = 'M-25 -66 C-27 -96 27 -97 25 -66 C26 -38 12 -28 0 -28 C-12 -28 -26 -38 -25 -66 Z'
const mata = 'M-10 -62 L-10 -58 M10 -62 L10 -58', senyum = 'M-8 -46 C-4 -41 4 -41 8 -46'
const bahu = (c: string) => l('M-44 0 C-42 -20 -24 -25 -10 -28 C-4 -22 4 -22 10 -28 C24 -25 42 -20 44 0 Z', c)
export const KEPALA: Lapis[][] = [
  [bahu(putih), l(muka, putih), l('M-27 -62 C-34 -100 -8 -108 6 -103 C24 -103 34 -88 27 -62 C24 -74 20 -82 10 -82 C-4 -80 -18 -86 -22 -76 C-25 -72 -25 -68 -27 -62 Z', tinta), l([mata, senyum], undefined, 4)],
  [l('M-46 0 C-44 -24 -36 -30 -32 -44 C-40 -92 -18 -106 0 -106 C18 -106 40 -92 32 -44 C36 -30 44 -24 46 0 Z', biru), l('M-20 -66 C-21 -90 21 -90 20 -66 C20 -44 10 -34 0 -34 C-10 -34 -21 -44 -20 -66 Z', putih), l([mata, senyum], undefined, 4)],
  [l('M-30 -26 C-42 -60 -38 -106 0 -106 C38 -106 42 -60 30 -26 Z', tinta), bahu(kuning), l(muka, putih), l('M-26 -66 C-26 -92 -6 -92 2 -90 C14 -88 24 -84 26 -66 C10 -72 0 -78 -4 -84 C-8 -76 -16 -70 -26 -66 Z', tinta, 3), l([mata, senyum], undefined, 4)],
  [bahu(biru), l(muka, putih), l('M-28 -64 C-38 -70 -36 -84 -28 -86 C-30 -98 -16 -104 -10 -99 C-4 -109 12 -108 14 -99 C26 -102 34 -92 29 -84 C38 -80 36 -68 28 -64 C26 -74 20 -80 12 -78 C4 -84 -6 -84 -12 -78 C-20 -80 -26 -74 -28 -64 Z', tinta), l([mata, senyum], undefined, 4)],
  [l('M-46 0 C-44 -24 -36 -30 -32 -44 C-40 -92 -18 -106 0 -106 C18 -106 40 -92 32 -44 C36 -30 44 -24 46 0 Z', putih), l('M-20 -66 C-21 -90 21 -90 20 -66 C20 -44 10 -34 0 -34 C-10 -34 -21 -44 -20 -66 Z', putih), l([mata, senyum], undefined, 4)],
  [bahu(kuning), l(muka, putih), l('M-26 -72 C-30 -106 28 -108 26 -72 C16 -86 -14 -88 -26 -72 Z', tinta), l([bulat(-10, -60, 8), bulat(10, -60, 8), 'M-2 -60 L2 -60'], undefined, 3.4), l(['M-10 -61 L-10 -59 M10 -61 L10 -59', senyum], undefined, 4)],
]

export const GAMBAR: Record<string, Lapis[]> = {
  // Asisten berdiri sambil memegang papan daftar hadir. Titik asal di telapak kaki.
  bima: [
    l('M-34 -196 L-38 -10 M34 -196 L38 -10', undefined, 7), l('M-38 -10 C-66 -10 -74 -2 -72 2 L-30 2 L-32 -12 Z M38 -10 C66 -10 74 -2 72 2 L30 2 L32 -12 Z', tinta),
    l('M-58 -204 C-66 -262 -72 -320 -58 -352 C-44 -374 -22 -378 0 -376 C22 -378 44 -374 58 -352 C72 -320 66 -262 58 -204 C20 -196 -20 -196 -58 -204 Z', biru), l('M-16 -376 L0 -350 L16 -376', undefined, 5, putih),
    l('M-44 -430 C-48 -486 48 -488 44 -430 C46 -386 22 -372 0 -372 C-22 -372 -46 -386 -44 -430 Z', putih), l('M-47 -426 C-60 -488 -16 -502 8 -494 C44 -494 60 -468 47 -426 C42 -446 34 -458 14 -458 C-8 -456 -30 -464 -38 -448 C-43 -442 -44 -434 -47 -426 Z', tinta),
    l('M-17 -424 L-17 -417 M17 -424 L17 -417', undefined, 6), l('M-9 -396 C-9 -406 9 -406 9 -396 C9 -386 -9 -386 -9 -396 Z', tinta, 3),
    l('M56 -344 C118 -322 124 -376 50 -398', undefined, 7), l('M-58 -344 C-104 -304 -92 -270 -52 -262', undefined, 7),
    l('M-70 -322 L20 -334 L32 -226 L-58 -214 Z', kuning), l('M-60 -312 L12 -321 L22 -236 L-50 -226 Z', putih, 3.4), l('M-48 -298 L4 -304 M-46 -282 L6 -288 M-44 -266 L8 -272 M-42 -250 L-6 -254', undefined, 3.4), l('M-34 -330 L-32 -338 L-14 -340 L-13 -332', undefined, 5),
  ],
  // Mahasiswi berdiri, bingung.
  mahasiswa: [
    l('M-26 -120 L-30 -8 M26 -120 L30 -8', undefined, 6), l('M-30 -8 C-50 -8 -56 0 -54 2 L-24 2 L-25 -10 Z M30 -8 C50 -8 56 0 54 2 L24 2 L25 -10 Z', tinta),
    l('M-62 -108 C-58 -150 -52 -190 -44 -206 C-20 -218 20 -218 44 -206 C52 -190 58 -150 62 -108 C24 -100 -24 -100 -62 -108 Z', putih),
    l('M-54 -196 C-52 -224 -46 -232 -44 -250 C-54 -308 -26 -326 0 -326 C26 -326 54 -308 44 -250 C46 -232 52 -224 54 -196 C24 -182 -24 -182 -54 -196 Z', kuning),
    l('M-29 -268 C-31 -302 31 -302 29 -268 C29 -240 14 -226 0 -226 C-14 -226 -31 -240 -29 -268 Z', putih), l('M-12 -266 L-12 -260 M13 -266 L13 -260', undefined, 5), l('M-8 -242 C-3 -247 4 -238 9 -243', undefined, 4),
    l('M-48 -196 C-96 -176 -92 -140 -62 -128', undefined, 6), l('M48 -196 C96 -200 92 -248 52 -272', undefined, 6),
  ],
  stopwatch: [l(bulat(0, 0, 62), putih, 6), l('M-12 -66 L-12 -80 L12 -80 L12 -66 M44 -48 L54 -58', undefined, 6), l('M0 -48 L0 -40 M0 40 L0 48 M-48 0 L-40 0 M40 0 L48 0', undefined, 4)],
  kalender: [l('M-44 -40 L44 -42 L46 40 L-44 42 Z', putih), l('M-44 -40 L44 -42 L45 -18 L-44 -17 Z', biru), l('M-22 -52 L-22 -34 M22 -52 L22 -34', undefined, 5), l('M-24 0 L-14 0 M-4 0 L6 0 M18 0 L28 0 M-24 20 L-14 20 M-4 20 L6 20', undefined, 7)],
  dokumen: [l('M-34 -50 L16 -51 L36 -30 L36 50 L-35 50 Z', putih), l('M16 -51 L17 -30 L36 -30', undefined, 4), l('M-18 -12 L18 -13 M-18 6 L18 5 M-18 24 L4 23', undefined, 4)],
  ujian: [l('M-38 -50 L38 -51 L39 50 L-38 51 Z', putih), l('M-22 -26 L-16 -18 L-6 -34 M-22 6 L-16 14 L-6 -2', undefined, 5, hijau), l('M6 -24 L26 -25 M6 6 L26 5 M-22 34 L26 33', undefined, 4)],
  lembar: [l('M-46 -40 L46 -41 L47 42 L-46 42 Z', putih), l('M-46 -14 L46 -15 M-46 12 L46 11 M-14 -40 L-14 42 M18 -40 L18 42', undefined, 3.6), l('M-46 -40 L46 -41 L46 -15 L-46 -14 Z', kuning, 4)],
  laptop: [l('M-58 -44 L58 -45 L58 28 L-58 29 Z', putih), l('M-78 32 L78 31 L88 46 L-88 47 Z', putih), l('M-34 -20 L12 -21 M-34 -2 L30 -3', undefined, 5, biru)],
  ponsel: [l('M-26 -52 C-26 -58 26 -58 26 -52 L27 52 C27 58 -26 58 -26 52 Z', putih), l('M-6 44 L6 44', undefined, 5), l('M-12 -24 L14 -24 M-12 -8 L6 -8', undefined, 5, biru)],
  basisdata: [l('M-74 -84 C-74 -112 74 -112 74 -84 L76 78 C76 108 -76 108 -76 78 Z', putih, 5.4), l('M-74 -84 C-74 -56 74 -56 74 -84', undefined, 5.4), l('M-75 -30 C-75 -2 75 -2 75 -30 M-75 24 C-75 52 75 52 75 24', undefined, 5)],
  gembok: [l('M-24 -10 C-26 -58 26 -58 24 -10', undefined, 8), l('M-38 -12 L38 -13 L39 42 L-39 43 Z', kuning, 5.4), l('M0 8 L0 24', undefined, 9)],
  kunci: [l(bulat(-46, 0, 27), kuning, 5.4), l(bulat(-46, 0, 9), putih, 4), l('M-18 -3 L74 -4 M52 -2 L52 22 M72 -2 L72 26', undefined, 8)],
  map: [l('M-58 -36 L-18 -37 L-8 -24 L58 -25 L58 40 L-58 41 Z', kuning, 5), l('M-58 -10 L58 -11', undefined, 4)],
  sertifikat: [l('M-84 -58 L84 -60 L85 56 L-84 58 Z', putih, 5.4), l('M-70 -44 L70 -46 L71 42 L-70 44 Z', undefined, 3, biru), l('M-40 -22 L40 -23 M-26 -4 L26 -5 M-46 14 L4 13', undefined, 4.6), l('M40 26 L34 62 L48 52 L62 62 L56 26 Z', biru, 4), l(bulat(48, 16, 19), kuning, 5)],
  penggaris: [l('M-104 -24 L104 -26 L105 24 L-104 26 Z', kuning, 5.4), l('M-80 -24 L-80 -2 M-56 -24 L-56 -10 M-32 -24 L-32 -2 M-8 -24 L-8 -10 M16 -24 L16 -2 M40 -24 L40 -10 M64 -24 L64 -2 M86 -24 L86 -10', undefined, 4)],
  label: [l('M-72 -34 L72 -36 L73 34 L-72 36 Z', putih, 5), l('M-72 -34 L72 -36 L72 -12 L-72 -10 Z', biru, 4)],
  pindai: [l('M-40 -22 L-40 -42 L-20 -42 M20 -42 L40 -42 L40 -22 M40 22 L40 42 L20 42 M-20 42 L-40 42 L-40 22', undefined, 6.4), l('M-22 -22 L-6 -22 L-6 -6 L-22 -6 Z M8 -22 L24 -22 L24 -6 L8 -6 Z M-22 8 L-6 8 L-6 24 L-22 24 Z M10 10 L14 10 M20 20 L24 20', undefined, 5), l('M-50 1 L50 0', undefined, 5, merah)],
  kartu: [l('M-34 -54 L34 -55 L35 52 L-35 53 Z', putih, 5), l('M-34 -54 L-6 -54 L-34 -34 Z M34 -55 L34 -26 L12 -54 Z', biru, 3), l('M-22 -20 L-6 -20 L-6 -4 L-22 -4 Z M8 -20 L23 -20 L23 -4 L8 -4 Z', undefined, 5), l('M-18 18 L18 17 M-18 32 L4 31', undefined, 4)],
  nilai: [l('M-38 -50 L38 -51 L39 50 L-38 51 Z', putih), l('M-20 -26 L-26 8 M-20 -26 L-10 8 M-25 -6 L-12 -6', undefined, 5, merah), l('M4 -12 L20 -12 M12 -20 L12 -4', undefined, 5, merah), l('M-22 28 L24 27', undefined, 4)],
  centang: [l('M-20 2 C-14 8 -10 14 -7 20 C2 -4 12 -18 26 -30', undefined, 8, hijau)],
  silang: [l('M-18 -18 C-6 -6 8 8 18 19 M18 -19 C6 -6 -6 6 -18 18', undefined, 8, merah)],
  tanya: [l('M-13 -14 C-12 -34 16 -34 15 -14 C14 0 0 0 1 14 ', undefined, 7, WARNA.oker), l('M-1 23 L2 29', undefined, 8, WARNA.oker)],
  bintang: [l('M0 -20 L0 20 M-18 -9 L18 10 M-18 10 L18 -9', undefined, 5)],
  awan: [l('M-60 20 C-86 18 -84 -14 -58 -14 C-54 -44 -10 -48 0 -26 C16 -42 48 -32 46 -8 C76 -8 76 20 52 20 Z', putih, 5)],
  bendera: [l('M0 0 L0 -96', undefined, 7), l('M2 -94 C22 -104 36 -84 60 -94 L58 -56 C36 -46 22 -66 2 -56 Z', kuning, 5)],
}
export const centang = lingkar
void redup; void kertas
