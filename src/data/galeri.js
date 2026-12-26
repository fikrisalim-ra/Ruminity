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
    deskripsi: 'Sosok ijo sahabat Rio sedang silaturahmi, record by Khans.',
    builder: 'Khans',
    rarity: 'epic',
  },
  {
    id: 'clip-s5-togel',
    youtubeUrl: 'https://www.youtube.com/watch?v=0nnHQYWv8pY',
    kategori: 'Clip',
    season: 'Season 5',
    caption: 'Togel | MC Clip S5 CtE II by Seritsu',
    deskripsi: 'Gacor king, recorded by Seritsu.',
    builder: 'Seritsu',
    rarity: 'rare',
  },

  // ==========================================================================
  // FOTO BARENG
  // ==========================================================================
  { id: 's7-bareng-01', src: 'assets/galeri/foto-bareng/season-7/s7-bareng-01.jpg', kategori: 'Foto Bareng', season: 'Season 7', caption: '', deskripsi: '' },
  { id: 's7-bareng-02', src: 'assets/galeri/foto-bareng/season-7/s7-bareng-02.jpg', kategori: 'Foto Bareng', season: 'Season 7', caption: 'Before Ender Dragon Raid', deskripsi: 'Foto bareng sebelum raid Ender Dragon' },
  {
    id: 's6-bareng-01',
    src: 'assets/galeri/foto-bareng/season-6/s6-bareng-01.jpeg',
    kategori: 'Foto Bareng',
    season: 'Season 6',
    caption: 'Holy pict',
    deskripsi: 'Best photo so far.',
    rarity: 'epic',
  },
  { id: 's6-bareng-02', src: 'assets/galeri/foto-bareng/season-6/s6-bareng-02.jpg', kategori: 'Foto Bareng', season: 'Season 6', caption: '', deskripsi: '' },
  {
    id: 's2-bareng-01-day1',
    src: 'assets/galeri/foto-bareng/season-2/s2-bareng-01-day1.jpg',
    kategori: 'Foto Bareng',
    season: 'Season 2',
    caption: 'Day 1 Season 2',
    deskripsi: 'Sebelum pelayaran ~',
    rarity: 'rare',
  },
  {
    id: 's2-bareng-02',
    src: 'assets/galeri/foto-bareng/season-2/s2-bareng-02.jpg',
    kategori: 'Foto Bareng',
    season: 'Season 2',
    caption: 'Aduh manisnya',
    deskripsi: '',
    rarity: 'uncommon',
  },
  { id: 's2-bareng-03', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-03.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-05', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-05.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-bareng-06', src: 'assets/galeri/foto-bareng/season-2/s2-bareng-06.jpg', kategori: 'Foto Bareng', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's3-bareng-01', src: 'assets/galeri/foto-bareng/season-3/s3-bareng-01.jpg', kategori: 'Foto Bareng', season: 'Season 3', caption: '', deskripsi: '' },
  {
    id: 'non-ruminity-01',
    src: 'assets/galeri/foto-bareng/non-ruminity/non-ruminity-01.jpg',
    kategori: 'Foto Bareng',
    season: 'Non-Ruminity',
    caption: 'Mabar di Luar Server Ruminity',
    deskripsi: 'Diajak main di server streamer Twitch',
    rarity: 'rare',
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
    caption: 'Ihsan big project',
    deskripsi:
      'Holy sword.',
    rarity: 'epic',
  },
  { id: 's6-building-02', src: 'assets/galeri/building/season-6/s6-building-02.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-03', src: 'assets/galeri/building/season-6/s6-building-03.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-04', src: 'assets/galeri/building/season-6/s6-building-04.jpg', kategori: 'Building', season: 'Season 6', caption: 'Tree', deskripsi: 'Rumah Adomin' },
  { id: 's6-building-05', src: 'assets/galeri/building/season-6/s6-building-05.jpg', kategori: 'Building', season: 'Season 6', caption: 'Elixir Storage', deskripsi: 'Ini Aquarium sih, cuma kek Elixir Storage' },
  { id: 's6-building-06', src: 'assets/galeri/building/season-6/s6-building-06.jpg', kategori: 'Building', season: 'Season 6', caption: 'Sendal', deskripsi: 'Gara gara ini, adomin terinspirasi buat Bad Apple di Minecraft' },
  { id: 's6-building-07', src: 'assets/galeri/building/season-6/s6-building-07.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-08', src: 'assets/galeri/building/season-6/s6-building-08.jpg', kategori: 'Building', season: 'Season 6', caption: 'Bandung', deskripsi: 'Mangkrak njir' },
  { id: 's6-building-09', src: 'assets/galeri/building/season-6/s6-building-09.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-10', src: 'assets/galeri/building/season-6/s6-building-10.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-11', src: 'assets/galeri/building/season-6/s6-building-11.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-12', src: 'assets/galeri/building/season-6/s6-building-12.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-13', src: 'assets/galeri/building/season-6/s6-building-13.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-14', src: 'assets/galeri/building/season-6/s6-building-14.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-15', src: 'assets/galeri/building/season-6/s6-building-15.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-16', src: 'assets/galeri/building/season-6/s6-building-16.jpg', kategori: 'Building', season: 'Season 6', caption: '', deskripsi: '' },
  { id: 's6-building-17', src: 'assets/galeri/building/season-6/s6-building-17.jpg', kategori: 'Building', season: 'Season 6', caption: 'Aduh cantiknya 🥰', deskripsi: 'Manis banget Ya Allah 😭' },
  { id: 's6-building-18', src: 'assets/galeri/building/season-6/s6-building-18.jpg', kategori: 'Building', season: 'Season 6', caption: 'Aduh imutnyaa 😭', deskripsi: 'Gemes banget Ya Allah 🥰' },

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
    caption: 'Kincir Angin & Ladang Gandum terasiring',
    deskripsi:
      'Adem bat liatnya 🌳.',
    rarity: 'rare',
  },
  { id: 's2-building-02', src: 'assets/galeri/building/season-2/s2-building-02.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-03', src: 'assets/galeri/building/season-2/s2-building-03.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-04', src: 'assets/galeri/building/season-2/s2-building-04.jpg', kategori: 'Building', season: 'Season 2', caption: 'Ihsan House', deskripsi: 'Pink' },
  { id: 's2-building-05', src: 'assets/galeri/building/season-2/s2-building-05.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  {
    id: 's2-building-06',
    src: 'assets/galeri/building/season-2/s2-building-06.jpg',
    kategori: 'Building',
    season: 'Season 2',
    caption: 'Adomin House',
    deskripsi:
      'Nandakoin pernah tidur di sini.',
    rarity: 'uncommon',
  },
  { id: 's2-building-07', src: 'assets/galeri/building/season-2/s2-building-07.jpg', kategori: 'Building', season: 'Season 2', caption: 'Sword of Passage', deskripsi: 'Signature building di Season 2' },
  { id: 's2-building-08', src: 'assets/galeri/building/season-2/s2-building-08.jpg', kategori: 'Building', season: 'Season 2', caption: 'Kepin House', deskripsi: 'Japan style' },
  { id: 's2-building-09', src: 'assets/galeri/building/season-2/s2-building-09.jpg', kategori: 'Building', season: 'Season 2', caption: 'Yaser House', deskripsi: 'yeah' },
  { id: 's2-building-10', src: 'assets/galeri/building/season-2/s2-building-10.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-11', src: 'assets/galeri/building/season-2/s2-building-11.jpg', kategori: 'Building', season: 'Season 2', caption: 'Love spot', deskripsi: 'Hari ni hari sabtuu 😘' },
  { id: 's2-building-12', src: 'assets/galeri/building/season-2/s2-building-12.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-13', src: 'assets/galeri/building/season-2/s2-building-13.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-14', src: 'assets/galeri/building/season-2/s2-building-14.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-15', src: 'assets/galeri/building/season-2/s2-building-15.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-16', src: 'assets/galeri/building/season-2/s2-building-16.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-17', src: 'assets/galeri/building/season-2/s2-building-17.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-18', src: 'assets/galeri/building/season-2/s2-building-18.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-19', src: 'assets/galeri/building/season-2/s2-building-19.jpg', kategori: 'Building', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-building-20', src: 'assets/galeri/building/season-2/s2-building-20.jpg', kategori: 'Building', season: 'Season 2', caption: 'Perancangan', deskripsi: 'Biar rapi ges dan bisa dikerjain bareng' },
  { id: 's2-building-21', src: 'assets/galeri/building/season-2/s2-building-21.jpg', kategori: 'Building', season: 'Season 2', caption: 'Progress', deskripsi: 'Udah setengah jadi uy' },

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
      'Base sementara tengah laut saat itu, dihuni oleh semua player, sebelum akhirnya pindah ke daratan.',
    rarity: 'rare',
  },
  { id: 's1-building-02', src: 'assets/galeri/building/season-1/s1-building-02.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-03', src: 'assets/galeri/building/season-1/s1-building-03.jpg', kategori: 'Building', season: 'Season 1', caption: 'Trading hell', deskripsi: 'Signature build season 1' },
  { id: 's1-building-04', src: 'assets/galeri/building/season-1/s1-building-04.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-05', src: 'assets/galeri/building/season-1/s1-building-05.jpg', kategori: 'Building', season: 'Season 1', caption: 'Tree', deskripsi: 'Ini di lantai 2 btw' },
  { id: 's1-building-06', src: 'assets/galeri/building/season-1/s1-building-06.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-07', src: 'assets/galeri/building/season-1/s1-building-07.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-08', src: 'assets/galeri/building/season-1/s1-building-08.jpg', kategori: 'Building', season: 'Season 1', caption: 'Silver fish xp farm', deskripsi: '' },
  { id: 's1-building-09', src: 'assets/galeri/building/season-1/s1-building-09.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-building-10', src: 'assets/galeri/building/season-1/s1-building-10.jpg', kategori: 'Building', season: 'Season 1', caption: '', deskripsi: '' },

  // ==========================================================================
  // BUILDING — SEASON 0 (ATERNOS)
  // ==========================================================================
  { id: 's0-building-01', src: 'assets/galeri/building/season-0/s0-building-01.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-02', src: 'assets/galeri/building/season-0/s0-building-02.jpg', kategori: 'Building', season: 'Season 0', caption: 'My Beloved Perpus 🥰', deskripsi: '' },
  { id: 's0-building-03', src: 'assets/galeri/building/season-0/s0-building-03.jpg', kategori: 'Building', season: 'Season 0', caption: 'Sebelum kebakaran', deskripsi: 'sad 🥀' },
  { id: 's0-building-04', src: 'assets/galeri/building/season-0/s0-building-04.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-05', src: 'assets/galeri/building/season-0/s0-building-05.jpg', kategori: 'Building', season: 'Season 0', caption: 'Setelah kebakaran', deskripsi: 'jadi hitam 😎' },
  { id: 's0-building-06', src: 'assets/galeri/building/season-0/s0-building-06.jpg', kategori: 'Building', season: 'Season 0', caption: 'My Beloved Perpus #2', deskripsi: '' },
  { id: 's0-building-07', src: 'assets/galeri/building/season-0/s0-building-07.jpg', kategori: 'Building', season: 'Season 0', caption: 'Tampak dalam Berhala Yasir', deskripsi: 'Luas uy' },
  { id: 's0-building-08', src: 'assets/galeri/building/season-0/s0-building-08.jpg', kategori: 'Building', season: 'Season 0', caption: 'Undeground base', deskripsi: '' },
  { id: 's0-building-09', src: 'assets/galeri/building/season-0/s0-building-09.jpg', kategori: 'Building', season: 'Season 0', caption: 'Berhala Yasir', deskripsi: 'Kita respect sama effort nya 🫡' },
  { id: 's0-building-10', src: 'assets/galeri/building/season-0/s0-building-10.jpg', kategori: 'Building', season: 'Season 0', caption: 'Tower Yasir - Season 0 part 2', deskripsi: 'Base spot, ngl' },
  { id: 's0-building-11', src: 'assets/galeri/building/season-0/s0-building-11.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-12', src: 'assets/galeri/building/season-0/s0-building-12.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-13', src: 'assets/galeri/building/season-0/s0-building-13.jpg', kategori: 'Building', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-building-14', src: 'assets/galeri/building/season-0/s0-building-14.jpg', kategori: 'Building', season: 'Season 0', caption: 'Yasir House', deskripsi: '' },

  // ==========================================================================
  // FOTO RANDOM — PER SEASON
  // ==========================================================================

  // Season 7
  {
    id: 's7-random-01',
    src: 'assets/galeri/foto-random/season-7/s7-random-01.jpg',
    kategori: 'Foto Random',
    season: 'Season 7',
    caption: 'Flat',
    deskripsi:
      'Ini tuh inovasi 😎',
    rarity: 'uncommon',
  },
  { id: 's7-random-02', src: 'assets/galeri/foto-random/season-7/s7-random-02.jpg', kategori: 'Foto Random', season: 'Season 7', caption: 'Texture pack issue', deskripsi: 'Banyak yang kena 🥀' },
  { id: 's7-random-03', src: 'assets/galeri/foto-random/season-7/s7-random-03.jpg', kategori: 'Foto Random', season: 'Season 7', caption: 'Day 1', deskripsi: '' },
  { id: 's7-random-04', src: 'assets/galeri/foto-random/season-7/s7-random-04.jpg', kategori: 'Foto Random', season: 'Season 7', caption: 'Vulkan issue', deskripsi: 'Banyak shader masih belum compatible 🥀' },
  { id: 's7-random-05', src: 'assets/galeri/foto-random/season-7/s7-random-05.jpg', kategori: 'Foto Random', season: 'Season 7', caption: 'Admin Skyes baik hati 🥰', deskripsi: 'Ditawarin hosting gratis lho yaa 😹' },

  // Season 6
  { id: 's6-random-01', src: 'assets/galeri/foto-random/season-6/s6-random-01.jpg', kategori: 'Foto Random', season: 'Season 6', caption: 'Back to Vanilla - Season 6', deskripsi: 'Banner buat announcement saat itu' },
  { id: 's6-random-02', src: 'assets/galeri/foto-random/season-6/s6-random-02.jpg', kategori: 'Foto Random', season: 'Season 6', caption: 'Ayang Mornye setengah jadi', deskripsi: 'Apapun tantangannya, akan ku lalui smua 🥶' },
  { id: 's6-random-03', src: 'assets/galeri/foto-random/season-6/s6-random-03.jpg', kategori: 'Foto Random', season: 'Season 6', caption: 'Fall placing block method', deskripsi: 'G work njir 🥀' },
  { id: 's6-random-04', src: 'assets/galeri/foto-random/season-6/s6-random-04.jpg', kategori: 'Foto Random', season: 'Season 6', caption: 'Si Ghast kabur kaburan wok', deskripsi: '' },
  { id: 's6-random-05', src: 'assets/galeri/foto-random/season-6/s6-random-05.jpg', kategori: 'Foto Random', season: 'Season 6', caption: 'Jadi 🥰🥰🥰', deskripsi: 'Aduh menawannya 😭😭😭' },

  // Season 5
  { id: 's5-random-01', src: 'assets/galeri/foto-random/season-5/s5-random-01.jpg', kategori: 'Foto Random', season: 'Season 5', caption: 'Batam', deskripsi: '' },
  { id: 's5-random-02', src: 'assets/galeri/foto-random/season-5/s5-random-02.jpg', kategori: 'Foto Random', season: 'Season 5', caption: 'Day 1', deskripsi: 'Masih setup n testing' },
  { id: 's5-random-03', src: 'assets/galeri/foto-random/season-5/s5-random-03.jpg', kategori: 'Foto Random', season: 'Season 5', caption: 'Welcome screen', deskripsi: '' },
  { id: 's5-random-04', src: 'assets/galeri/foto-random/season-5/s5-random-04.jpg', kategori: 'Foto Random', season: 'Season 5', caption: 'Selamat pagi 🌄', deskripsi: 'Ucap NPC' },

  // Season 4
  { id: 's4-random-01', src: 'assets/galeri/foto-random/season-4/s4-random-01.jpg', kategori: 'Foto Random', season: 'Season 4', caption: 'Kevinnn jadi Femboy', deskripsi: 'Spank' },
  { id: 's4-random-02', src: 'assets/galeri/foto-random/season-4/s4-random-02.jpg', kategori: 'Foto Random', season: 'Season 4', caption: 'Mytical creeper', deskripsi: '' },

  // Season 3
  { id: 's3-random-01', src: 'assets/galeri/foto-random/season-3/s3-random-01.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Nasywa with his bird', deskripsi: '' },
  { id: 's3-random-02', src: 'assets/galeri/foto-random/season-3/s3-random-02.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Asborn progress bangun rumah', deskripsi: '' },
  { id: 's3-random-03', src: 'assets/galeri/foto-random/season-3/s3-random-03.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Req', deskripsi: '' },
  { id: 's3-random-04', src: 'assets/galeri/foto-random/season-3/s3-random-04.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Holy bow', deskripsi: '' },
  { id: 's3-random-05', src: 'assets/galeri/foto-random/season-3/s3-random-05.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Map Art kepin', deskripsi: 'Respect 🫡' },
  { id: 's3-random-06', src: 'assets/galeri/foto-random/season-3/s3-random-06.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Khans behavior', deskripsi: '*Dragon sfx spam' },
  { id: 's3-random-08', src: 'assets/galeri/foto-random/season-3/s3-random-08.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Coal', deskripsi: '' },
  { id: 's3-random-09', src: 'assets/galeri/foto-random/season-3/s3-random-09.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Flying island', deskripsi: '' },
  { id: 's3-random-10', src: 'assets/galeri/foto-random/season-3/s3-random-10.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Chicken jockey', deskripsi: '' },
  { id: 's3-random-11', src: 'assets/galeri/foto-random/season-3/s3-random-11.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Incendium Donut', deskripsi: '' },
  { id: 's3-random-12', src: 'assets/galeri/foto-random/season-3/s3-random-12.jpg', kategori: 'Foto Random', season: 'Season 3', caption: 'Farming Nether star', deskripsi: '' },

  // Season 2
  { id: 's2-random-01', src: 'assets/galeri/foto-random/season-2/s2-random-01.jpg', kategori: 'Foto Random', season: 'Season 2', caption: 'Breed', deskripsi: '' },
  { id: 's2-random-02', src: 'assets/galeri/foto-random/season-2/s2-random-02.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-03', src: 'assets/galeri/foto-random/season-2/s2-random-03.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-04', src: 'assets/galeri/foto-random/season-2/s2-random-04.jpg', kategori: 'Foto Random', season: 'Season 2', caption: 'Farming obsidian', deskripsi: 'Sambil ngobrol, lupa bahas apa pas itu' },
  { id: 's2-random-05', src: 'assets/galeri/foto-random/season-2/s2-random-05.jpg', kategori: 'Foto Random', season: 'Season 2', caption: 'Raid bareng', deskripsi: '' },
  { id: 's2-random-06', src: 'assets/galeri/foto-random/season-2/s2-random-06.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-07', src: 'assets/galeri/foto-random/season-2/s2-random-07.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-08', src: 'assets/galeri/foto-random/season-2/s2-random-08.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },
  { id: 's2-random-09', src: 'assets/galeri/foto-random/season-2/s2-random-09.jpg', kategori: 'Foto Random', season: 'Season 2', caption: '', deskripsi: '' },

  // Season 1
  { id: 's1-random-01', src: 'assets/galeri/foto-random/season-1/s1-random-01.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Pelayaran', deskripsi: 'Akhirnya nemu daratan + village' },
  { id: 's1-random-02', src: 'assets/galeri/foto-random/season-1/s1-random-02.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Day 1', deskripsi: 'Masih setup n tet server' },
  { id: 's1-random-03', src: 'assets/galeri/foto-random/season-1/s1-random-03.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Our first base', deskripsi: 'Masih mode pelayaran' },
  { id: 's1-random-04', src: 'assets/galeri/foto-random/season-1/s1-random-04.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-05', src: 'assets/galeri/foto-random/season-1/s1-random-05.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Server panel saat itu', deskripsi: 'Sekarang udh beda bat UI nya' },
  { id: 's1-random-06', src: 'assets/galeri/foto-random/season-1/s1-random-06.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Hewan itu', deskripsi: '' },
  { id: 's1-random-07', src: 'assets/galeri/foto-random/season-1/s1-random-07.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Tree', deskripsi: 'LT 2' },
  { id: 's1-random-08', src: 'assets/galeri/foto-random/season-1/s1-random-08.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Couple an', deskripsi: 'Sekarang sudah tidak couple 🥀' },
  { id: 's1-random-09', src: 'assets/galeri/foto-random/season-1/s1-random-09.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Chichken jockey', deskripsi: '' },
  { id: 's1-random-10', src: 'assets/galeri/foto-random/season-1/s1-random-10.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Ping', deskripsi: 'Lmao pisan kang' },
  { id: 's1-random-11', src: 'assets/galeri/foto-random/season-1/s1-random-11.jpg', kategori: 'Foto Random', season: 'Season 1', caption: 'Progress Trading Hell', deskripsi: '' },
  { id: 's1-random-12', src: 'assets/galeri/foto-random/season-1/s1-random-12.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-13', src: 'assets/galeri/foto-random/season-1/s1-random-13.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-14', src: 'assets/galeri/foto-random/season-1/s1-random-14.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },
  { id: 's1-random-15', src: 'assets/galeri/foto-random/season-1/s1-random-15.jpg', kategori: 'Foto Random', season: 'Season 1', caption: '', deskripsi: '' },

  // Season 0
  { id: 's0-random-01', src: 'assets/galeri/foto-random/season-0/s0-random-01.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Sempet coba RLCraft di Aternos', deskripsi: 'Lag parah wok' },
  { id: 's0-random-02', src: 'assets/galeri/foto-random/season-0/s0-random-02.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'U died', deskripsi: '' },
  { id: 's0-random-03', src: 'assets/galeri/foto-random/season-0/s0-random-03.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Minecraft Game On Channel', deskripsi: 'Dulu sebelum Ruminity bagian Minecraft ikut cabang Game On' },
  { id: 's0-random-04', src: 'assets/galeri/foto-random/season-0/s0-random-04.jpg', kategori: 'Foto Random', season: 'Season 0', caption: '', deskripsi: '' },
  { id: 's0-random-05', src: 'assets/galeri/foto-random/season-0/s0-random-05.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'MNG2000', deskripsi: '' },
  { id: 's0-random-06', src: 'assets/galeri/foto-random/season-0/s0-random-06.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Pelangi 🌈', deskripsi: '' },
  { id: 's0-random-07', src: 'assets/galeri/foto-random/season-0/s0-random-07.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Ijo', deskripsi: '' },
  { id: 's0-random-08', src: 'assets/galeri/foto-random/season-0/s0-random-08.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Traditional farm', deskripsi: 'As usual' },
  { id: 's0-random-09', src: 'assets/galeri/foto-random/season-0/s0-random-09.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Aternos Dashboard', deskripsi: '' },
  { id: 's0-random-10', src: 'assets/galeri/foto-random/season-0/s0-random-10.jpg', kategori: 'Foto Random', season: 'Season 0', caption: 'Hanz propertie', deskripsi: '' },

  // Non-Season
  { id: 'non-season-random-01', src: 'assets/galeri/foto-random/non-season/non-season-random-01.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Bad Apple', deskripsi: 'Eksperimen buat animasi 20 FPS di Minecraft with Python' },
  { id: 'non-season-random-02', src: 'assets/galeri/foto-random/non-season/non-season-random-02.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Teto', deskripsi: 'Science Teto' },
  { id: 'non-season-random-03', src: 'assets/galeri/foto-random/non-season/non-season-random-03.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Roti', deskripsi: 'Bread 👍' },
  {
    id: 'non-season-random-04',
    src: 'assets/galeri/foto-random/non-season/non-season-random-04.jpg',
    kategori: 'Foto Random',
    season: 'Non-Season',
    caption: 'Rancangan sebelum dibuild di Survival Season 3',
    deskripsi:
      'Aduh cantiknya 😘😭🥰.',
    rarity: 'rare',
  },
  { id: 'non-season-random-05', src: 'assets/galeri/foto-random/non-season/non-season-random-05.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Aku Stikom 😎', deskripsi: 'Kampus mau bangkrut njir 🥀' },
  { id: 'non-season-random-06', src: 'assets/galeri/foto-random/non-season/non-season-random-06.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Skyblock SMP server', deskripsi: '' },
  { id: 'non-season-random-07', src: 'assets/galeri/foto-random/non-season/non-season-random-07.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Fokus generator', deskripsi: '' },
  { id: 'non-season-random-08', src: 'assets/galeri/foto-random/non-season/non-season-random-08.jpg', kategori: 'Foto Random', season: 'Non-Season', caption: 'Fokus generator #2', deskripsi: 'Tumru 🛌' },
];
