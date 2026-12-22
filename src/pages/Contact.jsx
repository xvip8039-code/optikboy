// Aloqa sahifasi: qayta foydalanilgan OrderForm va Location komponentlari
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import OrderForm from '../components/OrderForm';
import Location from '../components/Location';

export default function Contact() {
  const { t } = useApp();
  useSeo(t('contact'), t('formTitle'));

  return (
    <div className="wrap section">
      <h1 className="mb-8">{t('contact')}</h1>
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl!">{t('formTitle')}</h2>
          <OrderForm />
        </div>
        <div>
          <h2 className="text-2xl!">{t('location')}</h2>
          <Location />
        </div>
      </div>
    </div>
  );
}
