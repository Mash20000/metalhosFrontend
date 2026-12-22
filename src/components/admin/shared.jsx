import { ChevronLeft, ChevronRight } from 'lucide-react';

export const Pagination = ({ page, pages, onChange }) =>
  pages > 1 ? (
    <div className="mt-4 flex items-center justify-center gap-3 text-sm">
      <button className="btn-outline btn-sm" disabled={page <= 1} onClick={() => onChange(page - 1)}><ChevronLeft size={14} /> Prev</button>
      <span className="text-ink-500">Page {page} of {pages}</span>
      <button className="btn-outline btn-sm" disabled={page >= pages} onClick={() => onChange(page + 1)}>Next <ChevronRight size={14} /></button>
    </div>
  ) : null;

// lines <-> array helpers for textareas
export const toLines = (arr = []) => arr.join('\n');
export const fromLines = (s = '') => s.split('\n').map((x) => x.trim()).filter(Boolean);

export const Th = ({ children, className = '' }) => <th className={`px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-ink-500 ${className}`}>{children}</th>;
export const Td = ({ children, className = '' }) => <td className={`px-4 py-3 align-middle ${className}`}>{children}</td>;

export const TableWrap = ({ children }) => (
  <div className="card overflow-x-auto"><table className="w-full min-w-[720px] text-sm">{children}</table></div>
);
