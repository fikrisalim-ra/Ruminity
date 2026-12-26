import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Award,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Cpu,
  GitBranch,
  Image as ImageIcon,
  Lock,
  Receipt,
  Sparkles,
  X,
} from 'lucide-react';
import { SEASONS } from '../data/seasons';
import { GALERI_ITEMS } from '../data/galeri';
import { LAPORAN_KEUANGAN } from '../data/keuangan';
import { assetUrl } from '../utils/helpers';

// Geometri aliran gelombang horizontal full-bleed dengan jarak antar kartu & ekor garis yang lega
const STEP_W = 470;
const PAD_X = 300;
const WAVE_BASE_Y = 88;
const WAVE_AMP = 44;

function buildSmoothWavePath(points, totalWidth) {
  if (!points.length) return '';
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  const first = points[0];
  const last = points[points.length - 1];
  // Perpanjang gelombang secara natural jauh sebelum S0 dan jauh setelah S8 agar mengalir halus & tidak putus
  const extended = [
    { x: 0, y: WAVE_BASE_Y + 18 },
    { x: Math.round(first.x * 0.45), y: first.y + 34 },
    ...points,
    { x: Math.round(last.x + (totalWidth - last.x) * 0.55), y: last.y - 32 },
    { x: totalWidth, y: WAVE_BASE_Y - 12 },
  ];

  let d = `M ${extended[0].x} ${extended[0].y}`;
  for (let i = 0; i < extended.length - 1; i++) {
    const p0 = extended[i];
    const p1 = extended[i + 1];
    const midX = (p0.x + p1.x) / 2;
    d += ` C ${midX} ${p0.y}, ${midX} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  return d;
}

function getTipeBadgeClass(tipe = '') {
  const lower = tipe.toLowerCase();
  if (lower.includes('modpack')) {
    return 'border-purple-400/40 bg-purple-500/20 text-purple-200';
  }
  if (lower.includes('vanilla+')) {
    return 'border-emerald-400/40 bg-emerald-500/20 text-emerald-200';
  }
  if (lower.includes('vanilla')) {
    return 'border-sky-400/40 bg-sky-500/20 text-sky-200';
  }
  return 'border-amber-400/40 bg-amber-500/20 text-amber-200';
}

export default function PerjalananPage({ onNavigate }) {
  // Urutan kronologis 0 -> VIII mengalir kiri ke kanan menuju Season 8 OTW
  const chronologicalSeasons = useMemo(
    () => [...SEASONS].sort((a, b) => a.nomor - b.nomor),
    []
  );

  // State modal dengan animasi open/close 200ms (fade + subtle zoom scale-95 -> scale-100)
  const [modalSeasonId, setModalSeasonId] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const closeTimerRef = useRef(null);
  const scrollRef = useRef(null);
  const dragStateRef = useRef({ active: false, startX: 0, startScrollLeft: 0, moved: false });
  const suppressClickRef = useRef(false);

  const nodes = useMemo(() => {
    return chronologicalSeasons.map((season, idx) => ({
      season,
      x: PAD_X + idx * STEP_W + STEP_W / 2,
      y: Math.round(WAVE_BASE_Y + Math.sin(idx * 1.18 + 0.4) * WAVE_AMP),
    }));
  }, [chronologicalSeasons]);

  const trackWidth = PAD_X * 2 + chronologicalSeasons.length * STEP_W;
  const wavePath = useMemo(() => buildSmoothWavePath(nodes, trackWidth), [nodes, trackWidth]);
  const wavePathSecondary = useMemo(
    () =>
      buildSmoothWavePath(
        nodes.map((n) => ({ x: n.x, y: n.y + 10 })),
        trackWidth
      ),
    [nodes, trackWidth]
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = el.scrollWidth;
  }, []);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Click-and-drag mouse scrolling ala Journey Log game (dengan proteksi agar drag tidak memicu klik modal)
  useEffect(() => {
    const handleMouseMove = (e) => {
      const drag = dragStateRef.current;
      const el = scrollRef.current;
      if (!drag.active || !el) return;
      const dx = e.pageX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        setIsDragging(true);
      }
      if (drag.moved) {
        e.preventDefault();
        el.scrollLeft = drag.startScrollLeft - dx * 1.15;
      }
    };

    const handleMouseUp = () => {
      const drag = dragStateRef.current;
      if (!drag.active) return;
      const wasMoved = drag.moved;
      drag.active = false;
      drag.moved = false;
      setIsDragging(false);

      if (wasMoved) {
        suppressClickRef.current = true;
        setTimeout(() => {
          suppressClickRef.current = false;
        }, 90);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('blur', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('blur', handleMouseUp);
    };
  }, []);

  const handleTrackMouseDown = (e) => {
    if (e.button !== 0 || !scrollRef.current) return;
    dragStateRef.current = {
      active: true,
      startX: e.pageX,
      startScrollLeft: scrollRef.current.scrollLeft,
      moved: false,
    };
  };

  const activeModalIndex = useMemo(
    () => (modalSeasonId ? chronologicalSeasons.findIndex((s) => s.id === modalSeasonId) : -1),
    [chronologicalSeasons, modalSeasonId]
  );
  const activeModalSeason =
    activeModalIndex >= 0 ? chronologicalSeasons[activeModalIndex] : null;

  const scrollToChapter = useCallback(
    (seasonId) => {
      const idx = chronologicalSeasons.findIndex((s) => s.id === seasonId);
      if (idx < 0 || !scrollRef.current) return;
      const targetX = PAD_X + idx * STEP_W + STEP_W / 2 - scrollRef.current.clientWidth / 2;
      scrollRef.current.scrollTo({ left: Math.max(0, targetX), behavior: 'smooth' });
    },
    [chronologicalSeasons]
  );

  const openSeasonModal = useCallback(
    (seasonId, fromTrack = false) => {
      if (fromTrack && suppressClickRef.current) return;
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      setModalSeasonId(seasonId);
      scrollToChapter(seasonId);
      requestAnimationFrame(() => {
        setIsModalVisible(true);
      });
    },
    [scrollToChapter]
  );

  const closeSeasonModal = useCallback(() => {
    setIsModalVisible(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setModalSeasonId(null);
      closeTimerRef.current = null;
    }, 300);
  }, []);

  const stepModalSeason = useCallback(
    (delta) => {
      if (activeModalIndex < 0) return;
      const nextIdx = activeModalIndex + delta;
      if (nextIdx < 0 || nextIdx >= chronologicalSeasons.length) return;
      const nextSeason = chronologicalSeasons[nextIdx];
      setModalSeasonId(nextSeason.id);
      scrollToChapter(nextSeason.id);
    },
    [activeModalIndex, chronologicalSeasons, scrollToChapter]
  );

  useEffect(() => {
    if (!activeModalSeason) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeSeasonModal();
      if (e.key === 'ArrowLeft') stepModalSeason(-1);
      if (e.key === 'ArrowRight') stepModalSeason(1);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeModalSeason, closeSeasonModal, stepModalSeason]);

  const scrollTrackBy = (delta) => {
    scrollRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  const modalPhotoCount = activeModalSeason?.galeriFilter
    ? GALERI_ITEMS.filter(
        (item) => item.season === activeModalSeason.galeriFilter && item.kategori !== 'Clip'
      ).length
    : 0;

  const modalHasKeuangan = activeModalSeason
    ? LAPORAN_KEUANGAN.some((k) => k.id === activeModalSeason.id)
    : false;

  const firstRoman = chronologicalSeasons[0]?.roman || '0';
  const lastRoman = chronologicalSeasons[chronologicalSeasons.length - 1]?.roman || 'VIII';

  return (
    <div className="relative flex min-h-[80vh] w-full flex-col justify-between py-6 sm:py-8">
      {/* ===================================================================== */}
      {/* FLOATING TOP BAR FULL-WIDTH ALA JOURNEY LOG                           */}
      {/* ===================================================================== */}
      <div className="flex w-full flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-12">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/35 bg-[#0c141a]/70 text-emerald-300 backdrop-blur-md">
            <GitBranch className="h-4 w-4" />
          </span>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl drop-shadow">
              Journey Log
            </h1>
            <p className="text-xs text-slate-300/85">
              Alur perjalanan Ruminity dari Season {firstRoman} hingga Season {lastRoman} (OTW)
            </p>
          </div>
        </div>

        {/* Kontrol Navigasi Angka Romawi (0, I–VIII) + Panah Geser */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-white/12 bg-[#0b1117]/72 p-1 backdrop-blur-md">
            {chronologicalSeasons.map((s) => {
              const isSelected = s.id === modalSeasonId && isModalVisible;
              const isOtw = s.status === 'otw';
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => openSeasonModal(s.id)}
                  title={`${s.label}: ${s.judul}`}
                  className={`rounded-lg px-2.5 py-1 font-roman text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/50'
                      : isOtw
                        ? 'text-amber-300/90 hover:bg-white/[0.08]'
                        : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {s.roman}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollTrackBy(-500)}
              className="ui-btn ui-btn-glass p-2 bg-[#0b1117]/70 backdrop-blur-md"
              aria-label="Geser perjalanan ke kiri"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrackBy(500)}
              className="ui-btn ui-btn-glass p-2 bg-[#0b1117]/70 backdrop-blur-md"
              aria-label="Geser perjalanan ke kanan"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* FULL-BLEED HORIZONTAL FLOWING WAVE STAGE                              */}
      {/* ===================================================================== */}
      <div className="relative my-auto w-full py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-8 sm:w-16 bg-gradient-to-r from-[#0a0f14]/80 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-8 sm:w-16 bg-gradient-to-l from-[#0a0f14]/80 to-transparent"
        />

        <div
          ref={scrollRef}
          onMouseDown={handleTrackMouseDown}
          className={`journey-scroll relative w-full overflow-x-auto pb-8 pt-4 select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          <div
            className="relative mx-auto"
            style={{
              width: `${trackWidth}px`,
              height: '500px',
            }}
          >
            {/* Flowing Luminous Ribbon SVG */}
            <svg
              width={trackWidth}
              height="220"
              viewBox={`0 0 ${trackWidth} 220`}
              className="pointer-events-none absolute top-0 left-0 z-0 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="journeyStreamCore" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity="0" />
                  <stop offset="7%" stopColor="#94a3b8" stopOpacity="0.55" />
                  <stop offset="30%" stopColor="#6ee7b7" stopOpacity="0.92" />
                  <stop offset="68%" stopColor="#e0f2fe" stopOpacity="0.96" />
                  <stop offset="88%" stopColor="#fde68a" stopOpacity="0.92" />
                  <stop offset="94%" stopColor="#a78bfa" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
                </linearGradient>

                <linearGradient id="journeyStreamGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0" />
                  <stop offset="8%" stopColor="#10b981" stopOpacity="0.22" />
                  <stop offset="48%" stopColor="#38bdf8" stopOpacity="0.3" />
                  <stop offset="84%" stopColor="#f59e0b" stopOpacity="0.26" />
                  <stop offset="93%" stopColor="#8b5cf6" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0" />
                </linearGradient>

                <filter id="streamBlur" x="-10%" y="-80%" width="120%" height="260%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>
              </defs>

              <path
                d={wavePath}
                fill="none"
                stroke="url(#journeyStreamGlow)"
                strokeWidth="26"
                filter="url(#streamBlur)"
              />
              <path
                d={wavePathSecondary}
                fill="none"
                stroke="url(#journeyStreamCore)"
                strokeWidth="1.2"
                strokeOpacity="0.34"
              />
              <path
                d={wavePath}
                fill="none"
                stroke="url(#journeyStreamCore)"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>

            {/* Node & Season Cards sepanjang garis gelombang */}
            {nodes.map(({ season, x, y }) => {
              const isSelected = season.id === modalSeasonId && isModalVisible;
              const isOtw = season.status === 'otw';
              const hasSponsor = Boolean(season.sponsor);

              return (
                <div
                  key={season.id}
                  className="absolute z-10 flex flex-col items-center"
                  style={{
                    left: `${x}px`,
                    top: `${y - 24}px`,
                    transform: 'translateX(-50%)',
                    width: '254px',
                  }}
                >
                  {/* Circular Emblem Node */}
                  <button
                    type="button"
                    onClick={() => openSeasonModal(season.id, true)}
                    aria-label={`Buka detail ${season.label}: ${season.judul}`}
                    className={`group relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                      isSelected
                        ? 'border-emerald-300 bg-[#0d1917]/95 shadow-[0_0_26px_rgba(52,211,153,0.6)] scale-110'
                        : isOtw
                          ? 'border-amber-300/65 bg-[#14171f]/90 hover:border-amber-200 hover:scale-105'
                          : 'border-white/40 bg-[#10171f]/90 hover:border-emerald-300/85 hover:scale-105'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-1.5 rounded-full border transition-opacity ${
                        isSelected
                          ? 'border-emerald-300/55 opacity-100'
                          : 'border-white/20 opacity-75 group-hover:opacity-100'
                      }`}
                    />
                    {isOtw ? (
                      <Lock className="h-4 w-4 text-amber-200" />
                    ) : hasSponsor ? (
                      <Sparkles className="h-4 w-4 text-amber-300" />
                    ) : (
                      <span className="text-[11px] tracking-[0.18em] text-white/95">✦✦✦</span>
                    )}
                  </button>

                  {/* Garis vertikal turun ke label */}
                  <div
                    aria-hidden="true"
                    className={`h-9 w-px ${
                      isSelected
                        ? 'bg-gradient-to-b from-emerald-300 to-emerald-300/30'
                        : 'bg-gradient-to-b from-white/60 to-white/15'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`mb-2 h-1.5 w-1.5 rounded-full ${
                      isSelected ? 'bg-emerald-300 shadow-[0_0_8px_#6ee7b7]' : 'bg-white/80'
                    }`}
                  />

                  {/* Season Card */}
                  <button
                    type="button"
                    onClick={() => openSeasonModal(season.id, true)}
                    className="group w-full text-center focus:outline-none cursor-pointer"
                  >
                    <p className="text-xs font-medium tracking-wide text-slate-200/90 drop-shadow">
                      {isOtw ? '???' : `${season.label} · ${season.tahun}`}
                    </p>
                    <p
                      className={`font-mono text-2xl font-bold tracking-tight drop-shadow transition-colors ${
                        isSelected
                          ? 'text-emerald-200'
                          : isOtw
                            ? 'text-amber-100/95'
                            : 'text-white group-hover:text-emerald-200'
                      }`}
                    >
                      {isOtw ? 'S8 / ??' : `S${String(season.nomor).padStart(2, '0')}`}
                    </p>

                    <div
                      className={`mt-2.5 overflow-hidden rounded-xl border transition-all duration-300 ${
                        isSelected
                          ? 'border-emerald-300/80 shadow-[0_16px_38px_rgba(16,185,129,0.3)] -translate-y-1'
                          : 'border-white/18 shadow-[0_12px_32px_rgba(0,0,0,0.52)] group-hover:border-emerald-300/60 group-hover:-translate-y-1'
                      }`}
                    >
                      <div className="relative aspect-[16/9.2] w-full overflow-hidden bg-[#0c1118]">
                        {isOtw ? (
                          <div className="relative z-0 flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161c24] via-[#10161e] to-[#0a0f14]">
                            <div className="flex h-11 w-11 rotate-45 items-center justify-center border border-amber-300/50 bg-amber-400/10 shadow-[0_0_24px_rgba(251,191,36,0.25)]">
                              <Lock className="h-4 w-4 -rotate-45 text-amber-200" />
                            </div>
                          </div>
                        ) : season.cover ? (
                          <>
                            <div className="absolute inset-0 z-0 overflow-hidden">
                              <img
                                src={assetUrl(season.cover)}
                                alt={`${season.label} ${season.judul}`}
                                loading="lazy"
                                draggable={false}
                                className="block h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover:scale-105"
                              />
                            </div>
                            <div className="pointer-events-none absolute -inset-px z-10 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                          </>
                        ) : (
                          <div className="relative z-0 flex h-full w-full flex-col items-center justify-center gap-1 bg-gradient-to-br from-[#1b1525] via-[#121621] to-[#0c1017] px-3">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-300/85">
                              {season.tipe}
                            </span>
                            <span className="text-xs text-slate-400">Arsip foto menyusul</span>
                          </div>
                        )}

                        {hasSponsor && (
                          <span className="pointer-events-none absolute top-2 left-2 z-20 inline-flex items-center gap-1 rounded bg-amber-500/90 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-slate-950">
                            ★ Sponsored
                          </span>
                        )}

                        {/* Stempel Angka Romawi */}
                        <div className="pointer-events-none absolute right-2 bottom-2 z-20 flex h-9 w-9 flex-col items-center justify-center rounded-[3px] border border-slate-300/80 bg-[#f8fafc]/95 text-[#0f172a] shadow-md">
                          <span className="font-roman text-sm font-bold leading-none">
                            {season.roman}
                          </span>
                          <span className="mt-0.5 font-mono text-[7px] font-bold uppercase tracking-wider text-slate-500">
                            MC
                          </span>
                        </div>
                      </div>

                      <div className="border-t border-white/10 bg-[#0a0f14]/92 px-3 py-2 text-center backdrop-blur-sm">
                        <p className="truncate text-xs font-semibold text-slate-100">
                          {season.judul}
                        </p>
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Petunjuk Ringkas di Bawah Stage */}
      <div className="w-full px-4 text-center sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0a1016]/65 px-4 py-1.5 font-mono text-[11px] text-slate-300 backdrop-blur-md">
          Klik &amp; geser pakai mouse untuk menelusuri alur · Klik kartu atau angka Romawi untuk
          detail lengkap
        </p>
      </div>

      {/* ===================================================================== */}
      {/* CINEMATIC FIXED-HEIGHT MODAL (DI-PORTAL KE document.body)             */}
      {/* ===================================================================== */}
      {activeModalSeason &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 sm:p-6 backdrop-blur-md transition-opacity duration-300 ${
              isModalVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeSeasonModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="season-modal-title"
          >
            <div
              className={`relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0f161f]/96 shadow-[0_28px_72px_rgba(0,0,0,0.75)] backdrop-blur-2xl transition-all duration-300 sm:h-[600px] sm:max-h-[85vh] ${
                isModalVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 1. BANNER HEADER (Fixed height ~220px-240px, full-bleed tanpa padding) */}
              <div className="relative h-[220px] sm:h-[240px] w-full shrink-0 overflow-hidden bg-[#0c121a]">
                {/* Gambar banner bertransisi fade saat ganti season */}
                <div
                  key={`banner-img-${activeModalSeason.id}`}
                  className="modal-content-fade absolute inset-0 z-0"
                >
                  {activeModalSeason.cover ? (
                    <img
                      src={assetUrl(activeModalSeason.cover)}
                      alt={`Banner ${activeModalSeason.label} ${activeModalSeason.judul}`}
                      className="block h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#18212d] via-[#101721] to-[#0a0f16]">
                      <div className="flex h-16 w-16 rotate-45 items-center justify-center border border-amber-300/40 bg-amber-400/10 shadow-[0_0_32px_rgba(251,191,36,0.2)]">
                        <Lock className="h-6 w-6 -rotate-45 text-amber-200/85" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Gradasi gelap tetap menempel di atas gambar (z-10, anti bergeser/kepotong!) */}
                <div className="pointer-events-none absolute -inset-px z-10 bg-gradient-to-t from-[#0f161f] via-[#0f161f]/65 to-black/25" />

                {/* Info Chapter, Tipe, Judul, Tanggal & Spek di bawah banner */}
                <div
                  key={`banner-meta-${activeModalSeason.id}`}
                  className="modal-content-fade absolute inset-x-0 bottom-0 z-20 p-5 sm:p-6 space-y-2"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-md border border-emerald-400/40 bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-200 backdrop-blur-sm">
                      CHAPTER {activeModalSeason.roman} · {activeModalSeason.label.toUpperCase()}
                    </span>

                    <span
                      className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-semibold backdrop-blur-sm ${getTipeBadgeClass(
                        activeModalSeason.tipe
                      )}`}
                    >
                      {activeModalSeason.tipe}
                    </span>

                    {activeModalSeason.status === 'otw' && (
                      <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-200 backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-amber-300 animate-pulse" />
                        Coming Soon
                      </span>
                    )}

                    {activeModalSeason.sponsor && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-amber-400/45 bg-amber-500/20 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-200 backdrop-blur-sm">
                        <Award className="h-3 w-3" />
                        Sponsored
                      </span>
                    )}
                  </div>

                  <h2
                    id="season-modal-title"
                    className="text-2xl font-extrabold tracking-tight text-white drop-shadow sm:text-3xl"
                  >
                    {activeModalSeason.judul}
                  </h2>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-emerald-300" />
                      {activeModalSeason.periode}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Cpu className="h-3.5 w-3.5 text-purple-300" />
                      {activeModalSeason.software} · {activeModalSeason.spek}
                    </span>
                  </div>
                </div>

                {/* Tombol Navigasi Floating di Pojok Kanan Atas Banner (Posisi Selalu Tetap!) */}
                <div className="absolute top-3.5 right-3.5 z-30 flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/55 p-1 backdrop-blur-md">
                  <button
                    type="button"
                    disabled={activeModalIndex <= 0}
                    onClick={() => stepModalSeason(-1)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Season sebelumnya"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Prev</span>
                  </button>
                  <div className="h-4 w-px bg-white/15" />
                  <button
                    type="button"
                    disabled={activeModalIndex >= chronologicalSeasons.length - 1}
                    onClick={() => stepModalSeason(1)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:bg-white/15 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
                    aria-label="Season berikutnya"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <div className="h-4 w-px bg-white/15" />
                  <button
                    type="button"
                    onClick={closeSeasonModal}
                    className="inline-flex items-center justify-center rounded-lg p-1.5 text-slate-200 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
                    aria-label="Tutup modal detail season"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* 2. BODY KONTEN (Flex-1, scrollable hanya di area tengah) */}
              <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
                <div key={`body-${activeModalSeason.id}`} className="modal-content-fade space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300/90">
                      Catatan &amp; Lore
                    </p>
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-[15px]">
                      {activeModalSeason.lore}
                    </p>
                  </div>

                  {activeModalSeason.highlights?.length > 0 && (
                    <div className="space-y-2">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Highlight Season
                      </p>
                      <ul className="space-y-2 text-sm text-slate-300">
                        {activeModalSeason.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 rounded-lg border border-white/8 bg-white/[0.03] px-3.5 py-2.5"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeModalSeason.sponsor && (
                    <div className="glass-inset border-amber-400/30 p-4">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        {activeModalSeason.sponsor.banner && (
                          <img
                            src={assetUrl(activeModalSeason.sponsor.banner)}
                            alt={`Kolaborasi ${activeModalSeason.sponsor.nama}`}
                            className="h-24 w-full sm:w-44 shrink-0 rounded-lg border border-amber-400/25 object-cover"
                          />
                        )}
                        <div className="space-y-1">
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                            ★ {activeModalSeason.sponsor.keterangan}
                          </p>
                          <p className="text-base font-bold text-white">
                            {activeModalSeason.sponsor.nama}
                          </p>
                          <p className="text-sm leading-relaxed text-slate-300">
                            Terima kasih untuk {activeModalSeason.sponsor.nama} yang sudah menjadi
                            sponsor pertama sepanjang perjalanan Ruminity!
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 3. FOOTER (Fixed di bawah modal, selalu rapi & konsisten) */}
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0b1017]/90 px-5 py-3.5 sm:px-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  {modalPhotoCount > 0 ? (
                    <button
                      type="button"
                      onClick={() => {
                        const filter = activeModalSeason.galeriFilter;
                        setModalSeasonId(null);
                        setIsModalVisible(false);
                        onNavigate('galeri', { kategori: 'Semua', season: filter });
                      }}
                      className="ui-btn ui-btn-emerald px-4 py-2 text-xs"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>
                        Lihat {modalPhotoCount} Foto {activeModalSeason.label}
                      </span>
                    </button>
                  ) : (
                    <span className="font-mono text-xs text-slate-500">
                      {activeModalSeason.status === 'otw'
                        ? 'Arsip akan tersedia saat season dimulai'
                        : 'Belum ada arsip foto di galeri'}
                    </span>
                  )}

                  {modalHasKeuangan && (
                    <button
                      type="button"
                      onClick={() => {
                        const seasonId = activeModalSeason.id;
                        setModalSeasonId(null);
                        setIsModalVisible(false);
                        onNavigate('keuangan', { seasonId });
                      }}
                      className="ui-btn ui-btn-glass px-4 py-2 text-xs"
                    >
                      <Receipt className="h-3.5 w-3.5 text-amber-300" />
                      <span>Laporan Keuangan</span>
                    </button>
                  )}
                </div>

                <span className="font-mono text-xs text-slate-500">
                  {String(activeModalIndex + 1).padStart(2, '0')} /{' '}
                  {String(chronologicalSeasons.length).padStart(2, '0')}
                </span>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
