import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Activity, Eye } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useSeo } from '../../hooks/useSeo';
import { useCollection } from '../../hooks/useAdminData';

export default function Dashboard() {
  const { t, money } = useApp();
  const [courses] = useCollection('courses');
  const [groups] = useCollection('groups');
  const [students] = useCollection('students');
  const [payments] = useCollection('payments');
  const [visits] = useState(() => {
    try { return Number(localStorage.getItem('pg-visits') || '1'); } catch { return 1; }
  });
  const [health, setHealth] = useState({ up: true, ms: null });
  useSeo(t('admin'));

  useEffect(() => {
    const start = performance.now();
    fetch('/', { method: 'HEAD' })
      .then((r) => setHealth({ up: r.ok, ms: Math.round(performance.now() - start) }))
      .catch(() => setHealth({ up: false, ms: null }));
  }, []);

  const total = (status) => payments.filter((p) => p.status === status).reduce((sum, p) => sum + Number(p.amount), 0);
  const paid = total('paid');
  const pending = total('pending');
  return (
    <>
      <h1 className="mb-4 text-3xl!">{t('home')}</h1>
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <div className="card pop flex items-center justify-between">
          <div>
            <p className="muted">{t('visits')}</p>
            <p className="accent font-[Fredoka] text-4xl font-bold">{visits}</p>
          </div>
          <Eye className="accent" size={34} />
        </div>
        <div className="card pop flex items-center justify-between">
          <div>
            <p className="muted">{t('siteStatus')}</p>
            <p className={`font-[Fredoka] text-3xl font-bold ${health.up ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              {health.up ? `+ ${t('siteUp')}` : `- ${t('siteDown')}`}
            </p>
            {health.ms !== null && <p className="muted text-xs">{health.ms} ms</p>}
          </div>
          <Activity className={health.up ? 'text-emerald-500' : 'text-rose-500'} size={34} />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[['courses', courses], ['groups', groups], ['students', students], ['payments', payments]].map(([k, list]) => (
          <Link key={k} to={`/admin/${k}`} className="card pop"><p className="muted">{t(k)}</p><p className="accent font-[Fredoka] text-4xl font-bold">{list.length}</p></Link>
        ))}
      </div>
      <section className="card mt-4">
        <h2 className="text-xl!">{t('analysis')}</h2>
        <p>{t('paidSum')}: <b>{money(paid)}</b></p>
        <p>{t('pendingSum')}: <b>{money(pending)}</b></p>
        <progress className="mt-3 h-3 w-full accent-(--color-accent)" max={paid + pending || 1} value={paid} aria-label={t('paid')} />
      </section>
    </>
  );
}
