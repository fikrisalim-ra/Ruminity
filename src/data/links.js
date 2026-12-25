// ============================================================================
// TEMPLATE COPY-PASTE LINK, VIDEO RECAP/PANDUAN & INFO KOMUNITAS — RUMINITY
// ============================================================================
// Catatan penempatan video:
// - Video RECAP & PROLOG/PANDUAN (panjang/utama) masuk di file ini -> tampil di Home.
// - Video CLIP pendek/momen kocak masuk di `src/data/galeri.js` (kategori: 'Clip') -> tampil di Galeri.
//
// --- Contoh tambah Useful Link baru (paste ke dalam array USEFUL_LINKS) ---
// {
//   id: 'chunkbase',
//   nama: 'Chunkbase',
//   url: 'https://www.chunkbase.com/apps/seed-map',
//   deskripsi: 'Cek biome & struktur seed',
//   kategori: 'Tools',
// },
//
// --- Contoh tambah Video Recap atau Panduan (paste ke RECAP_VIDEOS / GUIDE_VIDEOS) ---
// {
//   id: 's8-recap',
//   judul: 'Ruminity Season 8 Recap',
//   url: 'https://youtu.be/VIDEO_ID_DISINI',
//   season: 'Season 8',
//   jenis: 'Recap',             // 'Recap' | 'Arsip' | 'Prolog / Panduan'
//   deskripsi: 'Ringkasan perjalanan Season 8.',
// },
// ============================================================================

export const COMMUNITY_INFO = {
  nama: 'Ruminity',
  induk: 'No Game No Life Community',
  statusBadge: 'Status: OTW Season 8',
  statusAktif: true,
  heroBanner: 'assets/galeri/foto-bareng/season-6/s6-bareng-01.jpeg',
  heroBannerCaption: 'Season 6 · Back to Vanilla',
  tagline:
    'Kumpulan orang yang gemar mabar, have fun bareng, dan random chat seputar Minecraft. Bersenang-senang di setiap seasonnya secara casual maupun try hard. Ruminity juga merupakan salah satu bagian kecil dari No Game No Life Community.',
  konsepSeason:
    'Sesi bermain Minecraft berdurasi sekitar 1 bulan yang selalu dimulai dari 0 dengan rules dan gameplay berbeda tiap season.',
  discordUrl: 'https://discord.gg/n6TpYqQ9e',
  whatsappUrl: 'https://chat.whatsapp.com/JvGKro5XvLLKahCcp5fZHL',
};

// 2 Video Recap / Arsip (tampil di bagian Arsip & Recap pada halaman Home)
export const RECAP_VIDEOS = [
  {
    id: 's7-dragon-raid',
    judul: 'Ruminity Season 7 Ender Dragon Raid',
    url: 'https://youtu.be/09YFwz0GUA0',
    season: 'Season 7',
    jenis: 'Recap',
    deskripsi:
      'Arsip dokumentasi Ruminity Season 7 Ender Dragon Raid - Vanilla + Stellarium.',
  },
  {
    id: 's2-archive-dec',
    judul: 'Ruminity Season 2 | Archive 19 December 2024',
    url: 'https://youtu.be/vxxCpjZwrXM',
    season: 'Season 2',
    jenis: 'Arsip',
    deskripsi:
      'Arsip dokumentasi Ruminity Season 2, paling mengenang njir ini 😭',
  },
];

// 1 Video Prolog / Panduan (ditempatkan terpisah dari Recap & Clip)
export const GUIDE_VIDEOS = [
  {
    id: 's5-cte2-prolog',
    judul: 'Craft to Exile 2 Prolog Ruminity',
    url: 'https://youtu.be/Mn2SfACVvf0',
    season: 'Season 5',
    jenis: 'Prolog & Panduan',
    deskripsi:
      'Ringkasan dari prolog modpack Minecraft Craft to Exile 2 yang isinya basic bermain. Udah itu aja',
  },
];

// Useful Links dibuat ringkas & bebas ditambah kapan saja
export const USEFUL_LINKS = [
  {
    id: 'modrinth',
    nama: 'Modrinth',
    url: 'https://modrinth.com/discover/mods',
    deskripsi: 'Cari & browse mod Minecraft',
    kategori: 'Mods',
  },
  {
    id: 'vanilla-tweaks',
    nama: 'Vanilla Tweaks',
    url: 'https://vanillatweaks.net/picker/resource-packs/',
    deskripsi: 'Resource packs kustom',
    kategori: 'Resource Pack',
  },
  {
    id: 'ely-by-skins',
    nama: 'Ely.by Skins',
    url: 'https://ely.by/skins?sort=time',
    deskripsi: 'Katalog skin dengan 3D preview',
    kategori: 'Skins',
  },
];
