// Umumiy holat: til, rejim, qishki/yangi yil rejimi, kurs, auth, sevimlilar
import { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../i18n/translations';
import { config } from '../data/config';
import { useStorage } from './useStorage';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [lang, setLang] = useStorage('pg-lang', 'uz');
  const [theme, setTheme] = useStorage('pg-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const [snow, setSnow] = useStorage('pg-snow', true);
  const [auth, setAuth] = useStorage('pg-auth', false);
  const [authChecked, setAuthChecked] = useState(false);
  const [favorites, setFavorites] = useStorage('pg-favorites', []);
  const toggleFavorite = (id) => setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const [manualRate, setManualRate] = useStorage('pg-rate', '');
  const [cbuRate, setCbuRate] = useState(null);

  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then((r) => {
        if (r.ok) setAuth(true);
        else if (r.status === 401) setAuth(false);
      })
      .catch(() => { /* lokal vite rejimida localStorage saqlanadi */ })
      .finally(() => setAuthChecked(true));
  }, [setAuth]);
  useEffect(() => {
    fetch('https://cbu.uz/uz/arkhiv-kursov-valyut/json/USD/')
      .then((r) => r.json())
      .then((data) => setCbuRate(Number(data[0].Rate) || null))
      .catch(() => setCbuRate(null));
  }, []);

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    } finally {
      setAuth(false);
    }
  };

  const t = (key) => translations[lang]?.[key] ?? translations.uz[key] ?? key;
  const money = (n) => `${Number(n).toLocaleString('ru-RU')} ${t('sum')}`;
  const rate = Number(manualRate) || cbuRate || config.fallbackRate;
  const approx = !Number(manualRate) && !cbuRate;

  return (
    <AppContext.Provider value={{ lang, setLang, theme, setTheme, snow, setSnow, auth, setAuth, authChecked, logout, favorites, toggleFavorite, t, money, rate, approx, manualRate, setManualRate }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
