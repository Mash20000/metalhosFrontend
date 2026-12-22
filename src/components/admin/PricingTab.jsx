import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Plus } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Modal, Spinner, ErrorState, EmptyState, Field } from '../ui';
import { TableWrap, Th, Td, toLines, fromLines } from './shared';
import { formatKES } from '../../utils/format';

const BLANK = { category: 'group', name: 'Group Counselling', label: '', minParticipants: 3, maxParticipants: '', price: '', unit: 'per group session', isCustom: false, note: '', sortOrder: 0, isActive: true };

function PackageForm({ pkg, onClose, onSaved }) {
  const [form, setForm] = useState({ ...BLANK, ...pkg, maxParticipants: pkg?.maxParticipants ?? '', price: pkg?.price ?? '', featuresText: toLines(pkg?.features) });
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    const payload = {
      category: form.category, name: form.name, label: form.label, minParticipants: Number(form.minParticipants) || 1,
      maxParticipants: form.maxParticipants === '' ? null : Number(form.maxParticipants),
      price: form.isCustom || form.price === '' ? null : Number(form.price),
      unit: form.unit, isCustom: form.isCustom, features: fromLines(form.featuresText), note: form.note,
      sortOrder: Number(form.sortOrder) || 0, isActive: form.isActive,
    };
    try {
      if (pkg?._id) await api.put(`/pricing/${pkg._id}`, payload);
      else await api.post('/pricing', payload);
      toast.success('Pricing saved');
      onSaved();
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <Modal title={pkg?._id ? 'Edit pricing package' : 'New pricing package'} onClose={onClose}>
      <form onSubmit={submit} className="space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Category"><select className="input mt-1.5" value={form.category} onChange={set('category')}>{['individual', 'family', 'group', 'institutional'].map((c) => <option key={c}>{c}</option>)}</select></Field>
          <Field label="Name" required><input required className="input mt-1.5" value={form.name} onChange={set('name')} /></Field>
          <Field label="Label (e.g. 3–5 people)"><input className="input mt-1.5" value={form.label} onChange={set('label')} /></Field>
          <Field label="Unit"><input className="input mt-1.5" value={form.unit} onChange={set('unit')} /></Field>
          <Field label="Min participants"><input type="number" min="1" className="input mt-1.5" value={form.minParticipants} onChange={set('minParticipants')} /></Field>
          <Field label="Max participants" hint="Leave empty for no limit."><input type="number" min="1" className="input mt-1.5" value={form.maxParticipants} onChange={set('maxParticipants')} /></Field>
          <Field label="Price (KSh)"><input type="number" min="0" disabled={form.isCustom} className="input mt-1.5 disabled:bg-gray-100" value={form.isCustom ? '' : form.price} onChange={set('price')} /></Field>
          <Field label="Display order"><input type="number" className="input mt-1.5" value={form.sortOrder} onChange={set('sortOrder')} /></Field>
        </div>
        <Field label="Features (one per line)"><textarea rows={3} className="input mt-1.5" value={form.featuresText} onChange={set('featuresText')} /></Field>
        <Field label="Note (optional)"><input className="input mt-1.5" value={form.note} onChange={set('note')} /></Field>
        <div className="flex flex-wrap gap-6 text-sm font-semibold">
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isCustom} onChange={set('isCustom')} /> Custom quotation (no fixed price)</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={set('isActive')} /> Visible on website</label>
        </div>
        <button disabled={busy} className="btn-primary w-full py-3">{busy ? 'Saving…' : 'Save package'}</button>
      </form>
    </Modal>
  );
}

export default function PricingTab() {
  const [packages, setPackages] = useState(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null);

  const load = useCallback(() => {
    setError('');
    api.get('/pricing/admin/all').then((r) => setPackages(r.data.packages)).catch((e) => setError(errorMessage(e)));
  }, []);
  useEffect(load, [load]);

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.name} ${p.label}"?`)) return;
    try { await api.delete(`/pricing/${p._id}`); toast.success('Package deleted'); load(); } catch (err) { toast.error(errorMessage(err)); }
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!packages) return <Spinner />;
  return (
    <div>
      <p className="mb-4 text-sm text-ink-500">These packages drive the pricing cards, the group table and the fee calculated on new orders.</p>
      <div className="mb-4 flex justify-end"><button onClick={() => setEditing({})} className="btn-primary btn-sm"><Plus size={14} /> Add package</button></div>
      {packages.length === 0 ? <EmptyState title="No pricing packages" text="Run `npm run seed` in the backend or add one." /> : (
        <TableWrap>
          <thead className="bg-teal-50/60"><tr><Th>Category</Th><Th>Name</Th><Th>Participants</Th><Th>Price</Th><Th>Visible</Th><Th> </Th></tr></thead>
          <tbody>
            {packages.map((p) => (
              <tr key={p._id} className="border-t border-teal-900/5">
                <Td className="capitalize">{p.category}</Td>
                <Td className="font-semibold text-teal-900">{p.name}{p.label && <span className="block text-xs font-normal text-ink-500">{p.label}</span>}</Td>
                <Td>{p.minParticipants}{p.maxParticipants ? `–${p.maxParticipants}` : '+'}</Td>
                <Td>{p.isCustom ? 'Custom quotation' : `${formatKES(p.price)} ${p.unit}`}</Td>
                <Td>{p.isActive ? 'Yes' : <span className="text-red-600">Hidden</span>}</Td>
                <Td className="space-x-2 whitespace-nowrap text-right"><button className="btn-outline btn-sm" onClick={() => setEditing(p)}>Edit</button><button className="btn-danger btn-sm" onClick={() => remove(p)}>Delete</button></Td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      )}
      {editing && <PackageForm pkg={editing._id ? editing : null} onClose={() => setEditing(null)} onSaved={() => { setEditing(null); load(); }} />}
    </div>
  );
}
