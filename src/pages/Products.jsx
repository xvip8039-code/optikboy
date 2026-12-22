import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Camera, Heart, Rotate3d, X } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { categories, products } from '../data/products';
import Viewer3D from '../components/Viewer3D';
import Reveal from '../components/Reveal';

export default function Products() {
  const { t, lang, money, rate, favorites, toggleFavorite } = useApp();
  const [category, setCategory] = useState('all');
  const [viewing, setViewing] = useState(null);
  const dialog = useRef(null);
  useSeo(t('products'), t('f2t'));
  const list = products.filter((p) => category === 'all' || p.category === category);
  const show = (p) => { setViewing(p); dialog.current.showModal(); };

  return (
    <div className="wrap section">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1>{t('products')}</h1>
        <span className="pill text-sm!">{list.length}</span>
      </div>
      <div className="my-6 flex flex-wrap gap-2">
        {categories.map((c) => (
          <button type="button" key={c} className="btn-ghost" aria-pressed={c === category} onClick={() => setCategory(c)}>
            {t(c)}
          </button>
        ))}
      </div>
      <div className="grid3">
        {list.map((p) => (
          <Reveal key={p.id}>
            <article className="card pop flex h-full flex-col">
              <div className="zoom relative mb-4 aspect-4/3 overflow-hidden rounded-2xl bg-(--color-soft)">
                <img
                  src={p.image}
                  alt={p.name}
                  width="800"
                  height="600"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <span className="pill absolute top-3 left-3 shadow-xs">{t(p.category)}</span>
                <button
                  type="button"
                  onClick={() => toggleFavorite(p.id)}
                  aria-label={t(favorites.includes(p.id) ? 'remFav' : 'addFav')}
                  aria-pressed={favorites.includes(p.id)}
                  className={`btn-ghost absolute top-3 right-3 p-2! ${favorites.includes(p.id) ? 'text-rose-500!' : ''}`}
                >
                  <Heart size={18} fill={favorites.includes(p.id) ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h2 className="mb-1! text-xl!">{p.name}</h2>
              <p className="muted">{p.text[lang]}</p>
              <p className="my-3 text-xl font-extrabold">
                {money(p.price)} <span className="muted text-sm font-normal">≈ ${(p.price / rate).toFixed(0)}</span>
              </p>
              <div className="mt-auto flex flex-wrap gap-2">
                <button type="button" className="btn-ghost" onClick={() => show(p)}><Rotate3d size={18} />{t('view3d')}</button>
                <Link className="btn-ghost" to={`/try-on?model=${p.id}`}><Camera size={18} />{t('tryon')}</Link>
                <Link className="btn w-full" to={`/contact?product=${p.id}`}>{t('order')}</Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <dialog ref={dialog} onClose={() => setViewing(null)} className="card m-auto w-[min(92vw,40rem)] text-(--color-text) backdrop:bg-black/70">
        <div className="flex items-center justify-between">
          <h3>{viewing?.name}</h3>
          <button type="button" className="btn-ghost p-2!" onClick={() => dialog.current.close()} aria-label={t('close')}><X size={18} /></button>
        </div>
        {viewing && <Viewer3D product={viewing} />}
        <p className="muted text-center text-sm">{t('drag')}</p>
      </dialog>
    </div>
  );
}
