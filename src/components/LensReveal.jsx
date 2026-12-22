// Bosh sahifadagi "Linza orqali ko‘rish" bloki: xira rasm ustida ko‘zoynak linzasi osti tiniq ko‘rinadi
import { useRef } from 'react';
import { useApp } from '../hooks/useApp';
import Reveal from './Reveal';

export default function LensReveal() {
  const { t } = useApp();
  const boxRef = useRef(null);

  const updatePos = (e) => {
    const el = boxRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100));
    el.style.setProperty('--lx', `${x.toFixed(1)}%`);
    el.style.setProperty('--ly', `${y.toFixed(1)}%`);
  };

  return (
    <section className="wrap section">
      <Reveal>
        <div className="card mx-auto max-w-4xl">
          <div
            ref={boxRef}
            onPointerMove={updatePos}
            onPointerDown={updatePos}
            className="lens-reveal-box relative aspect-16/9 w-full touch-pan-y select-none overflow-hidden rounded-2xl"
          >
            <img
              src="/images/gallery-1.jpg"
              alt="PREMIUM GLASSES"
              width="1200"
              height="900"
              loading="lazy"
              className="lens-blur-img h-full w-full object-cover"
            />
            <img
              src="/images/gallery-1.jpg"
              alt=""
              width="1200"
              height="900"
              loading="lazy"
              aria-hidden="true"
              className="lens-sharp-img pointer-events-none absolute inset-0 h-full w-full object-cover"
            />
            <span className="lens-ring pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-(--color-accent)" aria-hidden="true" />
          </div>
          <p className="muted mt-3 text-center text-sm font-bold">{t('moveLens')}</p>
        </div>
      </Reveal>
    </section>
  );
}
