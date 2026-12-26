import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Image as ImageIcon, Menu, X } from 'lucide-react';
import { assetUrl } from '../utils/helpers';
import { COMMUNITY_INFO } from '../data/links';
import { BACKGROUNDS } from '../data/backgrounds';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'perjalanan', label: 'Perjalanan' },
  { id: 'galeri', label: 'Galeri' },
  { id: 'keuangan', label: 'Keuangan' },
  { id: 'percakapan', label: 'Percakapan', badge: 'Soon' },
  { id: 'aktivitas', label: 'Aktivitas', badge: 'Soon' },
];

export default function Navbar({ activePage, onNavigate, bgChoice, onChangeBg }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bgMenuOpen, setBgMenuOpen] = useState(false);
  const bgPickerRef = useRef(null);

  useEffect(() => {
    if (!bgMenuOpen) return undefined;
    const handleClickOutside = (e) => {
      if (bgPickerRef.current && !bgPickerRef.current.contains(e.target)) {
        setBgMenuOpen(false);
      }
    };
    window.addEventListener('mousedown', handleClickOutside);
    return () => window.removeEventListener('mousedown', handleClickOutside);
  }, [bgMenuOpen]);

  const handleSelect = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0d1318]/78 backdrop-blur-xl">
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-6 lg:px-12">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="group flex items-center gap-3 text-left focus:outline-none cursor-pointer"
        >
          <div className="h-9 w-9 overflow-hidden rounded-lg border border-emerald-400/35 bg-black/40 shadow-sm transition-transform group-hover:scale-105">
            <img
              src={assetUrl('assets/brand/ruminity-icon.png')}
              alt="Logo Ruminity"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold tracking-tight text-white group-hover:text-emerald-300 transition-colors">
                Ruminity
              </span>
            </div>
            <p className="text-[11px] text-slate-400">No Game No Life Community</p>
          </div>
        </button>

        {/* Desktop Nav — responsif agar 6 menu tetap lega & tidak sempit */}
        <nav className="hidden md:flex items-center gap-0.5 lg:gap-1" aria-label="Navigasi Utama">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-[13px] lg:px-3.5 lg:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                    : 'text-slate-300 border border-transparent hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="rounded bg-purple-500/20 border border-purple-400/25 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wide text-purple-200">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Controls: BG Switcher + Status Pill + Mobile Menu */}
        <div className="flex items-center gap-2">
          {/* Background Scenery Switcher ala Pemujian */}
          <div className="relative" ref={bgPickerRef}>
            <button
              type="button"
              onClick={() => setBgMenuOpen((prev) => !prev)}
              title="Ganti pemandangan background Minecraft"
              aria-expanded={bgMenuOpen}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                bgMenuOpen
                  ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                  : 'border-white/12 bg-white/[0.05] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5 text-emerald-300" />
              <span className="hidden sm:inline font-mono text-[11px]">BG</span>
            </button>

            {bgMenuOpen && (
              <div className="glass-card-strong dropdown-pop absolute right-0 mt-2 w-60 p-2 z-50">
                <div className="px-2.5 py-1.5 border-b border-white/10 mb-1">
                  <p className="text-xs font-semibold text-white">Pemandangan Background</p>
                  <p className="text-[11px] text-slate-400">Wallpaper shader Minecraft</p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onChangeBg('auto');
                    setBgMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                    bgChoice === 'auto'
                      ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                      : 'text-slate-300 hover:bg-white/[0.06]'
                  }`}
                >
                  <span>Auto (Berubah tiap halaman)</span>
                  {bgChoice === 'auto' && <Check className="h-3.5 w-3.5 text-emerald-300" />}
                </button>

                <div className="my-1 border-t border-white/8" />

                <div className="space-y-0.5 max-h-56 overflow-y-auto">
                  {BACKGROUNDS.map((bg) => {
                    const selected = bgChoice === bg.id;
                    return (
                      <button
                        key={bg.id}
                        type="button"
                        onClick={() => {
                          onChangeBg(bg.id);
                          setBgMenuOpen(false);
                        }}
                        className={`flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                          selected
                            ? 'bg-emerald-500/15 text-emerald-200 font-semibold'
                            : 'text-slate-300 hover:bg-white/[0.06]'
                        }`}
                      >
                        <img
                          src={assetUrl(bg.src)}
                          alt=""
                          className="h-6 w-10 shrink-0 rounded object-cover border border-white/15"
                        />
                        <span className="truncate flex-1">{bg.nama}</span>
                        {selected && <Check className="h-3.5 w-3.5 shrink-0 text-emerald-300" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <a
            href={COMMUNITY_INFO.discordUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden xl:inline-flex items-center gap-2 rounded-lg border border-emerald-400/30 bg-emerald-500/12 px-3 py-1.5 font-mono text-xs text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400/50 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>OTW S8</span>
            <ExternalLink className="h-3 w-3 opacity-70" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-white/12 bg-white/[0.05] p-2 text-slate-200 hover:border-emerald-400/40 hover:text-emerald-200 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <div className="md:hidden dropdown-pop border-t border-white/10 bg-[#0c1217]/95 backdrop-blur-xl px-4 py-3">
          <nav className="grid gap-1" aria-label="Navigasi Mobile">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-500/15 text-emerald-200 border border-emerald-400/30'
                      : 'text-slate-300 border border-transparent hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="rounded bg-purple-500/20 border border-purple-400/25 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-purple-200">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
