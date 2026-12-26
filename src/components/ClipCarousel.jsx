import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Play } from 'lucide-react';
import { getYouTubeEmbedUrl, getYouTubeThumbnail } from '../utils/helpers';

/**
 * Centered Peek Carousel khusus untuk kategori Clip YouTube.
 * Ukuran proporsional (terpusat dalam max-w-4xl) agar tidak terlalu besar di layar lebar full-bleed.
 */
export default function ClipCarousel({ clips = [], onHoverItem, onMoveTooltip, onLeaveItem }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [slideDir, setSlideDir] = useState('none');
  const [slideTick, setSlideTick] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    setIsPlaying(false);
    setSlideDir('none');
  }, [clips.length]);

  if (!clips.length) {
    return (
      <div className="mx-auto max-w-4xl glass-card p-8 text-center">
        <p className="text-sm font-semibold text-slate-200">Belum ada clip untuk filter ini</p>
        <p className="mt-1.5 text-sm text-slate-400">
          Tambahkan link YouTube baru di{' '}
          <code className="font-mono text-emerald-300">src/data/galeri.js</code> dengan kategori{' '}
          <code className="font-mono text-emerald-300">&apos;Clip&apos;</code>.
        </p>
      </div>
    );
  }

  const total = clips.length;
  const safeIndex = Math.min(activeIndex, total - 1);
  const prevIndex = (safeIndex - 1 + total) % total;
  const nextIndex = (safeIndex + 1) % total;

  const activeClip = clips[safeIndex];
  const showLeftPeek = total >= 3 || (total === 2 && safeIndex === 1);
  const showRightPeek = total >= 3 || (total === 2 && safeIndex === 0);
  const leftClip = showLeftPeek ? clips[prevIndex] : null;
  const rightClip = showRightPeek ? clips[nextIndex] : null;

  const goTo = (index, dir = 'right') => {
    setSlideDir(dir);
    setSlideTick((t) => t + 1);
    setActiveIndex((index + total) % total);
    setIsPlaying(false);
  };

  const slideAnimClass =
    slideDir === 'right'
      ? 'clip-slide-right'
      : slideDir === 'left'
        ? 'clip-slide-left'
        : '';

  const handleThumbFallback = (url) => (e) => {
    const img = e.currentTarget;
    if (img.src.includes('hqdefault.jpg')) return;
    if (e.type === 'error' || img.naturalWidth <= 120) {
      img.src = getYouTubeThumbnail(url, 'hqdefault');
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-3.5">
      {/* Header strip */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="rounded-md border border-purple-400/35 bg-purple-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wide text-purple-200">
            MC Clips
          </span>
          <span className="font-mono text-xs text-slate-400">
            {String(safeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1, 'left')}
              className="ui-btn ui-btn-glass px-3 py-1.5 text-xs"
              aria-label="Clip sebelumnya"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1, 'right')}
              className="ui-btn ui-btn-glass px-3 py-1.5 text-xs"
              aria-label="Clip berikutnya"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      {/* Centered Peek Viewport — proporsional & tidak kebesaran */}
      <div className="relative overflow-hidden py-1">
        <div className="relative mx-auto flex items-center justify-center">
          {/* Left Peek Card */}
          {leftClip && (
            <button
              type="button"
              onClick={() => goTo(prevIndex, 'left')}
              aria-label={`Lihat clip sebelumnya: ${leftClip.caption}`}
              className="group hidden md:block absolute left-0 z-10 w-[26%] -translate-x-[24%] scale-[0.88] opacity-55 transition-all duration-300 hover:opacity-90 hover:-translate-x-[18%] cursor-pointer focus:outline-none"
            >
              <div className="glass-card overflow-hidden">
                <div className="relative aspect-video bg-black/60">
                  <img
                    src={getYouTubeThumbnail(leftClip.youtubeUrl, 'hqdefault')}
                    alt={leftClip.caption || 'Clip sebelumnya'}
                    className="h-full w-full object-cover brightness-75 group-hover:brightness-100 transition-all"
                  />
                </div>
                <div className="p-2 text-left">
                  <p className="truncate font-mono text-[10px] text-emerald-300">
                    {leftClip.season}
                  </p>
                  <p className="truncate text-xs font-semibold text-slate-200">
                    {leftClip.caption}
                  </p>
                </div>
              </div>
            </button>
          )}

          {/* Active Centered Clip */}
          <div
            key={`${activeClip.id}-${slideTick}`}
            className={`relative z-20 w-full md:w-[66%] lg:w-[62%] transition-all duration-300 ${slideAnimClass}`}
            onMouseEnter={(e) => onHoverItem?.(activeClip, e)}
            onMouseMove={(e) => onMoveTooltip?.(e)}
            onMouseLeave={() => onLeaveItem?.()}
          >
            <div className="glass-card-strong overflow-hidden border-emerald-400/30">
              <div className="relative aspect-video w-full overflow-hidden bg-[#090d12]">
                {isPlaying ? (
                  <iframe
                    src={getYouTubeEmbedUrl(activeClip.youtubeUrl, true)}
                    title={activeClip.caption || 'Clip YouTube Ruminity'}
                    className="h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="group relative block h-full w-full overflow-hidden cursor-pointer focus:outline-none"
                    aria-label={`Putar video ${activeClip.caption}`}
                  >
                    <div className="absolute inset-0 z-0 overflow-hidden">
                      <img
                        key={activeClip.id}
                        src={getYouTubeThumbnail(activeClip.youtubeUrl, 'maxresdefault')}
                        onLoad={handleThumbFallback(activeClip.youtubeUrl)}
                        onError={handleThumbFallback(activeClip.youtubeUrl)}
                        alt={activeClip.caption || 'Thumbnail Clip YouTube'}
                        className="block h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pointer-events-none absolute -inset-px z-10 bg-gradient-to-t from-[#090d12]/90 via-black/25 to-transparent" />
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                      <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/30 bg-emerald-500/90 text-slate-950 shadow-[0_10px_28px_rgba(16,185,129,0.45)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                        <Play className="h-6 w-6 fill-current ml-0.5" />
                      </span>
                    </div>
                    <div className="pointer-events-none absolute bottom-3 left-3 z-20 flex items-center gap-2">
                      <span className="rounded-md border border-emerald-400/35 bg-black/70 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 backdrop-blur-sm">
                        {activeClip.season}
                      </span>
                      {activeClip.builder && (
                        <span className="rounded-md bg-black/65 px-2 py-1 font-mono text-[11px] text-slate-200">
                          by {activeClip.builder}
                        </span>
                      )}
                    </div>
                  </button>
                )}
              </div>

              <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-center sm:justify-between sm:p-4">
                <div className="space-y-0.5 min-w-0">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {activeClip.caption || 'Clip Ruminity'}
                  </h3>
                  {activeClip.deskripsi && (
                    <p className="text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                      {activeClip.deskripsi}
                    </p>
                  )}
                </div>
                <a
                  href={activeClip.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn ui-btn-glass shrink-0 px-3 py-1.5 text-xs self-start sm:self-center"
                >
                  YouTube
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Peek Card */}
          {rightClip && (
            <button
              type="button"
              onClick={() => goTo(nextIndex, 'right')}
              aria-label={`Lihat clip berikutnya: ${rightClip.caption}`}
              className="group hidden md:block absolute right-0 z-10 w-[26%] translate-x-[24%] scale-[0.88] opacity-55 transition-all duration-300 hover:opacity-90 hover:translate-x-[18%] cursor-pointer focus:outline-none"
            >
              <div className="glass-card overflow-hidden">
                <div className="relative aspect-video bg-black/60">
                  <img
                    src={getYouTubeThumbnail(rightClip.youtubeUrl, 'hqdefault')}
                    alt={rightClip.caption || 'Clip berikutnya'}
                    className="h-full w-full object-cover brightness-75 group-hover:brightness-100 transition-all"
                  />
                </div>
                <div className="p-2 text-left">
                  <p className="truncate font-mono text-[10px] text-emerald-300">
                    {rightClip.season}
                  </p>
                  <p className="truncate text-xs font-semibold text-slate-200">
                    {rightClip.caption}
                  </p>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Indicator Pills */}
      {total > 1 && (
        <div className="flex items-center justify-center gap-2">
          {clips.map((clip, idx) => (
            <button
              key={clip.id}
              type="button"
              onClick={() => goTo(idx, idx >= safeIndex ? 'right' : 'left')}
              aria-label={`Pilih clip ${idx + 1}: ${clip.caption}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === safeIndex
                  ? 'w-7 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]'
                  : 'w-2 bg-white/25 hover:bg-white/50'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
