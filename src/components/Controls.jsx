// Yuqori panel boshqaruv tugmalari: Qor (Christmas) tugmasi, til va Light/Dark rejim
import { Moon, Snowflake, Sun } from 'lucide-react';
import { useApp } from '../hooks/useApp';
import { languages } from '../i18n/translations';

export default function Controls() {
  const { lang, setLang, theme, setTheme, snow, setSnow, t } = useApp();

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        className={`btn-ghost p-2! ${snow ? 'border-sky-400! bg-sky-500/15! text-sky-400!' : ''}`}
        onClick={() => setSnow(!snow)}
        aria-pressed={snow}
        aria-label={t('snow')}
        title={t('snow')}
      >
        <Snowflake size={18} />
      </button>
      <div className="flex rounded-full border-2 border-(--color-line) p-0.5">
        {languages.map((l) => (
          <button
            type="button"
            key={l}
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`cursor-pointer rounded-full px-2 py-1 text-xs font-extrabold transition-colors ${lang === l ? 'bg-(--color-accent) text-(--color-on-accent)' : 'muted'}`}
          >
            {l.toUpperCase()}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="btn-ghost p-2!"
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        aria-pressed={theme === 'dark'}
        aria-label={t('theme')}
        title={t('theme')}
      >
        {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}
