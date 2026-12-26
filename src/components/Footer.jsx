import { ExternalLink } from 'lucide-react';
import { assetUrl } from '../utils/helpers';
import { COMMUNITY_INFO } from '../data/links';
import { WALLPAPER_CREDIT } from '../data/backgrounds';

const FOOTER_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'perjalanan', label: 'Perjalanan' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'keuangan', label: 'Keuangan' },
  { id: 'percakapan', label: 'Percakapan' },
  { id: 'aktivitas', label: 'Aktivitas' },
  { id: 'admin', label: 'Info & Admin' },
];

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-20 border-t border-white/10 bg-[#0a0f14]/82 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3 md:items-start">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <img
                src={assetUrl('assets/brand/ruminity-icon.png')}
                alt="Ruminity"
                className="h-9 w-9 rounded-lg border border-emerald-400/30"
              />
              <div>
                <p className="text-base font-extrabold text-white tracking-tight">Ruminity</p>
                <p className="font-mono text-[11px] text-emerald-300">Minecraft Community</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Komunitas mabar, have fun, dan random chat seputar Minecraft dengan gameplay casual
              maupun try hard.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5">
              <img
                src={assetUrl('assets/brand/ngnl-icon.png')}
                alt="No Game No Life Community"
                className="h-4 w-4 rounded object-contain"
              />
              <span className="text-xs text-slate-300">
                Bagian dari <strong className="text-white">{COMMUNITY_INFO.induk}</strong>
              </span>
            </div>
          </div>

          {/* Navigasi */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300 mb-3">
              Halaman
            </h3>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {FOOTER_NAV.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="text-slate-400 hover:text-emerald-300 transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Tongkrongan */}
          <div className="space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
              Bergabung dengan Ruminity
            </h3>
            <p className="text-sm text-slate-400">
              Join aja, kita have fun bareng di sini. Bisa mabar game lain juga klo mau
            </p>
            <div className="flex flex-wrap gap-2">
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
                Grup WA
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar + Credit 9minecraft */}
        <div className="mt-8 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="font-mono text-slate-400">
              &copy; {new Date().getFullYear()} Ruminity · No Game No Life Community
            </p>
            <span className="text-slate-600">·</span>
            <button
              type="button"
              onClick={() => onNavigate('admin')}
              className="text-emerald-300/90 hover:text-emerald-200 underline underline-offset-2 transition-colors cursor-pointer"
            >
              Info &amp; Admin
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400">
            <span>
              Wallpaper BG:{' '}
              <a
                href={WALLPAPER_CREDIT.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-300/90 hover:text-emerald-200 underline underline-offset-2 transition-colors"
              >
                {WALLPAPER_CREDIT.label}
              </a>
            </span>
            <span className="hidden sm:inline text-slate-600">·</span>
            <span className="text-slate-500">Not affiliated with Mojang or Microsoft</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
