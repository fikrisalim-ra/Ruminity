import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  Film,
  Image as ImageIcon,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { GALERI_ITEMS, GALERI_KATEGORI } from '../data/galeri';
import { assetUrl } from '../utils/helpers';
import { lockBodyScroll, unlockBodyScroll } from '../utils/scrollLock';
import { EnchantedBookIcon } from '../components/MinecraftIcons';
import MinecraftTooltip from '../components/MinecraftTooltip';
import ClipCarousel from '../components/ClipCarousel';

const RARITY_LIGHTBOX_COLOR = {
  common: 'text-white',
  uncommon: 'text-[#ffff55]',
  rare: 'text-[#55ffff]',
  epic: 'text-[#ff55ff]',
};

function getColumnCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

/**
 * Kartu foto Masonry dengan dark skeleton shimmer sementara (anti-CLS)
 * dan transisi fade-in halus saat gambar selesai dimuat.
 */
const GalleryPhotoCard = memo(function GalleryPhotoCard({
  item,
  onOpen,
  onHover,
  onMove,
  onLeave,
}) {
  const imgRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const hasLore = Boolean(item.deskripsi?.trim() || item.caption?.trim());

  // Jika gambar sudah ada di cache browser, langsung tampil tanpa kilas skeleton
  useLayoutEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [item.src]);

  return (
    <figure
      className="group relative overflow-hidden rounded-xl border border-white/12 bg-[#0d1319]/80 shadow-[0_10px_28px_rgba(0,0,0,0.35)] transition-all duration-300 hover:border-emerald-400/50 hover:shadow-[0_14px_34px_rgba(16,185,129,0.16)]"
      onMouseEnter={(e) => onHover(item, e)}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <button
        type="button"
        onClick={() => {
          onLeave();
          onOpen(item.id);
        }}
        className="block w-full text-left cursor-zoom-in focus:outline-none"
        aria-label={item.caption || `Buka foto ${item.kategori} ${item.season}`}
      >
        <div
          className={`relative overflow-hidden bg-[#0c1218] ${
            isLoaded ? '' : 'aspect-video min-h-[200px]'
          }`}
        >
          {/* Skeleton shimmer gelap sementara gambar masih loading */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-300 ${
              isLoaded ? 'opacity-0' : 'opacity-100 skeleton-shimmer'
            }`}
          />

          <img
            ref={imgRef}
            src={assetUrl(item.src)}
            alt={item.caption || `${item.kategori} ${item.season}`}
            loading="lazy"
            decoding="async"
            onLoad={() => setIsLoaded(true)}
            onError={() => setIsLoaded(true)}
            className={`relative z-0 block h-auto w-full object-cover transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.03] ${
              isLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <div
            className={`pointer-events-none absolute -inset-x-px -bottom-px z-10 h-16 bg-gradient-to-t from-black/78 via-black/25 to-transparent transition-opacity duration-300 ${
              isLoaded ? 'opacity-85 group-hover:opacity-100' : 'opacity-0'
            }`}
          />

          <div className="pointer-events-none absolute top-2.5 left-2.5 z-20 flex flex-wrap items-center gap-1.5">
            <span className="rounded-md border border-white/15 bg-black/70 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-300 backdrop-blur-sm">
              {item.season}
            </span>
            <span className="rounded-md bg-black/60 px-2 py-0.5 font-mono text-[10px] text-slate-200 backdrop-blur-sm">
              {item.kategori}
            </span>
          </div>

          {hasLore && (
            <div className="pointer-events-none absolute top-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-md border border-purple-400/45 bg-[#140522]/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-purple-200 backdrop-blur-sm">
              <EnchantedBookIcon className="h-3.5 w-3.5" />
              <span>Lore</span>
            </div>
          )}

          {item.caption?.trim() && (
            <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 z-20 px-3 py-2 text-xs font-semibold text-white truncate">
              {item.caption}
            </figcaption>
          )}
        </div>
      </button>
    </figure>
  );
});

