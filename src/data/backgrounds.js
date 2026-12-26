// ============================================================================
// DAFTAR BACKGROUND WALLPAPER MINECRAFT — RUMINITY
// ============================================================================
// Semua wallpaper diambil dari folder `public/assets/bg/`.
// Credit wallpaper: https://wallpapers.9minecraft.net/
//
// Kalau mau ganti BG bawaan per halaman, tinggal ubah `PAGE_BACKGROUNDS` di bawah.
// ============================================================================

export const WALLPAPER_CREDIT = {
  label: 'wallpapers.9minecraft.net',
  url: 'https://wallpapers.9minecraft.net/',
};

export const BACKGROUNDS = [
  {
    id: 'forest-river',
    nama: 'Serene Forest River',
    src: 'assets/bg/serene-forest-river-landscape-1920x1080.jpg',
  },
  {
    id: 'jungle-fortress',
    nama: 'Jungle Stone Fortress',
    src: 'assets/bg/jungle-river-and-hidden-stone-fortress-1920x1080.jpg',
  },
  {
    id: 'forest-lake',
    nama: 'Serene Forest Lake',
    src: 'assets/bg/serene-forest-lake-with-shaders-1920x1080.jpg',
  },
  {
    id: 'dark-oak-river',
    nama: 'Sunlit Dark Oak River',
    src: 'assets/bg/sunlit-dark-oak-forest-river-2-1920x1080.jpg',
  },
  {
    id: 'sunlit-river',
    nama: 'Sunlit Forest River',
    src: 'assets/bg/sunlit-forest-river-with-shaders-2-1920x1080.jpg',
  },
  {
    id: 'sunny-forest',
    nama: 'Bright Sunny Forest',
    src: 'assets/bg/bright-sunny-day-in-the-forest-1920x1080.jpg',
  },
];

// Mapping background otomatis saat berpindah halaman (mode Auto)
export const PAGE_BACKGROUNDS = {
  home: 'forest-river',
  perjalanan: 'jungle-fortress',
  galeri: 'forest-lake',
  keuangan: 'dark-oak-river',
  percakapan: 'sunlit-river',
  aktivitas: 'sunny-forest',
  admin: 'forest-river',
};
