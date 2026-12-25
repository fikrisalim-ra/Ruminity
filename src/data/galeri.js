// ============================================================================
// TEMPLATE COPY-PASTE GALERI & CLIP — RUMINITY
// ============================================================================
// Semua foto & clip di halaman Galeri dibaca otomatis dari file ini.
//
// FITUR TOOLTIP ALA MINECRAFT (mirip Personal Tierlist!):
// - Field `caption` dan `deskripsi` bersifat OPSIONAL.
// - Kalau kamu isi `deskripsi` (dan/atau `caption`), pas foto di-hover akan
//   muncul POP-UP TOOLTIP ALA MINECRAFT mengikuti kursor!
// - Foto yang `deskripsi`-nya kosong tetap tampil bersih tanpa pop-up paksaan.
// - `rarity` (opsional) menentukan warna judul item di tooltip Minecraft:
//     'common' (Putih) | 'uncommon' (Kuning) | 'rare' (Aqua) | 'epic' (Ungu)
//
// --- Contoh tambah FOTO baru (paste ke dalam array GALERI_ITEMS) ---
// {
//   id: 's8-building-01',
//   src: 'assets/galeri/building/season-8/s8-building-01.jpg',
//   kategori: 'Building',       // Pilihan: 'Foto Bareng' | 'Building' | 'Foto Random'
//   season: 'Season 8',         // Misal: 'Season 8' | 'Season 0' | 'Non-Ruminity' | 'Non-Season'
//   caption: 'Base Utama Day 3', // Opsional (judul di tooltip & lightbox)
//   deskripsi: 'Dibangun bareng-bareng jam 2 pagi sambil dengerin radio Discord.', // Opsional (muncul di Minecraft hover tooltip!)
//   builder: 'Fikz',            // Opsional (info tambahan di tooltip Minecraft)
//   rarity: 'rare',             // Opsional: 'common' | 'uncommon' | 'rare' | 'epic'
// },
//
// --- Contoh tambah CLIP YOUTUBE baru (paste ke dalam array GALERI_ITEMS) ---
// {
//   id: 'clip-s8-epic',
//   youtubeUrl: 'https://youtu.be/VIDEO_ID_DISINI',
//   kategori: 'Clip',
//   season: 'Season 8',
//   caption: 'Judul Clip YouTube',
//   deskripsi: 'Cerita singkat soal momen di video ini.',
//   rarity: 'epic',
// },
// ============================================================================

export const GALERI_KATEGORI = ['Semua', 'Foto Bareng', 'Building', 'Clip', 'Foto Random'];

