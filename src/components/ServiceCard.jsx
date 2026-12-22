import { Link } from 'react-router-dom';
import { ArrowRight, CalendarPlus } from 'lucide-react';
import { iconFor } from '../utils/icons';
import { useOrder } from '../context/OrderContext';
import SiteImage from './SiteImage';

export default function ServiceCard({ service, variant = 'full' }) {
  const { openOrder } = useOrder();
  const Icon = iconFor(service.icon);

  return (
    <article className="card group flex h-full flex-col overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      {service.image && (
        <SiteImage src={service.image} alt="" className="-mx-6 -mt-6 mb-5 h-40 w-[calc(100%+3rem)] object-cover" />
      )}
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-teal-50 text-teal-700 transition group-hover:bg-teal-800 group-hover:text-sage-200">
        <Icon size={26} />
      </span>
      <h3 className="mt-5 text-xl leading-snug">{service.name}</h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-500">{service.shortDescription}</p>

      {variant === 'compact' ? (
        <Link to={`/services/${service.slug}`} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-teal-800 hover:gap-2.5 transition-all">
          Learn More <ArrowRight size={16} />
        </Link>
      ) : (
        <div className="mt-5 flex flex-wrap gap-2">
          <Link to={`/services/${service.slug}`} className="btn-outline btn-sm">Service Details</Link>
          <button onClick={() => openOrder({ serviceId: service._id })} className="btn-primary btn-sm">
            <CalendarPlus size={14} /> Order Service
          </button>
        </div>
      )}
    </article>
  );
}
