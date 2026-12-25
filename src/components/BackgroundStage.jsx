import { useEffect, useState } from 'react';
import { assetUrl } from '../utils/helpers';

/**
 * Dynamic Scenic Minecraft Background Stage (pola 2-layer crossfade seperti web Pemujian).
 * Saat berpindah halaman atau ganti wallpaper di navbar, layer berganti halus tanpa kedip.
 */
export default function BackgroundStage({ imageSrc }) {
  const [layers, setLayers] = useState({
    activeSlot: 'a',
    a: imageSrc,
    b: imageSrc,
  });

  useEffect(() => {
    if (!imageSrc) return;
    setLayers((prev) => {
      const currentActiveSrc = prev.activeSlot === 'a' ? prev.a : prev.b;
      if (currentActiveSrc === imageSrc) return prev;
      const nextSlot = prev.activeSlot === 'a' ? 'b' : 'a';
      return {
        ...prev,
        activeSlot: nextSlot,
        [nextSlot]: imageSrc,
      };
    });
  }, [imageSrc]);

  return (
    <div className="bg-stage" aria-hidden="true">
      <div
        className={`bg-layer ${layers.activeSlot === 'a' ? 'is-active' : ''}`}
        style={{ backgroundImage: layers.a ? `url("${assetUrl(layers.a)}")` : undefined }}
      />
      <div
        className={`bg-layer ${layers.activeSlot === 'b' ? 'is-active' : ''}`}
        style={{ backgroundImage: layers.b ? `url("${assetUrl(layers.b)}")` : undefined }}
      />
      <div className="bg-scrim" />
      <div className="bg-vignette" />
    </div>
  );
}
