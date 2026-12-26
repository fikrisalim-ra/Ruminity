import { Activity, BarChart3, Clock, ExternalLink, MessageSquare, Moon, Radio, Trophy } from 'lucide-react';
import { COMMUNITY_INFO } from '../data/links';

const DUMMY_ONLINE_PLAYERS = [
  { nama: 'Fikz', durasi: '2j 14m', status: 'Normal', warning: false },
  { nama: 'Roooonzzzz', durasi: '4j 05m', status: 'Waktunya rehat!', warning: true },
  { nama: 'Arsene', durasi: '52m', status: 'Fresh join', warning: false },
];

const DUMMY_LEADERBOARD = [
  { rank: '#1', nama: 'Roooonzzzz', total: '48j 20m', badge: 'Tim Kalong' },
  { rank: '#2', nama: 'Kepin', total: '41j 15m', badge: 'Builder' },
  { rank: '#3', nama: 'Fikz', total: '34j 50m', badge: 'Admin' },
];

const DUMMY_PEAK_HOURS = [
  { jam: '08', persen: 14, puncak: false },
  { jam: '12', persen: 28, puncak: false },
  { jam: '16', persen: 44, puncak: false },
  { jam: '19', persen: 74, puncak: false },
  { jam: '21', persen: 96, puncak: true },
  { jam: '23', persen: 88, puncak: true },
  { jam: '01', persen: 62, puncak: false },
  { jam: '03', persen: 30, puncak: false },
];

