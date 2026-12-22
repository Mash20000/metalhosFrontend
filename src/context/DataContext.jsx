import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import api, { errorMessage } from '../services/api';

// Services and pricing come from the database (admin-editable), loaded once and shared.
const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [services, setServices] = useState([]);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [s, p] = await Promise.all([api.get('/services'), api.get('/pricing')]);
      setServices(s.data.services);
      setPackages(p.data.packages);
    } catch (err) {
      setError(errorMessage(err, 'We could not load our services right now.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const value = useMemo(() => ({ services, packages, loading, error, reload: load }), [services, packages, loading, error, load]);
  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export const useData = () => useContext(DataContext);
