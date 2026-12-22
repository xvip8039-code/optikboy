// Sahifadan sahifaga o‘tish animatsiyasi: ko‘zoynak linzasi shaklidagi parda va 360° aylanuvchi ko‘zoynak
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useApp } from '../hooks/useApp';

const routeTitles = {
  '/': 'home',
  '/about': 'about',
  '/products': 'products',
  '/try-on': 'tryon',
  '/gallery': 'gallery',
  '/favorites': 'favorites',
  '/contact': 'contact',
};

export default function PageTransition() {
  const { pathname } = useLocation();
  const { t } = useApp();
  const prevPath = useRef(pathname);
  const timers = useRef([]);
  const [phase, setPhase] = useState('idle');
  const [titleKey, setTitleKey] = useState('home');

  useEffect(() => {
    if (prevPath.current === pathname) return undefined;
    prevPath.current = pathname;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const key = routeTitles[pathname];
    if (!key) return undefined;

    timers.current.forEach((id) => clearTimeout(id));
    timers.current = [];

    setTitleKey(key);
    setPhase('cover');

    const t1 = window.setTimeout(() => setPhase('open'), 360);
    const t2 = window.setTimeout(() => setPhase('idle'), 780);
    timers.current = [t1, t2];

    return () => {
      timers.current.forEach((id) => clearTimeout(id));
      timers.current = [];
    };
  }, [pathname]);

  if (phase === 'idle') return null;

  return (
    <div
      className={`lens-curtain fixed inset-0 z-40 flex flex-col items-center justify-center gap-4 px-4 ${phase === 'open' ? 'lens-curtain-open' : ''}`}
      aria-hidden="true"
    >
      <div className="lens-curtain-ring flex flex-col items-center justify-center gap-3 rounded-full border-4 border-(--color-accent) bg-(--color-surface) px-10 py-8 shadow-2xl">
        <svg viewBox="0 0 64 30" width="64" height="30" className="route-glasses-spin">
          <rect x="3" y="6" width="23" height="18" rx="8" fill="var(--color-accent)" fillOpacity="0.22" stroke="var(--color-accent)" strokeWidth="3.2" />
          <rect x="38" y="6" width="23" height="18" rx="8" fill="var(--color-accent)" fillOpacity="0.22" stroke="var(--color-accent)" strokeWidth="3.2" />
          <path d="M26 14 Q32 9 38 14" fill="none" stroke="var(--color-accent)" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <p className="font-[Fredoka] text-xl font-bold tracking-wide sm:text-2xl">{t(titleKey)}</p>
      </div>
    </div>
  );
}
