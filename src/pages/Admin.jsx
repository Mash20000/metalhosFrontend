import { useState } from 'react';
import { LayoutDashboard, ClipboardList, Users, HeartHandshake, Tags, Building2, MessageSquare } from 'lucide-react';
import Overview from '../components/admin/Overview';
import OrdersTab from '../components/admin/OrdersTab';
import CustomersTab from '../components/admin/CustomersTab';
import ServicesTab from '../components/admin/ServicesTab';
import PricingTab from '../components/admin/PricingTab';
import QuotationsTab from '../components/admin/QuotationsTab';
import InquiriesTab from '../components/admin/InquiriesTab';

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, view: Overview },
  { id: 'orders', label: 'Orders', icon: ClipboardList, view: OrdersTab },
  { id: 'customers', label: 'Customers', icon: Users, view: CustomersTab },
  { id: 'services', label: 'Services', icon: HeartHandshake, view: ServicesTab },
  { id: 'pricing', label: 'Pricing', icon: Tags, view: PricingTab },
  { id: 'quotations', label: 'Quotations', icon: Building2, view: QuotationsTab },
  { id: 'inquiries', label: 'Messages', icon: MessageSquare, view: InquiriesTab },
];

export default function Admin() {
  const [tab, setTab] = useState('overview');
  const View = TABS.find((t) => t.id === tab).view;

  return (
    <div className="container-page py-10">
      <p className="eyebrow">Administrator</p>
      <h1 className="mt-1 text-3xl sm:text-4xl">Admin dashboard</h1>

      <div className="my-7 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)}
            className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition ${tab === id ? 'bg-teal-800 text-white shadow-soft' : 'bg-white text-teal-800 hover:bg-teal-50'}`}>
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <View key={tab} />
    </div>
  );
}
