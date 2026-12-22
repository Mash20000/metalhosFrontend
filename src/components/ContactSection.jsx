import { useState } from 'react';
import { toast } from 'react-toastify';
import { Phone, MapPin, MessageCircle, Loader2, Lock } from 'lucide-react';
import { SectionHeading, Field } from './ui';
import api, { errorMessage } from '../services/api';
import { SITE } from '../config/site';
import { KE_PHONE, cleanPhone } from '../utils/format';
import { whatsappUrl } from '../utils/whatsapp';

const EMPTY = { fullName: '', phone: '', email: '', subject: '', message: '' };

function ContactForm() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (form.fullName.trim().length < 2) e.fullName = 'Please enter your name';
    if (!KE_PHONE.test(cleanPhone(form.phone))) e.phone = 'Enter a valid Kenyan number, e.g. 0798820398';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (form.subject.trim().length < 3) e.subject = 'Please add a subject';
    if (form.message.trim().length < 10) e.message = 'Please write at least 10 characters';
    setErrors(e);
    if (Object.keys(e).length) return toast.error('Please correct the highlighted fields');

    setSending(true);
    try {
      const { data } = await api.post('/contact', { ...form, phone: cleanPhone(form.phone) });
      toast.success(data.message);
      setForm(EMPTY);
    } catch (err) {
      const fe = err.response?.data?.errors;
      if (Array.isArray(fe)) setErrors(Object.fromEntries(fe.map((x) => [x.field, x.message])));
      toast.error(errorMessage(err));
    } finally {
      setSending(false);
    }
  };

  const inp = (k) => `input mt-1.5 ${errors[k] ? 'input-error' : ''}`;
  return (
    <form onSubmit={submit} noValidate className="card space-y-4 p-6 sm:p-8">
      <h3 className="text-2xl">Send us a message</h3>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name" required error={errors.fullName}><input className={inp('fullName')} value={form.fullName} onChange={set('fullName')} autoComplete="name" /></Field>
        <Field label="Phone number" required error={errors.phone}><input className={inp('phone')} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" /></Field>
      </div>
      <Field label="Email (optional)" error={errors.email}><input type="email" className={inp('email')} value={form.email} onChange={set('email')} autoComplete="email" /></Field>
      <Field label="Subject" required error={errors.subject}><input className={inp('subject')} value={form.subject} onChange={set('subject')} /></Field>
      <Field label="Message" required error={errors.message} hint="Please do not share detailed personal or medical information here.">
        <textarea rows={4} maxLength={1500} className={inp('message')} value={form.message} onChange={set('message')} />
      </Field>
      <button type="submit" disabled={sending} className="btn-primary w-full py-3">
        {sending ? <><Loader2 className="animate-spin" size={18} /> Sending…</> : 'Send message'}
      </button>
      <p className="flex items-center gap-1.5 text-xs text-ink-500"><Lock size={12} /> Your details are kept confidential.</p>
    </form>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="section scroll-mt-20">
      <div className="container-page">
        <SectionHeading eyebrow="Contact" title="We are here to listen" text="Reach out by phone, WhatsApp or the form. Taking the first step is often the hardest, and we will make it gentle." />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2">
            <div className="card p-6">
              <p className="font-semibold text-teal-900"><a href={`mailto:${SITE.email}`} className="break-all">{SITE.email}</a></p>
              <p className="flex items-center gap-3 font-semibold text-teal-900"><MapPin className="text-sage-600" /> {SITE.location}</p>
              <div className="mt-5 space-y-4">
                {SITE.phones.map((p) => (
                  <div key={p.tel} className="rounded-2xl bg-teal-50/60 p-4">
                    <p className="font-display text-xl font-semibold text-teal-900">{p.display}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a href={`tel:${p.tel}`} className="btn-primary btn-sm"><Phone size={14} /> Call Now</a>
                      <a href={whatsappUrl('Hello Maisha Power Guidance and Counselling Center, I would like to enquire about your services.', p.whatsapp)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm"><MessageCircle size={14} /> WhatsApp</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="lg:col-span-3"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
