// Buyurtma formasi: validatsiya, honeypot, yuklanish va xato holatlari
import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useApp } from '../hooks/useApp';
import { products } from '../data/products';

const empty = { name: '', phone: '', message: '', website: '' };

export default function OrderForm() {
  const { t, money } = useApp();
  const [params, setParams] = useSearchParams();
  const product = products.find((p) => p.id === params.get('product'));
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    const found = {};
    const digits = form.phone.replace(/\D/g, '');
    if (form.name.trim().length < 2) found.name = 'errName';
    if (digits.length < 9 || digits.length > 15) found.phone = 'errPhone';
    if (form.message.trim().length < 3) found.message = 'errMsg';
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('loading');
    try {
      const res = await fetch('/api/send-order', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, productId: product?.id }),
      });
      if (!res.ok) throw new Error('send');
      setStatus('success');
      setForm(empty);
    } catch { setStatus('error'); }
  };

  const field = (name, label, Tag = 'input', extra = {}) => (
    <label className="block font-bold">{t(label)}
      <Tag name={name} value={form[name]} onChange={change} className="input mt-1 font-normal" aria-invalid={Boolean(errors[name])} {...extra} />
      {errors[name] && <span className="accent text-sm">{t(errors[name])}</span>}
    </label>
  );

  return (
    <form onSubmit={submit} noValidate className="card space-y-4">
      <label className="block font-bold" htmlFor="order-product">{t('product')}
        <select id="order-product" name="productId" className="input mt-1 font-normal" value={product?.id ?? ''} onChange={(e) => setParams(e.target.value ? { product: e.target.value } : {}, { replace: true, preventScrollReset: true })}>
          <option value="">{t('none')}</option>
          {products.map((p) => <option key={p.id} value={p.id}>{p.name} — {money(p.price)}</option>)}
        </select>
      </label>
      {field('name', 'name', 'input', { autoComplete: 'name', maxLength: 60 })}
      {field('phone', 'phone', 'input', { type: 'tel', autoComplete: 'tel', placeholder: '+998 90 123 45 67', maxLength: 25 })}
      {field('message', 'message', 'textarea', { rows: 4, maxLength: 800 })}
      <input name="website" value={form.website} onChange={change} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button type="submit" className="btn w-full" disabled={status === 'loading'}>{t(status === 'loading' ? 'sending' : 'send')}</button>
      {status === 'success' && (
        <div role="status" className="order-success flex items-center gap-3 rounded-2xl border-2 border-emerald-500/40 bg-emerald-500/10 p-3">
          <svg viewBox="0 0 88 32" width="76" height="28" className="shrink-0" aria-hidden="true">
            <rect x="2" y="7" width="22" height="16" rx="6" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2.8" />
            <rect x="32" y="7" width="22" height="16" rx="6" className="glasses-wink" fill="var(--color-accent)" fillOpacity="0.2" stroke="var(--color-accent)" strokeWidth="2.8" />
            <path d="M24 14 Q28 10 32 14" fill="none" stroke="var(--color-accent)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="72" cy="16" r="12" fill="none" stroke="#10b981" strokeWidth="2.5" />
            <path d="M66 16 L70 20 L78 12" fill="none" stroke="#10b981" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="check-draw" />
          </svg>
          <p className="font-bold text-emerald-700 dark:text-emerald-300">{t('thanks')}</p>
        </div>
      )}
      {status === 'error' && <p role="status" className="accent font-bold">{t('fail')}</p>}
    </form>
  );
}
