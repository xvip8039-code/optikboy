import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Gem, Palette, ShoppingBag, Star } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { config } from '../data/config';
import { products } from '../data/products';
import { gallery, plans, reviews } from '../data/content';
import Reveal from '../components/Reveal';
import Viewer3D from '../components/Viewer3D';
import Gallery from '../components/Gallery';
import OrderForm from '../components/OrderForm';
import Location from '../components/Location';
import LensReveal from '../components/LensReveal';

const features = [[Gem, 'f1'], [Palette, 'f2'], [ShoppingBag, 'f3']];
const showcase = [products[0], products[3], products[2], products[7]];

export default function Home() {
  const { t, lang, money } = useApp();
  const [model, setModel] = useState(showcase[0]);
  useSeo(t('home'), t('heroText'));

  return (
    <>
      <section className="wrap section relative grid items-center gap-8 lg:grid-cols-2">
        <div className="hero-orb -top-6 -left-8 h-48 w-48 bg-(--color-accent)" aria-hidden="true" />
        <div className="hero-orb right-6 bottom-0 h-44 w-44 bg-(--color-mint)" aria-hidden="true" />
        <div className="hero-pop relative">
          <div className="clarity-wrap mb-3 inline-block">
            <span className="clarity-text pill text-sm!">{t('clearVision')}</span>
            <span className="lens-sweep" aria-hidden="true" />
          </div>
          <h1>{t('heroTitle')}</h1>
          <div className="mt-5 flex items-center gap-4">
            <img src={config.founderPhoto} alt={config.founderName} width="96" height="96" className="ring-pulse h-24 w-24 shrink-0 rounded-full border-4 border-(--color-accent) object-cover transition-transform duration-300 hover:scale-105" />
            <p className="muted text-lg">{t('heroText')}</p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#order" className="btn">{t('order')}</a>
            <Link to={`/try-on?model=${model.id}`} className="btn-ghost"><Camera size={18} />{t('tryNow')}</Link>
          </div>
        </div>
        <div className="card">
          <div className="float-slow"><Viewer3D product={model} scrollSync /></div>
          <div className="flex flex-wrap justify-center gap-2">
            {showcase.map((p) => <button type="button" key={p.id} className="btn-ghost text-sm" aria-pressed={p.id === model.id} onClick={() => setModel(p)}>{p.name}</button>)}
          </div>
          <p className="muted mt-3 text-center text-sm">{t('drag')}</p>
        </div>
      </section>

      <section className="wrap section">
        <h2>{t('why')}</h2>
        <div className="grid3">
          {features.map(([Icon, key]) => <Reveal key={key}><article className="card pop h-full"><Icon className="accent icon-wiggle mb-3" size={36} /><h3>{t(key)}</h3><p className="muted mt-1">{t(`${key}t`)}</p></article></Reveal>)}
        </div>
      </section>

      <section className="wrap section"><h2>{t('gallery')}</h2><Gallery items={gallery.slice(0, 4)} /></section>

      <LensReveal />

      <section className="wrap section">
        <h2>{t('reviews')}</h2>
        <div className="grid3">
          {reviews.map((r) => (
            <Reveal key={r.name}><figure className="card pop h-full">
              <div className="accent flex" role="img" aria-label={`${r.stars}/5`}>{[1, 2, 3, 4, 5].map((n) => <Star key={n} size={18} className="star-twinkle" style={{ animationDelay: `${n * 55}ms` }} fill={n <= r.stars ? 'currentColor' : 'none'} />)}</div>
              <blockquote className="my-3">{r.text[lang]}</blockquote>
              <figcaption className="font-bold">{r.name}</figcaption>
            </figure></Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <h2>{t('prices')}</h2>
        <div className="grid3">
          {plans.map((plan) => (
            <Reveal key={plan.id}><article className={`card pop flex h-full flex-col ${plan.best ? 'border-4! border-(--color-accent)!' : ''}`}>
              {plan.best && <span className="btn mb-2 self-start py-1! text-sm">{t('best')}</span>}
              <h3>{plan.id}</h3>
              <p className="accent my-2 text-2xl font-extrabold">{money(plan.price)}</p>
              <ul className="muted mb-4 list-disc pl-5">{plan.features[lang].map((f) => <li key={f}>{f}</li>)}</ul>
              <a href="#order" className="btn mt-auto">{t('order')}</a>
            </article></Reveal>
          ))}
        </div>
      </section>

      <section className="wrap section max-w-3xl!">
        <h2>{t('faq')}</h2>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((n) => <details key={n} className="card"><summary className="cursor-pointer font-bold">{t(`q${n}`)}</summary><p className="muted mt-2">{t(`a${n}`)}</p></details>)}
        </div>
      </section>

      <section id="order" className="wrap section grid scroll-mt-32 gap-6 lg:grid-cols-2">
        <div><h2>{t('formTitle')}</h2><OrderForm /></div>
        <div><h2>{t('location')}</h2><Location /></div>
      </section>
    </>
  );
}
