import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, CalendarHeart } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import Logo from './Logo';
import { useOrder } from '../context/OrderContext';
import { useAuth } from '../context/AuthContext';

const LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/profile', label: 'Profile' },
  { to: '/account', label: 'Account' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const { openOrder } = useOrder();
  const { isAdmin } = useAuth();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const link = ({ isActive }) =>
    `relative rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-teal-800 text-white shadow-soft' : 'text-teal-900 hover:bg-teal-50'
    }`;

  return (
    <header className={`sticky top-0 z-40 transition ${scrolled ? 'bg-cream-50/95 shadow-soft backdrop-blur' : 'bg-cream-100/80 backdrop-blur'}`}>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={link}>{l.label}</NavLink>
          ))}
          {isAdmin && <NavLink to="/admin" className={link}>Admin</NavLink>}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={() => openOrder()} className="btn-accent hidden sm:inline-flex">
            <CalendarHeart size={16} /> Book a Session
          </button>
          <button
            className="grid h-11 w-11 place-items-center rounded-full text-teal-900 hover:bg-teal-50 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <div className="animate-fadeUp border-t border-teal-900/5 bg-cream-50 lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.end} className={link}>{l.label}</NavLink>
            ))}
            {isAdmin && <NavLink to="/admin" className={link}>Admin</NavLink>}
            <button onClick={() => { setOpen(false); openOrder(); }} className="btn-accent mt-2">
              <CalendarHeart size={16} /> Book a Session
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
