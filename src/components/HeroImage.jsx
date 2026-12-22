import { Heart, Leaf, Sun } from 'lucide-react';
import SiteImage from './SiteImage';
import { SITE } from '../config/site';

// Renders /images/hero.jpg once you add it. Until then, a designed placeholder is shown.
export default function HeroImage() {
  const placeholder = (
    <div className="relative grid aspect-[4/5] w-full place-items-center overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-teal-700 via-teal-800 to-teal-950 sm:aspect-[5/4] lg:aspect-[4/5]">
      <div className="absolute -left-10 -top-10 h-56 w-56 rounded-full bg-sage-400/25 blur-2xl" />
      <div className="absolute -bottom-12 -right-8 h-64 w-64 rounded-full bg-teal-400/20 blur-3xl" />
      <Leaf className="absolute right-8 top-8 text-sage-300/40" size={72} />
      <Sun className="absolute bottom-10 left-8 text-cream-200/30" size={64} />
      <div className="relative text-center text-white">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-white/10 ring-1 ring-white/30"><Heart size={36} fill="currentColor" className="text-sage-300" /></span>
        <p className="mt-5 font-display text-2xl font-semibold">Healing starts with one step</p>
        <p className="mx-auto mt-2 max-w-[16rem] text-xs text-teal-200">
          Hero image placeholder. Add your photo at <code className="rounded bg-white/10 px-1">public{SITE.hero.src}</code>
        </p>
      </div>
    </div>
  );

  return (
    <SiteImage
      src={SITE.hero.src}
      alt={SITE.hero.alt}
      className="aspect-[4/5] w-full rounded-[2.5rem] object-cover shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]"
      fallback={placeholder}
      fetchpriority="high"
    />
  );
}
