import { Link } from 'react-router-dom';
import {
  ShieldCheck, HeartHandshake, Users, CalendarClock, Building2, Sprout,
  Church, School, Briefcase, MapPin, ArrowRight, CalendarHeart, Sparkles,
} from 'lucide-react';
import HeroImage from '../components/HeroImage';
import ServiceCard from '../components/ServiceCard';
import PricingSection from '../components/PricingSection';
import ContactSection from '../components/ContactSection';
import { SectionHeading, Spinner, ErrorState } from '../components/ui';
import { useData } from '../context/DataContext';
import { useOrder } from '../context/OrderContext';

const WHY = [
  { icon: ShieldCheck, title: 'Confidential and respectful', text: 'What you share is treated with care, dignity and privacy.' },
  { icon: HeartHandshake, title: 'Compassionate, client-centred', text: 'You are heard without judgement and supported at your own pace.' },
  { icon: Users, title: 'Individual and family focus', text: 'Support for one person, a couple, a whole family or a group.' },
  { icon: CalendarClock, title: 'Flexible arrangements', text: 'Sessions at the center or at a location we agree together.' },
  { icon: Building2, title: 'For institutions and organisations', text: 'Talks, workshops and counselling for schools, churches and workplaces.' },
  { icon: Sprout, title: 'Wellness and personal growth', text: 'A commitment to mental wellness and lasting personal development.' },
];

const PLACES = [
  { icon: Church, label: 'Churches' },
  { icon: School, label: 'Schools' },
  { icon: Building2, label: 'Organisations' },
  { icon: Briefcase, label: 'Workplaces' },
  { icon: MapPin, label: 'Other agreed locations' },
];

export default function Home() {
  const { services, loading, error, reload } = useData();
  const { openOrder } = useOrder();
  const featured = (services.some((s) => s.featured) ? services.filter((s) => s.featured) : services).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream-50 via-cream-100 to-sage-50" />
        <div className="absolute -right-24 -top-24 -z-10 h-96 w-96 rounded-full bg-sage-200/50 blur-3xl" />
        <div className="container-page grid items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div>
            <p className="eyebrow inline-flex items-center gap-1.5"><Sparkles size={14} /> Nakuru, Kenya · Confidential counselling</p>
            <h1 className="mt-4 text-4xl font-semibold leading-[1.1] sm:text-5xl lg:text-[3.4rem]">
              Maisha Power Guidance and Counselling Center
            </h1>
            <h2 className="mt-4 text-xl leading-snug sm:text-2xl">
              Your Mental Wellness Matters. Your Journey to Healing Starts Here.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500 sm:text-lg">
              At Maisha Power Guidance and Counselling Center, we provide compassionate, confidential, and professional counselling services to
              individuals, families, young people, schools, churches, and organizations, including support for survivors of gender-based violence.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/#featured-services" className="btn-primary px-6 py-3">Explore Our Services <ArrowRight size={16} /></Link>
              <button onClick={() => openOrder()} className="btn-accent px-6 py-3"><CalendarHeart size={16} /> Book a Session</button>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-teal-800">
              <li className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-sage-600" /> Confidential</li>
              <li className="flex items-center gap-1.5"><HeartHandshake size={16} className="text-sage-600" /> Compassionate</li>
              <li className="flex items-center gap-1.5"><CalendarClock size={16} className="text-sage-600" /> Flexible</li>
            </ul>
          </div>
          <HeroImage />
        </div>
      </section>

      {/* Welcome */}
      <section className="section">
        <div className="container-page grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="eyebrow">Welcome</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">Welcome to Maisha Power Guidance and Counselling Center</h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed lg:col-span-3">
            <p>
              Maisha Power Guidance and Counselling Center is committed to supporting individuals, families and communities through professional
              counselling, mentorship, emotional support and mental wellness services. Whether you are facing a difficult season, a
              family challenge or pressure at school or work, you will find a respectful and caring space here.
            </p>
            <p className="rounded-2xl border-l-4 border-sage-400 bg-white p-5 font-display text-lg text-teal-900 shadow-soft">
              Seeking counselling is not a sign of weakness. It is a positive step towards personal growth and a healthier life.
            </p>
          </div>
        </div>
      </section>

      {/* Featured services */}
      <section id="featured-services" className="section scroll-mt-20 bg-white/60">
        <div className="container-page">
          <SectionHeading eyebrow="What we offer" title="Support for every season of life" text="Explore some of our main counselling and mentorship services." />
          {loading ? <Spinner /> : error ? <ErrorState message={error} onRetry={reload} /> : (
            <>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featured.map((s) => <ServiceCard key={s._id} service={s} variant="compact" />)}
              </div>
              <div className="mt-10 text-center">
                <Link to="/services" className="btn-primary px-7 py-3">View All Services <ArrowRight size={16} /></Link>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Why choose us */}
      <section className="section">
        <div className="container-page">
          <SectionHeading eyebrow="Why choose us" title="Why Choose Maisha Power Guidance and Counselling Center?" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card flex gap-4 p-6">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-sage-100 text-sage-700"><Icon size={22} /></span>
                <div>
                  <h3 className="text-lg">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery locations */}
      <section className="section bg-teal-900 text-white">
        <div className="container-page">
          <SectionHeading light eyebrow="Where we serve" title="Counselling that comes to you" text="Counselling and mentorship services can be offered at the places where people live, learn, worship and work." />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {PLACES.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center rounded-3xl bg-white/10 p-6 text-center ring-1 ring-white/15 transition hover:bg-white/15">
                <Icon size={30} className="text-sage-300" />
                <p className="mt-3 text-sm font-semibold">{label}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-xl text-center text-teal-100">Services can also be arranged directly with individual clients.</p>
        </div>
      </section>

      <PricingSection preview />
      <ContactSection />
    </>
  );
}
