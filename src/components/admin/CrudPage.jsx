// Admin paneldagi barcha bo‘limlar uchun qayta foydalaniladigan CRUD jadval va forma
import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useSeo } from '../../hooks/useSeo';

export default function CrudPage({ titleKey, items, setItems, fields, columns, filter, toolbar }) {
  const { t } = useApp();
  const [editing, setEditing] = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({});
  useSeo(t(titleKey));

  const visible = filter ? items.filter(filter) : items;

  const startAdd = () => {
    const empty = {};
    fields.forEach((f) => {
      empty[f.name] = f.options?.[0]?.[0] ?? '';
    });
    setForm(empty);
    setEditing(null);
    setAdding(true);
  };

  const startEdit = (item) => {
    setForm({ ...item });
    setEditing(item.id);
    setAdding(true);
  };

  const remove = (id) => setItems((prev) => prev.filter((item) => item.id !== id));

  const submit = (e) => {
    e.preventDefault();
    if (editing) {
      setItems((prev) => prev.map((item) => (item.id === editing ? { ...form, id: editing } : item)));
    } else {
      setItems((prev) => [...prev, { ...form, id: `${titleKey[0]}${Date.now()}` }]);
    }
    setAdding(false);
    setEditing(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl!">{t(titleKey)}</h1>
        <button type="button" className="btn" onClick={startAdd}><Plus size={18} />{t('add')}</button>
      </div>

      {adding && (
        <form onSubmit={submit} className="card grid gap-3 sm:grid-cols-2">
          {fields.map((f) => (
            <label key={f.name} className="block font-bold">
              {t(f.label)}
              {f.options ? (
                <select
                  className="input mt-1 font-normal"
                  value={form[f.name] ?? ''}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  required
                >
                  {f.options.map(([val, text]) => (
                    <option key={val} value={val}>{text}</option>
                  ))}
                </select>
              ) : (
                <input
                  type={f.type || 'text'}
                  className="input mt-1 font-normal"
                  value={form[f.name] ?? ''}
                  onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
                  required
                />
              )}
            </label>
          ))}
          <div className="flex gap-2 sm:col-span-2">
            <button type="submit" className="btn">{t('save')}</button>
            <button type="button" className="btn-ghost" onClick={() => setAdding(false)}>{t('cancel')}</button>
          </div>
        </form>
      )}

      {toolbar}

      <div className="card overflow-x-auto p-0!">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-(--color-line)">
              {columns.map((c) => <th key={c.label} className="p-4 font-bold">{t(c.label)}</th>)}
              <th className="p-4 text-right font-bold">{t('actions')}</th>
            </tr>
          </thead>
          <tbody>
            {visible.length === 0 ? (
              <tr><td colSpan={columns.length + 1} className="muted p-6 text-center">{t('noData')}</td></tr>
            ) : visible.map((row) => (
              <tr key={row.id} className="border-b border-(--color-line) last:border-0">
                {columns.map((c) => <td key={c.label} className="p-4">{c.render(row)}</td>)}
                <td className="p-4 text-right">
                  <div className="inline-flex gap-1.5">
                    <button type="button" className="btn-ghost p-2!" onClick={() => startEdit(row)} aria-label={t('edit')}><Pencil size={15} /></button>
                    <button type="button" className="btn-ghost p-2!" onClick={() => remove(row.id)} aria-label={t('del')}><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
