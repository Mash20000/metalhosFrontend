import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import OrderModal from '../components/OrderModal';
import QuoteModal from '../components/QuoteModal';

// Lets any button on the site open the order form or the quotation form.
const OrderContext = createContext(null);

export function OrderProvider({ children }) {
  const [order, setOrder] = useState(null); // { serviceId?, counsellingType? }
  const [quote, setQuote] = useState(null); // { requestedService? }

  const openOrder = useCallback((preset = {}) => setOrder(preset), []);
  const openQuote = useCallback((preset = {}) => setQuote(preset), []);

  const value = useMemo(() => ({ openOrder, openQuote }), [openOrder, openQuote]);

  return (
    <OrderContext.Provider value={value}>
      {children}
      {order && <OrderModal preset={order} onClose={() => setOrder(null)} />}
      {quote && <QuoteModal preset={quote} onClose={() => setQuote(null)} />}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
