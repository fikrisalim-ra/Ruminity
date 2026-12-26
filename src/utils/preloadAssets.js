import { SEASONS } from '../data/seasons';
import { BACKGROUNDS, PAGE_BACKGROUNDS } from '../data/backgrounds';
import { assetUrl } from './helpers';

const preloadedUrls = new Set();

function preloadImage(url) {
  if (!url || preloadedUrls.has(url)) return Promise.resolve();
  preloadedUrls.add(url);

  return new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    const finish = () => resolve();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = url;
  });
}

/**
 * Silent background preloader (tanpa loading screen) yang berjalan saat browser idle.
 * Diam-diam memuat & men-decode 8 cover kartu Journey Log dan wallpaper background ke cache
 * agar saat user berpindah ke tab Perjalanan semuanya langsung mulus sejak kunjungan pertama.
 */
export function scheduleSilentPreload(activePage = 'home') {
  if (typeof window === 'undefined' || typeof document === 'undefined') return () => {};
  if (navigator.connection?.saveData) return () => {};

  let cancelled = false;
  let idleId = null;
  let timerId = null;
  let loadHandler = null;

  const activeBgId = PAGE_BACKGROUNDS[activePage];
  const journeyBgId = PAGE_BACKGROUNDS.perjalanan;

  // Urutan prioritas: BG halaman aktif -> BG Journey Log -> 8 cover kartu Journey Log -> BG halaman lain
  const priorityBgUrls = [activeBgId, journeyBgId]
    .filter(Boolean)
    .map((id) => BACKGROUNDS.find((bg) => bg.id === id)?.src)
    .filter(Boolean)
    .map(assetUrl);

  const seasonCoverUrls = SEASONS.map((s) => s.cover).filter(Boolean).map(assetUrl);
  const remainingBgUrls = BACKGROUNDS.map((bg) => assetUrl(bg.src));

  const queue = Array.from(new Set([...priorityBgUrls, ...seasonCoverUrls, ...remainingBgUrls]));

  const runQueue = async () => {
    // Bertahap 2 gambar per batch agar ringan dan tidak mengganggu main thread / jaringan
    const BATCH_SIZE = 2;
    for (let i = 0; i < queue.length; i += BATCH_SIZE) {
      if (cancelled) return;
      const batch = queue.slice(i, i + BATCH_SIZE);
      await Promise.all(batch.map(preloadImage));
    }
  };

  const triggerWhenIdle = () => {
    if (cancelled) return;
    if (typeof window.requestIdleCallback === 'function') {
      idleId = window.requestIdleCallback(() => {
        if (!cancelled) runQueue();
      }, { timeout: 2500 });
    } else {
      timerId = setTimeout(() => {
        if (!cancelled) runQueue();
      }, 450);
    }
  };

  // Jalankan hanya setelah initial render & aset utama halaman selesai termuat
  if (document.readyState === 'complete') {
    timerId = setTimeout(triggerWhenIdle, 400);
  } else {
    loadHandler = () => {
      timerId = setTimeout(triggerWhenIdle, 350);
    };
    window.addEventListener('load', loadHandler, { once: true });
  }

  return () => {
    cancelled = true;
    if (loadHandler) window.removeEventListener('load', loadHandler);
    if (timerId) clearTimeout(timerId);
    if (idleId && typeof window.cancelIdleCallback === 'function') {
      window.cancelIdleCallback(idleId);
    }
  };
}
