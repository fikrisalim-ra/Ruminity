import { useState } from 'react';
import {
  Check,
  Compass,
  Copy,
  ExternalLink,
  HeartHandshake,
  Image as ImageIcon,
  MessageCircle,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  ADMIN_LIST,
  HOUSE_RULES,
  KAPAN_HUBUNGI_ADMIN,
  PRIVASI_TAKEDOWN,
} from '../data/admin';
import { COMMUNITY_INFO } from '../data/links';
import { assetUrl } from '../utils/helpers';

const ROLE_ACCENT_STYLES = {
  emerald: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
  sky: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  purple: 'border-purple-400/35 bg-purple-500/15 text-purple-200',
  amber: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
};

const CONTACT_ICON_MAP = {
  compass: Compass,
  wrench: Wrench,
  image: ImageIcon,
  shield: ShieldCheck,
};

export default function AdminPage() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyDiscord = async (admin) => {
    const text = admin.discord;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      setCopiedId(admin.id);
      setTimeout(() => {
        setCopiedId((prev) => (prev === admin.id ? null : prev));
      }, 2000);
    } catch {
      // Abaikan jika browser memblokir clipboard
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      {/* Header Santai & Hangat */}
      <section className="glass-card p-6 sm:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
              Komunitas No Game No Life · Ruminity
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Info &amp; kontak Admin
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              Kenalan sama admin di balik server Ruminity, aturan main santai kita biar mabar
              tetap nyaman, serta jalur cepat kalau mau kirim arsip atau minta koreksi konten.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 shrink-0">
            <a
              href={COMMUNITY_INFO.discordUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-discord px-3.5 py-2 text-xs"
            >
              Discord
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={COMMUNITY_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ui-btn ui-btn-whatsapp px-3.5 py-2 text-xs"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              Grup WA
            </a>
          </div>
        </div>
      </section>

      {/* 1. Tim Admin Ruminity (Grid 2x2 di desktop, 1 kolom di HP) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="space-y-0.5">
            <h2 className="text-xl font-bold tracking-tight text-white">Tim Admin Ruminity</h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Kamu bisa langsung kontak kita atau chat aja di grup WhatsApp kalau ada perlu sesuatu yaa!
            </p>
          </div>
          <span className="font-mono text-xs text-slate-400">{ADMIN_LIST.length} admin</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ADMIN_LIST.map((admin) => {
            const isCopied = copiedId === admin.id;
            const roleClass = ROLE_ACCENT_STYLES[admin.accent] || ROLE_ACCENT_STYLES.emerald;

            return (
              <article
                key={admin.id}
                className="glass-card flex items-start gap-4 p-5 hover:border-white/20 transition-colors"
              >
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40 shadow-md">
                  <img
                    src={assetUrl(admin.avatar)}
                    alt={`Avatar ${admin.nama}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-white">{admin.nama}</h3>
                    <span
                      className={`rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold ${roleClass}`}
                    >
                      {admin.role}
                    </span>
                  </div>

                  {admin.catatan && (
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300/90">
                      {admin.catatan}
                    </p>
                  )}

                  <div className="pt-0.5">
                    <button
                      type="button"
                      onClick={() => handleCopyDiscord(admin)}
                      className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all cursor-pointer ${isCopied
                        ? 'border-emerald-400/55 bg-emerald-500/20 text-emerald-200'
                        : 'border-white/12 bg-white/[0.05] text-slate-200 hover:border-indigo-400/45 hover:bg-indigo-500/15 hover:text-white'
                        }`}
                      title={`Salin username Discord ${admin.nama}`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          <span>Tersalin: @{admin.discord}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5 text-indigo-300" />
                          <span>@{admin.discord}</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 2. Kapan Bisa Hubungi Admin? */}
      <section className="glass-card p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-white">Kapan Bisa Hubungi Admin?</h2>
            <p className="text-xs text-slate-400">
              Nggak perlu sungkan, langsung chat aja kalau ada kendala seperti ini:
            </p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {KAPAN_HUBUNGI_ADMIN.map((item) => {
            const Icon = CONTACT_ICON_MAP[item.ikon] || Sparkles;
            return (
              <div key={item.judul} className="glass-inset flex items-start gap-3 p-4">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.05] text-emerald-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-white">{item.judul}</h3>
                  <p className="text-xs leading-relaxed text-slate-400">{item.deskripsi}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Aturan Main Singkat (House Rules) */}
      <section className="glass-card p-6 sm:p-7 space-y-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-purple-400/30 bg-purple-500/15 text-purple-200">
            <HeartHandshake className="h-4 w-4" />
          </span>
          <div>
            <h2 className="text-lg font-bold text-white">Aturan Main Singkat (House Rules)</h2>
            <p className="text-xs text-slate-400">
              Simpel aja, yang penting server tetap nyaman buat semua orang.
            </p>
          </div>
        </div>

        <ol className="grid gap-3 sm:grid-cols-2">
          {HOUSE_RULES.map((rule, idx) => (
            <li key={rule.judul} className="glass-inset flex items-start gap-3 p-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-500/15 font-mono text-xs font-bold text-emerald-200">
                {idx + 1}
              </span>
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-white">{rule.judul}</h3>
                <p className="text-xs leading-relaxed text-slate-400">{rule.deskripsi}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Catatan Privasi & Takedown */}
      <section className="glass-card border-amber-400/25 bg-amber-950/20 p-5 sm:p-6 flex items-start gap-3.5">
        <ShieldAlert className="h-5 w-5 shrink-0 text-amber-300 mt-0.5" />
        <div className="space-y-2">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-200">
            {PRIVASI_TAKEDOWN.judul}
          </h2>
          <p className="text-sm leading-relaxed text-slate-300">{PRIVASI_TAKEDOWN.ringkasan}</p>
          <p className="text-sm leading-relaxed text-slate-200 font-medium">
            {PRIVASI_TAKEDOWN.takedown}
          </p>
        </div>
      </section>
    </div>
  );
}
