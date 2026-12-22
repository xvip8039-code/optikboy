// PREMIUM GLASSES maxsus SVG logotipi (qor rejimi yoqilganda ustida Yangi yil qalpog‘i chiqadi)
import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';

export default function Logo({ to = '/' }) {
  const { snow } = useApp();

  return (
    <Link to={to} className="group relative inline-flex items-center gap-2.5 font-[Fredoka] text-lg font-bold tracking-tight">
      <span className="relative inline-flex h-10 w-11 items-center justify-center">
        {/* Yangi yil qalpog‘i (Christmas season yoqilganda) */}
        {snow && (
          <svg
            viewBox="0 0 40 30"
            width="36"
            height="28"
            className="pointer-events-none absolute -top-3.5 -left-1.5 z-10 h-7 w-9 -rotate-12 drop-shadow-sm transition-transform duration-300 group-hover:rotate-0"
            aria-hidden="true"
          >
            {/* Qizil qalpoq tanasi */}
            <path d="M6 22 C8 8, 22 2, 33 10 C30 14, 27 17, 27 22 Z" fill="#dc2626" />
            <path d="M12 18 C14 10, 22 6, 30 10" fill="none" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />
            {/* Oq mo‘ynali cheti */}
            <rect x="3" y="20" width="27" height="6.5" rx="3.25" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            {/* Oq yumaloq popon */}
            <circle cx="34" cy="11" r="4" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
          </svg>
        )}
        {/* Maxsus ko‘zoynak belgisi */}
        <svg viewBox="0 0 48 26" width="40" height="28" className="h-7 w-10" aria-hidden="true">
          <rect x="2" y="6" width="18" height="14" rx="6" fill="var(--color-accent)" fillOpacity="0.18" stroke="var(--color-accent)" strokeWidth="2.8" />
          <rect x="28" y="6" width="18" height="14" rx="6" fill="var(--color-accent)" fillOpacity="0.18" stroke="var(--color-accent)" strokeWidth="2.8" />
          <path d="M20 12 Q24 8 28 12" fill="none" stroke="var(--color-accent)" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M6 10 L10 10" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M32 10 L36 10" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </svg>
      </span>
      <span>
        PREMIUM <span className="accent">GLASSES</span>
      </span>
    </Link>
  );
}
