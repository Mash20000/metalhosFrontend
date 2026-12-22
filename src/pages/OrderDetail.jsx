import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { ArrowLeft, MessageCircle, XCircle, Info } from 'lucide-react';
import api, { errorMessage } from '../services/api';
import { Spinner, ErrorState, StatusBadge } from '../components/ui';
import { amountLabel, formatDate, formatDateLong, formatTime } from '../utils/format';
import { orderEnquiryUrl, orderWhatsappUrl } from '../utils/whatsapp';

const STATUS_HELP = {
  'Pending Confirmation': 'Your request is saved. The center has not confirmed it yet. Make sure you sent the WhatsApp message so we are notified.',
  Confirmed: 'The center has confirmed your request. The exact appointment details will be shared with you.',
  Scheduled: 'Your appointment is scheduled. Please contact the center if you need to change it.',
  Completed: 'This session has been completed.',
  Cancelled: 'This order was cancelled.',
};

const Row = ({ label, children }) => (
  <div className="flex flex-col gap-0.5 border-b border-teal-900/5 py-3 sm:flex-row sm:gap-6">
    <dt className="w-48 shrink-0 text-sm text-ink-500">{label}</dt>
    <dd className="text-sm font-semibold text-ink-900">{children}</dd>
  </div>
);

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setOrder(null);
    api.get(`/orders/${id}`).then((r) => setOrder(r.data.order)).catch((e) => setError(errorMessage(e)));
  }, [id]);

  const cancel = async () => {
    if (!window.confirm('Cancel this order? This cannot be undone.')) return;
    setBusy(true);
    try {
      const { data } = await api.put(`/orders/${order._id}/cancel`);
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };

  if (error) return <div className="container-page max-w-3xl py-12"><ErrorState message={error} /><div className="mt-5 text-center"><Link to="/account" className="btn-outline">Back to my account</Link></div></div>;
  if (!order) return <Spinner className="min-h-[50vh]" label="Loading order…" />;

  return (
    <div className="container-page max-w-3xl py-10 sm:py-14">
      <Link to="/account" className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-900"><ArrowLeft size={16} /> My orders</Link>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Order</p>
          <h1 className="text-3xl sm:text-4xl">{order.orderReference}</h1>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <p className="mt-4 flex gap-2 rounded-2xl bg-teal-50 p-4 text-sm"><Info size={18} className="mt-0.5 shrink-0 text-teal-600" />{STATUS_HELP[order.status]}</p>

      {order.adminNote && (
        <div className="mt-4 rounded-2xl border border-sage-300 bg-sage-50 p-4 text-sm"><strong className="text-teal-900">Message from the center:</strong> {order.adminNote}</div>
      )}

      <dl className="card mt-6 px-6 py-2">
        <Row label="Service">{order.serviceName}</Row>
        <Row label="Type of counselling">{order.counsellingType}</Row>
        <Row label="Participants">{order.participants}</Row>
        <Row label="Preferred date">{formatDateLong(order.preferredDate)}</Row>
        <Row label="Preferred time">{formatTime(order.preferredTime)}</Row>
        <Row label="Preferred location">{order.location}</Row>
        <Row label="Amount">{amountLabel(order.amount)}{order.pricingNote && <span className="block text-xs font-normal text-ink-500">{order.pricingNote}</span>}</Row>
        <Row label="Payment">{order.paymentStatus}</Row>
        <Row label="Name">{order.customerName}</Row>
        <Row label="Phone">{order.phone}</Row>
        {order.email && <Row label="Email">{order.email}</Row>}
        {order.additionalInformation && <Row label="Additional information">{order.additionalInformation}</Row>}
        <Row label="Order date">{formatDate(order.createdAt)}</Row>
      </dl>

      <div className="mt-6 flex flex-wrap gap-3">
        <a href={orderEnquiryUrl(order)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp"><MessageCircle size={16} /> Contact the center on WhatsApp</a>
        {order.status === 'Pending Confirmation' && (
          <>
            <a href={orderWhatsappUrl(order)} target="_blank" rel="noopener noreferrer" className="btn-outline">Resend order details on WhatsApp</a>
            <button onClick={cancel} disabled={busy} className="btn-danger"><XCircle size={16} /> {busy ? 'Cancelling…' : 'Cancel order'}</button>
          </>
        )}
      </div>
      <p className="mt-3 text-xs text-ink-500">You can cancel online only while an order is Pending Confirmation. For other changes, please contact the center.</p>

    </div>
  );
}
