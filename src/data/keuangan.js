// ============================================================================
// TEMPLATE COPY-PASTE LAPORAN KEUANGAN — RUMINITY
// ============================================================================
// Total Terkumpul, Sisa Target, Dana Lebih, dan Status (Lunas / Belum Lunas)
// DIHITUNG OTOMATIS dari `hargaPaket` dan array `donatur`.
//
// PENTING (PRIVASI): Jangan pernah menuliskan nomor DANA / nomor rekening /
// nama lengkap pribadi di file ini. Cukup pakai nickname member Discord/MC.
//
// --- Contoh tambah Season baru (paste ke paling atas array LAPORAN_KEUANGAN) ---
// {
//   id: 'season-8',
//   season: 'Season 8',
//   tema: 'Judul Tema Season 8',
//   provider: 'Skyes Hosting',
//   namaPaket: 'Minecraft Java 6GB',
//   software: 'Fabric',
//   periode: '01/10/2026 - 01/11/2026',
//   tanggalFaktur: '1 Oktober 2026',
//   hargaPaket: 150000,               // Angka murni (tanpa titik/Rp) -> dipakai auto-calculate
//   catatanDiskon: '',                // Opsional: misal 'Diskon Promo 10% (-Rp15.000)'
//   invoices: [
//     {
//       label: 'Invoice Hosting #0000',
//       file: 'assets/invoices/season-8.pdf',
//     },
//   ],
//   tanpaCatatanPatungan: false,      // true khusus season lama yang tidak punya daftar donatur
//   catatan: '',                      // Catatan tambahan (opsional)
//   donatur: [
//     { nama: 'Fikz (Admin)', nominal: 20000, bukti: 'assets/bukti/saya-admin.png' },
//     { nama: 'NicknameMember', nominal: 10000, bukti: 'assets/bukti/s8-member.jpg' }, // bukti boleh '' jika belum ada
//   ],
// },
// ============================================================================

export const INFO_SISTEM_DANA = {
  patungan: {
    judul: 'Sistem Patungan',
    nominalStandar: 'Rp10.000 / orang',
    deskripsi:
      'Iuran santai bareng-bareng sebesar Rp10.000 per member sampai target biaya sewa hosting server 1 bulan terpenuhi. Ringan biar semua tetap bisa ikut mabar!',
  },
  donasi: {
    judul: 'Sistem Donasi',
    nominalStandar: 'Sukarela (Bebas)',
    deskripsi:
      'Buat yang lagi ada rezeki lebih dan mau bantu nutup target atau jadi kas/dana lebih buat upgrade server & next season. Patungan dan donasi bisa dikombinasikan.',
  },
  privasiNotice:
    'Info rekening/DANA untuk patungan & donasi tersedia langsung di Grup WA atau Discord Ruminity.',
};

