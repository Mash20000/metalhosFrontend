import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { CheckCircle2, Loader2, MessageCircle, Info, Copy } from 'lucide-react';
import { Modal, Field, StatusBadge } from './ui';
import api, { errorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { COUNSELLING_TYPES, LOCATIONS } from '../config/site';
import { KE_PHONE, cleanPhone, todayISO, amountLabel, formatDateLong, formatTime } from '../utils/format';
import { estimateFee } from '../utils/pricing';
import { orderWhatsappUrl } from '../utils/whatsapp';

const DEFAULT_PARTICIPANTS = { Individual: 1, Family: 2, Group: 3, Institutional: 1 };

export default function OrderModal({ preset, onClose }) {
  const { user } = useAuth();
  const { services, packages, loading } = useData();

  const presetService = services.find((s) => s._id === preset.serviceId);
  const initialType = preset.counsellingType || (presetService?.category === 'institutional' ? 'Institutional' : 'Individual');

  const [form, setForm] = useState({
    customerName: user?.fullName || '',
    phone: user?.phone || '',
    email: user?.email || '',
    serviceId: preset.serviceId || '',
    counsellingType: initialType,
    participants: DEFAULT_PARTICIPANTS[initialType],
    preferredDate: '',
    preferredTime: '',
    location: 'At the center',
    additionalInformation: '',
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [popupOpened, setPopupOpened] = useState(false);

  const service = services.find((s) => s._id === form.serviceId);
  const showParticipants = form.counsellingType !== 'Individual';
  const fee = useMemo(
    () => estimateFee({ service, counsellingType: form.counsellingType, participants: form.participants, packages }),
    [service, form.counsellingType, form.participants, packages]
  );

  const set = (k) => (e) => {
    const value = e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };
  const setType = (t) => {
    setForm((f) => ({ ...f, counsellingType: t, participants: DEFAULT_PARTICIPANTS[t] }));
    setErrors((er) => ({ ...er, counsellingType: undefined, participants: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.customerName.trim().length < 2) e.customerName = 'Please enter your full name';
    if (!KE_PHONE.test(cleanPhone(form.phone))) e.phone = 'Enter a valid Kenyan number, e.g. 0798820398';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!form.serviceId) e.serviceId = 'Please select a service';
    const n = Number(form.participants);
    if (!Number.isInteger(n) || n < 1) e.participants = 'Enter the number of participants';
    else if (form.counsellingType === 'Family' && n < 2) e.participants = 'Family sessions need at least 2 people';
    else if (form.counsellingType === 'Group' && n < 3) e.participants = 'Group sessions are for 3 or more people';
    if (!form.preferredDate) e.preferredDate = 'Choose a preferred date';
    else if (form.preferredDate < todayISO()) e.preferredDate = 'The date cannot be in the past';
    if (!form.preferredTime) e.preferredTime = 'Choose a preferred time';
    if (form.additionalInformation.length > 500) e.additionalInformation = 'Please keep this under 500 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) {
      toast.error('Please correct the highlighted fields');
      return;
    }
    // Open the tab NOW (inside the click) so browsers do not block it; we point it at WhatsApp after saving.
    let wa = null;
    try {
      wa = window.open('', '_blank');
      if (wa) {
        wa.opener = null;
        wa.document.title = 'Opening WhatsApp…';
        wa.document.body.style.cssText = 'font-family:sans-serif;padding:2rem;color:#0f3b3d';
        wa.document.body.textContent = 'Saving your request, then opening WhatsApp…';
      }
    } catch { wa = null; }

    setSubmitting(true);
    try {
      const payload = {
        ...form,
        participants: form.counsellingType === 'Individual' ? 1 : Number(form.participants),
        customerName: form.customerName.trim(),
        phone: cleanPhone(form.phone),
        email: form.email.trim(),
        additionalInformation: form.additionalInformation.trim(),
      };
      const { data } = await api.post('/orders', payload);
      setResult(data.order);
      toast.success('Request saved. Now send it on WhatsApp to notify the center.');
      if (wa) {
        wa.location.href = orderWhatsappUrl(data.order);
        setPopupOpened(true);
      }
    } catch (err) {
      if (wa) wa.close();
      const fieldErrors = err.response?.data?.errors;
      if (Array.isArray(fieldErrors)) {
        setErrors(Object.fromEntries(fieldErrors.map((x) => [x.field, x.message])));
      }
      toast.error(errorMessage(err, 'We could not save your request.'));
    } finally {
      setSubmitting(false);
    }
  };

  const copyRef = async () => {
    try {
      await navigator.clipboard.writeText(result.orderReference);
      toast.info('Reference copied');
    } catch { /* clipboard unavailable */ }
  };

  // ---------- Success view ----------
  if (result) {
    return (
      <Modal title="Request saved" onClose={onClose}>
        <div className="space-y-5">
          <div className="flex items-start gap-3 rounded-2xl bg-emerald-50 p-4 text-emerald-900">
            <CheckCircle2 className="mt-0.5 shrink-0" />
            <div>
              <p className="font-bold">Your request has been saved.</p>
              <p className="mt-0.5 text-sm">It is <strong>not confirmed yet</strong>. The center will contact you to confirm your appointment.</p>
            </div>
          </div>

          <dl className="card grid gap-3 p-5 text-sm sm:grid-cols-2">
            <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2">
              <div>
                <dt className="text-xs font-bold uppercase tracking-wider text-ink-500">Order reference</dt>
                <dd className="font-display text-2xl font-semibold text-teal-900">{result.orderReference}</dd>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={result.status} />
                <button onClick={copyRef} className="btn-ghost btn-sm" aria-label="Copy reference"><Copy size={14} /> Copy</button>
              </div>
            </div>
            <div><dt className="text-xs text-ink-500">Service</dt><dd className="font-semibold">{result.serviceName}</dd></div>
            <div><dt className="text-xs text-ink-500">Type</dt><dd className="font-semibold">{result.counsellingType}, {result.participants} {result.participants === 1 ? 'person' : 'people'}</dd></div>
            <div><dt className="text-xs text-ink-500">Preferred date and time</dt><dd className="font-semibold">{formatDateLong(result.preferredDate)}, {formatTime(result.preferredTime)}</dd></div>
            <div><dt className="text-xs text-ink-500">Location</dt><dd className="font-semibold">{result.location}</dd></div>
            <div><dt className="text-xs text-ink-500">Fee</dt><dd className="font-semibold">{amountLabel(result.amount)}</dd></div>
          </dl>

          <div className="rounded-2xl border border-[#1faa59]/30 bg-[#f0fbf4] p-4 text-sm text-ink-900">
            <p className="flex items-center gap-2 font-bold text-[#157a40]"><MessageCircle size={18} /> One last step: send the message on WhatsApp</p>
            <p className="mt-1.5">
              {popupOpened
                ? 'We opened WhatsApp with your order details already typed in. '
                : 'Tap the button below to open WhatsApp with your order details already typed in. '}
              <strong>The center is only notified when you press Send in WhatsApp.</strong> Opening WhatsApp alone does not confirm your booking.
            </p>
            <a href={orderWhatsappUrl(result)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp mt-3">
              <MessageCircle size={16} /> {popupOpened ? 'Open WhatsApp again' : 'Send on WhatsApp'}
            </a>
          </div>

          {user ? (
            <Link to="/account" onClick={onClose} className="btn-primary w-full">View my orders</Link>
          ) : (
            <p className="flex gap-2 rounded-2xl bg-teal-50 p-4 text-sm">
              <Info size={18} className="mt-0.5 shrink-0 text-teal-600" />
              <span>
                You ordered as a guest. Keep your reference <strong>{result.orderReference}</strong>. After you{' '}
                <Link to="/account" onClick={onClose} className="font-bold text-teal-800 underline">create an account</Link>, you can add this
                order to it using the reference and your phone number.
              </span>
            </p>
          )}
        </div>
      </Modal>
    );
  }

  // ---------- Form view ----------
  return (
    <Modal title="Book a session" onClose={onClose}>
      <form onSubmit={submit} noValidate className="space-y-5">
        <p className="text-sm text-ink-500">
          Tell us what you need. We only ask for what is necessary to arrange your session; please do not include detailed medical or personal history here.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" required error={errors.customerName}>
            <input className={`input mt-1.5 ${errors.customerName ? 'input-error' : ''}`} value={form.customerName} onChange={set('customerName')} autoComplete="name" />
          </Field>
          <Field label="Phone number" required error={errors.phone}>
            <input className={`input mt-1.5 ${errors.phone ? 'input-error' : ''}`} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" />
          </Field>
          <Field label="Email (optional)" error={errors.email} className="sm:col-span-2">
            <input type="email" className={`input mt-1.5 ${errors.email ? 'input-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" />
          </Field>
        </div>

        <Field label="Service" required error={errors.serviceId}>
          <select className={`input mt-1.5 ${errors.serviceId ? 'input-error' : ''}`} value={form.serviceId} onChange={set('serviceId')} disabled={loading}>
            <option value="">{loading ? 'Loading services…' : 'Select a service'}</option>
            {services.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}
          </select>
        </Field>

        <fieldset>
          <legend className="label">Type of counselling <span className="text-red-500">*</span></legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {COUNSELLING_TYPES.map((t) => (
              <label key={t} className={`cursor-pointer rounded-xl border px-3 py-2.5 text-center text-sm font-semibold transition ${form.counsellingType === t ? 'border-teal-700 bg-teal-800 text-white' : 'border-teal-900/15 bg-white hover:border-teal-500'}`}>
                <input type="radio" name="counsellingType" className="sr-only" checked={form.counsellingType === t} onChange={() => setType(t)} />
                {t}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          {showParticipants && (
            <Field label="Number of participants" required error={errors.participants}>
              <input type="number" min="1" className={`input mt-1.5 ${errors.participants ? 'input-error' : ''}`} value={form.participants} onChange={set('participants')} />
            </Field>
          )}
          <Field label="Preferred location" required error={errors.location}>
            <select className="input mt-1.5" value={form.location} onChange={set('location')}>
              {LOCATIONS.map((l) => <option key={l}>{l}</option>)}
            </select>
          </Field>
          <Field label="Preferred date" required error={errors.preferredDate}>
            <input type="date" min={todayISO()} className={`input mt-1.5 ${errors.preferredDate ? 'input-error' : ''}`} value={form.preferredDate} onChange={set('preferredDate')} />
          </Field>
          <Field label="Preferred time" required error={errors.preferredTime}>
            <input type="time" className={`input mt-1.5 ${errors.preferredTime ? 'input-error' : ''}`} value={form.preferredTime} onChange={set('preferredTime')} />
          </Field>
        </div>

        <Field label="Additional information (optional)" error={errors.additionalInformation} hint={`${form.additionalInformation.length}/500. Keep it brief, e.g. school or church name, or a preferred language.`}>
          <textarea rows={3} maxLength={500} className="input mt-1.5" value={form.additionalInformation} onChange={set('additionalInformation')} />
        </Field>

        {service && (
          <div className="rounded-2xl bg-teal-50 p-4 text-sm">
            <p className="font-bold text-teal-900">
              {fee.amount === null ? 'Fee: to be confirmed by the center' : `Estimated fee: ${amountLabel(fee.amount)}`}
              {fee.amount !== null && fee.note && <span className="font-normal text-ink-500"> ({fee.note})</span>}
            </p>
            {fee.amount === null && fee.note && <p className="mt-0.5 text-ink-500">{fee.note}</p>}
            <p className="mt-1 text-xs text-ink-500">Final fees are confirmed by the center when it contacts you.</p>
            {service.pricingType === 'quotation' && service.disclaimer && <p className="mt-2 text-xs text-ink-500">{service.disclaimer}</p>}
          </div>
        )}

        <div className="rounded-2xl border border-teal-900/10 bg-white p-4 text-xs text-ink-500">
          After you submit, your request is saved with the status <strong>Pending Confirmation</strong> and WhatsApp opens with your details prefilled.
          You must press <strong>Send</strong> in WhatsApp for the center to be notified. Your request is not confirmed until the center contacts you.
          {!user && ' You are ordering as a guest; you can add this order to an account later.'}
        </div>


        <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
          {submitting ? <><Loader2 className="animate-spin" size={18} /> Saving…</> : 'Submit request and open WhatsApp'}
        </button>
      </form>
    </Modal>
  );
}
