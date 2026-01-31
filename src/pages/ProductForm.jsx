import { useState, useEffect } from 'react';
import api from '../api/axios';
import { useNavigate, useParams } from 'react-router-dom';

export default function ProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = !!id;
    const [formData, setFormData] = useState({
        name: '', description: '', price: '', stock: '', category: '', image: null
    });

    useEffect(() => {
        if (isEdit) {
            api.get(`/products/${id}`).then(res => {
                const { name, description, price, stock, category } = res.data;
                setFormData({ name, description, price, stock, category, image: null });
            });
        }
    }, [id, isEdit]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        Object.keys(formData).forEach(key => {
            if (formData[key] !== null && formData[key] !== '') {
                data.append(key, formData[key]);
            }
        });

        try {
            if (isEdit) {
                await api.put(`/products/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
            } else {
                await api.post('/products', data, { headers: { 'Content-Type': 'multipart/form-data' } });
            }
            navigate('/products');
        } catch (err) {
            alert('Failed to save product');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">{isEdit ? 'Edit Product' : 'Create Product'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Name</label>
                    <input placeholder="Name" className="w-full border p-2 rounded" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                </div>
                <div>
                    <label className="block text-sm font-medium">Description</label>
                    <textarea placeholder="Description" className="w-full border p-2 rounded" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} required />
                </div>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <label className="block text-sm font-medium">Price</label>
                        <input type="number" step="0.01" placeholder="Price" className="w-full border p-2 rounded" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                    </div>
                    <div className="flex-1">
                        <label className="block text-sm font-medium">Stock</label>
                        <input type="number" placeholder="Stock" className="w-full border p-2 rounded" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} required />
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium">Category</label>
                    <input placeholder="Category" className="w-full border p-2 rounded" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })} />
                </div>
                <div>
                    <label className="block text-sm font-medium">Image</label>
                    <input type="file" className="w-full border p-2 rounded" onChange={e => setFormData({ ...formData, image: e.target.files[0] })} />
                </div>
                <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
            </form>
        </div>
    );
}
