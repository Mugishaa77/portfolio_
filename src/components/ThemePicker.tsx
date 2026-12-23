import { useEffect, useState } from 'react';

/* Dev-only palette switcher (rendered only under `npm run dev`).
   Sets <html data-theme="..."> so every token in index.css swaps at once. */
const THEMES = [
  { id: 'classic',    name: 'Jeju classic', swatches: ['#26221E', '#457534', '#F58F1F', '#7D8285'] },
  { id: 'lagoon',     name: 'Jeju lagoon',  swatches: ['#0E3A47', '#14958E', '#FF8A1F', '#E5484D'] },
  { id: 'hibiscus',   name: 'Hibiscus dusk', swatches: ['#2A1736', '#D33A6E', '#FF7A1A', '#D99A00'] },
  { id: 'rainforest', name: 'Rainforest',   swatches: ['#0F2F29', '#1E7449', '#FFA51F', '#DC3F58'] },
];

const ThemePicker = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme-preview') ?? 'classic');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('theme-preview', theme);
  }, [theme]);

  return (
    <div
      role="radiogroup"
      aria-label="Preview colour palette"
      style={{
        position: 'fixed', left: 12, bottom: 12, zIndex: 100,
        display: 'flex', gap: 6, padding: 6,
        background: 'rgba(255,255,255,0.92)', border: '1px solid #ccc', borderRadius: 10,
        boxShadow: '0 4px 18px rgba(0,0,0,0.15)', fontFamily: 'system-ui, sans-serif',
      }}
    >
      {THEMES.map(t => (
        <button
          key={t.id}
          role="radio"
          aria-checked={theme === t.id}
          onClick={() => setTheme(t.id)}
          title={t.name}
          style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '6px 8px', borderRadius: 7, cursor: 'pointer',
            border: theme === t.id ? '2px solid #111' : '2px solid transparent',
            background: 'transparent',
          }}
        >
          <span style={{ display: 'flex' }}>
            {t.swatches.map(c => (
              <span key={c} style={{ width: 14, height: 14, background: c, display: 'block' }} />
            ))}
          </span>
          <span style={{ fontSize: 11, color: '#222', whiteSpace: 'nowrap' }}>{t.name}</span>
        </button>
      ))}
    </div>
  );
};

export default ThemePicker;
