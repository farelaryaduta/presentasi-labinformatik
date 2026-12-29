/** Bentuk maskot: kartu praktikan yang dua kotak QR atasnya menjadi mata. Titik asal di tengah bawah badan kartu. */
export const KARTU = {
  badan: 'M-104 -318 C-104 -334 -96 -342 -80 -342 L82 -343 C97 -343 105 -334 105 -319 L107 -20 C107 -6 99 2 84 2 L-84 3 C-99 3 -107 -5 -107 -20 Z',
  // Lengkungan sudut diambil dari kartu asli.
  sudutKi: 'M-103 -290 C-104 -330 -98 -341 -80 -341 L-14 -342 C-40 -322 -74 -305 -103 -290 Z',
  sudutKa: 'M104 -262 C102 -296 104 -332 98 -340 C92 -343 60 -342 40 -342 C70 -322 92 -296 104 -262 Z',
  sudutBawah: 'M-106 -62 C-107 -30 -108 -6 -96 0 C-84 4 -50 2 -24 2 C-60 -10 -88 -32 -106 -62 Z',
  lubang: 'M-22 -326 C-22 -331 22 -331 22 -326 C22 -320 -22 -320 -22 -326 Z',
  api: 'M2 -302 C14 -290 18 -280 14 -270 C10 -261 -8 -260 -13 -269 C-17 -277 -10 -284 -6 -290 C-4 -284 0 -284 2 -288 C4 -293 1 -297 2 -302 Z',
  mataKi: 'M-73 -240 L-17 -241 L-16 -184 L-74 -183 Z',
  mataKa: 'M17 -241 L74 -240 L73 -183 L18 -184 Z',
  modul: ['M-72 -166 L-58 -166', 'M-46 -166 L-40 -166', 'M46 -166 L58 -166', 'M68 -166 L74 -166', 'M-72 -152 L-64 -152', 'M58 -152 L72 -152', 'M-6 -232 L6 -232', 'M-4 -218 L4 -218', 'M-6 -192 L6 -192'],
  nama: 'M-60 -74 L62 -76 M-60 -52 L28 -53',
} as const
export const BAHU_KI: [number, number] = [-104, -150], BAHU_KA: [number, number] = [105, -150], PINGGUL_KI: [number, number] = [-44, 0], PINGGUL_KA: [number, number] = [44, 0]
