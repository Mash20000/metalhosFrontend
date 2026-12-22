import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Phone, MessageCircle } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Spinner, ErrorState, EmptyState } from '../ui';
import { Pagination } from './shared';
import { formatDate } from '../../utils/format';
import { whatsappUrl } from '../../utils/whatsapp';

const waNumber = (phone) => `254${phone.replace(/^0/, '')}`;

export default function InquiriesTab() {
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    setError('');
    api.get('/admin/inquiries', { params: { page, limit: 10 } }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)));
  }, [page]);
  useEffect(load, [load]);

  const toggle = async (i) => {
    try { await api.put(`/admin/inquiries/${i._id}`, { isRead: !i.isRead }); load(); } catch (err) { toast.error(errorMessage(err)); }
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!data) return <Spinner />;
  if (data.inquiries.length === 0) return <EmptyState title="No messages yet" text="Messages from the website contact form will appear here." />;
  return (
    <div className="space-y-4">
      {data.inquiries.map((i) => (
        <article key={i._id} className={`card p-5 ${i.isRead ? '' : 'ring-2 ring-sage-300'}`}>
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-lg">{i.subject} {!i.isRead && <span className="ml-1 rounded-full bg-sage-400 px-2 py-0.5 align-middle text-[10px] font-bold uppercase text-teal-950">New</span>}</h3>
              <p className="text-xs text-ink-500">{i.fullName} · {i.phone}{i.email && ` · ${i.email}`} · {formatDate(i.createdAt)}</p>
            </div>
            <button onClick={() => toggle(i)} className="btn-outline btn-sm">{i.isRead ? 'Mark unread' : 'Mark read'}</button>
          </div>
          <p className="mt-3 whitespace-pre-wrap text-sm">{i.message}</p>
          <div className="mt-4 flex gap-2">
            <a href={`tel:+${waNumber(i.phone)}`} className="btn-outline btn-sm"><Phone size={14} /> Call</a>
            <a href={whatsappUrl(`Hello ${i.fullName}, this is Maisha Power Guidance and Counselling Center replying to your message "${i.subject}".`, waNumber(i.phone))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm"><MessageCircle size={14} /> WhatsApp</a>
          </div>
        </article>
      ))}
      <Pagination page={data.page} pages={data.pages} onChange={setPage} />
    </div>
  );
}
