import { Link } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { products } from '../data/products';
import GlassesArt from '../components/GlassesArt';

export default function NotFound() {
  const { t } = useApp();
  useSeo('404', t('notFound'));
  return (
    <div className="wrap section text-center">
      <div className="float mx-auto w-52"><GlassesArt product={products[5]} /></div>
      <h1>404</h1><p className="muted my-4">{t('notFound')}</p><Link to="/" className="btn">{t('back')}</Link>
    </div>
  );
}
