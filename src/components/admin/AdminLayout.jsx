import { useEffect, useState } from 'react';
import { Navigate, NavLink, Outlet, useLocation } from 'react-router-dom';
import { BookOpen, GraduationCap, LayoutDashboard, LogOut, Menu, Settings, Store, Users, Wallet } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import Controls from '../Controls';
import Logo from '../Logo';

const links = [['/admin', 'home', LayoutDashboard], ['/admin/courses', 'courses', BookOpen], ['/admin/groups', 'groups', Users], ['/admin/students', 'students', GraduationCap], ['/admin/payments', 'payments', Wallet], ['/admin/settings', 'settings', Settings]];

// Himoyalangan yo‘nalish: server sessiyasi tekshirilguncha kutadi
export function ProtectedRoute({ children }) {
  const { auth, authChecked } = useApp();
  if (!authChecked) return <div className="min-h-screen" />;
  return auth ? children : <Navigate to="/login" replace />;
}

export default function AdminLayout() {
  const { t, logout } = useApp();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  return (
    <div className="min-h-screen md:flex">
      {open && <button type="button" className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setOpen(false)} aria-label={t('close')} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col gap-1 border-r border-(--color-line) bg-(--color-surface) p-4 transition-transform md:sticky md:top-0 md:h-screen md:translate-x-0 ${open ? '' : 'invisible -translate-x-full md:visible'}`}>
        <div className="mb-4 pt-1"><Logo to="/admin" /></div>
        {links.map(([to, key, Icon]) => <NavLink key={to} to={to} end className="nav-link flex items-center gap-3 py-2!"><Icon size={18} />{t(key)}</NavLink>)}
        <NavLink to="/" className="nav-link mt-auto flex items-center gap-3"><Store size={18} />{t('back')}</NavLink>
        <button type="button" className="nav-link flex cursor-pointer items-center gap-3" onClick={logout}><LogOut size={18} />{t('logout')}</button>
      </aside>
      <div className="min-w-0 flex-1 p-4 md:p-8">
        <div className="mb-4 flex justify-between gap-2"><button type="button" className="btn-ghost p-2! md:invisible" onClick={() => setOpen(true)} aria-label={t('menu')}><Menu size={20} /></button><Controls /></div>
        <main key={pathname} className="page"><Outlet /></main>
      </div>
    </div>
  );
}
