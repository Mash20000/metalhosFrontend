import { Link } from 'react-router-dom';
import { Target, Eye, HeartHandshake, Lock, BadgeCheck, Handshake, Scale, Sparkles, Globe2, MapPin, Phone, MessageCircle, Church, School, Building2, Briefcase } from 'lucide-react';
import { SectionHeading } from '../components/ui';
import ContactSection from '../components/ContactSection';
import { SITE } from '../config/site';
import { useOrder } from '../context/OrderContext';

const VALUES = [
  { icon: HeartHandshake, title: 'Compassion', text: 'We meet every person with warmth and understanding.' },
  { icon: Lock, title: 'Confidentiality', text: 'Your story is protected and shared only as the law and safety require.' },
  { icon: BadgeCheck, title: 'Professionalism', text: 'We work with care, structure and accountability.' },
  { icon: Handshake, title: 'Respect', text: 'Every client is treated with dignity, whatever their circumstances.' },
  { icon: Scale, title: 'Integrity', text: 'We are honest about what we can and cannot offer.' },
  { icon: Sparkles, title: 'Empowerment', text: 'We help people discover their own strengths and choices.' },
  { icon: Globe2, title: 'Inclusivity', text: 'Our services are open to people of every background and belief.' },
];

export default function Profile() {
  const { openOrder } = useOrder();
  return (
    <>
      <section className="bg-gradient-to-b from-teal-900 to-teal-800 py-14 text-white sm:py-20">
        <div className="container-page max-w-3xl text-center">
          <p className="eyebrow !text-sage-300">About us</p>
          <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Maisha Power Guidance and Counselling Center</h1>
          <p className="mt-4 text-teal-100">Compassionate counselling, mentorship and emotional support in Nakuru, Kenya.</p>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Who we are</p>
            <h2 className="mt-2 text-3xl sm:text-4xl">A safe place to be heard</h2>
            <div className="mt-5 space-y-4 leading-relaxed">
              <p>Maisha Power Guidance and Counselling Center is a mental health and counselling service based in Nakuru, Kenya. We support individuals, families, young people, schools, churches, workplaces and organisations through counselling, mentorship, emotional support and mental wellness education.</p>
              <p>&ldquo;Maisha&rdquo; means life. We believe that with the right support, people can find strength, rebuild relationships and move forward with hope.</p>
            </div>
          </div>
          <div className="grid gap-5">
            <div className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Target size={22} /></span>
              <h3 className="mt-3 text-xl">Our mission</h3>
              <p className="mt-2 text-sm leading-relaxed">To promote mental wellness and personal growth through compassionate, accessible, and professional counselling, mentorship, and emotional support services.</p>
            </div>
            <div className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-sage-100 text-sage-700"><Eye size={22} /></span>
              <h3 className="mt-3 text-xl">Our vision</h3>
              <p className="mt-2 text-sm leading-relaxed">To build healthier individuals, stronger families, and empowered communities through accessible mental health support.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-white/60">
        <div className="container-page">
          <SectionHeading eyebrow="What guides us" title="Our core values" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-6">
                <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon size={22} /></span>
                <h3 className="mt-3 text-lg">{title}</h3>
                <p className="mt-1 text-sm text-ink-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="mt-2 text-3xl">Counselling centred on you</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed">
              {[
                'We listen first. Your experience and goals guide the work.',
                'We use practical, supportive conversations to build understanding, coping skills and resilience.',
                'We involve family members only where appropriate and with your agreement.',
                'We are clear about our role: where specialist medical or psychiatric care is needed, we refer or help you reach it.',
                'We move at your pace and never pressure you to share more than you are ready to.',
              ].map((t) => <li key={t} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage-500" />{t}</li>)}
            </ul>
          </div>
          <div className="card self-start p-7">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-800 text-sage-200"><Lock size={22} /></span>
            <h3 className="mt-4 text-2xl">Our commitment to confidentiality and dignity</h3>
            <p className="mt-3 text-sm leading-relaxed">
              What you share in counselling is treated as private. In rare situations, such as a serious risk of harm to you or to someone
              else, or where the law requires it, information may need to be shared with appropriate people. We will explain this clearly.
              Read more in our <Link to="/privacy" className="font-bold text-teal-700 underline">Privacy Policy</Link> and{' '}
              <Link to="/terms" className="font-bold text-teal-700 underline">Terms and Conditions</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section bg-teal-900 text-white">
        <div className="container-page">
          <SectionHeading light eyebrow="Where we serve" title="Service delivery locations" text="Based in Nakuru, we offer counselling and mentorship at the center and at agreed locations." />
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[[Church, 'Churches'], [School, 'Schools'], [Building2, 'Organisations'], [Briefcase, 'Workplaces']].map(([Icon, label]) => (
              <div key={label} className="flex flex-col items-center rounded-3xl bg-white/10 p-6 ring-1 ring-white/15"><Icon className="text-sage-300" size={28} /><p className="mt-2 text-sm font-semibold">{label}</p></div>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-teal-100">Other agreed locations and one-to-one arrangements with individual clients are also available.</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-2 text-sm"><MapPin size={16} className="text-sage-300" /> {SITE.location}</span>
            {SITE.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn-accent btn-sm"><Phone size={14} /> {p.display}</a>)}
            <button onClick={() => openOrder()} className="btn-outline btn-sm !bg-transparent !text-white !border-white/40 hover:!bg-white/10"><MessageCircle size={14} /> Book a session</button>
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
