// Admin panelga kirish sahifasi (admin / 0000 hamda server API qo‘llab-quvvatlanadi)
import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { useSeo } from '../hooks/useSeo';
import Logo from '../components/Logo';

export default function Login() {
  const { auth, authChecked, setAuth, t } = useApp();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  useSeo(t('loginTitle'));

  if (authChecked && auth) return <Navigate to="/admin" replace />;

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    const cleanUser = username.trim();
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ username: cleanUser, password }),
      });
      if (res.ok) {
        setAuth(true);
        navigate('/admin', { replace: true });
        return;
      }
      if (res.status !== 401 && cleanUser === 'admin' && password === '0000') {
        setAuth(true);
        navigate('/admin', { replace: true });
        return;
      }
      setError(true);
    } catch {
      if (cleanUser === 'admin' && password === '0000') {
        setAuth(true);
        navigate('/admin', { replace: true });
      } else {
        setError(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="wrap flex min-h-screen items-center justify-center py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4">
        <div className="flex justify-center"><Logo /></div>
        <h1 className="text-center text-2xl!">{t('loginTitle')}</h1>
        <label className="block font-bold">
          {t('username')}
          <input
            name="username"
            className="input mt-1 font-normal"
            value={username}
            onChange={(e) => { setUsername(e.target.value); setError(false); }}
            autoComplete="username"
            required
          />
        </label>
        <label className="block font-bold">
          {t('password')}
          <input
            name="password"
            type="password"
            className="input mt-1 font-normal"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            autoComplete="current-password"
            required
          />
        </label>
        {error && <p role="alert" className="accent text-sm font-bold">{t('loginErr')}</p>}
        <button type="submit" className="btn w-full" disabled={loading}>
          <Lock size={18} />{loading ? t('sending') : t('loginBtn')}
        </button>
        <p className="muted text-center text-xs">{t('loginHint')}</p>
      </form>
    </div>
  );
}
