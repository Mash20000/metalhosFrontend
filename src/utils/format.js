export const formatKES = (n) => `KSh ${Number(n).toLocaleString('en-KE')}`;

export const amountLabel = (amount) => (amount === null || amount === undefined ? 'To be confirmed' : formatKES(amount));

export const formatDate = (d, opts = { day: 'numeric', month: 'short', year: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-GB', opts) : '—';

export const formatDateLong = (d) =>
  d ? new Date(d).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—';

export const formatTime = (t) => {
  if (!t) return '—';
  const [h, m] = t.split(':').map(Number);
  const suffix = h >= 12 ? 'PM' : 'AM';
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`;
};

// yyyy-mm-dd in local time, for <input type="date" min=...>
export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export const KE_PHONE = /^(?:\+?254|0)[17]\d{8}$/;
export const cleanPhone = (p = '') => p.replace(/[\s-]/g, '');
