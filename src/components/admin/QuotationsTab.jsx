import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Phone, MessageCircle } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Modal, Spinner, ErrorState, EmptyState, StatusBadge, Field } from '../ui';
import { Pagination, TableWrap, Th, Td } from './shared';
import { formatDate } from '../../utils/format';
import { whatsappUrl } from '../../utils/whatsapp';

const STATUSES = ['New', 'Contacted', 'Quoted', 'Accepted', 'Declined', 'Closed'];
const waNumber = (phone) => `254${phone.replace(/^0/, '')}`;

function Detail({ request, onClose, onSaved }) {
  const [status, setStatus] = useState(request.quotationStatus);
  const [note, setNote] = useState(request.adminNote || '');
  const [busy, setBusy] = useState(false);
  const save = async () => {
    setBusy(true);
    try { await api.put(`/admin/institutional-requests/${request._id}`, { quotationStatus: status, adminNote: note }); toast.success('Request updated'); onSaved(); }
    catch (err) { toast.error(errorMessage(err)); } finally { setBusy(false); }
  };
  return (
    <Modal title={request.institutionName} onClose={onClose}>
      <div className="space-y-4">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          {[['Type', request.institutionType], ['Contact person', request.contactPerson], ['Phone', request.phone], ['Email', request.email || '—'],
            ['Requested service', request.requestedService], ['Participants', request.participants], ['Preferred date', formatDate(request.preferredDate)], ['Location', request.location], ['Received', formatDate(request.createdAt)]]
            .map(([k, v]) => <div key={k}><dt className="text-xs text-ink-500">{k}</dt><dd className="font-semibold text-ink-900">{v}</dd></div>)}
          {request.requirements && <div className="sm:col-span-2"><dt className="text-xs text-ink-500">Additional requirements</dt><dd className="whitespace-pre-wrap font-semibold text-ink-900">{request.requirements}</dd></div>}
        </dl>
        <div className="flex flex-wrap gap-2">
          <a href={`tel:+${waNumber(request.phone)}`} className="btn-outline btn-sm"><Phone size={14} /> Call</a>
          <a href={whatsappUrl(`Hello ${request.contactPerson}, this is Maisha Power Guidance and Counselling Center about your quotation request for ${request.institutionName}.`, waNumber(request.phone))} target="_blank" rel="noopener noreferrer" className="btn-whatsapp btn-sm"><MessageCircle size={14} /> WhatsApp</a>
        </div>
        <Field label="Quotation status"><select className="input mt-1.5" value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></Field>
        <Field label="Internal note (not shown to the customer)"><textarea rows={3} maxLength={1000} className="input mt-1.5" value={note} onChange={(e) => setNote(e.target.value)} placeholder="e.g. Quoted KSh 25,000 for 2-hour talk" /></Field>
        <button disabled={busy} onClick={save} className="btn-primary w-full">{busy ? 'Saving…' : 'Save'}</button>
      </div>
    </Modal>
  );
}

export default function QuotationsTab() {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);

  const load = useCallback(() => {
    setError('');
    api.get('/admin/institutional-requests', { params: { status: status || undefined, page, limit: 15 } }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)));
  }, [status, page]);
  useEffect(load, [load]);

  return (
    <div>
      <select className="input mb-5 max-w-xs" value={status} onChange={(e) => { setStatus(e.target.value); setPage(1); }} aria-label="Filter by status"><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      {error ? <ErrorState message={error} onRetry={load} /> : !data ? <Spinner /> : data.requests.length === 0 ? <EmptyState title="No quotation requests" /> : (
        <>
          <TableWrap>
            <thead className="bg-teal-50/60"><tr><Th>Institution</Th><Th>Service</Th><Th>Participants</Th><Th>Preferred date</Th><Th>Received</Th><Th>Status</Th><Th> </Th></tr></thead>
            <tbody>
              {data.requests.map((r) => (
                <tr key={r._id} className="border-t border-teal-900/5">
                  <Td className="font-semibold text-teal-900">{r.institutionName}<span className="block text-xs font-normal text-ink-500">{r.institutionType} · {r.contactPerson}</span></Td>
                  <Td>{r.requestedService}</Td>
                  <Td>{r.participants}</Td>
                  <Td>{formatDate(r.preferredDate)}</Td>
                  <Td>{formatDate(r.createdAt)}</Td>
                  <Td><StatusBadge status={r.quotationStatus} /></Td>
                  <Td className="text-right"><button className="btn-outline btn-sm" onClick={() => setSelected(r)}>Open</button></Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}
      {selected && <Detail request={selected} onClose={() => setSelected(null)} onSaved={() => { setSelected(null); load(); }} />}
    </div>
  );
}
