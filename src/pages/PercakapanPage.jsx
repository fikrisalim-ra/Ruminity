import { ExternalLink, MessageSquare, Radio, Terminal } from 'lucide-react';
import { COMMUNITY_INFO } from '../data/links';

const SAMPLE_CHAT_LINES = [
  {
    time: '21:14',
    source: 'Web',
    user: 'Fikz',
    color: 'text-indigo-300',
    text: 'Sabar yaa ges, masih disetup ama admin Yasir',
  },
  {
    time: '21:15',
    source: 'MC',
    user: 'Roooonzzzz',
    color: 'text-emerald-300',
    text: 'Nggak sabar nguli diamond aku',
  },
  {
    time: '21:16',
    source: 'System',
    user: 'Server',
    color: 'text-amber-300',
    text: 'Arsene has made the advancement [Penyayang Domba]',
  },
  {
    time: '21:17',
    source: 'Discord',
    user: 'Nanahira',
    color: 'text-purple-300',
    text: 'Boleh ikutan nggak bang 👉👈🥺',
  },
];

export default function PercakapanPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <section className="glass-card relative overflow-hidden p-6 sm:p-10 lg:p-12">
        <div className="relative z-10 mx-auto max-w-3xl space-y-8">
          {/* Header Coming Soon */}
          <div className="text-center space-y-3.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-purple-400/35 bg-purple-500/15 px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-purple-200">
              <Radio className="h-3.5 w-3.5 animate-pulse text-purple-300" />
              <span>Coming Soon</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Percakapan Discord &harr; Minecraft
            </h1>

            <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
              Halaman ini nantinya bakal menampilkan <strong>arsip &amp; live chat log</strong>{' '}
              Discord-to-Minecraft Ruminity — Buat bahan belajar admin Fikz aja hehehe XD
            </p>
          </div>

          {/* Preview Mockup Chat Box */}
          <div className="glass-inset overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 bg-black/40 px-4 py-2.5 font-mono text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <Terminal className="h-3.5 w-3.5 text-emerald-300" />
                <span>ruminity-bridge://discord &harr; minecraft</span>
              </div>
              <span className="rounded bg-amber-500/15 border border-amber-400/30 px-2 py-0.5 text-[10px] font-semibold text-amber-200">
                PREVIEW
              </span>
            </div>

            <div className="mc-chat-box m-3 sm:m-4 rounded-lg p-4 font-mono text-xs sm:text-[13px] space-y-2.5">
              {SAMPLE_CHAT_LINES.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  <span className="text-slate-500">[{line.time}] </span>
                  <span
                    className={
                      line.source === 'Discord'
                        ? 'text-indigo-400'
                        : line.source === 'MC'
                          ? 'text-emerald-400'
                          : line.source === 'Web'
                            ? 'text-sky-400'
                            : 'text-amber-400'
                    }
                  >
                    [{line.source}]
                  </span>{' '}
                  {line.source !== 'System' ? (
                    <>
                      <span className={`font-bold ${line.color}`}>&lt;{line.user}&gt;</span>{' '}
                      <span className="text-slate-200">{line.text}</span>
                    </>
                  ) : (
                    <span className="italic text-amber-200">{line.text}</span>
                  )}
                </div>
              ))}

              <div className="pt-1 text-emerald-300/90 flex items-center gap-1.5">
                <span>&gt;</span>
                <span>Menunggu koneksi bridge Season 8...</span>
                <span className="inline-block h-3.5 w-2 bg-emerald-400 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Rencana Fitur */}
          <div className="grid gap-3 sm:grid-cols-3 text-left">
            <div className="glass-inset p-4 space-y-1">
              <p className="font-mono text-xs font-semibold text-emerald-300">01 · Bridge Chat</p>
              <p className="text-xs leading-relaxed text-slate-400">
                Sinkronisasi pesan dua arah antara channel Discord dan chat in-game server Minecraft.
              </p>
            </div>
            <div className="glass-inset p-4 space-y-1">
              <p className="font-mono text-xs font-semibold text-purple-300">02 · Arsip Momen</p>
              <p className="text-xs leading-relaxed text-slate-400">
                Nyimpan semua chat kita, join, left, achievement, death msg, dll.
              </p>
            </div>
            <div className="glass-inset p-4 space-y-1">
              <p className="font-mono text-xs font-semibold text-amber-200">03 · Ringan &amp; Rapi</p>
              <p className="text-xs leading-relaxed text-slate-400">
                Tampilan log yang bersih dan nyaman dibaca dari HP maupun desktop.
              </p>
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 pt-1 text-center">
            <p className="text-xs text-slate-400">
              Sementara fitur ini disiapkan, langsung ngobrol bareng anak-anak di Discord dulu yuk!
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
