import { useEffect, useState } from 'react';
import { ClipboardList, Clock3, BadgeCheck, CheckCheck, Users, Banknote, Building2, MessageSquare } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Spinner, ErrorState } from '../ui';
import { formatKES } from '../../utils/format';

const Card = ({ icon: Icon, label, value, tone, hint }) => (
  <div className="card flex items-center gap-4 p-5">
    <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone}`}><Icon size={22} /></span>
    <div>
      <p className="font-display text-2xl font-semibold text-teal-900">{value}</p>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink-500">{label}</p>
      {hint && <p className="text-[11px] text-ink-300">{hint}</p>}
    </div>
  </div>
);

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api.get('/admin/stats').then((r) => setStats(r.data.stats)).catch((e) => setError(errorMessage(e)));
  }, []);

  if (error) return <ErrorState message={error} />;
  if (!stats) return <Spinner />;
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card icon={ClipboardList} label="Total orders" value={stats.totalOrders} tone="bg-teal-50 text-teal-700" />
        <Card icon={Clock3} label="Pending orders" value={stats.pendingOrders} tone="bg-amber-100 text-amber-700" />
        <Card icon={BadgeCheck} label="Confirmed orders" value={stats.confirmedOrders} tone="bg-sky-100 text-sky-700" hint={`${stats.scheduledOrders} scheduled`} />
        <Card icon={CheckCheck} label="Completed orders" value={stats.completedOrders} tone="bg-emerald-100 text-emerald-700" />
        <Card icon={Users} label="Total customers" value={stats.totalCustomers} tone="bg-indigo-100 text-indigo-700" />
        <Card icon={Banknote} label="Revenue" value={formatKES(stats.revenue)} tone="bg-sage-100 text-sage-700" hint="Completed orders marked Paid" />
        <Card icon={Building2} label="New quotation requests" value={stats.newQuotationRequests} tone="bg-orange-100 text-orange-700" />
        <Card icon={MessageSquare} label="Unread inquiries" value={stats.unreadInquiries} tone="bg-pink-100 text-pink-700" />
      </div>
      <p className="text-xs text-ink-500">Revenue counts only orders with status Completed and payment status Paid and a known amount. Mark orders as Paid in the Orders tab.</p>
    </div>
  );
}
