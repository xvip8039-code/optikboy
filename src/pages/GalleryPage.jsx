import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import { gallery } from '../data/content';
import Gallery from '../components/Gallery';

export default function GalleryPage() {
  const { t } = useApp();
  useSeo(t('gallery'), t('f2t'));
  return <div className="wrap section"><h1 className="mb-6">{t('gallery')}</h1><Gallery items={gallery} masonry /></div>;
}
