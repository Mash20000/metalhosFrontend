import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Loader2, Inbox } from 'lucide-react';

export const Spinner = ({ label = 'Loading…', className = '' }) => (
  <div className={`flex items-center justify-center gap-3 py-16 text-teal-700 ${className}`} role="status">
    <Loader2 className="animate-spin" size={22} />
    <span className="text-sm font-medium">{label}</span>
  </div>
);

export const EmptyState = ({ title, text, action }) => (
  <div className="flex flex-col items-center rounded-3xl border border-dashed border-teal-900/15 bg-white/60 px-6 py-12 text-center">
    <span className="grid h-14 w-14 place-items-center rounded-full bg-teal-50 text-teal-600"><Inbox size={26} /></span>
    <h3 className="mt-4 text-lg">{title}</h3>
    {text && <p className="mt-1 max-w-md text-sm text-ink-500">{text}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export const ErrorState = ({ message, onRetry }) => (
  <div className="rounded-3xl border border-red-200 bg-red-50 px-6 py-8 text-center text-red-800">
    <p className="font-semibold">{message}</p>
    {onRetry && <button onClick={onRetry} className="btn-outline btn-sm mt-4">Try again</button>}
  </div>
);

export const SectionHeading = ({ eyebrow, title, text, center = true, light = false }) => (
  <div className={`mb-10 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
    {eyebrow && <p className={`eyebrow ${light ? '!text-sage-300' : ''}`}>{eyebrow}</p>}
    <h2 className={`mt-2 text-3xl sm:text-4xl ${light ? '!text-white' : ''}`}>{title}</h2>
    {text && <p className={`mt-3 text-base leading-relaxed ${light ? 'text-teal-100' : 'text-ink-500'}`}>{text}</p>}
  </div>
);

const STATUS_STYLES = {
  'Pending Confirmation': 'bg-amber-100 text-amber-800',
  Confirmed: 'bg-sky-100 text-sky-800',
  Scheduled: 'bg-indigo-100 text-indigo-800',
  Completed: 'bg-emerald-100 text-emerald-800',
  Cancelled: 'bg-gray-200 text-gray-700',
  // quotation statuses
  New: 'bg-amber-100 text-amber-800',
  Contacted: 'bg-sky-100 text-sky-800',
  Quoted: 'bg-indigo-100 text-indigo-800',
  Accepted: 'bg-emerald-100 text-emerald-800',
  Declined: 'bg-gray-200 text-gray-700',
  Closed: 'bg-gray-200 text-gray-700',
  Paid: 'bg-emerald-100 text-emerald-800',
  Unpaid: 'bg-gray-100 text-gray-600',
};

export const StatusBadge = ({ status }) => (
  <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold ${STATUS_STYLES[status] || 'bg-gray-100 text-gray-700'}`}>{status}</span>
);

export function Modal({ title, onClose, children, wide = false }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Portal to <body>: the animated <main> would otherwise trap "fixed" and hide the top of the box.
  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-teal-950/60 p-3 backdrop-blur-sm sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={title} className={`animate-pop flex max-h-[calc(100dvh-1.5rem)] w-full min-w-0 flex-col overflow-hidden rounded-3xl bg-cream-50 shadow-lift ${wide ? 'sm:max-w-3xl' : 'sm:max-w-2xl'}`}>
        <div className="flex items-center justify-between border-b border-teal-900/10 px-5 py-4 sm:px-6">
          <h3 className="text-xl">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="grid h-9 w-9 place-items-center rounded-full text-teal-800 hover:bg-teal-50"><X size={20} /></button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>
      </div>
    </div>,
    document.body
  );
}

export const Field = ({ label, error, hint, required, children, className = '' }) => (
  <div className={className}>
    <label className="label">
      {label} {required && <span className="text-red-500" aria-hidden="true">*</span>}
      {children}
    </label>
    {hint && !error && <p className="mt-1 text-xs text-ink-500">{hint}</p>}
    {error && <p className="mt-1 text-xs font-medium text-red-600" role="alert">{error}</p>}
  </div>
);
