import { useCallback, useEffect, useMemo, useState } from 'react';
import BackgroundStage from './components/BackgroundStage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileNotice from './components/MobileNotice';
import HomePage from './pages/HomePage';
import PerjalananPage from './pages/PerjalananPage';
import GaleriPage from './pages/GaleriPage';
import KeuanganPage from './pages/KeuanganPage';
import PercakapanPage from './pages/PercakapanPage';
import AktivitasPage from './pages/AktivitasPage';
import AdminPage from './pages/AdminPage';
import { BACKGROUNDS, PAGE_BACKGROUNDS } from './data/backgrounds';
import { scheduleSilentPreload } from './utils/preloadAssets';
import { resetBodyScrollLock } from './utils/scrollLock';

const VALID_PAGES = new Set([
  'home',
  'perjalanan',
  'galeri',
  'keuangan',
  'percakapan',
  'aktivitas',
  'admin',
]);

function getPageFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '').split('?')[0].toLowerCase();
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getPageFromHash);
  const [galeriFilter, setGaleriFilter] = useState(null);
  const [keuanganSeasonId, setKeuanganSeasonId] = useState(null);
  const [bgChoice, setBgChoice] = useState('auto');

  useEffect(() => {
    const onHashChange = () => setActivePage(getPageFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Silent preload cover Journey Log & wallpaper saat browser idle (tanpa loading screen)
  useEffect(() => {
    return scheduleSilentPreload(getPageFromHash());
  }, []);

  const activeBgSrc = useMemo(() => {
    const targetId = bgChoice === 'auto' ? PAGE_BACKGROUNDS[activePage] || BACKGROUNDS[0].id : bgChoice;
    const found = BACKGROUNDS.find((bg) => bg.id === targetId) || BACKGROUNDS[0];
    return found?.src || '';
  }, [activePage, bgChoice]);

  const handleNavigate = useCallback((pageId, options = {}) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'home';

    if (target === 'galeri') {
      if (options.kategori || options.season) {
        setGaleriFilter({
          kategori: options.kategori || 'Semua',
          season: options.season || 'Semua',
          _ts: Date.now(),
        });
      } else {
        setGaleriFilter(null);
      }
    }

    if (target === 'keuangan') {
      setKeuanganSeasonId(options.seasonId || null);
    }

    resetBodyScrollLock();
    setActivePage(target);
    const nextHash = `#${target}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100">
      {/* Dynamic Minecraft Shader Background ala Pemujian */}
      <BackgroundStage imageSrc={activeBgSrc} />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          bgChoice={bgChoice}
          onChangeBg={setBgChoice}
        />

        <main className="w-full flex-1">
          <div key={activePage} className="page-enter">
            {activePage === 'home' && <HomePage onNavigate={handleNavigate} />}
            {activePage === 'perjalanan' && <PerjalananPage onNavigate={handleNavigate} />}
            {activePage === 'galeri' && (
              <GaleriPage initialFilter={galeriFilter} onNavigate={handleNavigate} />
            )}
            {activePage === 'keuangan' && (
              <KeuanganPage initialSeasonId={keuanganSeasonId} onNavigate={handleNavigate} />
            )}
            {activePage === 'percakapan' && <PercakapanPage />}
            {activePage === 'aktivitas' && <AktivitasPage />}
            {activePage === 'admin' && <AdminPage />}
          </div>
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Pop-up anjuran buka di desktop khusus pengunjung HP (bisa di-dismiss) */}
      <MobileNotice />
    </div>
  );
}