export default function AktivitasPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <section className="glass-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
        <div className="relative z-10 mx-auto max-w-4xl space-y-8">
          {/* Header Coming Soon */}
          <div className="text-center space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-emerald-200">
              <Radio className="h-3.5 w-3.5 animate-pulse text-emerald-300" />
              <span>Coming Soon · Public Activity Board</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Aktivitas Server Ruminity
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-slate-300">
              Papan pantau aktivitas bermain seluruh member di server Minecraft Ruminity secara{' '}
              <strong>terbuka tanpa perlu login</strong> (terinspirasi dari konsep{' '}
              <span className="font-mono text-emerald-300">N.A.N.A</span>), lengkap dengan{' '}
              <strong>pengingat istirahat otomatis</strong> di chat in-game menggunakan pesan
              template statis (tanpa AI).
            </p>
          </div>

          {/* Mockup Preview Dashboard (3 Kartu Simulasi) */}
          <div className="glass-inset overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Activity className="h-3.5 w-3.5 text-emerald-300" />
                <span>ruminity-activity://server-board (WITA)</span>
              </div>
              <span className="rounded bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                PREVIEW
              </span>
            </div>

            <div className="grid gap-4 p-4 sm:p-5 lg:grid-cols-3">
              {/* Preview 1: Currently Online */}
              <div className="rounded-xl border border-white/10 bg-black/35 p-4 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                      </span>
                      Currently Online
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">3 player</span>
                  </div>

                  <div className="space-y-2">
                    {DUMMY_ONLINE_PLAYERS.map((p) => (
                      <div
                        key={p.nama}
                        className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                          <span className="truncate text-xs font-semibold text-slate-100">
                            {p.nama}
                          </span>
                        </div>
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            p.warning ? 'text-amber-300' : 'text-emerald-300'
                          }`}
                        >
                          {p.durasi}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Cuplikan pengingat istirahat statis di chat in-game */}
                <div className="rounded-lg border border-amber-400/25 bg-amber-500/10 px-3 py-2 font-mono text-[10.5px] leading-relaxed text-amber-200">
                  <span className="text-amber-300 font-bold">[Rest Reminder]</span> Roooonzzzz udah
                  main 4 jam nih, jangan lupa minum &amp; istirahat bentar!
                </div>
              </div>

              {/* Preview 2: Top Playtime / Tim Kalong */}
              <div className="rounded-xl border border-white/10 bg-black/35 p-4 flex flex-col justify-between gap-3">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-purple-300">
                      <Trophy className="h-3.5 w-3.5" />
                      Top Playtime
                    </span>
                    <span className="inline-flex items-center gap-1 rounded bg-purple-500/15 border border-purple-400/30 px-1.5 py-0.5 font-mono text-[9.5px] text-purple-200">
                      <Moon className="h-2.5 w-2.5" />
                      Tim Kalong
                    </span>
                  </div>

                  <div className="space-y-2">
                    {DUMMY_LEADERBOARD.map((row) => (
                      <div
                        key={row.nama}
                        className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="font-mono text-[11px] font-bold text-amber-300">
                            {row.rank}
                          </span>
                          <span className="truncate text-xs font-semibold text-slate-100">
                            {row.nama}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-slate-200">
                          {row.total}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 font-mono text-[11px]">
                  <span className="inline-flex items-center gap-1.5 text-slate-400">
                    <Clock className="h-3 w-3 text-emerald-300" />
                    Rekor Sesi
                  </span>
                  <span className="font-bold text-emerald-300">6j 42m</span>
                </div>
              </div>

              {/* Preview 3: Pola Jam Ramai Server (WITA) */}
              <div className="rounded-xl border border-white/10 bg-black/35 p-4 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-300">
                    <BarChart3 className="h-3.5 w-3.5" />
                    Jam Ramai Server
                  </span>
                  <span className="font-mono text-[10px] text-slate-400">WITA</span>
                </div>

                {/* Mini Bar Chart Statis */}
                <div className="flex h-36 items-end justify-between gap-1.5 pt-3 px-1">
                  {DUMMY_PEAK_HOURS.map((bar) => (
                    <div key={bar.jam} className="flex flex-1 flex-col items-center gap-1.5 h-full justify-end">
                      <div className="relative flex w-full flex-1 items-end">
                        <div
                          className={`w-full rounded-t-md transition-all ${
                            bar.puncak
                              ? 'bg-gradient-to-t from-emerald-600 to-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.4)]'
                              : 'bg-white/18'
                          }`}
                          style={{ height: `${bar.persen}%` }}
                        />
                      </div>
                      <span className="font-mono text-[9.5px] text-slate-400">{bar.jam}</span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-2 font-mono text-[11px]">
                  <span className="text-slate-400">Prime Time</span>
                  <span className="font-semibold text-emerald-300">20:00 – 00:00 WITA</span>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Kartu Fitur Utama */}
          <div className="grid gap-3 sm:grid-cols-3 text-left">
            <div className="glass-inset p-4 space-y-1.5">
              <p className="font-mono text-xs font-semibold text-emerald-300">
                01 · Live Activity Board
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Pantau siapa yang sedang online di server beserta durasi sesinya secara real-time
                tanpa perlu login.
              </p>
            </div>
            <div className="glass-inset p-4 space-y-1.5">
              <p className="font-mono text-xs font-semibold text-purple-300">
                02 · Leaderboard &amp; Jam Ramai
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Rekap total playtime per season, rekor sesi terpanjang, tim kalong (22:00–05:00),
                dan grafik jam ramai server.
              </p>
            </div>
            <div className="glass-inset p-4 space-y-1.5">
              <p className="font-mono text-xs font-semibold text-amber-200">
                03 · Auto Rest-Reminder In-Game
              </p>
              <p className="text-xs leading-relaxed text-slate-400">
                Pengingat istirahat otomatis yang muncul langsung di chat in-game Minecraft jika ada
                player yang main melewati batas durasi.
              </p>
            </div>
          </div>

          {/* CTA Sementara */}
          <div className="flex flex-col items-center gap-3 pt-1 text-center">
            <p className="text-xs text-slate-400">
              Fitur ini bakal dikerjakan barengan setelah bridge Percakapan selesai disetup —
              sementara mabar &amp; ngobrol di Discord dulu yuk!
            </p>
            <a
              href={COMMUNITY_INFO.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-discord px-5 py-2.5 text-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Buka Discord Ruminity</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
