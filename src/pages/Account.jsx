import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  LayoutDashboard, UserCog, KeyRound, LogOut, Loader2, ClipboardList, Clock3, BadgeCheck, CheckCheck,
  CalendarPlus, Link2, ShieldCheck, Eye, EyeOff,
} from 'lucide-react';
import api, { errorMessage } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useOrder } from '../context/OrderContext';
import { Spinner, EmptyState, ErrorState, StatusBadge, Field } from '../components/ui';
import { KE_PHONE, cleanPhone, formatDate, amountLabel } from '../utils/format';

/* ------------------------------ Login / Register ------------------------------ */
function AuthForms() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mode, setMode] = useState(location.state?.mode || 'login');
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (mode === 'register') {
      if (form.fullName.trim().length < 2) e.fullName = 'Please enter your full name';
      if (!KE_PHONE.test(cleanPhone(form.phone))) e.phone = 'Enter a valid Kenyan number, e.g. 0798820398';
      if (form.password.length < 8 || !/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) e.password = 'Use at least 8 characters with a letter and a number';
      if (form.confirm !== form.password) e.confirm = 'Passwords do not match';
    } else if (!form.password) e.password = 'Enter your password';
    setErrors(e);
    if (Object.keys(e).length) return;

    setBusy(true);
    try {
      const user =
        mode === 'login'
          ? await login(form.email.trim(), form.password)
          : await register({ fullName: form.fullName.trim(), email: form.email.trim(), phone: cleanPhone(form.phone), password: form.password });
      toast.success(mode === 'login' ? `Welcome back, ${user.fullName.split(' ')[0]}` : 'Your account has been created');
      const dest = location.state?.from;
      if (dest && (dest !== '/admin' || user.role === 'ADMIN')) navigate(dest, { replace: true });
    } catch (err) {
      const fe = err.response?.data?.errors;
      if (Array.isArray(fe)) setErrors(Object.fromEntries(fe.map((x) => [x.field, x.message])));
      toast.error(errorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const inp = (k) => `input mt-1.5 ${errors[k] ? 'input-error' : ''}`;
  return (
    <div className="container-page grid max-w-5xl items-center gap-10 py-12 sm:py-16 lg:grid-cols-2">
      <div>
        <p className="eyebrow">{location.state?.adminLogin ? 'Administrator' : 'Your account'}</p>
        <h1 className="mt-2 text-4xl">{location.state?.adminLogin ? 'Administrator sign in' : 'Track your counselling requests'}</h1>
        <p className="mt-4 leading-relaxed text-ink-500">
          {location.state?.adminLogin
            ? 'Sign in with your administrator account to manage orders and services.'
            : 'Create an account to see every request you make, follow its status and contact the center about it. You can also book as a guest without an account.'}
        </p>
        <p className="mt-6 flex items-center gap-2 text-sm text-teal-800"><ShieldCheck size={18} className="text-sage-600" /> Your information is private and only visible to you.</p>
      </div>

      <form onSubmit={submit} noValidate className="card space-y-4 p-6 sm:p-8">
        <div className="grid grid-cols-2 rounded-full bg-teal-50 p-1 text-sm font-bold">
          {['login', 'register'].map((m) => (
            <button type="button" key={m} onClick={() => { setMode(m); setErrors({}); }}
              className={`rounded-full py-2 transition ${mode === m ? 'bg-teal-800 text-white shadow-soft' : 'text-teal-800'}`}>
              {m === 'login' ? 'Log in' : 'Register'}
            </button>
          ))}
        </div>

        {mode === 'register' && (
          <Field label="Full name" required error={errors.fullName}><input className={inp('fullName')} value={form.fullName} onChange={set('fullName')} autoComplete="name" /></Field>
        )}
        <Field label="Email" required error={errors.email}><input type="email" className={inp('email')} value={form.email} onChange={set('email')} autoComplete="email" /></Field>
        {mode === 'register' && (
          <Field label="Phone number" required error={errors.phone}><input className={inp('phone')} value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="07XX XXX XXX" /></Field>
        )}
        <div>
          <Field label="Password" required error={errors.password} hint={mode === 'register' ? 'At least 8 characters, with a letter and a number.' : undefined}>
            <div className="relative mt-1.5">
              <input type={show ? 'text' : 'password'} className={`input pr-11 ${errors.password ? 'input-error' : ''}`} value={form.password} onChange={set('password')} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-500">{show ? <EyeOff size={18} /> : <Eye size={18} />}</button>
            </div>
          </Field>
        </div>
        {mode === 'register' && (
          <Field label="Confirm password" required error={errors.confirm}><input type={show ? 'text' : 'password'} className={inp('confirm')} value={form.confirm} onChange={set('confirm')} autoComplete="new-password" /></Field>
        )}

        <button type="submit" disabled={busy} className="btn-primary w-full py-3">
          {busy ? <><Loader2 className="animate-spin" size={18} /> Please wait…</> : mode === 'login' ? 'Log in' : 'Create account'}
        </button>
        <p className="text-center text-xs text-ink-500">By continuing you agree to our <Link to="/terms" className="underline">Terms</Link> and <Link to="/privacy" className="underline">Privacy Policy</Link>.</p>
      </form>
    </div>
  );
}

/* ------------------------------ Dashboard pieces ------------------------------ */
const StatCard = ({ icon: Icon, label, value, tone }) => (
  <div className="card flex items-center gap-4 p-5">
    <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone}`}><Icon size={22} /></span>
    <div><p className="font-display text-3xl font-semibold text-teal-900">{value}</p><p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p></div>
  </div>
);

function Orders() {
  const { openOrder } = useOrder();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [claiming, setClaiming] = useState(false);
  const [claim, setClaim] = useState({ orderReference: '', phone: '' });
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    setError('');
    api.get('/orders/my-orders').then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)));
  }, []);
  useEffect(load, [load]);

  const submitClaim = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await api.post('/orders/claim', { orderReference: claim.orderReference.trim(), phone: cleanPhone(claim.phone) });
      toast.success(res.data.message);
      setClaim({ orderReference: '', phone: '' });
      setClaiming(false);
      load();
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return <Spinner label="Loading your orders…" />;
  const { orders, stats } = data;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon={ClipboardList} label="Total orders" value={stats.total} tone="bg-teal-50 text-teal-700" />
        <StatCard icon={Clock3} label="Pending" value={stats.pending} tone="bg-amber-100 text-amber-700" />
        <StatCard icon={BadgeCheck} label="Confirmed" value={stats.confirmed + stats.scheduled} tone="bg-sky-100 text-sky-700" />
        <StatCard icon={CheckCheck} label="Completed" value={stats.completed} tone="bg-emerald-100 text-emerald-700" />
      </div>

      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl">My orders</h2>
          <div className="flex gap-2">
            <button onClick={() => setClaiming((c) => !c)} className="btn-outline btn-sm"><Link2 size={14} /> Add a guest order</button>
            <button onClick={() => openOrder()} className="btn-primary btn-sm"><CalendarPlus size={14} /> New order</button>
          </div>
        </div>

        {claiming && (
          <form onSubmit={submitClaim} className="card mb-5 grid gap-3 p-5 sm:grid-cols-3 sm:items-end">
            <p className="text-sm text-ink-500 sm:col-span-3">Booked before creating an account? Enter the order reference and the phone number used on that order to add it here.</p>
            <Field label="Order reference"><input required className="input mt-1.5" value={claim.orderReference} onChange={(e) => setClaim((c) => ({ ...c, orderReference: e.target.value }))} placeholder="MPC-261222-ABCDE" /></Field>
            <Field label="Phone on the order"><input required className="input mt-1.5" value={claim.phone} onChange={(e) => setClaim((c) => ({ ...c, phone: e.target.value }))} inputMode="tel" /></Field>
            <button className="btn-primary" disabled={busy}>{busy ? 'Adding…' : 'Add to my account'}</button>
          </form>
        )}

        {orders.length === 0 ? (
          <EmptyState title="No orders yet" text="When you request a session it will appear here so you can track it." action={<button onClick={() => openOrder()} className="btn-primary">Book a session</button>} />
        ) : (
          <>
            {/* table on larger screens */}
            <div className="card hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-sm">
                <thead className="bg-teal-50/60 text-left text-xs uppercase tracking-wider text-ink-500">
                  <tr>{['Reference', 'Service', 'Ordered', 'Appointment', 'Amount', 'Status', ''].map((h) => <th key={h} className="px-4 py-3 font-bold">{h}</th>)}</tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o._id} className="border-t border-teal-900/5">
                      <td className="px-4 py-3.5 font-semibold text-teal-900">{o.orderReference}</td>
                      <td className="px-4 py-3.5">{o.serviceName}</td>
                      <td className="px-4 py-3.5">{formatDate(o.createdAt)}</td>
                      <td className="px-4 py-3.5">{formatDate(o.preferredDate)}</td>
                      <td className="px-4 py-3.5">{amountLabel(o.amount)}</td>
                      <td className="px-4 py-3.5"><StatusBadge status={o.status} /></td>
                      <td className="px-4 py-3.5 text-right"><Link to={`/account/orders/${o._id}`} className="btn-outline btn-sm">View Details</Link></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {/* cards on phones */}
            <div className="space-y-4 md:hidden">
              {orders.map((o) => (
                <div key={o._id} className="card p-5">
                  <div className="flex items-start justify-between gap-2"><p className="font-bold text-teal-900">{o.orderReference}</p><StatusBadge status={o.status} /></div>
                  <p className="mt-1 text-sm font-semibold">{o.serviceName}</p>
                  <dl className="mt-3 grid grid-cols-2 gap-2 text-xs text-ink-500">
                    <div><dt>Ordered</dt><dd className="font-semibold text-ink-900">{formatDate(o.createdAt)}</dd></div>
                    <div><dt>Appointment</dt><dd className="font-semibold text-ink-900">{formatDate(o.preferredDate)}</dd></div>
                    <div><dt>Amount</dt><dd className="font-semibold text-ink-900">{amountLabel(o.amount)}</dd></div>
                  </dl>
                  <Link to={`/account/orders/${o._id}`} className="btn-outline btn-sm mt-4 w-full">View Details</Link>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ProfileForm() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ fullName: user.fullName, email: user.email, phone: user.phone });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (form.fullName.trim().length < 2) e.fullName = 'Please enter your full name';
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email address';
    if (!KE_PHONE.test(cleanPhone(form.phone))) e.phone = 'Enter a valid Kenyan number';
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      const { data } = await api.put('/users/profile', { fullName: form.fullName.trim(), email: form.email.trim(), phone: cleanPhone(form.phone) });
      setUser(data.user);
      toast.success('Profile updated');
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} noValidate className="card max-w-xl space-y-4 p-6 sm:p-8">
      <h2 className="text-2xl">My profile</h2>
      <Field label="Full name" required error={errors.fullName}><input className="input mt-1.5" value={form.fullName} onChange={set('fullName')} /></Field>
      <Field label="Email" required error={errors.email}><input type="email" className="input mt-1.5" value={form.email} onChange={set('email')} /></Field>
      <Field label="Phone number" required error={errors.phone}><input className="input mt-1.5" value={form.phone} onChange={set('phone')} inputMode="tel" /></Field>
      <p className="text-sm text-ink-500">Member since <strong className="text-ink-900">{formatDate(user.createdAt, { day: 'numeric', month: 'long', year: 'numeric' })}</strong></p>
      <button className="btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
    </form>
  );
}

function PasswordForm() {
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => { setForm((f) => ({ ...f, [k]: e.target.value })); setErrors((er) => ({ ...er, [k]: undefined })); };

  const submit = async (ev) => {
    ev.preventDefault();
    const e = {};
    if (!form.currentPassword) e.currentPassword = 'Enter your current password';
    if (form.newPassword.length < 8 || !/[A-Za-z]/.test(form.newPassword) || !/\d/.test(form.newPassword)) e.newPassword = 'Use at least 8 characters with a letter and a number';
    if (form.confirm !== form.newPassword) e.confirm = 'Passwords do not match';
    setErrors(e);
    if (Object.keys(e).length) return;
    setBusy(true);
    try {
      await api.put('/users/change-password', { currentPassword: form.currentPassword, newPassword: form.newPassword });
      toast.success('Password changed');
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  return (
    <form onSubmit={submit} noValidate className="card max-w-xl space-y-4 p-6 sm:p-8">
      <h2 className="text-2xl">Change password</h2>
      <Field label="Current password" required error={errors.currentPassword}><input type="password" className="input mt-1.5" value={form.currentPassword} onChange={set('currentPassword')} autoComplete="current-password" /></Field>
      <Field label="New password" required error={errors.newPassword}><input type="password" className="input mt-1.5" value={form.newPassword} onChange={set('newPassword')} autoComplete="new-password" /></Field>
      <Field label="Confirm new password" required error={errors.confirm}><input type="password" className="input mt-1.5" value={form.confirm} onChange={set('confirm')} autoComplete="new-password" /></Field>
      <button className="btn-primary" disabled={busy}>{busy ? 'Updating…' : 'Update password'}</button>
    </form>
  );
}

const TABS = [
  { id: 'orders', label: 'Dashboard & orders', icon: LayoutDashboard },
  { id: 'profile', label: 'Profile', icon: UserCog },
  { id: 'password', label: 'Password', icon: KeyRound },
];

export default function Account() {
  const { user, loading, logout, isAdmin } = useAuth();
  const [tab, setTab] = useState('orders');

  if (loading) return <Spinner label="Loading your account…" className="min-h-[50vh]" />;
  if (!user) return <AuthForms />;

  return (
    <div className="container-page py-10 sm:py-14">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">My account</p>
          <h1 className="mt-1 text-3xl sm:text-4xl">Hello, {user.fullName.split(' ')[0]}</h1>
        </div>
        <div className="flex gap-2">
          {isAdmin && <Link to="/admin" className="btn-accent btn-sm">Admin dashboard</Link>}
          <button onClick={() => { logout(); toast.info('You have been logged out'); }} className="btn-outline btn-sm"><LogOut size={14} /> Log out</button>
        </div>
      </div>

      <div className="mb-8 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === id ? 'bg-teal-800 text-white shadow-soft' : 'bg-white text-teal-800 hover:bg-teal-50'}`}>
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      {tab === 'orders' && <Orders />}
      {tab === 'profile' && <ProfileForm />}
      {tab === 'password' && <PasswordForm />}
    </div>
  );
}
