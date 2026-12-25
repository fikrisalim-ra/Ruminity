/**
 * Helper utilitas untuk aset static, format Rupiah, kalkulasi keuangan, dan embed YouTube.
 */

/**
 * Mengubah path relatif di folder `public/` menjadi URL yang aman
 * baik di GitHub Pages (misal /Ruminity/) maupun Cloudflare Pages (root /).
 */
export function assetUrl(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//i.test(path) || path.startsWith('data:')) return path;
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = path.replace(/^\/+/, '');
  return `${cleanBase}${cleanPath}`;
}

/**
 * Format angka ke mata uang Rupiah tanpa desimal aneh (contoh: Rp150.000).
 */
export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

/**
 * Auto-calculate laporan keuangan dari data `hargaPaket` dan array `donatur`.
 */
export function hitungKeuangan(laporan) {
  const target = Number(laporan.hargaPaket) || 0;
  const donatur = Array.isArray(laporan.donatur) ? laporan.donatur : [];
  const terkumpul = donatur.reduce((acc, item) => acc + (Number(item.nominal) || 0), 0);
  const sisaTarget = Math.max(0, target - terkumpul);
  const danaLebih = Math.max(0, terkumpul - target);
  const persentase = target > 0 ? Math.min(100, Math.round((terkumpul / target) * 100)) : 0;

  let status = 'belum_lunas';
  let statusLabel = 'Belum Lunas';

  if (laporan.tanpaCatatanPatungan) {
    status = 'arsip_invoice';
    statusLabel = 'Lunas (Arsip Invoice)';
  } else if (laporan.statusManual === 'otw') {
    status = 'otw';
    statusLabel = 'Segera Dibuka';
  } else if (target > 0 && terkumpul >= target) {
    status = 'lunas';
    statusLabel = danaLebih > 0 ? 'Lunas + Dana Lebih' : 'Lunas';
  }

  return {
    target,
    terkumpul,
    sisaTarget,
    danaLebih,
    persentase,
    jumlahDonatur: donatur.length,
    status,
    statusLabel,
  };
}

/**
 * Mengekstrak YouTube Video ID dari berbagai format URL YouTube.
 */
export function extractYouTubeId(url = '') {
  if (!url) return '';
  const trimmed = url.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /(?:youtu\.be\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/watch\?.*v=)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/shorts\/)([a-zA-Z0-9_-]{11})/,
    /(?:youtube\.com\/live\/)([a-zA-Z0-9_-]{11})/,
  ];

  for (const regex of patterns) {
    const match = trimmed.match(regex);
    if (match?.[1]) return match[1];
  }
  return '';
}

export function getYouTubeThumbnail(url, quality = 'hqdefault') {
  const id = extractYouTubeId(url);
  return id ? `https://img.youtube.com/vi/${id}/${quality}.jpg` : '';
}

export function getYouTubeEmbedUrl(url, autoplay = false) {
  const id = extractYouTubeId(url);
  if (!id) return '';
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    ...(autoplay ? { autoplay: '1' } : {}),
  });
  return `https://www.youtube-nocookie.com/embed/${id}?${params.toString()}`;
}
