import { Navigate, useLocation, Link } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Spinner } from './ui';

export function RequireAuth({ children }) {
  const { user, loading } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner label="Checking your session…" className="min-h-[50vh]" />;
  if (!user) return <Navigate to="/account" state={{ from: location.pathname }} replace />;
  return children;
}

export function RequireAdmin({ children }) {
  const { user, loading, isAdmin } = useAuth();
  const location = useLocation();
  if (loading) return <Spinner label="Checking your session…" className="min-h-[50vh]" />;
  if (!user) return <Navigate to="/account" state={{ from: location.pathname, adminLogin: true }} replace />;
  if (!isAdmin) {
    return (
      <div className="container-page grid min-h-[50vh] place-items-center py-16 text-center">
        <div>
          <ShieldAlert className="mx-auto text-amber-500" size={44} />
          <h1 className="mt-4 text-3xl">Restricted area</h1>
          <p className="mt-2 text-ink-500">This section is only available to administrators.</p>
          <Link to="/" className="btn-primary mt-6">Back to home</Link>
        </div>
      </div>
    );
  }
  return children;
}
