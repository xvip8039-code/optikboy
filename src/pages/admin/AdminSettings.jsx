import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useApp } from '../../hooks/useApp';
import { useSeo } from '../../hooks/useSeo';
import { useStorage } from '../../hooks/useStorage';
import { languages } from '../../i18n/translations';

export default function AdminSettings() {
  const { t, lang, setLang, theme, setTheme, manualRate, setManualRate, logout } = useApp();
  const [name, setName] = useStorage('pg-admin-name', 'Ibrohim');
  const [saved, setSaved] = useState(false);
  useSeo(t('settings'));
  const save = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setName(data.get('name'));
    setManualRate(data.get('rate'));
    setSaved(true);
  };
  return (
    <div className="max-w-xl space-y-4">
      <h1 className="text-3xl!">{t('settings')}</h1>
      <form onSubmit={save} onChange={() => setSaved(false)} className="card space-y-3">
        <label className="block font-bold">{t('profileName')}<input name="name" className="input mt-1" defaultValue={name} required /></label>
        <label className="block font-bold">{t('rate')}<input name="rate" type="number" min="1" className="input mt-1" defaultValue={manualRate} /></label>
        <button type="submit" className="btn">{t('save')}</button>
        <p role="status" className="accent font-bold">{saved ? t('saved') : ''}</p>
      </form>
      <div className="card flex flex-wrap gap-2">
        {languages.map((l) => <button type="button" key={l} className="btn-ghost" aria-pressed={l === lang} onClick={() => setLang(l)}>{l.toUpperCase()}</button>)}
        <button type="button" className="btn-ghost" aria-pressed={theme === 'dark'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{t('theme')}</button>
        <button type="button" className="btn" onClick={logout}><LogOut size={18} />{t('logout')}</button>
      </div>
    </div>
  );
}
