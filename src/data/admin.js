// ============================================================================
// TEMPLATE COPY-PASTE DATA TIM ADMIN & INFO — RUMINITY
// ============================================================================
// Edit file ini kalau mau ganti username Discord, role, foto profil (taruh di
// `public/assets/admin/`), atau memperbarui aturan main & info komunitas.
//
// --- Contoh tambah / edit Admin (paste ke dalam array ADMIN_LIST) ---
// {
//   id: 'nama-admin',
//   nama: 'Nickname Admin',
//   role: 'Admin Ruminity',              // Misal: 'Server & Web' | 'Admin Ruminity'
//   accent: 'emerald',                   // Pilihan: 'emerald' | 'purple' | 'sky' | 'amber'
//   discord: 'username_discord',         // Username yang disalin saat tombol Copy diklik
//   avatar: 'assets/admin/nama-file.jpg',
//   catatan: 'Deskripsi singkat peran admin di komunitas.',
// },
// ============================================================================

export const ADMIN_LIST = [
  {
    id: 'fikz',
    nama: 'Rins / Fikz',
    role: 'Admin No Game No Life Community',
    accent: 'purple',
    discord: 'fikz.ra', // Ganti dengan username Discord aslimu
    avatar: 'assets/admin/fikz.jpg',
    catatan: 'Kang dokumentasi, administrasi, web, dan casual player',
  },
  {
    id: 'seritsu',
    nama: 'Seritsu',
    role: 'Admin No Game No Life Community',
    accent: 'purple',
    discord: 'shirokei.', // Ganti dengan username Discord asli Seritsu
    avatar: 'assets/admin/seritsu.webp',
    catatan: 'Kang teknisi server, Minecraft guy, dan hardcore player',
  },
  {
    id: 'anisphia',
    nama: 'Anisphia',
    role: 'Admin Ruminity',
    accent: 'amber',
    discord: 'keemmy.', // Ganti dengan username Discord asli Anisphia
    avatar: 'assets/admin/anisphia.jpg',
    catatan: 'Kang teknisi server, Extrovert, dan hardcore player.',
  },
  {
    id: 'ri-zan',
    nama: 'Ri-Zan',
    role: 'Admin Ruminity',
    accent: 'amber',
    discord: 'whoamiwaslost', // Ganti dengan username Discord asli Ri-Zan
    avatar: 'assets/admin/ri-zan.jpg',
    catatan: 'Kang teknisi server, inovator, dan casual player.',
  },
];

export const KAPAN_HUBUNGI_ADMIN = [
  {
    judul: 'Info komunitas',
    deskripsi: 'Mau join? Tanya perihal Ruminity atau No Game No Life Community? Atau ngasih usulan dan kritik untuk Ruminity!',
    ikon: 'compass',
  },
  {
    judul: 'Kendala Teknis & Bug Server',
    deskripsi: 'Lapor kalau server lagi lag, crash, nggak bisa login, atau nemu bug aneh di in-game.',
    ikon: 'wrench',
  },
  {
    judul: 'Kirim Screenshot & Clip untuk di Galeri',
    deskripsi: 'Punya hasil build keren, foto bareng, atau clip YouTube? Kirim ke admin biar masuk Galeri!',
    ikon: 'image',
  },
  {
    judul: 'Patungan, Koreksi Data & Hapus Konten',
    deskripsi: 'Tanya soal patungan/donasi, lapor catatan keuangan yang keliru, atau request hapus/sensor konten di web.',
    ikon: 'shield',
  },
];

export const HOUSE_RULES = [
  {
    judul: 'No griefing, stealing, atau cheat',
    deskripsi: 'Jangan ngerusak bangunan orang, nyolong isi chest, atau pakai cheat/hack. Segala tindakan yang merugikan komunitas akan di tindak sesuai kebijakan yang berlaku.',
  },
  {
    judul: 'Diskusikan di grup!',
    deskripsi: 'Ada apa apa bisa langsung chat aja di grup. Usahakan peforma server tetap terjaga dengan mengikuti aturan dari Admin seperti jangan explore 5K+ block atau auto farm yang memakan peforma server.',
  },
  {
    judul: 'Saling menghargai sesama member',
    deskripsi: 'Bercanda bebas asal tetap tahu batas, jaga sikap baik di in-game, Discord, maupun grup WhatsApp yaaa 🥰',
  },
  {
    judul: 'Intinya kita have fun di sini!',
    deskripsi: 'Mau main santai bangun rumah atau try hard? Yang penting seru bareng yaaa 😌',
  },
];

export const PRIVASI_TAKEDOWN = {
  judul: 'Catatan Privasi & Permintaan Hapus Konten',
  ringkasan:
    'Semua bukti transfer dan invoice di halaman Keuangan sudah melalui proses sensor demi menjaga privasi bersama. Seluruh isi website ini dibuat murni sebagai ruang arsip dan kenangan komunitas No Game No Life / Ruminity.',
  takedown:
    'Jika ada foto, clip, atau nama kamu di web ini yang dirasa kurang nyaman ditampilkan secara publik, langsung kontak aja salah satu admin di atas dan akan langsung kami proses.',
};
