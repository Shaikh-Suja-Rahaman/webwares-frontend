import { useEffect, useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
    const navigate = useNavigate();
    const [cart, setCart] = useState(null);
    const [processing, setProcessing] = useState(false);

    const fetchCart = () => api.get('/cart').then(res => setCart(res.data)).catch(() => setCart(null));

    useEffect(() => {
        fetchCart();
    }, []);

    const handleUpdate = async (productId, qty) => {
        if (qty < 1) return;
        try {
            await api.put(`/cart/items/${productId}?quantity=${qty}`);
            fetchCart();
        } catch (err) { }
    };

    const handleRemove = async (productId) => {
        try {
            await api.delete(`/cart/items/${productId}`);
            fetchCart();
        } catch (err) { }
    };

    const loadRazorpayScript = () => new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });

    const startPayment = async () => {
        setProcessing(true);
        try {
            const loaded = await loadRazorpayScript();
            if (!loaded) {
                throw new Error('Failed to load Razorpay SDK');
            }

            // Create order in backend which also creates Razorpay order_id
            const orderRes = await api.post('/orders', { paymentMethod: 'RAZORPAY' });
            const order = orderRes.data;

            // Fetch publishable key
            const keyRes = await api.get('/payments/razorpay/key');
            const keyId = keyRes.data?.keyId;

            const options = {
                key: keyId,
                amount: Math.round(order.total * 100),
                currency: 'INR',
                name: 'WebWares Store',
                description: 'Order payment',
                order_id: order.paymentId,
                prefill: {
                    name: 'Customer',
                },
                modal: {
                    ondismiss: () => setProcessing(false),
                },
                theme: { color: '#2563EB' },
                handler: async (response) => {
                    try {
                        const body = new URLSearchParams({
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_signature: response.razorpay_signature,
                        });
                        await api.post('/payments/razorpay/verify', body, {
                            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        });
                        alert('Payment Successful! Order Completed.');
                        navigate('/orders');
                    } catch (err) {
                        console.error('Verification failed', err);
                        alert('Payment verification failed.');
                    } finally {
                        setProcessing(false);
                    }
                },
            };

            const rzp = new window.Razorpay(options);
            rzp.on('payment.failed', (resp) => {
                alert(`Payment failed: ${resp.error?.description || 'Unknown error'}`);
                setProcessing(false);
            });
            rzp.open();
        } catch (err) {
            console.error(err);
            alert('Unable to start payment');
            setProcessing(false);
        }
    };

    if (!cart) return <div className="text-center p-10">Loading cart...</div>;

    const total = cart.items ? cart.items.reduce((sum, item) => sum + (item.price * item.quantity), 0) : 0;

    return (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow relative">
            <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>
            {(!cart.items || cart.items.length === 0) ? (
                <p>Your cart is empty.</p>
            ) : (
                <>
                    <div className="space-y-4">
                        {cart.items.map(item => (
                            <div key={item.productId} className="flex justify-between items-center border-b pb-4">
                                <div>
                                    <h3 className="font-bold">{item.name}</h3>
                                    <p className="text-sm text-gray-600">${item.price} each</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center border rounded">
                                        <button onClick={() => handleUpdate(item.productId, item.quantity - 1)} className="px-2 py-1 bg-gray-100 hover:bg-gray-200">-</button>
                                        <span className="px-4">{item.quantity}</span>
                                        <button onClick={() => handleUpdate(item.productId, item.quantity + 1)} className="px-2 py-1 bg-gray-100 hover:bg-gray-200">+</button>
                                    </div>
                                    <div className="font-bold w-20 text-right">${(item.price * item.quantity).toFixed(2)}</div>
                                    <button onClick={() => handleRemove(item.productId)} className="text-red-500 hover:text-red-700">Remove</button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-8 flex justify-end items-center gap-6">
                        <div className="text-2xl font-bold">Total: ${total.toFixed(2)}</div>
                        <button
                            onClick={startPayment}
                            disabled={processing}
                            className="bg-green-600 text-white px-6 py-3 rounded text-lg hover:bg-green-700 disabled:opacity-50"
                        >
                            {processing ? 'Starting payment...' : 'Place Order'}
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