export default function GaleriPage({ initialFilter, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState(initialFilter?.kategori || 'Semua');
  const [selectedSeason, setSelectedSeason] = useState(initialFilter?.season || 'Semua');
  const [columnCount, setColumnCount] = useState(getColumnCount);
  const [lightboxId, setLightboxId] = useState(null);
  const [isLightboxVisible, setIsLightboxVisible] = useState(false);
  const [lightboxDir, setLightboxDir] = useState('none');
  const lightboxCloseTimerRef = useRef(null);
  const lightboxRaf1Ref = useRef(null);
  const lightboxRaf2Ref = useRef(null);

  const [hoveredItem, setHoveredItem] = useState(null);
  const [cursorPos, setCursorPos] = useState(null);
  const isHoveringRef = useRef(false);

  useEffect(() => {
    const handleResize = () => setColumnCount(getColumnCount());
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    return () => {
      if (lightboxCloseTimerRef.current) clearTimeout(lightboxCloseTimerRef.current);
      if (lightboxRaf1Ref.current) cancelAnimationFrame(lightboxRaf1Ref.current);
      if (lightboxRaf2Ref.current) cancelAnimationFrame(lightboxRaf2Ref.current);
    };
  }, []);

  useEffect(() => {
    isHoveringRef.current = false;
    setHoveredItem(null);
    setCursorPos(null);
  }, [activeCategory, selectedSeason]);

  useEffect(() => {
    if (!initialFilter) {
      setActiveCategory('Semua');
      setSelectedSeason('Semua');
      return;
    }
    if (initialFilter.kategori) setActiveCategory(initialFilter.kategori);
    if (initialFilter.season) setSelectedSeason(initialFilter.season);
  }, [initialFilter]);

  const seasonOptions = useMemo(() => {
    const unique = new Set(GALERI_ITEMS.map((i) => i.season).filter(Boolean));
    const sorted = Array.from(unique).sort((a, b) => {
      const numA = parseInt(a.replace(/\D/g, ''), 10);
      const numB = parseInt(b.replace(/\D/g, ''), 10);
      if (!Number.isNaN(numA) && !Number.isNaN(numB)) return numB - numA;
      if (!Number.isNaN(numA)) return -1;
      if (!Number.isNaN(numB)) return 1;
      return a.localeCompare(b);
    });
    return ['Semua', ...sorted];
  }, []);

  const categoryCounts = useMemo(() => {
    const bySeason =
      selectedSeason === 'Semua'
        ? GALERI_ITEMS
        : GALERI_ITEMS.filter((i) => i.season === selectedSeason);

    const counts = { Semua: bySeason.length };
    GALERI_KATEGORI.forEach((cat) => {
      if (cat !== 'Semua') {
        counts[cat] = bySeason.filter((i) => i.kategori === cat).length;
      }
    });
    return counts;
  }, [selectedSeason]);

  const filteredClips = useMemo(() => {
    return GALERI_ITEMS.filter((item) => {
      if (item.kategori !== 'Clip') return false;
      if (selectedSeason !== 'Semua' && item.season !== selectedSeason) return false;
      return true;
    });
  }, [selectedSeason]);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'Clip') return [];
    return GALERI_ITEMS.filter((item) => {
      if (item.kategori === 'Clip') return false;
      if (activeCategory !== 'Semua' && item.kategori !== activeCategory) return false;
      if (selectedSeason !== 'Semua' && item.season !== selectedSeason) return false;
      return true;
    });
  }, [activeCategory, selectedSeason]);

  // Distribusi Masonry kiri-ke-kanan (modulo) agar kolom kanan tidak kosong saat item sedikit
  const masonryColumns = useMemo(() => {
    const cols = Array.from({ length: columnCount }, () => []);
    filteredPhotos.forEach((item, index) => {
      cols[index % columnCount].push(item);
    });
    return cols;
  }, [filteredPhotos, columnCount]);

  const showClips =
    activeCategory === 'Clip' || (activeCategory === 'Semua' && filteredClips.length > 0);

  const lightboxIndex = useMemo(
    () => (lightboxId ? filteredPhotos.findIndex((p) => p.id === lightboxId) : -1),
    [filteredPhotos, lightboxId]
  );
  const activePhoto = lightboxIndex >= 0 ? filteredPhotos[lightboxIndex] : null;

  const openLightbox = useCallback((photoId) => {
    if (lightboxCloseTimerRef.current) {
      clearTimeout(lightboxCloseTimerRef.current);
      lightboxCloseTimerRef.current = null;
    }
    if (lightboxRaf1Ref.current) cancelAnimationFrame(lightboxRaf1Ref.current);
    if (lightboxRaf2Ref.current) cancelAnimationFrame(lightboxRaf2Ref.current);
    setLightboxDir('none');
    setLightboxId(photoId);
    setIsLightboxVisible(false);
    lightboxRaf1Ref.current = requestAnimationFrame(() => {
      lightboxRaf2Ref.current = requestAnimationFrame(() => {
        setIsLightboxVisible(true);
      });
    });
  }, []);

  const closeLightbox = useCallback(() => {
    setIsLightboxVisible(false);
    if (lightboxCloseTimerRef.current) clearTimeout(lightboxCloseTimerRef.current);
    lightboxCloseTimerRef.current = setTimeout(() => {
      setLightboxId(null);
      lightboxCloseTimerRef.current = null;
    }, 300);
  }, []);

  const stepLightbox = useCallback(
    (delta) => {
      if (lightboxIndex < 0 || !filteredPhotos.length) return;
      setLightboxDir(delta > 0 ? 'right' : 'left');
      const next = (lightboxIndex + delta + filteredPhotos.length) % filteredPhotos.length;
      setLightboxId(filteredPhotos[next].id);
    },
    [filteredPhotos, lightboxIndex]
  );

  useEffect(() => {
    if (!activePhoto) return undefined;
    lockBodyScroll();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') stepLightbox(1);
      if (e.key === 'ArrowLeft') stepLightbox(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlockBodyScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePhoto, closeLightbox, stepLightbox]);

  const handleHoverItem = useCallback((item, e) => {
    if (!item?.deskripsi?.trim() && !item?.caption?.trim()) {
      isHoveringRef.current = false;
      setHoveredItem(null);
      return;
    }
    isHoveringRef.current = true;
    setHoveredItem(item);
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMoveTooltip = useCallback((e) => {
    if (!isHoveringRef.current) return;
    setCursorPos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleLeaveItem = useCallback(() => {
    isHoveringRef.current = false;
    setHoveredItem(null);
    setCursorPos(null);
  }, []);

  return (
    <div className="w-full space-y-7 px-4 py-6 sm:px-6 sm:py-8 lg:px-12">
      {/* Header Galeri */}
      <section className="glass-card p-6 sm:p-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Arsip Visual Ruminity
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Galeri &amp; MC Clips
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Kumpulan foto bareng, building, foto random, serta clip momen singkat anak-anak
              Ruminity. Rasio asli foto tetap utuh tanpa terpotong.
            </p>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <div className="inline-flex items-center gap-2 rounded-lg border border-purple-400/30 bg-purple-500/12 px-3.5 py-2 text-xs text-purple-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-purple-300" />
              <span>
                Hover foto berlabel <strong>Lore</strong> untuk pop-up deskripsi ala Minecraft
              </span>
            </div>

            <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2 text-xs text-slate-200">
              <Send className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
              <span>
                Punya screenshot keren atau clip kocak? Kamu bisa banget kirim ke admin buat ikut
                dipajang di sini!
              </span>
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="font-semibold text-emerald-300 underline underline-offset-2 hover:text-emerald-200 transition-colors cursor-pointer"
                >
                  Kontak Admin
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="glass-card p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter kategori galeri"
          >
            {GALERI_KATEGORI.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'border-emerald-400/50 bg-emerald-500/18 text-emerald-100'
                      : 'border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat === 'Clip' && <Film className="h-3.5 w-3.5 text-purple-300" />}
                  <span>{cat}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[10px] ${
                      active ? 'bg-emerald-400/20 text-emerald-200' : 'bg-black/35 text-slate-400'
                    }`}
                  >
                    {categoryCounts[cat] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 self-start lg:self-auto">
            <label
              htmlFor="galeri-season-select"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400"
            >
              <Filter className="h-3.5 w-3.5 text-emerald-300" />
              Season:
            </label>
            <select
              id="galeri-season-select"
              value={selectedSeason}
              onChange={(e) => setSelectedSeason(e.target.value)}
              className="rounded-lg border border-white/15 bg-[#0c1218]/90 px-3 py-1.5 font-mono text-xs text-slate-100 focus:border-emerald-400 focus:outline-none cursor-pointer"
            >
              {seasonOptions.map((season) => (
                <option key={season} value={season}>
                  {season === 'Semua' ? 'Semua Season' : season}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {/* Clip Centered Peek Carousel */}
      {showClips && (
        <section className="space-y-4">
          <ClipCarousel
            clips={filteredClips}
            onHoverItem={handleHoverItem}
            onMoveTooltip={handleMoveTooltip}
            onLeaveItem={handleLeaveItem}
          />
        </section>
      )}

      {/* Masonry Photo Grid */}
      {activeCategory !== 'Clip' && (
        <section className="space-y-4">
          {activeCategory === 'Semua' && filteredClips.length > 0 && (
            <div className="flex items-center justify-between border-t border-white/10 pt-6">
              <div className="flex items-center gap-2">
                <ImageIcon className="h-4 w-4 text-emerald-300" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                  Arsip Screenshot &amp; Foto
                </h2>
              </div>
              <span className="font-mono text-xs text-slate-400">
                {filteredPhotos.length} foto
              </span>
            </div>
          )}

          {filteredPhotos.length === 0 ? (
            <div className="glass-card p-10 text-center space-y-2">
              <p className="text-sm font-semibold text-slate-200">Belum ada foto di filter ini</p>
              <p className="text-sm text-slate-400">
                Coba ganti kategori atau pilih &ldquo;Semua Season&rdquo;. Sebagian season memang
                masih menunggu kiriman arsip dari member!
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Semua');
                  setSelectedSeason('Semua');
                }}
                className="ui-btn ui-btn-emerald mt-3 px-4 py-2 text-xs"
              >
                Reset Filter
              </button>
            </div>
          ) : (
            <div
              key={`${activeCategory}-${selectedSeason}`}
              className="grid-fade-in grid grid-cols-1 items-start gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {masonryColumns.map((colItems, colIdx) => (
                <div key={`col-${colIdx}`} className="flex min-w-0 flex-col gap-4">
                  {colItems.map((item) => (
                    <GalleryPhotoCard
                      key={item.id}
                      item={item}
                      onOpen={openLightbox}
                      onHover={handleHoverItem}
                      onMove={handleMoveTooltip}
                      onLeave={handleLeaveItem}
                    />
                  ))}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Minecraft Hover Tooltip (muncul hanya jika foto punya deskripsi/caption) */}
      <MinecraftTooltip item={hoveredItem} position={cursorPos} />

      {/* Lightbox Modal Fullscreen di-portal ke document.body agar selalu tepat di tengah viewport */}
      {activePhoto &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/88 p-3 sm:p-6 backdrop-blur-md transition-opacity duration-300 ${
              isLightboxVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label="Preview Foto Fullscreen"
          >
            <div
              className={`glass-card-strong relative flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden transition-all duration-300 ${
                isLightboxVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-black/35 px-4 py-3">
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="rounded-md border border-emerald-400/35 bg-emerald-500/15 px-2 py-0.5 font-semibold text-emerald-300">
                    {activePhoto.season}
                  </span>
                  <span className="rounded-md border border-white/12 bg-white/[0.06] px-2 py-0.5 text-slate-200">
                    {activePhoto.kategori}
                  </span>
                  <span className="text-slate-400">
                    {lightboxIndex + 1} / {filteredPhotos.length}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={assetUrl(activePhoto.src)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn ui-btn-glass px-2.5 py-1.5 text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Buka Asli</span>
                  </a>
                  <button
                    type="button"
                    onClick={closeLightbox}
                    className="ui-btn ui-btn-glass p-1.5"
                    aria-label="Tutup lightbox"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-black/60 p-2 sm:p-4">
                <img
                  key={activePhoto.id}
                  src={assetUrl(activePhoto.src)}
                  alt={activePhoto.caption || `${activePhoto.kategori} ${activePhoto.season}`}
                  className={`max-h-[68vh] w-auto max-w-full rounded-lg object-contain ${
                    lightboxDir === 'right'
                      ? 'lightbox-slide-right'
                      : lightboxDir === 'left'
                        ? 'lightbox-slide-left'
                        : 'modal-content-fade'
                  }`}
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => stepLightbox(-1)}
                      className="ui-btn ui-btn-glass absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/55"
                      aria-label="Foto sebelumnya"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepLightbox(1)}
                      className="ui-btn ui-btn-glass absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-black/55"
                      aria-label="Foto berikutnya"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {(activePhoto.caption?.trim() ||
                activePhoto.deskripsi?.trim() ||
                activePhoto.builder?.trim()) && (
                <div className="border-t-2 border-purple-500/45 bg-[#100010]/95 px-4 py-3.5 sm:px-5">
                  <div className="space-y-1">
                    {activePhoto.caption?.trim() && (
                      <p
                        className={`font-mono text-sm font-bold ${
                          RARITY_LIGHTBOX_COLOR[activePhoto.rarity] || RARITY_LIGHTBOX_COLOR.uncommon
                        }`}
                      >
                        {activePhoto.caption}
                      </p>
                    )}
                    {activePhoto.deskripsi?.trim() && (
                      <p className="text-sm leading-relaxed text-[#d4bfff] whitespace-pre-line">
                        {activePhoto.deskripsi}
                      </p>
                    )}
                    {activePhoto.builder?.trim() && (
                      <p className="font-mono text-xs text-emerald-300">
                        By: <span className="text-white">{activePhoto.builder}</span>
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
