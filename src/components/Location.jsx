import { Clock, MapPin, Phone } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { config } from '../data/config';

export default function Location() {
  const { t, lang } = useApp();
  return (
    <div className="card space-y-3">
      <p className="flex gap-2"><MapPin className="accent shrink-0" />{config.address[lang]}</p>
      <p className="flex gap-2"><Phone className="accent shrink-0" /><a href={`tel:${config.phone.replace(/\s/g, '')}`}>{config.phone}</a></p>
      <p className="flex gap-2"><Clock className="accent shrink-0" />{config.hours}</p>
      <div className="flex gap-4 font-bold"><a href={config.instagram} target="_blank" rel="noreferrer">Instagram</a><a href={config.telegram} target="_blank" rel="noreferrer">Telegram</a></div>
      <iframe title={t('map')} src={config.map} loading="lazy" className="h-72 w-full rounded-2xl border-0" />
    </div>
  );
}
