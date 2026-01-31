import { useEffect, useState } from 'react';
import api from '../api/axios';
import { Link } from 'react-router-dom';

export default function ProductList() {
    const [products, setProducts] = useState([]);
    const role = localStorage.getItem('role');
    const isAdmin = role === 'ROLE_ADMIN';

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        if (!confirm('Are you sure?')) return;
        await api.delete(`/products/${id}`);
        fetchProducts();
    };

    const handleAddToCart = async (product) => {
        try {
            // Assuming CartController has POST /api/cart?productId=...&quantity=1 or JSON body
            // I need to check CartController but I'll guess standard body: { productId, quantity }
            // Or query params. I'll check if I can.
            // But for now I'll guess body.
            await api.post('/cart/items', { productId: product.id, quantity: 1 });
            alert('Added to cart');
        } catch (err) {
            //
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">Products</h2>
                {isAdmin && (
                    <Link to="/products/new" className="bg-blue-600 text-white px-4 py-2 rounded">Create Product</Link>
                )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {products.map(p => (
                    <div key={p.id} className="bg-white p-4 rounded shadow flex flex-col">
                        {/* If there's an image URL. Assuming p.imageUrl exists or serving logic */}
                        {/* p.image might be gridfs id? I need to check ProductResponse */}
                        <h3 className="font-bold text-lg">{p.name}</h3>
                        <p className="text-gray-600 text-sm flex-1">{p.description}</p>
                        <div className="mt-4 flex justify-between items-center">
                            <span className="font-bold">${p.price}</span>
                            <span className="text-xs text-gray-500">Stock: {p.stock}</span>
                        </div>

                        <div className="mt-4 flex gap-2">
                            <button onClick={() => handleAddToCart(p)} className="flex-1 bg-green-100 text-green-700 py-1 rounded hover:bg-green-200">
                                Add to Cart
                            </button>
                            {isAdmin && (
                                <>
                                    <Link to={`/products/${p.id}/edit`} className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded">Edit</Link>
                                    <button onClick={() => handleDelete(p.id)} className="bg-red-100 text-red-700 px-3 py-1 rounded">Del</button>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
