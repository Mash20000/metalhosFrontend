import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Search, MessageCircle, Phone } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Modal, Spinner, ErrorState, EmptyState, StatusBadge, Field } from '../ui';
import { Pagination, TableWrap, Th, Td } from './shared';
import { ORDER_STATUSES, COUNSELLING_TYPES } from '../../config/site';
import { amountLabel, formatDate, formatDateLong, formatTime } from '../../utils/format';
import { whatsappUrl } from '../../utils/whatsapp';

const waNumber = (phone) => `254${phone.replace(/^0/, '')}`;

function OrderModal({ order, onClose, onSaved }) {
  const [status, setStatus] = useState(order.status);
  const [paymentStatus, setPaymentStatus] = useState(order.paymentStatus);
  const [adminNote, setAdminNote] = useState(order.adminNote || '');
  const [busy, setBusy] = useState(false);

  const save = async (override = {}) => {
    setBusy(true);
    try {
      const { data } = await api.put(`/admin/orders/${order._id}/status`, { status, paymentStatus, adminNote, ...override });
      toast.success('Order updated');
      onSaved(data.order);
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  const msg = `Hello ${order.customerName}, this is Maisha Power Guidance and Counselling Center regarding your order ${order.orderReference} (${order.serviceName}).`;
  return (
    <Modal title={`Order ${order.orderReference}`} onClose={onClose} wide>
      <div className="space-y-5">
        <dl className="grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
          {[
            ['Customer', order.customerName],
            ['Phone', order.phone],
            ['Email', order.email || '—'],
            ['Account', order.userId ? `${order.userId.fullName} (${order.userId.email})` : 'Guest order'],
            ['Service', order.serviceName],
            ['Type', `${order.counsellingType}, ${order.participants} participant(s)`],
            ['Preferred date', formatDateLong(order.preferredDate)],
            ['Preferred time', formatTime(order.preferredTime)],
            ['Location', order.location],
            ['Amount', `${amountLabel(order.amount)}${order.pricingNote ? ` (${order.pricingNote})` : ''}`],
            ['Ordered on', formatDate(order.createdAt)],
          ].map(([k, v]) => <div key={k}><dt className="text-xs text-ink-500">{k}</dt><dd className="font-semibold text-ink-900">{v}</dd></div>)}
          {order.additionalInformation && <div className="sm:col-span-2"><dt className="text-xs text-ink-500">Additional information</dt><dd className="font-semibold text-ink-900">{order.additionalInformation}</dd></div>}
        </dl>

        <div className="flex flex-wrap gap-2">
          <a href={`tel:+${waNumber(order.phone)}`} className="btn-outline btn-sm"><Phone size={14} /> Call</a>
          <a href={whatsappUrl(msg, waNumber(order.phone))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm"><MessageCircle size={14} /> WhatsApp customer</a>
        </div>

        <div className="card space-y-4 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Order status"><select className="input mt-1.5" value={status} onChange={(e) => setStatus(e.target.value)}>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
            <Field label="Payment status"><select className="input mt-1.5" value={paymentStatus} onChange={(e) => setPaymentStatus(e.target.value)}><option>Unpaid</option><option>Paid</option></select></Field>
          </div>
          <Field label="Note to customer (visible in their account)"><textarea rows={2} maxLength={500} className="input mt-1.5" value={adminNote} onChange={(e) => setAdminNote(e.target.value)} placeholder="e.g. Appointment confirmed for Friday 10:00 at the center." /></Field>
          <div className="flex flex-wrap gap-2">
            <button disabled={busy} onClick={() => save()} className="btn-primary">{busy ? 'Saving…' : 'Save changes'}</button>
            {order.status === 'Pending Confirmation' && <button disabled={busy} onClick={() => { setStatus('Confirmed'); save({ status: 'Confirmed' }); }} className="btn-accent">Confirm appointment</button>}
            {order.status !== 'Cancelled' && <button disabled={busy} onClick={() => { if (window.confirm('Cancel this order?')) { setStatus('Cancelled'); save({ status: 'Cancelled' }); } }} className="btn-danger">Cancel order</button>}
          </div>
        </div>
      </div>
    </Modal>
  );
}

export default function OrdersTab() {
  const [filters, setFilters] = useState({ q: '', status: '', counsellingType: '', paymentStatus: '', from: '', to: '' });
  const [debouncedQ, setDebouncedQ] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => { setDebouncedQ(filters.q); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [filters.q]);

  const load = useCallback(() => {
    setError('');
    const params = { page, limit: 15, ...Object.fromEntries(Object.entries({ ...filters, q: debouncedQ }).filter(([, v]) => v)) };
    api.get('/admin/orders', { params }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)));
  }, [page, debouncedQ, filters.status, filters.counsellingType, filters.paymentStatus, filters.from, filters.to]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(load, [load]);

  const setF = (k) => (e) => { setFilters((f) => ({ ...f, [k]: e.target.value })); if (k !== 'q') setPage(1); };

  return (
    <div>
      <div className="card mb-5 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-6">
        <div className="relative sm:col-span-2">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
          <input className="input pl-9" placeholder="Search reference, name, phone, email, service" value={filters.q} onChange={setF('q')} aria-label="Search orders" />
        </div>
        <select className="input" value={filters.status} onChange={setF('status')} aria-label="Filter by status"><option value="">All statuses</option>{ORDER_STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="input" value={filters.counsellingType} onChange={setF('counsellingType')} aria-label="Filter by type"><option value="">All types</option>{COUNSELLING_TYPES.map((s) => <option key={s}>{s}</option>)}</select>
        <select className="input" value={filters.paymentStatus} onChange={setF('paymentStatus')} aria-label="Filter by payment"><option value="">Any payment</option><option>Unpaid</option><option>Paid</option></select>
        <div className="flex gap-2"><input type="date" className="input" value={filters.from} onChange={setF('from')} aria-label="From date" /><input type="date" className="input" value={filters.to} onChange={setF('to')} aria-label="To date" /></div>
      </div>

      {error ? <ErrorState message={error} onRetry={load} /> : !data ? <Spinner /> : data.orders.length === 0 ? (
        <EmptyState title="No orders found" text="Try changing or clearing the filters." />
      ) : (
        <>
          <p className="mb-2 text-xs text-ink-500">{data.total} order(s)</p>
          <TableWrap>
            <thead className="bg-teal-50/60"><tr><Th>Reference</Th><Th>Customer</Th><Th>Service</Th><Th>Appointment</Th><Th>Amount</Th><Th>Payment</Th><Th>Status</Th><Th> </Th></tr></thead>
            <tbody>
              {data.orders.map((o) => (
                <tr key={o._id} className="border-t border-teal-900/5 hover:bg-cream-50">
                  <Td className="font-semibold text-teal-900">{o.orderReference}</Td>
                  <Td>{o.customerName}<span className="block text-xs text-ink-500">{o.phone}{!o.userId && ' · guest'}</span></Td>
                  <Td>{o.serviceName}<span className="block text-xs text-ink-500">{o.counsellingType} · {o.participants}</span></Td>
                  <Td>{formatDate(o.preferredDate)}<span className="block text-xs text-ink-500">{formatTime(o.preferredTime)}</span></Td>
                  <Td>{amountLabel(o.amount)}</Td>
                  <Td><StatusBadge status={o.paymentStatus} /></Td>
                  <Td><StatusBadge status={o.status} /></Td>
                  <Td className="text-right"><button className="btn-outline btn-sm" onClick={() => setSelected(o)}>Manage</button></Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}

      {selected && <OrderModal order={selected} onClose={() => setSelected(null)} onSaved={(o) => { setSelected(null); load(); }} />}
    </div>
  );
}