export const GALERI_ITEMS = [
  // ==========================================================================
  // CLIP (YOUTUBE — TAMPIL SEBAGAI CENTERED PEEK CAROUSEL)
  // ==========================================================================
  {
    id: 'clip-s6-temen-rio',
    youtubeUrl: 'https://www.youtube.com/watch?v=CWxnm-aWkTo',
    kategori: 'Clip',
    season: 'Season 6',
    caption: 'Temen Rio | MC Clip S6 by Khans',
    deskripsi: 'Cuplikan momen kocak di Season 6 Back to Vanilla, direkam oleh Khans.',
    builder: 'Khans',
    rarity: 'epic',
  },
  {
    id: 'clip-s5-togel',
    youtubeUrl: 'https://www.youtube.com/watch?v=0nnHQYWv8pY',
    kategori: 'Clip',
    season: 'Season 5',
    caption: 'Togel | MC Clip S5 CtE II by Seritsu',
    deskripsi: 'Clip momen random di modpack Craft to Exile II Season 5, direkam oleh Seritsu.',
    builder: 'Seritsu',
    rarity: 'rare',
  },

  // ==========================================================================
  // FOTO BARENG
  // ==========================================================================
  { id: 's7-bareng-01', src: 'assets/galeri/foto-bareng/season-7/s7-bareng-01.jpg', kategori: 'Foto Bareng', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-bareng-02', src: 'assets/galeri/foto-bareng/season-7/s7-bareng-02.jpg', kategori: 'Foto Bareng', season: 'Season 7', caption: '', deskripsi: '' },
  {
    id: 's6-bareng-01',
    src: 'assets/galeri/foto-bareng/season-6/s6-bareng-01.jpeg',
    kategori: 'Foto Bareng',
    season: 'Season 6',
    caption: 'Full Squad Season 6 (+ Orang Melayang)',
    deskripsi:
      'Foto bareng rame-rame anak Ruminity di tengah Season 6 — lengkap sama satu member yang tiba-tiba melayang di depan matahari.',
    rarity: 'epic',
  },
  { id: 's6-bareng-02', src: 'assets/galeri/foto-bareng/season-6/s6-bareng-02.jpg', kategori: 'Foto Bareng', season: 'Season 6', caption: '', deskripsi: '' },
  {
    id: 's2-bareng-01-day1',
    src: 'assets/galeri/foto-bareng/season-2/s2-bareng-01-day1.jpg',
    kategori: 'Foto Bareng',
    season: 'Season 2',
    caption: 'Day 1 Season 2 — Fresh Spawn!',
    deskripsi:
      'Hari pertama server dibuka! Masih modal tangan kosong & daging mentah, tapi semangat mabar udah maksimal.',
    rarity: 'rare',
  },
  {
    id: 's2-bareng-02',
    src: 'assets/galeri/foto-bareng/season-2/s2-bareng-02.jpg',
    kategori: 'Foto Bareng',
    season: 'Season 2',
    caption: 'Pasukan Kembar Empat di Cherry Blossom',
    deskripsi:
      'Empat player janjian pakai skin kembaran semua di bawah pohon sakura — sementara di chat pojok kiri ada yang baru aja kena geprek Zombie.',
    rarity: 'uncommon',
  },
  { id: 's2-bareng-03', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-03.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-04', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-04.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-05', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-05.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-06', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-06.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-07', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-07.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  {
    id: 'non-ruminity-01',
    src: 'assets/galeri/foto-bareng/non-ruminity/non-ruminity-01.jpg',
    kategori: 'Foto Bareng',
    season: 'Non-Ruminity',
    caption: 'Mabar di Luar Server Ruminity',
    deskripsi: 'Arsip foto bareng tongkrongan pas lagi main di luar jadwal season utama.',
    rarity: 'common',
  },

  // ==========================================================================
  // BUILDING — SEASON 7
  // ==========================================================================
  {
    id: 's7-building-01',
    src: 'assets/galeri/building/season-7/s7-building-01.jpg',
    kategori: 'Building',
    season: 'Season 7',
    caption: 'Underground Farm & Hall Season 7',
    deskripsi:
      'Ruang bawah tanah super simetris dengan pencahayaan lantern hangat dan lantai pola checkerboard deepslate.',
    rarity: 'rare',
  },
  {
    id: 's7-building-02',
    src: 'assets/galeri/building/season-7/s7-building-02.jpg',
    kategori: 'Building',
    season: 'Season 7',
    caption: 'Kompleks Tebing & Jembatan Kayu Cherry Grove',
    deskripsi:
      'Deretan rumah kayu bertingkat yang menempel mulus di lereng tebing batu, terhubung jembatan panjang sampai ke bawah lembah.',
    rarity: 'rare',
  },
  { id: 's7-building-03', src: 'assets/galeri/building/season-7/s7-building-03.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-building-04', src: 'assets/galeri/building/season-7/s7-building-04.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-building-05', src: 'assets/galeri/building/season-7/s7-building-05.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-building-06', src: 'assets/galeri/building/season-7/s7-building-06.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-building-07', src: 'assets/galeri/building/season-7/s7-building-07.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-building-08', src: 'assets/galeri/building/season-7/s7-building-08.jpg', kategori: 'Building', season: 'Season 7', caption: '', deskripsi: '' },

  // ==========================================================================
  // BUILDING — SEASON 6
  // ==========================================================================
  {
    id: 's6-building-01',
    src: 'assets/galeri/building/season-6/s6-building-01.jpg',
    kategori: 'Building',
    season: 'Season 6',
    caption: 'Monumen Pedang Raksasa & Magic Circle',
    deskripsi:
      'Megabuild legendaris Season 6 yang menancap di tengah lautan, lengkap dengan ukiran lingkaran sihir raksasa di permukaan air.',
    rarity: 'epic',
  },
  { id: 's6-building-02', src: 'assets/galeri/building/season-6/s6-building-02.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-03', src: 'assets/galeri/building/season-6/s6-building-03.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-04', src: 'assets/galeri/building/season-6/s6-building-04.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-05', src: 'assets/galeri/building/season-6/s6-building-05.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-06', src: 'assets/galeri/building/season-6/s6-building-06.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-07', src: 'assets/galeri/building/season-6/s6-building-07.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-08', src: 'assets/galeri/building/season-6/s6-building-08.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-09', src: 'assets/galeri/building/season-6/s6-building-09.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-10', src: 'assets/galeri/building/season-6/s6-building-10.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-11', src: 'assets/galeri/building/season-6/s6-building-11.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-12', src: 'assets/galeri/building/season-6/s6-building-12.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-13', src: 'assets/galeri/building/season-6/s6-building-13.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-14', src: 'assets/galeri/building/season-6/s6-building-14.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-15', src: 'assets/galeri/building/season-6/s6-building-15.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-16', src: 'assets/galeri/building/season-6/s6-building-16.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-17', src: 'assets/galeri/building/season-6/s6-building-17.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-18', src: 'assets/galeri/building/season-6/s6-building-18.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },

  // ==========================================================================
  // BUILDING — SEASON 3
  // ==========================================================================
  {
    id: 's3-building-01',
    src: 'assets/galeri/building/season-3/s3-building-01.jpg',
    kategori: 'Building',
    season: 'Season 3',
    caption: 'Papan Fun Fact: 180.349 Blok Map Art',
    deskripsi:
      'Statistik proyek pembuatan map art Anisphia & Euphyllia oleh Kepin: 111.231 Cobblestone + puluhan ribu karpet, total 180.349 blok dipasang selama 27 hari (43,2 jam)',
    rarity: 'epic',
  },
  {
    id: 's3-building-02',
    src: 'assets/galeri/building/season-3/s3-building-02.jpg',
    kategori: 'Building',
    season: 'Season 3',
    caption: 'Megabuild Survival Map Art Season 3',
    deskripsi: 'Map art Anisphia dan Euphyllia yang dibuat oleh Kepin seorang diri.',
    rarity: 'epic',
  },
  {
    id: 's3-building-03',
    src: 'assets/galeri/building/season-3/s3-building-03.jpg',
    kategori: 'Building',
    season: 'Season 3',
    caption: 'Hasil akhir map art Anisphia dan Euphyllia',
    deskripsi: 'Kita respect ama effortnya ges 🫡.',
    rarity: 'epic',
  },

  // ==========================================================================
  // BUILDING — SEASON 2
  // ==========================================================================
  {
    id: 's2-building-01',
    src: 'assets/galeri/building/season-2/s2-building-01.jpg',
    kategori: 'Building',
    season: 'Season 2',
    caption: 'Kincir Angin & Ladang Gandum Puncak Bukit',
    deskripsi:
      'Spot paling adem di Season 2 — kincir angin kayu dikelilingi hamparan gandum dan pohon cherry blossom kena cahaya matahari.',
    rarity: 'rare',
  },
  { id: 's2-building-02', src: 'assets/galeri/building/season-2/s2-building-02.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-03', src: 'assets/galeri/building/season-2/s2-building-03.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-04', src: 'assets/galeri/building/season-2/s2-building-04.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-05', src: 'assets/galeri/building/season-2/s2-building-05.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  {
    id: 's2-building-06',
    src: 'assets/galeri/building/season-2/s2-building-06.jpg',
    kategori: 'Building',
    season: 'Season 2',
    caption: 'Villa Kayu Dua Lantai & Kebun Sugar Cane',
    deskripsi:
      'Rumah survival super cozy dengan balkon terbuka, kebun gandum rapi, dan deretan chest storage di sisi bangunan.',
    rarity: 'uncommon',
  },
  { id: 's2-building-07', src: 'assets/galeri/building/season-2/s2-building-07.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-08', src: 'assets/galeri/building/season-2/s2-building-08.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-09', src: 'assets/galeri/building/season-2/s2-building-09.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-10', src: 'assets/galeri/building/season-2/s2-building-10.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-11', src: 'assets/galeri/building/season-2/s2-building-11.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-12', src: 'assets/galeri/building/season-2/s2-building-12.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-13', src: 'assets/galeri/building/season-2/s2-building-13.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-14', src: 'assets/galeri/building/season-2/s2-building-14.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-15', src: 'assets/galeri/building/season-2/s2-building-15.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-16', src: 'assets/galeri/building/season-2/s2-building-16.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-17', src: 'assets/galeri/building/season-2/s2-building-17.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-18', src: 'assets/galeri/building/season-2/s2-building-18.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-19', src: 'assets/galeri/building/season-2/s2-building-19.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-20', src: 'assets/galeri/building/season-2/s2-building-20.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-21', src: 'assets/galeri/building/season-2/s2-building-21.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },

  // ==========================================================================
  // BUILDING — SEASON 1
  // ==========================================================================
  {
    id: 's1-building-01',
    src: 'assets/galeri/building/season-1/s1-building-01.jpg',
    kategori: 'Building',
    season: 'Season 1',
    caption: 'Base Terapung Tengah Laut — Season 1',
    deskripsi:
      'Arsip langka Season 1! Base mini di tengah Lukewarm Ocean lengkap sama pohon, kandang ayam, kebun, dan menara cobblestone.',
    rarity: 'rare',
  },
  { id: 's1-building-02', src: 'assets/galeri/building/season-1/s1-building-02.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-03', src: 'assets/galeri/building/season-1/s1-building-03.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-04', src: 'assets/galeri/building/season-1/s1-building-04.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-05', src: 'assets/galeri/building/season-1/s1-building-05.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-06', src: 'assets/galeri/building/season-1/s1-building-06.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-07', src: 'assets/galeri/building/season-1/s1-building-07.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-08', src: 'assets/galeri/building/season-1/s1-building-08.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-09', src: 'assets/galeri/building/season-1/s1-building-09.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-10', src: 'assets/galeri/building/season-1/s1-building-10.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },

  // ==========================================================================
  // BUILDING — SEASON 0 (ATERNOS)
  // ==========================================================================
  { id: 's0-building-01', src: 'assets/galeri/building/season-0/s0-building-01.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-02', src: 'assets/galeri/building/season-0/s0-building-02.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-03', src: 'assets/galeri/building/season-0/s0-building-03.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-04', src: 'assets/galeri/building/season-0/s0-building-04.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-05', src: 'assets/galeri/building/season-0/s0-building-05.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-06', src: 'assets/galeri/building/season-0/s0-building-06.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-07', src: 'assets/galeri/building/season-0/s0-building-07.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-08', src: 'assets/galeri/building/season-0/s0-building-08.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-09', src: 'assets/galeri/building/season-0/s0-building-09.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-10', src: 'assets/galeri/building/season-0/s0-building-10.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-11', src: 'assets/galeri/building/season-0/s0-building-11.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-12', src: 'assets/galeri/building/season-0/s0-building-12.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-13', src: 'assets/galeri/building/season-0/s0-building-13.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-14', src: 'assets/galeri/building/season-0/s0-building-14.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },

  // ==========================================================================
  // FOTO RANDOM — PER SEASON
  // ==========================================================================

  // Season 7
  {
    id: 's7-random-01',
    src: 'assets/galeri/foto-random/season-7/s7-random-01.jpg',
    kategori: 'Foto Random',
    season: 'Season 7',
    caption: 'Rumah Mode Rebahan (Horizontal)',
    deskripsi:
      'Ketika arsitek lagi mager bangun ke atas, jadilah rumah yang dibangun tiduran menghadap langit lengkap dengan pintu & jendela di lantai.',
    rarity: 'uncommon',
  },
  { id: 's7-random-02', src: 'assets/galeri/foto-random/season-7/s7-random-02.jpg', kategori: 'Foto Random', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-random-03', src: 'assets/galeri/foto-random/season-7/s7-random-03.jpg', kategori: 'Foto Random', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-random-04', src: 'assets/galeri/foto-random/season-7/s7-random-04.jpg', kategori: 'Foto Random', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-random-05', src: 'assets/galeri/foto-random/season-7/s7-random-05.jpg', kategori: 'Foto Random', season: 'Season 7', caption: '', deskripsi: '' },

  // Season 6
  { id: 's6-random-01', src: 'assets/galeri/foto-random/season-6/s6-random-01.jpg', kategori: 'Foto Random', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-random-02', src: 'assets/galeri/foto-random/season-6/s6-random-02.jpg', kategori: 'Foto Random', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-random-03', src: 'assets/galeri/foto-random/season-6/s6-random-03.jpg', kategori: 'Foto Random', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-random-04', src: 'assets/galeri/foto-random/season-6/s6-random-04.jpg', kategori: 'Foto Random', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-random-05', src: 'assets/galeri/foto-random/season-6/s6-random-05.jpg', kategori: 'Foto Random', season: 'Season 6', caption: '', deskripsi: '' },

  // Season 5
  { id: 's5-random-01', src: 'assets/galeri/foto-random/season-5/s5-random-01.jpg', kategori: 'Foto Random', season: 'Season 5', caption: '', deskripsi: '' },
  { id: 's5-random-02', src: 'assets/galeri/foto-random/season-5/s5-random-02.jpg', kategori: 'Foto Random', season: 'Season 5', caption: '', deskripsi: '' },
  { id: 's5-random-03', src: 'assets/galeri/foto-random/season-5/s5-random-03.jpg', kategori: 'Foto Random', season: 'Season 5', caption: '', deskripsi: '' },
  { id: 's5-random-04', src: 'assets/galeri/foto-random/season-5/s5-random-04.jpg', kategori: 'Foto Random', season: 'Season 5', caption: '', deskripsi: '' },

  // Season 4
  { id: 's4-random-01', src: 'assets/galeri/foto-random/season-4/s4-random-01.jpg', kategori: 'Foto Random', season: 'Season 4', caption: '', deskripsi: '' },
  { id: 's4-random-02', src: 'assets/galeri/foto-random/season-4/s4-random-02.jpg', kategori: 'Foto Random', season: 'Season 4', caption: '', deskripsi: '' },

  // Season 3
  { id: 's3-random-01', src: 'assets/galeri/foto-random/season-3/s3-random-01.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-02', src: 'assets/galeri/foto-random/season-3/s3-random-02.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-03', src: 'assets/galeri/foto-random/season-3/s3-random-03.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-04', src: 'assets/galeri/foto-random/season-3/s3-random-04.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-05', src: 'assets/galeri/foto-random/season-3/s3-random-05.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-06', src: 'assets/galeri/foto-random/season-3/s3-random-06.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  {
    id: 's3-random-07',
    src: 'assets/galeri/foto-random/season-3/s3-random-07.jpg',
    kategori: 'Foto Random',
    season: 'Season 3',
    caption: 'Pasukan Stronghold Sebelum Ender Dragon Raid',
    deskripsi:
      'Kumpul dulu di depan End Portal yang sudah full Eye of Ender — detik-detik sebelum terjun bareng nge-raid naga!',
    rarity: 'epic',
  },
  { id: 's3-random-08', src: 'assets/galeri/foto-random/season-3/s3-random-08.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-09', src: 'assets/galeri/foto-random/season-3/s3-random-09.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-10', src: 'assets/galeri/foto-random/season-3/s3-random-10.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-11', src: 'assets/galeri/foto-random/season-3/s3-random-11.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },
  { id: 's3-random-12', src: 'assets/galeri/foto-random/season-3/s3-random-12.jpg', kategori: 'Foto Random', season: 'Season 3', caption: '', deskripsi: '' },

  // Season 2
  { id: 's2-random-01', src: 'assets/galeri/foto-random/season-2/s2-random-01.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-02', src: 'assets/galeri/foto-random/season-2/s2-random-02.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-03', src: 'assets/galeri/foto-random/season-2/s2-random-03.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-04', src: 'assets/galeri/foto-random/season-2/s2-random-04.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-05', src: 'assets/galeri/foto-random/season-2/s2-random-05.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-06', src: 'assets/galeri/foto-random/season-2/s2-random-06.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-07', src: 'assets/galeri/foto-random/season-2/s2-random-07.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },

  // Season 1
  { id: 's1-random-01', src: 'assets/galeri/foto-random/season-1/s1-random-01.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-02', src: 'assets/galeri/foto-random/season-1/s1-random-02.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-03', src: 'assets/galeri/foto-random/season-1/s1-random-03.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-04', src: 'assets/galeri/foto-random/season-1/s1-random-04.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-05', src: 'assets/galeri/foto-random/season-1/s1-random-05.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-06', src: 'assets/galeri/foto-random/season-1/s1-random-06.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-07', src: 'assets/galeri/foto-random/season-1/s1-random-07.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-08', src: 'assets/galeri/foto-random/season-1/s1-random-08.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-09', src: 'assets/galeri/foto-random/season-1/s1-random-09.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-10', src: 'assets/galeri/foto-random/season-1/s1-random-10.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-11', src: 'assets/galeri/foto-random/season-1/s1-random-11.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-12', src: 'assets/galeri/foto-random/season-1/s1-random-12.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-13', src: 'assets/galeri/foto-random/season-1/s1-random-13.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-14', src: 'assets/galeri/foto-random/season-1/s1-random-14.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-15', src: 'assets/galeri/foto-random/season-1/s1-random-15.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },

  // Season 0
  { id: 's0-random-01', src: 'assets/galeri/foto-random/season-0/s0-random-01.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-02', src: 'assets/galeri/foto-random/season-0/s0-random-02.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-03', src: 'assets/galeri/foto-random/season-0/s0-random-03.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-04', src: 'assets/galeri/foto-random/season-0/s0-random-04.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-05', src: 'assets/galeri/foto-random/season-0/s0-random-05.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-06', src: 'assets/galeri/foto-random/season-0/s0-random-06.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-07', src: 'assets/galeri/foto-random/season-0/s0-random-07.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-08', src: 'assets/galeri/foto-random/season-0/s0-random-08.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-09', src: 'assets/galeri/foto-random/season-0/s0-random-09.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-10', src: 'assets/galeri/foto-random/season-0/s0-random-10.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },

  // Non-Season
  { id: 'non-season-random-01', src: 'assets/galeri/foto-random/non-season/non-season-random-01.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  { id: 'non-season-random-02', src: 'assets/galeri/foto-random/non-season/non-season-random-02.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  { id: 'non-season-random-03', src: 'assets/galeri/foto-random/non-season/non-season-random-03.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  {
    id: 'non-season-random-04',
    src: 'assets/galeri/foto-random/non-season/non-season-random-04.jpg',
    kategori: 'Foto Random',
    season: 'Non-Season',
    caption: 'Eksperimen Pixel Art Monokrom',
    deskripsi:
      'Iseng bikin pixel art raksasa bergaya grayscale super detail buat referensi proyek map art berikutnya.',
    rarity: 'rare',
  },
  { id: 'non-season-random-05', src: 'assets/galeri/foto-random/non-season/non-season-random-05.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  { id: 'non-season-random-06', src: 'assets/galeri/foto-random/non-season/non-season-random-06.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  { id: 'non-season-random-07', src: 'assets/galeri/foto-random/non-season/non-season-random-07.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
  { id: 'non-season-random-08', src: 'assets/galeri/foto-random/non-season/non-season-random-08.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: '', deskripsi: '' },
];
