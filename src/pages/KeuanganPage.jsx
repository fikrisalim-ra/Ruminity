import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  Info,
  Receipt,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { INFO_SISTEM_DANA, LAPORAN_KEUANGAN } from '../data/keuangan';
import { assetUrl, formatRupiah, hitungKeuangan } from '../utils/helpers';
import { lockBodyScroll, unlockBodyScroll } from '../utils/scrollLock';

function getStatusBadge(status, label) {
  switch (status) {
    case 'lunas':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-200">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {label}
        </span>
      );
    case 'arsip_invoice':
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/35 bg-sky-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-200">
          <FileText className="h-3.5 w-3.5" />
          {label}
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold text-amber-200">
          <Clock className="h-3.5 w-3.5" />
          {label}
        </span>
      );
  }
}

export default function KeuanganPage({ initialSeasonId, onNavigate }) {
  const [openSeasonId, setOpenSeasonId] = useState(
    initialSeasonId || LAPORAN_KEUANGAN[0]?.id || ''
  );
  const [buktiModal, setBuktiModal] = useState(null);
  const [isBuktiVisible, setIsBuktiVisible] = useState(false);
  const buktiCloseTimerRef = useRef(null);
  const buktiRaf1Ref = useRef(null);
  const buktiRaf2Ref = useRef(null);

  useEffect(() => {
    setOpenSeasonId(initialSeasonId || LAPORAN_KEUANGAN[0]?.id || '');
  }, [initialSeasonId]);

  useEffect(() => {
    return () => {
      if (buktiCloseTimerRef.current) clearTimeout(buktiCloseTimerRef.current);
      if (buktiRaf1Ref.current) cancelAnimationFrame(buktiRaf1Ref.current);
      if (buktiRaf2Ref.current) cancelAnimationFrame(buktiRaf2Ref.current);
    };
  }, []);

  const openBuktiModal = useCallback((data) => {
    if (buktiCloseTimerRef.current) {
      clearTimeout(buktiCloseTimerRef.current);
      buktiCloseTimerRef.current = null;
    }
    if (buktiRaf1Ref.current) cancelAnimationFrame(buktiRaf1Ref.current);
    if (buktiRaf2Ref.current) cancelAnimationFrame(buktiRaf2Ref.current);
    setBuktiModal(data);
    setIsBuktiVisible(false);
    buktiRaf1Ref.current = requestAnimationFrame(() => {
      buktiRaf2Ref.current = requestAnimationFrame(() => {
        setIsBuktiVisible(true);
      });
    });
  }, []);

  const closeBuktiModal = useCallback(() => {
    setIsBuktiVisible(false);
    if (buktiCloseTimerRef.current) clearTimeout(buktiCloseTimerRef.current);
    buktiCloseTimerRef.current = setTimeout(() => {
      setBuktiModal(null);
      buktiCloseTimerRef.current = null;
    }, 300);
  }, []);

  useEffect(() => {
    if (!buktiModal) return undefined;
    lockBodyScroll();
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeBuktiModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unlockBodyScroll();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [buktiModal, closeBuktiModal]);

  const allTimeSummary = useMemo(() => {
    const totalBiaya = LAPORAN_KEUANGAN.reduce((sum, item) => sum + (Number(item.hargaPaket) || 0), 0);
    const totalInvoices = LAPORAN_KEUANGAN.reduce(
      (sum, item) => sum + (Array.isArray(item.invoices) ? item.invoices.length : 0),
      0
    );
    return {
      totalSeasons: LAPORAN_KEUANGAN.length,
      totalBiaya,
      totalInvoices,
    };
  }, []);

  const toggleSeason = (id) => {
    setOpenSeasonId((prev) => (prev === id ? '' : id));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header Keuangan */}
      <section className="glass-card p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Transparansi Hosting Server
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Laporan Keuangan
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Catatan biaya sewa server Minecraft Ruminity per season, invoice hosting resmi,
              rekap patungan dan donasi
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 shrink-0">
            <div className="glass-inset px-3 py-2.5 text-center">
              <p className="font-mono text-base sm:text-lg font-bold text-emerald-300">
                {allTimeSummary.totalSeasons}
              </p>
              <p className="text-[11px] text-slate-400">Season</p>
            </div>
            <div className="glass-inset px-3 py-2.5 text-center">
              <p className="font-mono text-base sm:text-lg font-bold text-amber-200">
                {allTimeSummary.totalInvoices}
              </p>
              <p className="text-[11px] text-slate-400">Invoice PDF</p>
            </div>
            <div className="glass-inset px-3 py-2.5 text-center">
              <p className="font-mono text-xs sm:text-sm font-bold text-white leading-7">
                {formatRupiah(allTimeSummary.totalBiaya)}
              </p>
              <p className="text-[11px] text-slate-400">Total Hosting</p>
            </div>
          </div>
        </div>
      </section>

      {/* Info Sistem Dana + Privasi */}
      <section className="space-y-4">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass-card p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-emerald-300" />
                <h2 className="text-base font-bold text-white">{INFO_SISTEM_DANA.patungan.judul}</h2>
              </div>
              <span className="rounded-md border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-200">
                {INFO_SISTEM_DANA.patungan.nominalStandar}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {INFO_SISTEM_DANA.patungan.deskripsi}
            </p>
          </div>

          <div className="glass-card p-5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Wallet className="h-4 w-4 text-purple-300" />
                <h2 className="text-base font-bold text-white">{INFO_SISTEM_DANA.donasi.judul}</h2>
              </div>
              <span className="rounded-md border border-purple-400/35 bg-purple-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-purple-200">
                {INFO_SISTEM_DANA.donasi.nominalStandar}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              {INFO_SISTEM_DANA.donasi.deskripsi}
            </p>
          </div>
        </div>

        <div className="glass-card border-emerald-400/30 bg-emerald-950/35 p-4 flex items-start gap-3">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-300 mt-0.5" />
          <div className="space-y-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
              Info Pembayaran, Privasi &amp; Koreksi Data
            </p>
            <p className="text-sm text-slate-200">{INFO_SISTEM_DANA.privasiNotice}</p>
            <p className="text-xs leading-relaxed text-slate-300/90">
              Nemu nominal yang keliru, nama belum masuk, atau info yang salah? Kamu bisa langsung
              sampaikan ke admin biar segera kita perbaiki.{' '}
              {onNavigate && (
                <button
                  type="button"
                  onClick={() => onNavigate('admin')}
                  className="font-semibold text-emerald-300 underline underline-offset-2 hover:text-emerald-200 transition-colors cursor-pointer"
                >
                  Lihat Kontak Admin
                </button>
              )}
            </p>
          </div>
        </div>
      </section>

      {/* Accordion per Season */}
      <section className="space-y-3" aria-label="Laporan keuangan per season">
        {LAPORAN_KEUANGAN.map((laporan) => {
          const calc = hitungKeuangan(laporan);
          const isOpen = openSeasonId === laporan.id;

          return (
            <div
              key={laporan.id}
              className={`glass-card overflow-hidden transition-colors ${isOpen ? 'border-emerald-400/40' : 'hover:border-white/20'
                }`}
            >
              <button
                type="button"
                onClick={() => toggleSeason(laporan.id)}
                aria-expanded={isOpen}
                className="flex w-full flex-col gap-3 p-4 sm:p-5 text-left transition-colors hover:bg-white/[0.025] cursor-pointer sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-200">
                      {laporan.season}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-white truncate">
                      {laporan.tema}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-slate-400">
                    {laporan.provider} · {laporan.namaPaket} · {laporan.periode}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <div className="text-left sm:text-right">
                    <p className="font-mono text-sm sm:text-base font-bold text-white">
                      {formatRupiah(calc.target)}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400">
                      {laporan.tanpaCatatanPatungan
                        ? `${laporan.invoices.length} Invoice`
                        : `${calc.jumlahDonatur} donatur · ${calc.persentase}%`}
                    </p>
                  </div>

                  {getStatusBadge(calc.status, calc.statusLabel)}

                  <ChevronDown
                    className={`h-5 w-5 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-emerald-300' : ''
                      }`}
                  />
                </div>
              </button>

              <div className={`accordion-panel ${isOpen ? 'is-open' : ''}`} aria-hidden={!isOpen}>
                <div className="accordion-inner">
                  <div className="border-t border-white/10 bg-black/25 p-4 sm:p-6 space-y-5">
                  {/* Info Paket & Tombol Invoice PDF */}
                  <div className="glass-inset flex flex-col gap-4 p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="space-y-1">
                      <p className="font-mono text-xs font-bold text-emerald-300">
                        {laporan.provider} — {laporan.namaPaket}
                      </p>
                      <p className="font-mono text-xs text-slate-400">
                        Software: <span className="text-slate-200">{laporan.software}</span> ·
                        Faktur: <span className="text-slate-200">{laporan.tanggalFaktur}</span> ·
                        Periode: <span className="text-slate-200">{laporan.periode}</span>
                      </p>
                      {laporan.catatanDiskon && (
                        <div className="flex flex-wrap items-center gap-2 pt-0.5">
                          <p className="font-mono text-xs text-amber-200">
                            {laporan.catatanDiskon}
                          </p>
                          {laporan.buktiDiskon && (
                            <button
                              type="button"
                              onClick={() =>
                                openBuktiModal({
                                  nama: 'Promo Diskon Skyes Hosting',
                                  nominal: 15000,
                                  bukti: laporan.buktiDiskon,
                                  season: `${laporan.season} · Bukti Promo 10%`,
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-md border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-amber-200 hover:bg-amber-500/25 transition-colors cursor-pointer"
                            >
                              <Receipt className="h-3 w-3" />
                              Lihat SS Promo
                            </button>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {laporan.invoices?.map((inv) => (
                        <a
                          key={inv.file}
                          href={assetUrl(inv.file)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ui-btn ui-btn-emerald px-3.5 py-2 text-xs"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>{inv.label}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Auto-calculate & Progress */}
                  {!laporan.tanpaCatatanPatungan ? (
                    <>
                      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                        <div className="glass-inset p-3.5">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400">
                            Target Biaya
                          </p>
                          <p className="mt-1 font-mono text-base sm:text-lg font-bold text-white">
                            {formatRupiah(calc.target)}
                          </p>
                        </div>

                        <div className="glass-inset p-3.5">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400">
                            Total Terkumpul
                          </p>
                          <p className="mt-1 font-mono text-base sm:text-lg font-bold text-emerald-300">
                            {formatRupiah(calc.terkumpul)}
                          </p>
                        </div>

                        <div className="glass-inset p-3.5">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400">
                            Sisa Target
                          </p>
                          <p
                            className={`mt-1 font-mono text-base sm:text-lg font-bold ${calc.sisaTarget > 0 ? 'text-amber-300' : 'text-slate-500'
                              }`}
                          >
                            {formatRupiah(calc.sisaTarget)}
                          </p>
                        </div>

                        <div className="glass-inset p-3.5">
                          <p className="text-[11px] uppercase tracking-wider text-slate-400">
                            Dana Lebih
                          </p>
                          <p
                            className={`mt-1 font-mono text-base sm:text-lg font-bold ${calc.danaLebih > 0 ? 'text-purple-300' : 'text-slate-500'
                              }`}
                          >
                            {formatRupiah(calc.danaLebih)}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between font-mono text-xs">
                          <span className="text-slate-400">Progress Target Hosting</span>
                          <span className="font-bold text-emerald-300">{calc.persentase}%</span>
                        </div>
                        <div className="progress-track">
                          <div className="progress-fill" style={{ width: `${calc.persentase}%` }} />
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="glass-inset border-sky-400/25 p-4 flex items-start gap-3">
                      <Info className="h-5 w-5 shrink-0 text-sky-300 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-mono text-xs font-semibold uppercase text-sky-300">
                          Arsip Invoice Hosting Saja
                        </p>
                        <p className="text-sm text-slate-300">{laporan.catatan}</p>
                      </div>
                    </div>
                  )}

                  {!laporan.tanpaCatatanPatungan && laporan.catatan && (
                    <div className="rounded-lg border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-slate-300 flex items-start gap-2.5">
                      <Info className="h-4 w-4 shrink-0 mt-0.5 text-emerald-300" />
                      <p>{laporan.catatan}</p>
                    </div>
                  )}

                  {/* Daftar Donatur: Responsif Desktop Table + Mobile Cards */}
                  {!laporan.tanpaCatatanPatungan && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                        Daftar Patungan &amp; Donatur ({calc.jumlahDonatur})
                      </h4>

                      {laporan.donatur.length === 0 ? (
                        <div className="glass-inset p-6 text-center text-sm text-slate-400">
                          Belum ada data donatur yang dicatat untuk season ini.
                        </div>
                      ) : (
                        <>
                          <div className="hidden sm:block overflow-hidden rounded-xl border border-white/10">
                            <table className="w-full text-left border-collapse">
                              <thead className="bg-black/45 font-mono text-xs uppercase text-slate-400">
                                <tr>
                                  <th className="px-4 py-3 font-semibold">Nickname</th>
                                  <th className="px-4 py-3 font-semibold text-right">Nominal</th>
                                  <th className="px-4 py-3 font-semibold text-right">
                                    Bukti Transfer
                                  </th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-white/8 bg-black/20 text-sm">
                                {laporan.donatur.map((d, idx) => (
                                  <tr
                                    key={`${laporan.id}-${d.nama}-${idx}`}
                                    className="hover:bg-white/[0.03] transition-colors"
                                  >
                                    <td className="px-4 py-3 font-semibold text-slate-100">
                                      {d.nama}
                                    </td>
                                    <td className="px-4 py-3 text-right font-mono font-semibold text-emerald-300">
                                      {formatRupiah(d.nominal)}
                                    </td>
                                    <td className="px-4 py-3 text-right">
                                      {d.bukti ? (
                                        <button
                                          type="button"
                                          onClick={() =>
                                            openBuktiModal({
                                              ...d,
                                              season: laporan.season,
                                            })
                                          }
                                          className="ui-btn ui-btn-glass px-2.5 py-1 text-xs"
                                        >
                                          <Receipt className="h-3.5 w-3.5 text-emerald-300" />
                                          Lihat Bukti
                                        </button>
                                      ) : (
                                        <span className="font-mono text-xs text-slate-500">
                                          Belum diunggah
                                        </span>
                                      )}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="grid gap-2.5 sm:hidden">
                            {laporan.donatur.map((d, idx) => (
                              <div
                                key={`${laporan.id}-m-${d.nama}-${idx}`}
                                className="glass-inset flex items-center justify-between gap-3 p-3"
                              >
                                <div className="min-w-0">
                                  <p className="truncate text-sm font-bold text-white">{d.nama}</p>
                                  <p className="font-mono text-xs font-semibold text-emerald-300">
                                    {formatRupiah(d.nominal)}
                                  </p>
                                </div>
                                {d.bukti ? (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      openBuktiModal({
                                        ...d,
                                        season: laporan.season,
                                      })
                                    }
                                    className="ui-btn ui-btn-glass shrink-0 px-2.5 py-1.5 text-xs"
                                  >
                                    <Receipt className="h-3.5 w-3.5 text-emerald-300" />
                                    Bukti
                                  </button>
                                ) : (
                                  <span className="shrink-0 font-mono text-[11px] text-slate-500">
                                    —
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Modal Bukti Transfer di-portal ke document.body agar selalu tepat di tengah viewport */}
      {buktiModal &&
        createPortal(
          <div
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md transition-opacity duration-300 ${
              isBuktiVisible ? 'opacity-100' : 'opacity-0'
            }`}
            onClick={closeBuktiModal}
            role="dialog"
            aria-modal="true"
            aria-label="Preview Bukti Transfer"
          >
            <div
              className={`glass-card-strong w-full max-w-md overflow-hidden transition-all duration-300 ${
                isBuktiVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 bg-black/35 px-4 py-3">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-emerald-300">
                    Bukti Transfer
                  </p>
                  <p className="text-sm font-bold text-white">
                    {buktiModal.nama} ·{' '}
                    <span className="font-mono text-emerald-300">
                      {formatRupiah(buktiModal.nominal)}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeBuktiModal}
                  className="ui-btn ui-btn-glass p-1.5"
                  aria-label="Tutup modal bukti"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="bg-black/55 p-4 flex items-center justify-center">
                <img
                  src={assetUrl(buktiModal.bukti)}
                  alt={`Bukti transfer ${buktiModal.nama}`}
                  className="max-h-[65vh] w-auto max-w-full rounded-lg border border-white/12 object-contain"
                />
              </div>

              <div className="flex items-center justify-between border-t border-white/10 bg-black/30 px-4 py-2.5 font-mono text-xs text-slate-400">
                <span>{buktiModal.season}</span>
                <a
                  href={assetUrl(buktiModal.bukti)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-300 hover:underline"
                >
                  Buka Gambar
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
