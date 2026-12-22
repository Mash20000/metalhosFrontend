import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Plus } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Modal, Spinner, ErrorState, EmptyState, Field } from '../ui';
import { TableWrap, Th, Td, toLines, fromLines } from './shared';
import { SERVICE_ICONS } from '../../utils/icons';

const BLANK = {
  name: '', shortDescription: '', description: '', highlights: [], disclaimer: '', category: 'counselling',
  icon: 'heart', price: '', pricingType: 'per_session', image: '', featured: false, sortOrder: 0, isActive: true,
};

function ServiceForm({ service, onClose, onSaved }) {
  const [form, setForm] = useState({ ...BLANK, ...service, price: service?.price ?? '', highlightsText: toLines(service?.highlights) });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      name: form.name, shortDescription: form.shortDescription, description: form.description,
      highlights: fromLines(form.highlightsText), disclaimer: form.disclaimer, category: form.category, icon: form.icon,
      price: form.price === '' ? null : Number(form.price), pricingType: form.pricingType, image: form.image,
      featured: form.featured, sortOrder: Number(form.sortOrder) || 0, isActive: form.isActive,
    };
    try {
      if (service?._id) await api.put(`/services/${service._id}`, payload);
      else await api.post('/services', payload);
      toast.success('Service saved');
      onSaved();
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <Modal title={service?._id ? 'Edit service' : 'New service'} onClose={onClose} wide>
      <form onSubmit={submit} className="space-y-4">
        <Field label="Name" required><input required className="input mt-1.5" value={form.name} onChange={set('name')} /></Field>
        <Field label="Short description (cards)" required><textarea required rows={2} maxLength={300} className="input mt-1.5" value={form.shortDescription} onChange={set('shortDescription')} /></Field>
        <Field label="Full description" hint="Leave a blank line between paragraphs." required><textarea required rows={7} className="input mt-1.5" value={form.description} onChange={set('description')} /></Field>
        <Field label="What it includes (one per line)"><textarea rows={5} className="input mt-1.5" value={form.highlightsText} onChange={set('highlightsText')} /></Field>
        <Field label="Important note / disclaimer (optional)"><textarea rows={2} className="input mt-1.5" value={form.disclaimer} onChange={set('disclaimer')} /></Field>
        <div className="grid gap-4 sm:grid-cols-3">
          <Field label="Category"><select className="input mt-1.5" value={form.category} onChange={set('category')}>{['counselling', 'mentorship', 'institutional', 'medical'].map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Icon"><select className="input mt-1.5" value={form.icon} onChange={set('icon')}>{Object.keys(SERVICE_ICONS).map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Pricing type"><select className="input mt-1.5" value={form.pricingType} onChange={set('pricingType')}><option value="per_session">Per session (uses pricing packages)</option><option value="quotation">Fee confirmed by center</option></select></Field>
          <Field label="Image URL (optional)"><input className="input mt-1.5" value={form.image} onChange={set('image')} placeholder="/images/service.jpg" /></Field>
          <Field label="Display order"><input type="number" className="input mt-1.5" value={form.sortOrder} onChange={set('sortOrder')} /></Field>
          <Field label="Reference price KSh (optional)"><input type="number" min="0" className="input mt-1.5" value={form.price} onChange={set('price')} /></Field>
        </div>
        <div className="flex flex-wrap gap-6 text-sm font-semibold">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.featured} onChange={set('featured')} /> Show on home page</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={set('isActive')} /> Visible on website</label>
        </div>
        <button disabled={busy} className="btn-primary w-full py-3">{busy ? 'Saving…' : 'Save service'}</button>
      </form>
    </Modal>
  );
}

export default function ServicesTab() {
  const [services, setServices] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  const load = useCallback(() => {
    setError('');
    api.get('/services/admin/all').then((r) => setServices(r.data.services)).catch((e) => setError(errorMessage(e)));
  }, []);
  useEffect(load, [load]);

  const remove = async (s) => {
    if (!window.confirm(`Delete "${s.name}" permanently? Existing orders keep the service name. (To hide it instead, untick "Visible on website".)`)) return;
    try { await api.delete(`/services/${s._id}`); toast.success('Service deleted'); load(); } catch (err) { toast.error(errorMessage(err)); }
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!services) return <Spinner />;
  return (
    <div>
      <div className="mb-4 flex justify-end"><button onClick={() => setEditing({})} className="btn-primary btn-sm"><Plus size={14} /> Add service</button></div>
      {services.length === 0 ? <EmptyState title="No services yet" text="Run `npm run seed` in the backend or add one." /> : (
        <TableWrap>
          <thead className="bg-teal-50/60"><tr><Th>Order</Th><Th>Name</Th><Th>Category</Th><Th>Pricing</Th><Th>Home</Th><Th>Visible</Th><Th> </Th></tr></thead>
          <tbody>
            {services.map((s) => (
              <tr key={s._id} className="border-t border-teal-900/5">
                <Td>{s.sortOrder}</Td>
                <Td className="font-semibold text-teal-900">{s.name}</Td>
                <Td className="capitalize">{s.category}</Td>
                <Td>{s.pricingType === 'quotation' ? 'Center confirms' : 'Packages'}</Td>
                <Td>{s.featured ? 'Yes' : '—'}</Td>
                <Td>{s.isActive ? 'Yes' : <span className="text-red-600">Hidden</span>}</Td>
                <Td className="space-x-2 whitespace-nowrap text-right"><button className="btn-outline btn-sm" onClick={() => setEditing(s)}>Edit</button><button className="btn-danger btn-sm" onClick={() => remove(s)}>Delete</button></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      {editing && <ServiceForm service={editing._id ? editing : null} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </div>
  );
}
