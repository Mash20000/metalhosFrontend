import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useData } from '../context/DataContext';

const NAME = 'Maisha Power Guidance and Counselling Center';
const PAGES = {
  '/': ['Counselling in Nakuru', 'Confidential counselling in Nakuru for individuals, families, youth and organisations, including gender-based violence support.'],
  '/services': ['Counselling Services', 'Individual, family, grief, stress, addiction and gender-based violence counselling in Nakuru.'],
  '/profile': ['About Us', 'About Maisha Power Guidance and Counselling Center in Nakuru, Kenya.'],
  '/privacy': ['Privacy Policy', 'How Maisha Power protects your information.'],
  '/terms': ['Terms of Service', 'Terms for using Maisha Power counselling services.'],
};

const tag = (selector, create) => document.head.querySelector(selector) || document.head.appendChild(create());

export default function Seo() {
  const { pathname } = useLocation();
  const { services } = useData();

  useEffect(() => {
    const service = services.find((s) => pathname === `/services/${s.slug}`);
    const [title, description] = service ? [service.name, service.shortDescription] : PAGES[pathname] || PAGES['/'];
    document.title = `${title} | ${NAME}`;
    tag('meta[name="description"]', () => Object.assign(document.createElement('meta'), { name: 'description' })).content = description;
    const isPrivate = /^\/(admin|account)/.test(pathname) || (!service && !PAGES[pathname]);
    tag('meta[name="robots"]', () => Object.assign(document.createElement('meta'), { name: 'robots' })).content = isPrivate ? 'noindex' : 'index, follow';
    tag('link[rel="canonical"]', () => Object.assign(document.createElement('link'), { rel: 'canonical' })).href = window.location.origin + pathname;
  }, [pathname, services]);

  return null;
}
