import ServiceCard from '../components/ServiceCard';
import PricingSection from '../components/PricingSection';
import { Spinner, ErrorState, EmptyState } from '../components/ui';
import { useData } from '../context/DataContext';

export default function Services() {
  const { services, loading, error, reload } = useData();

  return (
    <>
      <section className="bg-gradient-to-b from-teal-900 to-teal-800 py-14 text-white sm:py-20">
        <div className="container-page max-w-3xl text-center">
          <p className="eyebrow !text-sage-300">Our services</p>
          <h1 className="mt-3 text-4xl !text-white sm:text-5xl">Counselling and support, tailored to you</h1>
          <p className="mt-4 text-teal-100">
            Browse everything we offer. Open a service to read the full details, or order it straight away.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-page">
          {loading ? <Spinner /> : error ? <ErrorState message={error} onRetry={reload} /> : services.length === 0 ? (
            <EmptyState title="Services are being updated" text="Please check back shortly, or contact us directly to ask about a service." />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => <ServiceCard key={s._id} service={s} />)}
            </div>
          )}

        </div>
      </section>

      <PricingSection />
    </>
  );
}
