import { Link } from 'react-router-dom';
import { Check, Info, Building2, User, Users, UsersRound } from 'lucide-react';
import { SectionHeading, Spinner, ErrorState } from './ui';
import { useData } from '../context/DataContext';
import { useOrder } from '../context/OrderContext';
import { formatKES } from '../utils/format';

function PriceCard({ icon: Icon, title, price, unit, features = [], note, cta, onClick, highlight = false }) {
  return (
    <div className={`card relative flex flex-col p-7 ${highlight ? 'ring-2 ring-sage-400' : ''}`}>
      {highlight && <span className="absolute -top-3 left-7 rounded-full bg-sage-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-950">Most requested</span>}
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon size={24} /></span>
      <h3 className="mt-4 text-xl">{title}</h3>
      <div className="mt-3">
        {price}
        {unit && <span className="ml-1.5 text-sm text-ink-500">{unit}</span>}
      </div>
      <ul className="mt-5 flex-1 space-y-2.5 text-sm">
        {features.map((f) => (
          <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-sage-600" />{f}</li>
        ))}
      </ul>
      {note && <p className="mt-4 text-xs text-ink-500">{note}</p>}
      <button onClick={onClick} className={`${highlight ? 'btn-primary' : 'btn-outline'} mt-6`}>{cta}</button>
    </div>
  );
}

const Big = ({ children }) => <span className="font-display text-3xl font-semibold text-teal-900">{children}</span>;

// preview = true on the Home page (cards only); false on the Services page (cards + group tiers + institutional details).
export default function PricingSection({ preview = false }) {
  const { packages, loading, error, reload } = useData();
  const { openOrder, openQuote } = useOrder();

  const individual = packages.find((p) => p.category === 'individual');
  const family = packages.find((p) => p.category === 'family');
  const groupTiers = packages.filter((p) => p.category === 'group').sort((a, b) => a.minParticipants - b.minParticipants);
  const institutional = packages.find((p) => p.category === 'institutional');
  const cheapestGroup = groupTiers.find((t) => !t.isCustom);

  return (
    <section id="pricing" className="section scroll-mt-20 bg-cream-200/50">
      <div className="container-page">
        <SectionHeading
          eyebrow="Pricing"
          title="Clear, affordable pricing"
          text="Transparent session fees for individuals, families and groups, with tailored quotations for schools, churches and organisations."
        />

        {loading ? <Spinner /> : error ? <ErrorState message={error} onRetry={reload} /> : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {individual && (
                <PriceCard
                  icon={User} title={individual.name} price={<Big>{formatKES(individual.price)}</Big>} unit={individual.unit}
                  features={individual.features} cta="Book Individual Session" highlight
                  onClick={() => openOrder({ counsellingType: 'Individual' })}
                />
              )}
              {family && (
                <PriceCard
                  icon={Users} title={family.name} price={<Big>{formatKES(family.price)}</Big>} unit={family.unit}
                  features={family.features} cta="Book Family Session"
                  onClick={() => openOrder({ counsellingType: 'Family' })}
                />
              )}
              {cheapestGroup && (
                <PriceCard
                  icon={UsersRound} title="Group Counselling"
                  price={<><span className="text-sm text-ink-500">from </span><Big>{formatKES(cheapestGroup.price)}</Big></>} unit="per group session"
                  features={['For groups of 3 or more people', 'Price depends on group size', 'See the tiers below']}
                  note="Suggested starting packages; may be adjusted for group size, duration, venue and requirements."
                  cta="Book Group Session" onClick={() => openOrder({ counsellingType: 'Group' })}
                />
              )}
              {institutional && (
                <PriceCard
                  icon={Building2} title="Institutional Counselling and Talks"
                  price={<span className="font-display text-2xl font-semibold text-teal-900">Custom quotation</span>}
                  features={institutional.features}
                  note={institutional.note || 'Final pricing is subject to confirmation by the center.'}
                  cta="Request a Custom Quotation" onClick={() => openQuote()}
                />
              )}
            </div>

            {preview ? (
              <div className="mt-10 text-center">
                <Link to="/services#pricing" className="btn-primary">View Full Pricing</Link>
              </div>
            ) : (
              groupTiers.length > 0 && (
                <div className="card mx-auto mt-12 max-w-3xl overflow-hidden">
                  <div className="border-b border-teal-900/10 bg-teal-50/60 px-6 py-4">
                    <h3 className="text-xl">Group counselling packages</h3>
                    <p className="mt-0.5 text-sm text-ink-500">Suggested starting prices per group session.</p>
                  </div>
                  <div className="overflow-x-auto"><table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-xs uppercase tracking-wider text-ink-500">
                        <th className="px-6 py-3 font-bold">Number of participants</th>
                        <th className="px-6 py-3 text-right font-bold">Suggested price</th>
                      </tr>
                    </thead>
                    <tbody>
                      {groupTiers.map((t) => (
                        <tr key={t._id} className="border-t border-teal-900/5">
                          <td className="px-6 py-3.5 font-semibold text-teal-900">{t.label || `${t.minParticipants}–${t.maxParticipants}`}</td>
                          <td className="px-6 py-3.5 text-right font-semibold">
                            {t.isCustom ? (
                              <button onClick={() => openQuote({ requestedService: 'Large group counselling' })} className="text-teal-700 underline underline-offset-2 hover:text-teal-900">Custom quotation</button>
                            ) : formatKES(t.price)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table></div>
                  <p className="flex gap-2 border-t border-teal-900/10 bg-cream-100 px-6 py-4 text-xs text-ink-500">
                    <Info size={16} className="mt-0.5 shrink-0 text-teal-600" />
                    Group counselling prices are suggested starting packages and may be adjusted depending on the group size, duration, venue and specific requirements. The center will confirm the final price with you.
                  </p>
                </div>
              )
            )}
          </>
        )}
      </div>
    </section>
  );
}
