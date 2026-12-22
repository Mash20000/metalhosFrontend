import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

// Follows the device theme until the visitor chooses one with this button.
const media = () => window.matchMedia('(prefers-color-scheme: dark)');
const saved = () => { try { return localStorage.getItem('mpcc_theme'); } catch { return null; } };

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => { document.documentElement.classList.toggle('dark', dark); }, [dark]);

  useEffect(() => {
    const m = media();
    const follow = (e) => !saved() && setDark(e.matches);
    m.addEventListener('change', follow);
    return () => m.removeEventListener('change', follow);
  }, []);

  const toggle = () => {
    try { localStorage.setItem('mpcc_theme', dark ? 'light' : 'dark'); } catch { /* storage unavailable */ }
    setDark(!dark);
  };

  const label = dark ? 'Switch to light theme' : 'Switch to dark theme';
  return (
    <button type="button" onClick={toggle} aria-label={label} title={label} className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-teal-900 hover:bg-teal-50">
      {dark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
}
