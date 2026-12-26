import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const RARITY_CLASSES = {
  common: 'text-white',
  uncommon: 'text-[#ffff55]',
  rare: 'text-[#55ffff]',
  epic: 'text-[#ff55ff]',
};

/**
 * Floating Pop-up Tooltip ala Minecraft Item Lore (mengikuti kursor seperti di Personal Tierlist).
 * Hanya tampil bila item memiliki `deskripsi`, `caption`, atau `builder`.
 */
export default function MinecraftTooltip({ item, position }) {
  const tipRef = useRef(null);
  const [coords, setCoords] = useState({ left: -9999, top: -9999 });

  const hasContent = Boolean(
    item && (item.deskripsi?.trim() || item.caption?.trim() || item.builder?.trim())
  );

  useLayoutEffect(() => {
    if (!hasContent || !position || !tipRef.current) return;
    const rect = tipRef.current.getBoundingClientRect();
    const pad = 12;
    const offset = 18;

    let x = position.x + offset;
    let y = position.y - rect.height - offset;

    if (x + rect.width > window.innerWidth - pad) {
      x = position.x - rect.width - offset;
    }
    if (y < pad) {
      y = position.y + offset;
    }
    if (y + rect.height > window.innerHeight - pad) {
      y = window.innerHeight - rect.height - pad;
    }

    setCoords({
      left: Math.max(pad, x),
      top: Math.max(pad, y),
    });
  }, [hasContent, position, item]);

  useEffect(() => {
    if (!hasContent) return undefined;
    const handleScroll = () => setCoords({ left: -9999, top: -9999 });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasContent]);

  if (!hasContent || !position) return null;

  const titleColor = RARITY_CLASSES[item.rarity] || RARITY_CLASSES.uncommon;
  const nbtTag = `ruminity:${(item.season || 'arsip').toLowerCase().replace(/\s+/g, '_')}`;

  return createPortal(
    <div
      ref={tipRef}
      role="tooltip"
      className="mc-tooltip hidden md:block"
      style={{
        left: `${coords.left}px`,
        top: `${coords.top}px`,
      }}
    >
      <div className="mc-tooltip-inner space-y-1.5">
        <p className={`font-mono text-[13px] font-bold leading-snug ${titleColor}`}>
          {item.caption?.trim() || `${item.kategori} · ${item.season}`}
        </p>

        {item.deskripsi?.trim() && (
          <p className="text-[12.5px] leading-relaxed text-[#d4bfff] whitespace-pre-line">
            {item.deskripsi.trim()}
          </p>
        )}

        {item.builder?.trim() && (
          <p className="font-mono text-[11px] text-emerald-300">
            By: <span className="text-slate-100">{item.builder.trim()}</span>
          </p>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-purple-500/25 pt-1.5 font-mono text-[10.5px] text-slate-400">
          <span>{nbtTag}</span>
          <span className="text-slate-500">{item.kategori}</span>
        </div>
      </div>
    </div>,
    document.body
  );
}
