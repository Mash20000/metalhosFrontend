import { Link } from 'react-router-dom';
import { Phone, MapPin, Facebook, Instagram, Twitter, Youtube, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { SITE } from '../config/site';
import { useData } from '../context/DataContext';
import { whatsappUrl } from '../utils/whatsapp';

const SOCIAL_ICONS = { facebook: Facebook, instagram: Instagram, twitter: Twitter, youtube: Youtube };

export default function Footer() {
  const { services } = useData();

  return (
    <footer className="mt-10 bg-teal-950 text-teal-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-teal-200">
            Compassionate, confidential and professional counselling, mentorship and emotional support for individuals, families,
            young people, schools, churches and organisations.
          </p>
          <div className="mt-5 flex gap-2">
            {SITE.social.map((s) => {
              const Icon = SOCIAL_ICONS[s.icon] || Facebook;
              const live = s.url && s.url !== '#';
              return (
                <a
                  key={s.name}
                  href={live ? s.url : undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={live ? s.name : `${s.name} (coming soon)`}
                  title={live ? s.name : `${s.name} (coming soon)`}
                  className={`grid h-9 w-9 place-items-center rounded-full bg-white/10 transition ${live ? 'hover:bg-sage-400 hover:text-teal-950' : 'cursor-not-allowed opacity-50'}`}
                >
                  <Icon size={16} />
                </a>
              );
            })}
          </div>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white">Quick links</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {[['/', 'Home'], ['/services', 'Services'], ['/services#pricing', 'Pricing'], ['/profile', 'About us'], ['/account', 'My account'], ['/privacy', 'Privacy policy'], ['/terms', 'Terms and conditions']].map(([to, label]) => (
              <li key={to}><Link className="text-teal-200 hover:text-white" to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white">Services</h4>
          <ul className="mt-4 space-y-2 text-sm">
            {services.slice(0, 8).map((s) => (
              <li key={s._id}><Link className="text-teal-200 hover:text-white" to={`/services/${s.slug}`}>{s.name}</Link></li>
            ))}
            {services.length > 8 && <li><Link className="font-semibold text-sage-300 hover:text-white" to="/services">View all services</Link></li>}
          </ul>
        </div>

        <div>
          <h4 className="font-sans text-sm font-bold uppercase tracking-wider text-white">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li><a href={`mailto:${SITE.email}`} className="break-all">{SITE.email}</a></li>
            <li className="flex items-start gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-sage-300" /> {SITE.location}</li>
            {SITE.phones.map((p) => (
              <li key={p.tel} className="flex items-center gap-2">
                <Phone size={16} className="shrink-0 text-sage-300" />
                <a href={`tel:${p.tel}`} className="hover:text-white">{p.display}</a>
              </li>
            ))}
            <li>
              <a href={whatsappUrl('Hello Maisha Power Guidance and Counselling Center, I would like to enquire about your services.')} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-sage-300 hover:text-white">
                <MessageCircle size={16} /> Chat on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-teal-300 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>Your privacy and dignity are respected.</p>
        </div>
      </div>
    </footer>
  );
}
