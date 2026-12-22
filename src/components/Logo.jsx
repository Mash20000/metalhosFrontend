import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { SITE } from '../config/site';
import SiteImage from './SiteImage';

// Uses /images/logo.png when it exists, otherwise a text-based logo.
export default function Logo({ light = false, onClick }) {
  const textFallback = (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-2xl ${light ? 'bg-sage-300 text-teal-950' : 'bg-teal-800 text-sage-200'}`}>
        <Heart size={20} fill="currentColor" />
      </span>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-semibold ${light ? 'text-white' : 'text-teal-900'}`}>Maisha Power</span>
        <span className={`block text-[10px] font-bold uppercase tracking-[.16em] ${light ? 'text-sage-200' : 'text-sage-600'}`}>Guidance and Counselling Center</span>
      </span>
    </span>
  );

  return (
    <Link to="/" onClick={onClick} aria-label={`${SITE.name} home`} className="inline-flex items-center">
      <SiteImage src={SITE.logo.src} alt={SITE.name} className="h-11 w-auto" fallback={textFallback} />
    </Link>
  );
}
