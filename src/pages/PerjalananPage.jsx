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

  // State modal, chapter aktif di tengah viewport, & hover preview pada floating dock
  const [modalSeasonId, setModalSeasonId] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [centerSeasonId, setCenterSeasonId] = useState(
    () => chronologicalSeasons[chronologicalSeasons.length - 1]?.id || ''
  );
  const [navTargetId, setNavTargetId] = useState(null);
  const [dockHoveredSeason, setDockHoveredSeason] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const closeTimerRef = useRef(null);
  const arrivalRafRef = useRef(null);
  const arrivalOpenTimerRef = useRef(null);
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

  // Partikel bintang halus di sekitar aliran gelombang (posisi deterministik agar 0 re-render)
  const ambientStars = useMemo(() => {
    const stars = [];
    nodes.forEach((n, idx) => {
      stars.push(
        {
          id: `st-a-${idx}`,
          cx: n.x - 120,
          cy: n.y - 26 + ((idx * 17) % 24),
          r: idx % 2 === 0 ? 2.1 : 1.5,
          delay: `${(idx * 0.7) % 4}s`,
          duration: `${5 + (idx % 3)}s`,
          color: idx === nodes.length - 1 ? '#fde68a' : '#a7f3d0',
        },
        {
          id: `st-b-${idx}`,
          cx: n.x + 110,
          cy: n.y + 22 - ((idx * 13) % 26),
          r: idx % 3 === 0 ? 2.4 : 1.4,
          delay: `${(idx * 1.1 + 1.2) % 4.5}s`,
          duration: `${6 + (idx % 3)}s`,
          color: idx >= nodes.length - 2 ? '#fcd34d' : '#bae6fd',
        }
      );
    });
    return stars;
  }, [nodes]);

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

  // Batalkan navigasi scroll-lalu-buka yang sedang berjalan
  const cancelPendingArrival = useCallback(() => {
    if (arrivalRafRef.current) {
      cancelAnimationFrame(arrivalRafRef.current);
      arrivalRafRef.current = null;
    }
    if (arrivalOpenTimerRef.current) {
      clearTimeout(arrivalOpenTimerRef.current);
      arrivalOpenTimerRef.current = null;
    }
    setNavTargetId(null);
  }, []);

  // Deteksi chapter yang paling dekat dengan pusat horizontal layar saat scroll/drag
  const updateCenterSeason = useCallback(() => {
    const el = scrollRef.current;
    if (!el || !nodes.length) return;
    const viewportCenter = el.scrollLeft + el.clientWidth / 2;
    let closest = nodes[0];
    let minDist = Infinity;
    for (const n of nodes) {
      const dist = Math.abs(n.x - viewportCenter);
      if (dist < minDist) {
        minDist = dist;
        closest = n;
      }
    }
    setCenterSeasonId(closest.season.id);
  }, [nodes]);

  // Saat halaman pertama kali dibuka, tampilkan sisi kanan (season terbaru + Season 8 OTW)
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollLeft = el.scrollWidth;
    updateCenterSeason();
  }, [updateCenterSeason]);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
      cancelPendingArrival();
    };
  }, [cancelPendingArrival]);

  // Click-and-drag mouse scrolling ala Journey Log game
  useEffect(() => {
    const handleMouseMove = (e) => {
      const drag = dragStateRef.current;
      const el = scrollRef.current;
      if (!drag.active || !el) return;
      const dx = e.pageX - drag.startX;
      if (!drag.moved && Math.abs(dx) > 6) {
        drag.moved = true;
        setIsDragging(true);
        cancelPendingArrival();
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
  }, [cancelPendingArrival]);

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

  const getTargetScrollLeft = useCallback(
    (seasonId) => {
      const idx = chronologicalSeasons.findIndex((s) => s.id === seasonId);
      const el = scrollRef.current;
      if (idx < 0 || !el) return 0;
      const raw = PAD_X + idx * STEP_W + STEP_W / 2 - el.clientWidth / 2;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      return Math.min(maxScroll, Math.max(0, raw));
    },
    [chronologicalSeasons]
  );

  const scrollToChapter = useCallback(
    (seasonId) => {
      const el = scrollRef.current;
      if (!el) return;
      const targetX = getTargetScrollLeft(seasonId);
      el.scrollTo({ left: targetX, behavior: 'smooth' });
    },
    [getTargetScrollLeft]
  );

  const revealModalImmediate = useCallback((seasonId) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setNavTargetId(null);
    setModalSeasonId(seasonId);
    requestAnimationFrame(() => {
      setIsModalVisible(true);
    });
  }, []);

  // Klik langsung di kartu/node: center & buka modal
  const openSeasonModal = useCallback(
    (seasonId, fromTrack = false) => {
      if (fromTrack && suppressClickRef.current) return;
      cancelPendingArrival();
      scrollToChapter(seasonId);
      revealModalImmediate(seasonId);
    },
    [cancelPendingArrival, scrollToChapter, revealModalImmediate]
  );

  // Klik dari Floating Dock Bawah: geser dulu sampai chapter tiba di tengah, BARU buka modal!
  const handleDockSelectChapter = useCallback(
    (seasonId) => {
      cancelPendingArrival();
      const el = scrollRef.current;
      if (!el) {
        revealModalImmediate(seasonId);
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const targetX = getTargetScrollLeft(seasonId);
      const distance = Math.abs(targetX - el.scrollLeft);

      setNavTargetId(seasonId);
      setCenterSeasonId(seasonId);

      // Jika sudah dekat atau prefers-reduced-motion aktif, beri jeda singkat lalu buka
      if (prefersReduced || distance < 14) {
        el.scrollTo({ left: targetX, behavior: prefersReduced ? 'auto' : 'smooth' });
        arrivalOpenTimerRef.current = setTimeout(() => {
          revealModalImmediate(seasonId);
        }, prefersReduced ? 40 : 200);
        return;
      }

      // Mulai smooth scroll dan pantau sampai posisi scroll benar-benar tiba di chapter tujuan
      el.scrollTo({ left: targetX, behavior: 'smooth' });

      const startTime = performance.now();
      let lastPos = el.scrollLeft;
      let stableFrames = 0;

      const watchArrival = (now) => {
        const current = el.scrollLeft;
        const remaining = Math.abs(current - targetX);
        const elapsed = now - startTime;

        if (Math.abs(current - lastPos) < 0.6 && elapsed > 120) {
          stableFrames += 1;
        } else {
          stableFrames = 0;
        }
        lastPos = current;

        if (remaining <= 4 || stableFrames >= 4 || elapsed >= 950) {
          arrivalRafRef.current = null;
          // Jeda sinematik singkat saat kartu sudah tiba & menyala di tengah sebelum modal muncul
          arrivalOpenTimerRef.current = setTimeout(() => {
            revealModalImmediate(seasonId);
          }, 190);
          return;
        }

        arrivalRafRef.current = requestAnimationFrame(watchArrival);
      };

      arrivalRafRef.current = requestAnimationFrame(watchArrival);
    },
    [cancelPendingArrival, getTargetScrollLeft, revealModalImmediate]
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
    cancelPendingArrival();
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
  const completedCount = chronologicalSeasons.filter((s) => s.status === 'selesai').length;
  const highlightedSeasonId =
    (isModalVisible && modalSeasonId) || navTargetId || centerSeasonId;

  return (
    <div className="relative flex min-h-[80vh] w-full flex-col justify-between py-6 sm:py-8">
      {/* ===================================================================== */}
      {/* FLOATING TOP BAR MINIMAL (JUDUL + RINGKASAN ARSIP)                    */}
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

        {/* Badge progres ringkas ala chapter log */}
        <div className="hidden sm:inline-flex items-center gap-2.5 rounded-xl border border-white/12 bg-[#0b1117]/68 px-3.5 py-2 font-mono text-xs text-slate-300 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
          <span>
            <strong className="text-white">{completedCount}</strong> Chapter Tercatat
          </span>
          <span className="text-slate-600">·</span>
          <span className="text-amber-300">1 OTW</span>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* FULL-BLEED HORIZONTAL FLOWING WAVE STAGE                              */}
      {/* ===================================================================== */}
      <div className="relative my-auto w-full py-2">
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
          onScroll={updateCenterSeason}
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
            {/* Flowing Luminous Ribbon SVG + Arus Energi Berkelanjutan + Partikel Bintang */}
            <svg
              width={trackWidth}
              height="240"
              viewBox={`0 0 ${trackWidth} 240`}
              className="pointer-events-none absolute top-0 left-0 z-0 overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="journeyStreamCore" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#94a3b8" stopOpacity="0" />
                  <stop offset="7%" stopColor="#94a3b8" stopOpacity="0.52" />
                  <stop offset="30%" stopColor="#6ee7b7" stopOpacity="0.88" />
                  <stop offset="68%" stopColor="#e0f2fe" stopOpacity="0.92" />
                  <stop offset="88%" stopColor="#fde68a" stopOpacity="0.88" />
                  <stop offset="94%" stopColor="#a78bfa" stopOpacity="0.45" />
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

                <linearGradient id="journeyEnergyPulse" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6ee7b7" stopOpacity="0" />
                  <stop offset="10%" stopColor="#a7f3d0" stopOpacity="0.95" />
                  <stop offset="55%" stopColor="#ffffff" stopOpacity="1" />
                  <stop offset="88%" stopColor="#fde68a" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
                </linearGradient>

                <filter id="streamBlur" x="-10%" y="-80%" width="120%" height="260%">
                  <feGaussianBlur stdDeviation="9" />
                </filter>

                <filter id="energyGlow" x="-5%" y="-60%" width="110%" height="220%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Partikel stardust halus yang mengambang di sepanjang pita */}
              {ambientStars.map((st) => (
                <circle
                  key={st.id}
                  cx={st.cx}
                  cy={st.cy}
                  r={st.r}
                  fill={st.color}
                  className="journey-star-float"
                  style={{
                    animationDelay: st.delay,
                    animationDuration: st.duration,
                  }}
                />
              ))}

              {/* Aura lebar lembut */}
              <path
                d={wavePath}
                fill="none"
                stroke="url(#journeyStreamGlow)"
                strokeWidth="26"
                filter="url(#streamBlur)"
              />
              {/* Garis bayangan sekunder */}
              <path
                d={wavePathSecondary}
                fill="none"
                stroke="url(#journeyStreamCore)"
                strokeWidth="1.2"
                strokeOpacity="0.32"
              />
              {/* Pita inti */}
              <path
                d={wavePath}
                fill="none"
                stroke="url(#journeyStreamCore)"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              {/* Lapisan arus cahaya mengalir kontinu (stroke-dashoffset) */}
              <path
                d={wavePath}
                fill="none"
                stroke="url(#journeyEnergyPulse)"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="110 260"
                filter="url(#energyGlow)"
                className="journey-energy-flow"
              />
              {/* Benang cahaya tipis sekunder untuk ritme organik */}
              <path
                d={wavePathSecondary}
                fill="none"
                stroke="url(#journeyEnergyPulse)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeDasharray="36 210"
                strokeOpacity="0.7"
                className="journey-energy-shimmer"
              />
            </svg>

            {/* Node & Season Cards sepanjang garis gelombang (group/chapter menghubungkan hover card -> node!) */}
            {nodes.map(({ season, x, y }) => {
              const isHighlighted = season.id === highlightedSeasonId;
              const isArriving = season.id === navTargetId;
              const isOtw = season.status === 'otw';
              const hasSponsor = Boolean(season.sponsor);

              return (
                <div
                  key={season.id}
                  className="group/chapter absolute z-10 flex flex-col items-center"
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
                    className={`relative flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 cursor-pointer ${
                      isOtw
                        ? 'journey-gold-breathe bg-[#16171f]/95 group-hover/chapter:scale-110'
                        : isHighlighted
                          ? 'border-emerald-300 bg-[#0d1917]/95 shadow-[0_0_26px_rgba(52,211,153,0.6)] scale-110'
                          : hasSponsor
                            ? 'border-amber-300/60 bg-[#141720]/90 group-hover/chapter:border-amber-300 group-hover/chapter:shadow-[0_0_24px_rgba(251,191,36,0.5)] group-hover/chapter:scale-110'
                            : 'border-white/40 bg-[#10171f]/90 group-hover/chapter:border-emerald-300/90 group-hover/chapter:shadow-[0_0_24px_rgba(52,211,153,0.48)] group-hover/chapter:scale-110'
                    }`}
                  >
                    {/* Ring luar ornamen berputar pelan saat di-hover / aktif */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute -inset-2 rounded-full border border-dashed transition-all duration-500 ${
                        isOtw
                          ? 'border-amber-300/65 opacity-95 journey-ring-spin'
                          : isHighlighted || isArriving
                            ? 'border-emerald-300/70 opacity-100 journey-ring-spin'
                            : 'border-white/25 opacity-60 group-hover/chapter:border-emerald-300/75 group-hover/chapter:opacity-100 journey-ring-hover-spin'
                      }`}
                    />
                    {isOtw ? (
                      <Lock className="h-4 w-4 text-amber-200 transition-transform duration-300 group-hover/chapter:scale-110" />
                    ) : hasSponsor ? (
                      <Sparkles className="h-4 w-4 text-amber-300 transition-transform duration-300 group-hover/chapter:scale-110" />
                    ) : (
                      <span className="text-[11px] tracking-[0.18em] text-white/95 transition-colors duration-300 group-hover/chapter:text-emerald-200">
                        ✦✦✦
                      </span>
                    )}
                  </button>

                  {/* Garis vertikal turun ke label — ikut menyala saat chapter di-hover */}
                  <div
                    aria-hidden="true"
                    className={`h-9 w-px transition-all duration-500 ${
                      isOtw
                        ? 'bg-gradient-to-b from-amber-300/90 to-amber-300/20'
                        : isHighlighted
                          ? 'bg-gradient-to-b from-emerald-300 to-emerald-300/30 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                          : 'bg-gradient-to-b from-white/55 to-white/15 group-hover/chapter:from-emerald-300 group-hover/chapter:to-emerald-300/30'
                    }`}
                  />
                  <span
                    aria-hidden="true"
                    className={`mb-2 h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                      isOtw
                        ? 'bg-amber-300 shadow-[0_0_10px_#fcd34d]'
                        : isHighlighted
                          ? 'bg-emerald-300 shadow-[0_0_10px_#6ee7b7] scale-125'
                          : 'bg-white/80 group-hover/chapter:bg-emerald-300 group-hover/chapter:shadow-[0_0_8px_#6ee7b7]'
                    }`}
                  />

                  {/* Season Card */}
                  <button
                    type="button"
                    onClick={() => openSeasonModal(season.id, true)}
                    className="relative w-full text-center focus:outline-none cursor-pointer"
                  >
                    {/* Watermark Angka Romawi samar ala crest chapter WuWa */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2 select-none font-roman text-7xl font-bold text-white/[0.045] transition-colors duration-500 group-hover/chapter:text-emerald-300/[0.08]"
                    >
                      {season.roman}
                    </span>

                    <p className="relative text-xs font-medium tracking-wide text-slate-200/90 drop-shadow">
                      {isOtw ? '???' : `${season.label} · ${season.tahun}`}
                    </p>
                    <p
                      className={`relative font-mono text-2xl font-bold tracking-tight drop-shadow transition-colors duration-300 ${
                        isOtw
                          ? 'text-amber-200'
                          : isHighlighted
                            ? 'text-emerald-200'
                            : 'text-white group-hover/chapter:text-emerald-200'
                      }`}
                    >
                      {isOtw ? 'S8 / ??' : `S${String(season.nomor).padStart(2, '0')}`}
                    </p>

                    <div
                      className={`mt-2.5 overflow-hidden rounded-xl border transition-all duration-300 will-change-transform ${
                        isArriving
                          ? 'border-emerald-300 shadow-[0_18px_44px_rgba(52,211,153,0.42)] -translate-y-1.5'
                          : isOtw
                            ? 'border-amber-300/35 shadow-[0_12px_32px_rgba(0,0,0,0.52)] group-hover/chapter:border-amber-300/80 group-hover/chapter:shadow-[0_18px_42px_rgba(251,191,36,0.28)] group-hover/chapter:-translate-y-1.5'
                            : isHighlighted
                              ? 'border-emerald-300/80 shadow-[0_16px_38px_rgba(16,185,129,0.3)] -translate-y-1 group-hover/chapter:-translate-y-1.5'
                              : 'border-white/18 shadow-[0_12px_32px_rgba(0,0,0,0.52)] group-hover/chapter:border-emerald-300/70 group-hover/chapter:shadow-[0_18px_42px_rgba(16,185,129,0.24)] group-hover/chapter:-translate-y-1.5'
                      }`}
                    >
                      <div className="relative aspect-[16/9.2] w-full overflow-hidden bg-[#0c1118]">
                        {isOtw ? (
                          <div className="relative z-0 flex h-full w-full items-center justify-center bg-gradient-to-br from-[#161c24] via-[#10161e] to-[#0a0f14]">
                            <div className="journey-gold-breathe flex h-11 w-11 rotate-45 items-center justify-center border border-amber-300/55 bg-amber-400/10 transition-transform duration-500 group-hover/chapter:scale-110">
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
                                className="block h-full w-full object-cover transition-transform duration-500 will-change-transform group-hover/chapter:scale-105"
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
                        <div className="pointer-events-none absolute right-2 bottom-2 z-20 flex h-9 w-9 flex-col items-center justify-center rounded-[3px] border border-slate-300/80 bg-[#f8fafc]/95 text-[#0f172a] shadow-md transition-transform duration-300 group-hover/chapter:scale-105">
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

      {/* ===================================================================== */}
      {/* FLOATING DOCK NAVIGASI TENGAH BAWAH + HOVER PREVIEW LABEL             */}
      {/* ===================================================================== */}
      <div className="flex w-full flex-col items-center gap-2 px-4 pt-2 sm:px-6">
        {/* Mini label melayang halus saat hover tombol Romawi di dock */}
        <div className="h-5 flex items-center justify-center">
          {dockHoveredSeason && (
            <span className="modal-content-fade rounded-full border border-white/12 bg-[#0b1117]/80 px-3 py-0.5 font-mono text-[11px] text-slate-200 backdrop-blur-md">
              <strong className="text-emerald-300">{dockHoveredSeason.label}</strong> ·{' '}
              {dockHoveredSeason.judul}
            </span>
          )}
        </div>

        <div
          role="navigation"
          aria-label="Navigasi Chapter Journey Log"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-2xl border border-white/14 bg-[#0b1117]/82 px-2.5 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.48)] backdrop-blur-xl"
        >
          <button
            type="button"
            onClick={() => scrollTrackBy(-500)}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-200 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.1] hover:text-white cursor-pointer"
            aria-label="Geser perjalanan ke kiri"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="h-5 w-px bg-white/12 mx-0.5 hidden sm:block" />

          <div className="flex flex-wrap items-center justify-center gap-1">
            {chronologicalSeasons.map((s) => {
              const isActive = s.id === highlightedSeasonId;
              const isOtw = s.status === 'otw';
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleDockSelectChapter(s.id)}
                  onMouseEnter={() => setDockHoveredSeason(s)}
                  onMouseLeave={() => setDockHoveredSeason(null)}
                  title={`${s.label}: ${s.judul}`}
                  className={`rounded-lg px-2.5 py-1.5 font-roman text-xs font-bold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? isOtw
                        ? 'bg-amber-500/22 text-amber-200 border border-amber-400/55 shadow-[0_0_14px_rgba(251,191,36,0.28)]'
                        : 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/55 shadow-[0_0_14px_rgba(52,211,153,0.28)]'
                      : isOtw
                        ? 'text-amber-300/85 border border-transparent hover:bg-white/[0.08] hover:text-amber-200'
                        : 'text-slate-300 border border-transparent hover:bg-white/[0.08] hover:text-white'
                  }`}
                >
                  {s.roman}
                </button>
              );
            })}
          </div>

          <div className="h-5 w-px bg-white/12 mx-0.5 hidden sm:block" />

          <button
            type="button"
            onClick={() => scrollTrackBy(500)}
            className="inline-flex items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] p-2 text-slate-200 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.1] hover:text-white cursor-pointer"
            aria-label="Geser perjalanan ke kanan"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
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
                      <div className="journey-gold-breathe flex h-16 w-16 rotate-45 items-center justify-center border border-amber-300/50 bg-amber-400/10">
                        <Lock className="h-6 w-6 -rotate-45 text-amber-200/90" />
                      </div>
                    </div>
                  )}
                </div>

                {/* Gradasi gelap menempel kokoh di z-10 */}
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

                {/* Tombol Navigasi Floating di Pojok Kanan Atas Banner */}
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

              {/* 3. FOOTER (Fixed di bawah modal) */}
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
