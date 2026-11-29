import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { orderApi } from '../services/api';
import { Spinner } from '../components/ui';
import { money } from '../utils';
import type { Order } from '../types';

export default function OrderSuccess() {
  const { id } = useParams();
  const [o, setO] = useState<Order | null>(null);
  useEffect(() => { orderApi.get(id).then((r) => setO(r.data)); }, [id]);
  if (!o) return <Spinner />;
  return (
    <div className="mx-auto max-w-lg px-4 py-14 text-center">
      <CheckCircle2 className="mx-auto h-20 w-20 animate-fade-up text-green-500" />
      <h1 className="mt-4 text-3xl font-extrabold">Order confirmed!</h1>
      <p className="mt-2 text-ink-500">Thank you, {o.customerName}. {o.restaurantName} has received your order.</p>
      <div className="card mt-8 space-y-2 p-6 text-left text-sm">
        <div className="flex justify-between"><span className="text-ink-500">Order ID</span><b>{o.orderNo}</b></div>
        <div className="flex justify-between"><span className="text-ink-500">Amount</span><b>{money(o.total)}</b></div>
        <div className="flex justify-between"><span className="text-ink-500">Payment</span><b>{o.paymentMethod === 'COD' ? 'Cash on delivery' : o.paymentStatus === 'PAID' ? 'Paid online' : o.paymentStatus}</b></div>
        <div className="flex justify-between"><span className="text-ink-500">Deliver to</span><b className="max-w-[60%] text-right">{o.address}</b></div>
      </div>
      <div className="mt-8 flex justify-center gap-3"><Link to={`/orders/${o.id}`} className="btn-primary">Track order</Link><Link to="/" className="btn-outline">Continue browsing</Link></div>
    </div>
  );
}
