import { useCallback, useEffect, useState } from 'react';

// localStorage bilan sinxron state (xato bo‘lsa boshlang‘ich qiymat)
export function useStorage(key, initial) {
  const read = () => {
    try { const raw = localStorage.getItem(key); return raw === null ? initial : JSON.parse(raw); } catch { return initial; }
  };
  const [value, setValue] = useState(read);
  const update = useCallback((next) => {
    setValue((old) => {
      const result = typeof next === 'function' ? next(old) : next;
      try { localStorage.setItem(key, JSON.stringify(result)); } catch { /* xotira yopiq */ }
      return result;
    });
  }, [key]);
  useEffect(() => {
    const sync = (e) => { if (e.key === key) setValue(read()); };
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  });
  return [value, update];
}
