import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CalendarPlus, Phone, MessageCircle, Info } from 'lucide-react';
import { Spinner, ErrorState } from '../components/ui';
import ServiceCard from '../components/ServiceCard';
import NotFound from './NotFound';
import { useData } from '../context/DataContext';
import { useOrder } from '../context/OrderContext';
import { iconFor } from '../utils/icons';
import { formatKES } from '../utils/format';
import { whatsappUrl } from '../utils/whatsapp';
import { SITE } from '../config/site';

export default function ServiceDetail() {
  const { slug } = useParams();
  const { services, packages, loading, error, reload } = useData();
  const { openOrder, openQuote } = useOrder();

  if (loading) return <Spinner className="min-h-[60vh]" />;
  if (error) return <div className="container-page py-16"><ErrorState message={error} onRetry={reload} /></div>;

  const service = services.find((s) => s.slug === slug);
  if (!service) return <NotFound title="Service not found" text="That service may have been renamed or is no longer available." />;

  const Icon = iconFor(service.icon);
  const individual = packages.find((p) => p.category === 'individual');
  const family = packages.find((p) => p.category === 'family');
  const group = packages.filter((p) => p.category === 'group' && !p.isCustom).sort((a, b) => a.price - b.price)[0];
  const related = services.filter((s) => s._id !== service._id).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-b from-teal-900 to-teal-800 py-12 text-white sm:py-16">
        <div className="container-page">
          <Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-sage-300 hover:text-white"><ArrowLeft size={16} /> All services</Link>
          <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-center">
            <span className="grid h-20 w-20 shrink-0 place-items-center rounded-3xl bg-white/10 text-sage-300 ring-1 ring-white/20"><Icon size={38} /></span>
            <div>
              <h1 className="text-3xl !text-white sm:text-4xl">{service.name}</h1>
              <p className="mt-2 max-w-2xl text-teal-100">{service.shortDescription}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-page grid gap-10 lg:grid-cols-3">
          <div className="space-y-8 lg:col-span-2">
            <div className="space-y-4 text-base leading-relaxed">
              {service.description.split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            </div>

            {service.highlights?.length > 0 && (
              <div className="card p-6 sm:p-8">
                <h2 className="text-2xl">What this service includes</h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {service.highlights.map((h) => (
                    <li key={h} className="flex gap-2.5 text-sm"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-sage-600" />{h}</li>
                  ))}
                </ul>
              </div>
            )}

            {service.disclaimer && (
              <div className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
                <Info className="mt-0.5 shrink-0 text-amber-600" size={20} />
                <p><strong>Please note: </strong>{service.disclaimer}</p>
              </div>
            )}
          </div>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
            <div className="card p-6">
              <h3 className="text-xl">Pricing</h3>
              {service.pricingType === 'quotation' ? (
                <p className="mt-3 text-sm text-ink-500">The fee for this service is confirmed by the center when you make a request.</p>
              ) : (
                <ul className="mt-3 divide-y divide-teal-900/5 text-sm">
                  {individual && <li className="flex justify-between py-2"><span>Individual</span><strong>{formatKES(individual.price)}</strong></li>}
                  {family && <li className="flex justify-between py-2"><span>Family</span><strong>{formatKES(family.price)}</strong></li>}
                  {group && <li className="flex justify-between py-2"><span>Group (from)</span><strong>{formatKES(group.price)}</strong></li>}
                  <li className="flex justify-between py-2"><span>Institutions</span><strong>Custom quote</strong></li>
                </ul>
              )}
              <p className="mt-3 text-xs text-ink-500">Final fees are confirmed by the center. <Link to="/services#pricing" className="font-semibold text-teal-700 underline">See full pricing</Link></p>
              <button onClick={() => openOrder({ serviceId: service._id })} className="btn-primary mt-5 w-full py-3"><CalendarPlus size={16} /> Order Service</button>
              {service.category === 'institutional' && (
                <button onClick={() => openQuote({ requestedService: 'School talk' })} className="btn-outline mt-2 w-full">Request a Custom Quotation</button>
              )}
            </div>

            <div className="card p-6">
              <h3 className="text-xl">Questions?</h3>
              <p className="mt-1 text-sm text-ink-500">Speak to us before you book.</p>
              <div className="mt-4 flex flex-col gap-2">
                <a href={`tel:${SITE.phones[0].tel}`} className="btn-outline"><Phone size={16} /> Call {SITE.phones[0].display}</a>
                <a href={whatsappUrl(`Hello Maisha Power Guidance and Counselling Center, I would like to ask about "${service.name}".`)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><MessageCircle size={16} /> WhatsApp us</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section bg-white/60 pt-12">
          <div className="container-page">
            <h2 className="mb-8 text-2xl sm:text-3xl">Other services you may need</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((s) => <ServiceCard key={s._id} service={s} variant="compact" />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
