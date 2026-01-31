import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Analytics() {
    const [summary, setSummary] = useState(null);
    const [last7, setLast7] = useState(null);

    useEffect(() => {
        api.get('/analytics/summary').then(res => setSummary(res.data));
        api.get('/analytics/orders/last7days').then(res => setLast7(res.data));
    }, []);

    return (
        <div className="space-y-6">
            <div className="bg-gradient-to-r from-indigo-500 to-blue-600 p-6 rounded shadow text-white">
                <h2 className="text-2xl font-bold mb-2">Analytics</h2>
                <p className="text-sm text-indigo-100">Store at a glance</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {summary ? (
                    <>
                        <StatCard label="Total Users" value={summary.totalUsers} accent="indigo" />
                        <StatCard label="Total Orders" value={summary.totalOrders} accent="emerald" />
                        <StatCard label="Total Revenue" value={`₹${(summary.totalRevenue || 0).toFixed(2)}`} accent="amber" />
                    </>
                ) : <p className="col-span-3">Loading...</p>}
            </div>

            <div className="bg-white p-6 rounded shadow">
                <h3 className="text-lg font-semibold mb-2">Orders (last 7 days)</h3>
                {last7 ? (
                    <div className="text-3xl font-bold text-blue-700">{last7.orders}</div>
                ) : <p>Loading...</p>}
            </div>
        </div>
    );
}

function StatCard({ label, value, accent }) {
    const colors = {
        indigo: 'from-indigo-500/10 to-indigo-500/0 border-indigo-200 text-indigo-800',
        emerald: 'from-emerald-500/10 to-emerald-500/0 border-emerald-200 text-emerald-800',
        amber: 'from-amber-500/10 to-amber-500/0 border-amber-200 text-amber-800',
    };
    return (
        <div className={`bg-gradient-to-br ${colors[accent]} border p-4 rounded shadow-sm`}>
            <div className="text-xs uppercase tracking-wide text-gray-600">{label}</div>
            <div className="text-2xl font-bold mt-2">{value}</div>
        </div>
    );
}
