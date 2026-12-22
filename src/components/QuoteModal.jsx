import { useState } from 'react';
import { toast } from 'react-toastify';
import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { Modal, Field } from './ui';
import api, { errorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { INSTITUTION_TYPES } from '../config/site';
import { KE_PHONE, cleanPhone, todayISO } from '../utils/format';
import { whatsappUrl } from '../utils/whatsapp';

const REQUESTED = [
  'School talk',
  'Church mental wellness programme',
  'Workplace counselling',
  'Organisational workshop',
  'Community mental wellness programme',
  'Large group counselling',
  'Other (describe below)',
];

export default function QuoteModal({ preset, onClose }) {
  const { user } = useAuth();
  const [form, setForm] = useState({
    institutionName: '',
    institutionType: 'School',
    contactPerson: user?.fullName || '',
    phone: user?.phone || '',
    email: user?.email || '',
    requestedService: preset.requestedService || REQUESTED[0],
    participants: '',
    preferredDate: '',
    location: '',
    requirements: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(null);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.institutionName.trim().length < 2) e.institutionName = 'Enter the institution name';
    if (form.contactPerson.trim().length < 2) e.contactPerson = 'Enter a contact person';
    if (!KE_PHONE.test(cleanPhone(form.phone))) e.phone = 'Enter a valid Kenyan number, e.g. 0798820398';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!(Number(form.participants) >= 1)) e.participants = 'Enter the expected number of participants';
    if (!form.preferredDate) e.preferredDate = 'Choose a preferred date';
    else if (form.preferredDate < todayISO()) e.preferredDate = 'The date cannot be in the past';
    if (form.location.trim().length < 2) e.location = 'Enter the location';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return toast.error('Please correct the highlighted fields');
    setSubmitting(true);
    try {
      await api.post('/institutional-requests', {
        ...form,
        phone: cleanPhone(form.phone),
        participants: Number(form.participants),
      });
      setDone({ ...form });
      toast.success('Quotation request sent');
    } catch (err) {
      const fe = err.response?.data?.errors;
      if (Array.isArray(fe)) setErrors(Object.fromEntries(fe.map((x) => [x.field, x.message])));
      toast.error(errorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    const msg = `QUOTATION REQUEST - MAISHA POWER COUNSELLING CENTER\n\nInstitution: ${done.institutionName} (${done.institutionType})\nContact: ${done.contactPerson}, ${done.phone}\nService: ${done.requestedService}\nParticipants: ${done.participants}\nPreferred date: ${done.preferredDate}\nLocation: ${done.location}\n\nPlease send us a quotation.`;
    return (
      <Modal title="Quotation request received" onClose={onClose}>
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-900">
            <CheckCircle2 className="mt-0.5 shrink-0" />
            <p className="text-sm"><strong>Thank you.</strong> Your request for <strong>{done.institutionName}</strong> has been saved. The center will review it and contact you on {done.phone} with a quotation. Final pricing is subject to confirmation by the center.</p>
          </div>
          <p className="text-sm text-ink-500">Want a faster response? You can also send the details on WhatsApp (optional).</p>
          <div className="flex flex-wrap gap-2">
            <a href={whatsappUrl(msg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><MessageCircle size={16} /> Send on WhatsApp</a>
            <button onClick={onClose} className="btn-outline">Close</button>
          </div>
        </div>
      </Modal>
    );
  }

  const inp = (k) => `input mt-1.5 ${errors[k] ? 'input-error' : ''}`;
  return (
    <Modal title="Request a custom quotation" onClose={onClose} wide>
      <form onSubmit={submit} noValidate className="space-y-4">
        <p className="text-sm text-ink-500">For schools, churches, workplaces, organisations and community programmes. Final pricing is subject to confirmation by the center.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Institution name" required error={errors.institutionName}><input className={inp('institutionName')} value={form.institutionName} onChange={set('institutionName')} /></Field>
          <Field label="Type of institution" required error={errors.institutionType}>
            <select className={inp('institutionType')} value={form.institutionType} onChange={set('institutionType')}>{INSTITUTION_TYPES.map((t) => <option key={t}>{t}</option>)}</select>
          </Field>
          <Field label="Contact person" required error={errors.contactPerson}><input className={inp('contactPerson')} value={form.contactPerson} onChange={set('contactPerson')} /></Field>
          <Field label="Phone number" required error={errors.phone}><input className={inp('phone')} value={form.phone} onChange={set('phone')} inputMode="tel" placeholder="07XX XXX XXX" /></Field>
          <Field label="Email (optional)" error={errors.email}><input type="email" className={inp('email')} value={form.email} onChange={set('email')} /></Field>
          <Field label="Requested service" required error={errors.requestedService}>
            <select className={inp('requestedService')} value={form.requestedService} onChange={set('requestedService')}>
              {[...new Set([form.requestedService, ...REQUESTED])].map((r) => <option key={r}>{r}</option>)}
            </select>
          </Field>
          <Field label="Expected participants" required error={errors.participants}><input type="number" min="1" className={inp('participants')} value={form.participants} onChange={set('participants')} /></Field>
          <Field label="Preferred date" required error={errors.preferredDate}><input type="date" min={todayISO()} className={inp('preferredDate')} value={form.preferredDate} onChange={set('preferredDate')} /></Field>
          <Field label="Location" required error={errors.location} className="sm:col-span-2"><input className={inp('location')} value={form.location} onChange={set('location')} placeholder="e.g. School name and town" /></Field>
          <Field label="Additional requirements (optional)" error={errors.requirements} className="sm:col-span-2"><textarea rows={3} maxLength={1500} className="input mt-1.5" value={form.requirements} onChange={set('requirements')} /></Field>
        </div>
        <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
          {submitting ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : 'Send quotation request'}
        </button>
      </form>
    </Modal>
  );
}