// Data laporan keuangan resmi per season berdasarkan invoice Skyes Hosting & catatan patungan member.
export const LAPORAN_KEUANGAN = [
  {
    id: 'season-7',
    season: 'Season 7',
    tema: 'Vanilla+ Stellarium',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 6GB',
    software: 'Fabric',
    periode: '04/07/2026 – 03/08/2026',
    tanggalFaktur: '4 Juli 2026',
    hargaPaket: 135000,
    catatanDiskon: 'Harga normal Rp150.000 · Promo Diskon 10% (-Rp15.000)',
    buktiDiskon: 'assets/bukti/season-7/adminbaik-s7.png',
    invoices: [
      {
        label: 'Invoice #6790 (Lunas)',
        file: 'assets/invoices/season-7.pdf',
      },
    ],
    tanpaCatatanPatungan: false,
    catatan: '',
    donatur: [
      { nama: 'Fikz', nominal: 20000, bukti: 'assets/bukti/saya-admin.png' },
      { nama: 'Seritsu', nominal: 10000, bukti: 'assets/bukti/season-7/yasir-s7.png' },
      { nama: 'Seritsu #2', nominal: 105000, bukti: 'assets/bukti/season-7/yasir2-s7.png' },
      { nama: 'Treitz5026', nominal: 30000, bukti: 'assets/bukti/season-7/treit-s7.png' },
    ],
  },
  {
    id: 'season-6',
    season: 'Season 6',
    tema: 'Back to Vanilla',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 6GB',
    software: 'Fabric',
    periode: '30/01/2026 – 01/03/2026',
    tanggalFaktur: '30 Januari 2026',
    hargaPaket: 150000,
    catatanDiskon: '',
    invoices: [
      {
        label: 'Invoice #5650 (Lunas)',
        file: 'assets/invoices/season-6.pdf',
      },
    ],
    tanpaCatatanPatungan: false,
    catatan: '',
    donatur: [
      { nama: 'Fikz', nominal: 20000, bukti: 'assets/bukti/saya-admin.png' },
      { nama: 'Sisa Dana Ruminity S5', nominal: 45000, bukti: 'assets/bukti/sisa-dana.png' },
      { nama: 'Arsene', nominal: 10000, bukti: 'assets/bukti/season-6/arsene-s6.jpg' },
      { nama: 'Asborn', nominal: 20000, bukti: 'assets/bukti/season-6/asborn-s6.jpeg' },
      { nama: 'Kevinnnnnnn', nominal: 20000, bukti: 'assets/bukti/season-6/kevinriz-s6.jpeg' },
      { nama: 'Khans', nominal: 35000, bukti: 'assets/bukti/season-6/khans-s6.jpeg' },

    ],
  },
  {
    id: 'season-5',
    season: 'Season 5',
    tema: 'Craft to Exile II · Sponsored by ARDOGA Family',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 7GB',
    software: 'Forge',
    periode: '25/12/2025 – 24/01/2026',
    tanggalFaktur: '25 Desember 2025',
    hargaPaket: 175000,
    catatanDiskon: '',
    invoices: [
      {
        label: 'Invoice #5287 (Lunas)',
        file: 'assets/invoices/season-5.pdf',
      },
    ],
    tanpaCatatanPatungan: false,
    catatan:
      'Sponsor pertama bersama ARDOGA Family dan upgrade kapasitas 7GB RAM.',
    donatur: [
      { nama: 'ARDOGA Family (Sponsor)', nominal: 150000, bukti: 'assets/bukti/season-5/ardoga-s5.jpg' },
      { nama: 'Fikz', nominal: 20000, bukti: 'assets/bukti/saya-admin.png' },
      { nama: 'Sisa Dana Ruminity S4', nominal: 50000, bukti: 'assets/bukti/sisa-dana.png' },
    ],
  },
  {
    id: 'season-4',
    season: 'Season 4',
    tema: 'RLCraft',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 6GB',
    software: 'Forge',
    periode: '13/09/2025 – 12/10/2025',
    tanggalFaktur: '13 September 2025',
    hargaPaket: 150000,
    catatanDiskon: '',
    invoices: [
      {
        label: 'Invoice #4477 (Lunas)',
        file: 'assets/invoices/season-4.pdf',
      },
    ],
    tanpaCatatanPatungan: false,
    catatan: '',
    donatur: [
      { nama: 'Fikz', nominal: 20000, bukti: 'assets/bukti/saya-admin.png' },
      { nama: 'Yasir', nominal: 50000, bukti: 'assets/bukti/season-4/yasir-s4.jpeg' },
      { nama: 'Khans', nominal: 20000, bukti: 'assets/bukti/season-4/khans-s4.jpeg' },
      { nama: 'Ihsan', nominal: 10000, bukti: 'assets/bukti/season-4/ihsan-s4.jpeg' },
      { nama: 'Eep', nominal: 50000, bukti: 'assets/bukti/season-4/eep-s4.jpeg' },
      { nama: 'Sendal', nominal: 50000, bukti: 'assets/bukti/season-4/sendal-s4.jpeg' },
    ],
  },
  {
    id: 'season-3',
    season: 'Season 3',
    tema: 'Terralith',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 6GB',
    software: 'Fabric',
    periode: '23/05/2025 – 22/06/2025',
    tanggalFaktur: '23 Mei 2025',
    hargaPaket: 150000,
    catatanDiskon: '',
    invoices: [
      {
        label: 'Invoice #3742 (Lunas)',
        file: 'assets/invoices/season-3.pdf',
      },
    ],
    tanpaCatatanPatungan: false,
    catatan: '',
    donatur: [
      { nama: 'Fikz', nominal: 50000, bukti: 'assets/bukti/saya-admin.png' },
      { nama: 'NiceoXo', nominal: 20000, bukti: '' },
      { nama: 'Anisphia', nominal: 60000, bukti: '' },
      { nama: 'Asborn', nominal: 20000, bukti: '' },
    ],
  },
  {
    id: 'season-2',
    season: 'Season 2',
    tema: 'Pedang Nether',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 6GB',
    software: 'Vanilla · 20GB SSD',
    periode: '19/12/2024 – 18/01/2025',
    tanggalFaktur: '19 Desember 2024',
    hargaPaket: 150000,
    catatanDiskon: '',
    invoices: [
      {
        label: 'Invoice #2789 (Lunas)',
        file: 'assets/invoices/season-2.pdf',
      },
    ],
    tanpaCatatanPatungan: true,
    catatan:
      'Pada Season 1 dan 2 belum ada pencatatan daftar patungan member secara rinci. Dokumen yang tersimpan hanya invoice aja 🥀 ',
    donatur: [],
  },
  {
    id: 'season-1',
    season: 'Season 1',
    tema: 'Awal Mula (4GB + Upgrade 2GB)',
    provider: 'Skyes Hosting',
    namaPaket: 'Minecraft Java 4GB → Upgrade 6GB',
    software: 'Fabric · 20GB SSD',
    periode: '11/07/2024 – 11/08/2024',
    tanggalFaktur: '11 & 12 Juli 2024',
    hargaPaket: 118710,
    catatanDiskon: 'Invoice awal 4GB Rp80.000 + Upgrade ke 6GB Rp38.710',
    invoices: [
      {
        label: 'Invoice #1985 — Paket Awal 4GB (Rp80.000)',
        file: 'assets/invoices/season-1-ke-1.pdf',
      },
      {
        label: 'Invoice #1991 — Upgrade +2GB → 6GB (Rp38.710)',
        file: 'assets/invoices/season-1-ke-2.pdf',
      },
    ],
    tanpaCatatanPatungan: true,
    catatan:
      'Pada Season 1 dan 2 belum ada pencatatan daftar patungan member secara rinci. Dokumen yang tersimpan hanya 2 invoice aja 🥀 (awal + upgrade ram di tanggal 12 juli 2024)',
    donatur: [],
  },
];
