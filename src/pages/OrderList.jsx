import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function OrderList() {
    const [orders, setOrders] = useState([]);
    const [isAdmin, setIsAdmin] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await api.get('/orders');
                setOrders(res.data);
            } catch (err) {
                // if forbidden, try admin endpoint
                if (err.response?.status === 403) {
                    try {
                        const adminRes = await api.get('/orders/admin');
                        setOrders(adminRes.data);
                        setIsAdmin(true);
                    } catch (e) {
                        console.error('Failed to fetch orders', e);
                    }
                }
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const statusOptions = ['CREATED', 'PAID', 'SHIPPED', 'DELIVERED', 'CANCELLED'];

    const updateStatus = async (orderId, status) => {
        try {
            await api.put(`/orders/admin/${orderId}/status?status=${status}`);
            setOrders((prev) => prev.map(o => o.id === orderId ? { ...o, status } : o));
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const formatInr = (value) => `₹${value.toFixed(2)}`;

    return (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-6">My Orders</h2>
            {loading ? <p>Loading...</p> : !orders.length ? <p>No orders found.</p> : (
                <div className="space-y-4">
                    {orders.map(order => (
                        <div key={order.id} className="border p-4 rounded bg-gray-50">
                            <div className="flex justify-between items-center font-bold">
                                <span>Order #{order.id.substring(0, 8)}...</span>
                                <span className="px-2 py-1 rounded text-sm bg-blue-100 text-blue-800">{order.status}</span>
                            </div>
                            <div className="text-sm text-gray-600 mt-1">Placed: {order.createdAt ? new Date(order.createdAt).toLocaleString() : '—'}</div>
                            <div className="text-sm font-semibold mt-2">Total: {formatInr(order.total || 0)}</div>
                            <div className="mt-2 text-xs space-y-1">
                                {order.items && order.items.map((i) => (
                                    <div key={i.productId} className="flex justify-between">
                                        <span>{i.name} × {i.quantity}</span>
                                        <span>{formatInr(i.price * i.quantity)}</span>
                                    </div>
                                ))}
                            </div>
                            {isAdmin && (
                                <div className="mt-3 flex items-center gap-2">
                                    <select
                                        className="border rounded px-2 py-1 text-sm"
                                        value={order.status}
                                        onChange={(e) => updateStatus(order.id, e.target.value)}
                                    >
                                        {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                                    </select>
                                    <span className="text-xs text-gray-500">Update status</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
