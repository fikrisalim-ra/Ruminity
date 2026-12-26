import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  ExternalLink,
  Film,
  Image as ImageIcon,
  MessageCircle,
  Play,
  Receipt,
} from 'lucide-react';
import { COMMUNITY_INFO, GUIDE_VIDEOS, RECAP_VIDEOS, USEFUL_LINKS } from '../data/links';
import { SEASONS } from '../data/seasons';
import { GALERI_ITEMS } from '../data/galeri';
import { assetUrl, getYouTubeEmbedUrl, getYouTubeThumbnail } from '../utils/helpers';

export default function HomePage({ onNavigate }) {
  const allHomeVideos = useMemo(() => [...RECAP_VIDEOS, ...GUIDE_VIDEOS], []);
  const [selectedVideoId, setSelectedVideoId] = useState(RECAP_VIDEOS[0]?.id || '');
  const [isMainPlaying, setIsMainPlaying] = useState(false);

  const mainVideo =
    allHomeVideos.find((v) => v.id === selectedVideoId) || allHomeVideos[0];

  // Hitung hanya season resmi Ruminity (nomor >= 1) yang sudah selesai —
  // Season 0 (Aternos pra-Ruminity) dan Season OTW (belum mulai) tidak ikut dihitung.
  const completedSeasons = SEASONS.filter(
    (s) => s.nomor >= 1 && s.status === 'selesai'
  ).length;
  const totalPhotos = GALERI_ITEMS.filter((i) => i.kategori !== 'Clip').length;
  const totalClips = GALERI_ITEMS.filter((i) => i.kategori === 'Clip').length;

  const handleSelectVideo = (videoId) => {
    setSelectedVideoId(videoId);
    setIsMainPlaying(false);
  };

  const handleThumbFallback = (url) => (e) => {
    const img = e.currentTarget;
    if (img.src.includes('hqdefault.jpg')) return;
    if (e.type === 'error' || img.naturalWidth <= 120) {
      img.src = getYouTubeThumbnail(url, 'hqdefault');
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6 sm:py-8">
      {/* ===================================================================== */}
      {/* HERO BANNER — BOXED (max-w-6xl) FOTO BARENG SEASON 6                  */}
      {/* ===================================================================== */}
      <section>
        <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1016] shadow-[0_24px_64px_rgba(0,0,0,0.52)]">
          <div className="relative flex min-h-[430px] flex-col justify-end sm:min-h-[480px] lg:min-h-[520px]">
            <img
              src={assetUrl(COMMUNITY_INFO.heroBanner)}
              alt={COMMUNITY_INFO.heroBannerCaption}
              className="absolute inset-0 h-full w-full object-cover object-[center_26%]"
            />

            {/* Gradient scrim hanya kuat di bawah & kiri bawah supaya squad tetap jelas */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#090e13] via-[#090e13]/60 via-38% to-[#090e13]/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#090e13]/85 via-[#090e13]/35 to-transparent" />

            {/* Badge atas: status & induk komunitas */}
            <div className="absolute top-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 sm:top-6 sm:left-6 sm:right-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#0b1318]/78 px-3.5 py-1.5 font-mono text-xs font-semibold text-emerald-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  {COMMUNITY_INFO.statusAktif && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-80" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {COMMUNITY_INFO.statusBadge}
              </span>

              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b1318]/72 px-3 py-1.5 text-xs text-slate-200 backdrop-blur-md">
                <img
                  src={assetUrl('assets/brand/ngnl-icon.png')}
                  alt="NGNL"
                  className="h-4 w-4 rounded object-contain"
                />
                <span>{COMMUNITY_INFO.induk}</span>
              </span>
            </div>

            {/* Konten Utama di Lower-Left Banner */}
            <div className="relative z-10 max-w-3xl space-y-5 p-6 sm:p-10 lg:p-12">
              <div className="space-y-3">
                <h1 className="text-4xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
                  {COMMUNITY_INFO.nama}
                </h1>
                <p className="text-sm leading-relaxed text-slate-200/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-base lg:text-[17px]">
                  {COMMUNITY_INFO.tagline}
                </p>
              </div>

              {/* 2 CTA Utama */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={COMMUNITY_INFO.discordUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn ui-btn-discord px-5 py-2.5 text-sm sm:text-[15px]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  <span>Join Discord</span>
                </a>

                <a
                  href={COMMUNITY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ui-btn ui-btn-whatsapp px-5 py-2.5 text-sm sm:text-[15px]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Grup WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* KONTEN UTAMA SEJAJAR DALAM BOXED CONTAINER (max-w-6xl)                */}
      {/* ===================================================================== */}
      <div className="space-y-12">
        {/* Konsep Season & Statistik Ringkas */}
        <section className="glass-card p-5 sm:p-6">
          <div className="grid gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  Konsep Season
                </span>
                <span className="text-slate-600">·</span>
                <span className="font-mono text-xs text-slate-400">
                  ~1 Bulan · Start dari 0 · Vanilla &amp; Modpack
                </span>
              </div>
              <p className="text-sm leading-relaxed text-slate-300">
                {COMMUNITY_INFO.konsepSeason}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('perjalanan')}
                className="glass-inset px-3 py-2.5 text-left hover:border-emerald-400/40 transition-colors cursor-pointer"
              >
                <p className="font-mono text-lg font-bold text-emerald-300">{completedSeasons}</p>
                <p className="text-[11px] text-slate-400">Season</p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('galeri')}
                className="glass-inset px-3 py-2.5 text-left hover:border-emerald-400/40 transition-colors cursor-pointer"
              >
                <p className="font-mono text-lg font-bold text-white">{totalPhotos}</p>
                <p className="text-[11px] text-slate-400">Foto Arsip</p>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('galeri', { kategori: 'Clip' })}
                className="glass-inset px-3 py-2.5 text-left hover:border-purple-400/40 transition-colors cursor-pointer"
              >
                <p className="font-mono text-lg font-bold text-purple-300">{totalClips}</p>
                <p className="text-[11px] text-slate-400">MC Clips</p>
              </button>
            </div>
          </div>
        </section>

        {/* Video Arsip: Recap (2) & Prolog/Panduan (1) */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300/90">
                YouTube Ruminity
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Recap &amp; Prolog Season
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('galeri', { kategori: 'Clip' })}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-emerald-300 transition-colors cursor-pointer"
            >
              <Film className="h-3.5 w-3.5 text-purple-300" />
              <span>Cari clip singkat? Lihat di Galeri Clip</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {mainVideo && (
            <div className="grid gap-5 lg:grid-cols-12">
              {/* Video Player Utama */}
              <div className="glass-card overflow-hidden lg:col-span-8">
                <div
                  key={mainVideo.id}
                  className="modal-content-fade relative aspect-video w-full overflow-hidden bg-[#090d12]"
                >
                  {isMainPlaying ? (
                    <iframe
                      src={getYouTubeEmbedUrl(mainVideo.url, true)}
                      title={mainVideo.judul}
                      className="h-full w-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsMainPlaying(true)}
                      className="group relative block h-full w-full overflow-hidden cursor-pointer focus:outline-none"
                      aria-label={`Putar ${mainVideo.judul}`}
                    >
                      <div className="absolute inset-0 z-0 overflow-hidden">
                        <img
                          key={mainVideo.id}
                          src={getYouTubeThumbnail(mainVideo.url, 'maxresdefault')}
                          onLoad={handleThumbFallback(mainVideo.url)}
                          onError={handleThumbFallback(mainVideo.url)}
                          alt={mainVideo.judul}
                          className="block h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-[1.03]"
                        />
                      </div>
                      <div className="pointer-events-none absolute -inset-px z-10 bg-gradient-to-t from-[#090d12]/90 via-black/25 to-transparent" />
                      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/30 bg-emerald-500/90 text-slate-950 shadow-[0_12px_32px_rgba(16,185,129,0.4)] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                          <Play className="h-7 w-7 fill-current ml-0.5" />
                        </span>
                      </div>
                      <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2">
                        <span className="rounded-md border border-emerald-400/35 bg-black/70 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300 backdrop-blur-sm">
                          {mainVideo.season}
                        </span>
                        <span
                          className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium backdrop-blur-sm ${mainVideo.jenis.toLowerCase().includes('panduan')
                            ? 'border-purple-400/35 bg-purple-950/75 text-purple-200'
                            : 'border-white/20 bg-black/65 text-slate-200'
                            }`}
                        >
                          {mainVideo.jenis}
                        </span>
                      </div>
                    </button>
                  )}
                </div>

                <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-white">{mainVideo.judul}</h3>
                    <p className="text-sm leading-relaxed text-slate-300/90">
                      {mainVideo.deskripsi}
                    </p>
                  </div>
                  <a
                    href={mainVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ui-btn ui-btn-glass shrink-0 px-3.5 py-2 text-xs self-start"
                  >
                    YouTube
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Sidebar Video */}
              <div className="glass-card flex flex-col gap-5 p-4 lg:col-span-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between px-1">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      Recap &amp; Arsip ({RECAP_VIDEOS.length})
                    </span>
                  </div>

                  <div className="space-y-2">
                    {RECAP_VIDEOS.map((video) => {
                      const isActive = video.id === mainVideo.id;
                      return (
                        <button
                          key={video.id}
                          type="button"
                          onClick={() => handleSelectVideo(video.id)}
                          className={`group flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-all cursor-pointer ${isActive
                              ? 'border-emerald-400/50 bg-emerald-500/14'
                              : 'border-white/8 bg-white/[0.03] hover:border-white/20 hover:bg-white/[0.06]'
                            }`}
                        >
                          <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-black/60">
                            <img
                              src={getYouTubeThumbnail(video.url, 'hqdefault')}
                              alt={video.judul}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full ${isActive
                                    ? 'bg-emerald-400 text-slate-950'
                                    : 'bg-black/70 text-white group-hover:bg-emerald-400 group-hover:text-slate-950'
                                  } transition-colors`}
                              >
                                <Play className="h-3 w-3 fill-current ml-0.5" />
                              </span>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-mono text-[10px] text-emerald-300/90">
                              {video.season} · {video.jenis}
                            </p>
                            <p className="line-clamp-2 text-xs font-semibold leading-snug text-slate-100">
                              {video.judul}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="border-t border-white/10" />

                <div className="space-y-2.5">
                  <div className="flex items-center gap-1.5 px-1">
                    <BookOpen className="h-3.5 w-3.5 text-purple-300" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-200">
                      Prolog &amp; Panduan ({GUIDE_VIDEOS.length})
                    </span>
                  </div>

                  <div className="space-y-2">
                    {GUIDE_VIDEOS.map((video) => {
                      const isActive = video.id === mainVideo.id;
                      return (
                        <button
                          key={video.id}
                          type="button"
                          onClick={() => handleSelectVideo(video.id)}
                          className={`group flex w-full items-center gap-3 rounded-xl border p-2 text-left transition-all cursor-pointer ${isActive
                              ? 'border-purple-400/55 bg-purple-500/16'
                              : 'border-white/8 bg-white/[0.03] hover:border-purple-400/35 hover:bg-purple-500/10'
                            }`}
                        >
                          <div className="relative h-14 w-24 shrink-0 overflow-hidden rounded-lg bg-black/60">
                            <img
                              src={getYouTubeThumbnail(video.url, 'hqdefault')}
                              alt={video.judul}
                              className="h-full w-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                              <span
                                className={`flex h-6 w-6 items-center justify-center rounded-full ${isActive
                                    ? 'bg-purple-400 text-slate-950'
                                    : 'bg-black/70 text-white group-hover:bg-purple-400 group-hover:text-slate-950'
                                  } transition-colors`}
                              >
                                <Play className="h-3 w-3 fill-current ml-0.5" />
                              </span>
                            </div>
                          </div>
                          <div className="min-w-0 flex-1 space-y-0.5">
                            <p className="font-mono text-[10px] text-purple-300">
                              {video.season} · Panduan
                            </p>
                            <p className="line-clamp-2 text-xs font-semibold leading-snug text-slate-100">
                              {video.judul}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Shortcut Eksplorasi Halaman */}
        <section className="grid gap-4 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onNavigate('perjalanan')}
            className="glass-card group p-5 text-left hover:border-emerald-400/40 transition-all cursor-pointer"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/14 border border-emerald-400/25 text-emerald-300">
                <Compass className="h-4 w-4" />
              </span>
              <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-emerald-300" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-emerald-200 transition-colors">
              Journey Log Season
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Rekap perjalanan bagaimana Ruminity terbentuk dari Season 0 hingga saat ini.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('galeri')}
            className="glass-card group p-5 text-left hover:border-purple-400/40 transition-all cursor-pointer"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/14 border border-purple-400/25 text-purple-200">
                <ImageIcon className="h-4 w-4" />
              </span>
              <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-purple-300" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-purple-200 transition-colors">
              Galeri
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Arsip foto bareng, building, foto random, dan clip YouTube kebersamaan dalam Ruminity.
            </p>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('keuangan')}
            className="glass-card group p-5 text-left hover:border-amber-400/40 transition-all cursor-pointer"
          >
            <div className="mb-3 flex items-center justify-between">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500/14 border border-amber-400/25 text-amber-200">
                <Receipt className="h-4 w-4" />
              </span>
              <ArrowRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-amber-300" />
            </div>
            <h3 className="text-base font-bold text-white group-hover:text-amber-200 transition-colors">
              Laporan Keuangan
            </h3>
            <p className="mt-1 text-sm text-slate-400">
              Laporan keuangan Ruminity sebagai bentuk transparansi.
            </p>
          </button>
        </section>

        {/* Useful Links — Ringkas & Boxed */}
        <section
          aria-label="Useful Links"
          className="glass-inset flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-2 shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400/80" />
            <span className="font-mono text-xs font-medium text-slate-400">Useful Links</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {USEFUL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                title={`${link.nama} — ${link.deskripsi}`}
                className="group inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-slate-300 hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-white transition-colors"
              >
                <span className="font-semibold text-slate-100 group-hover:text-emerald-200">
                  {link.nama}
                </span>
                <span className="hidden md:inline text-slate-500">· {link.deskripsi}</span>
                <ExternalLink className="h-3 w-3 text-slate-500 group-hover:text-emerald-300" />
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
