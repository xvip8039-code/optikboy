import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { stats, team } from '../data/content';
import Reveal from '../components/Reveal';

export default function About() {
  const { t, lang } = useApp();
  useSeo(t('about'), t('missionT'));
  return (
    <div className="wrap section space-y-12">
      <h1>{t('about')}</h1>
      <div className="grid3">
        {['history', 'mission', 'values'].map((k) => <Reveal key={k}><article className="card h-full"><h2 className="text-xl! mb-2!">{t(k)}</h2><p className="muted">{t(`${k}T`)}</p></article></Reveal>)}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s) => <Reveal key={s.value}><div className="card text-center"><p className="accent font-[Fredoka] text-3xl font-bold">{s.value}</p><p>{s.label[lang]}</p></div></Reveal>)}
      </div>
      <section>
        <h2>{t('team')}</h2>
        <div className="grid3">
          {team.map((m) => <Reveal key={m.name}><article className="card pop text-center"><img src={m.photo} alt={m.name} width="600" height="600" loading="lazy" className="mx-auto mb-3 h-40 w-40 rounded-full object-cover" /><h3>{m.name}</h3><p className="muted">{m.role[lang]}</p></article></Reveal>)}
        </div>
      </section>
      <div className="text-center"><Link to="/contact" className="btn">{t('order')}</Link></div>
    </div>
  );
}
