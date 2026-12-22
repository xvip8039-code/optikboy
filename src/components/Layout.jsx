// Asosiy sayt: header, sahifa, footer, Yangi yil chiroqlari va qor effekti
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Heart, Menu, User, X } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { config } from '../data/config';
import Controls from './Controls';
import Logo from './Logo';
import IntroLoader from './IntroLoader';
import PageTransition from './PageTransition';
import { ChristmasLights, Snowfall } from './Snowfall';

const links = [['/', 'home'], ['/about', 'about'], ['/products', 'products'], ['/try-on', 'tryon'], ['/gallery', 'gallery'], ['/favorites', 'favorites'], ['/contact', 'contact']];

export default function Layout() {
  const { t, lang, rate, approx, snow, favorites } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    setOpen(false);
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem('pg-visit-counted')) {
        sessionStorage.setItem('pg-visit-counted', '1');
        const current = Number(localStorage.getItem('pg-visits') || '0');
        localStorage.setItem('pg-visits', String(current + 1));
      }
    } catch { /* xotira yopiq */ }
  }, []);

  const nav = links.map(([to, key]) => <NavLink key={to} to={to} end className="nav-link">{t(key)}</NavLink>);
  return (
    <>
      <IntroLoader />
      <PageTransition />
      {snow && <Snowfall />}
      <header className="sticky top-0 z-30 border-b border-(--color-line) bg-(--color-bg)/95 backdrop-blur-sm">
        {snow && <ChristmasLights />}
        <div className="wrap flex flex-wrap items-center justify-between gap-2 py-3">
          <Logo />
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="rounded-full border border-(--color-line) px-2 py-1 text-xs font-bold sm:px-3 sm:text-sm">1 USD {approx ? '≈' : '='} {rate.toLocaleString('ru-RU')} UZS</span>
            <Controls />
            <Link to="/favorites" className="btn-ghost relative p-2!" aria-label={t('favorites')}>
              <Heart size={18} className={favorites.length ? 'text-rose-500' : ''} fill={favorites.length ? 'currentColor' : 'none'} />
              {favorites.length > 0 && <span className="pill -ml-1 px-1.5! py-0! text-[11px]!">{favorites.length}</span>}
            </Link>
            <Link to="/login" className="btn-ghost p-2!" aria-label={t('admin')}><User size={18} /></Link>
            <button type="button" className="btn-ghost p-2! lg:hidden!" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={t('menu')}>{open ? <X size={18} /> : <Menu size={18} />}</button>
          </div>
          <nav className={`w-full flex-col gap-1 lg:flex lg:flex-row lg:justify-center ${open ? 'page flex' : 'hidden'}`}>{nav}</nav>
        </div>
      </header>
      <main key={pathname} className="page"><Outlet /></main>
      <footer className="border-t border-(--color-line) py-10">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div><Logo /><p className="muted mt-2">{config.address[lang]}</p><a href={`tel:${config.phone.replace(/\s/g, '')}`}>{config.phone}</a></div>
          <nav className="flex flex-wrap content-start gap-3">{links.map(([to, key]) => <Link key={to} to={to}>{t(key)}</Link>)}</nav>
          <div className="flex gap-4"><a href={config.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={config.telegram} target="_blank" rel="noreferrer">Telegram</a></div>
        </div>
        <p className="wrap muted mt-6 text-sm">© {new Date().getFullYear()} PREMIUM GLASSES. {t('rights')}.</p>
      </footer>
    </>
  );
}
