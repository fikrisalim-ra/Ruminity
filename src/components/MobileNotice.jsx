import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Monitor, X } from 'lucide-react';

const STORAGE_KEY = 'ruminity_mobile_notice_dismissed';

/**
 * Pop-up anjuran ramah untuk pengunjung mobile agar membuka website di desktop/PC
 * supaya pengalaman Journey Log & hover Lore Galeri lebih maksimal, tetap bisa di-dismiss.
 */
export default function MobileNotice() {
  const [shouldRender, setShouldRender] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const dismissTimerRef = useRef(null);

  useEffect(() => {
    const isMobileViewport = window.matchMedia('(max-width: 767px)').matches;
    if (!isMobileViewport) return undefined;

    try {
      if (sessionStorage.getItem(STORAGE_KEY) === '1') return undefined;
    } catch {
      // Abaikan jika sessionStorage tidak tersedia
    }

    let raf1 = null;
    let raf2 = null;
    const showTimer = setTimeout(() => {
      setShouldRender(true);
      raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => setIsVisible(true));
      });
    }, 350);

    return () => {
      clearTimeout(showTimer);
      if (raf1) cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    };
  }, []);

  const dismiss = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Abaikan
    }
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    dismissTimerRef.current = setTimeout(() => setShouldRender(false), 300);
  };

  if (!shouldRender) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={dismiss}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-notice-title"
    >
      <div
        className={`glass-card-strong relative w-full max-w-sm p-5 text-center space-y-4 border-emerald-400/30 transition-all duration-300 ${
          isVisible ? 'scale-100 opacity-100 translate-y-0' : 'scale-95 opacity-0 translate-y-3'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Tutup pemberitahuan"
          className="ui-btn ui-btn-glass absolute top-3 right-3 p-1.5"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
          <Monitor className="h-6 w-6" />
        </div>

        <div className="space-y-1.5">
          <h2 id="mobile-notice-title" className="text-base font-bold text-white">
            Enakan dibuka di Desktop / PC!
          </h2>
          <p className="text-xs leading-relaxed text-slate-300">
            Tampilan <strong>Ruminity</strong> — terutama alur <strong>Journey Log</strong> dan
            pop-up <strong>Lore Galeri</strong> — paling nyaman dinikmati di layar PC/laptop. Tapi
            kalau mau lanjut dari HP, tetap bisa kok!
          </p>
        </div>

        <button
          type="button"
          onClick={dismiss}
          className="ui-btn ui-btn-emerald w-full py-2.5 text-xs"
        >
          Oke, Lanjut di HP
        </button>
      </div>
    </div>,
    document.body
  );
}
