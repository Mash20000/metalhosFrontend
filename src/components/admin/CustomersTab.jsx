import { useCallback, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { Search } from 'lucide-react';
import api, { errorMessage } from '../../services/api';
import { Spinner, ErrorState, EmptyState, StatusBadge } from '../ui';
import { Pagination, TableWrap, Th, Td } from './shared';
import { formatDate } from '../../utils/format';

export default function CustomersTab() {
  const [q, setQ] = useState('');
  const [dq, setDq] = useState('');
  const [page, setPage] = useState(1);
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const t = setTimeout(() => { setDq(q); setPage(1); }, 350);
    return () => clearTimeout(t);
  }, [q]);

  const load = useCallback(() => {
    setError('');
    api.get('/admin/users', { params: { q: dq || undefined, page, limit: 20 } }).then((r) => setData(r.data)).catch((e) => setError(errorMessage(e)));
  }, [dq, page]);
  useEffect(load, [load]);

  const toggle = async (u) => {
    if (u.isActive && !window.confirm(`Disable ${u.fullName}'s account? They will no longer be able to log in.`)) return;
    try {
      await api.put(`/admin/users/${u._id}/active`, { isActive: !u.isActive });
      toast.success(u.isActive ? 'Account disabled' : 'Account enabled');
      load();
    } catch (err) { toast.error(errorMessage(err)); }
  };

  return (
    <div>
      <div className="relative mb-5 max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-300" />
        <input className="input pl-9" placeholder="Search name, email or phone" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search customers" />
      </div>
      {error ? <ErrorState message={error} onRetry={load} /> : !data ? <Spinner /> : data.users.length === 0 ? <EmptyState title="No customers found" /> : (
        <>
          <p className="mb-2 text-xs text-ink-500">{data.total} customer(s)</p>
          <TableWrap>
            <thead className="bg-teal-50/60"><tr><Th>Name</Th><Th>Email</Th><Th>Phone</Th><Th>Joined</Th><Th>Orders</Th><Th>Account</Th><Th> </Th></tr></thead>
            <tbody>
              {data.users.map((u) => (
                <tr key={u._id} className="border-t border-teal-900/5">
                  <Td className="font-semibold text-teal-900">{u.fullName}</Td>
                  <Td>{u.email}</Td>
                  <Td>{u.phone}</Td>
                  <Td>{formatDate(u.createdAt)}</Td>
                  <Td>{u.orderCount}</Td>
                  <Td><StatusBadge status={u.isActive ? 'Paid' : 'Cancelled'} /><span className="sr-only">{u.isActive ? 'Active' : 'Disabled'}</span></Td>
                  <Td className="text-right"><button onClick={() => toggle(u)} className={u.isActive ? 'btn-danger btn-sm' : 'btn-outline btn-sm'}>{u.isActive ? 'Disable' : 'Enable'}</button></Td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <Pagination page={data.page} pages={data.pages} onChange={setPage} />
        </>
      )}
    </div>
  );
}
