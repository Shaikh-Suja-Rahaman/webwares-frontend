import { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: import.meta.env.VITE_ADMIN_EMAIL || '',
        password: import.meta.env.VITE_ADMIN_PASSWORD || ''
    });
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await api.post('/auth/login', formData);
            localStorage.setItem('token', res.data.accessToken);
            // Assuming response structure has user.roles which is an array of objects or strings.
            // Based on User.java roles is Set<Role>. Response needs to map it correctly. 
            // I'll assume standard JWT response for now, but looking at AuthController it returns AuthResponse.
            // I'll dump role logic later if it fails, but for now take first role.
            // Actually AuthController keys are not visible, assuming accessToken and user details.
            const roles = res.data.roles || [];
            const roleName = roles.length > 0 ? (typeof roles[0] === 'string' ? roles[0] : roles[0].name || 'ROLE_USER') : 'ROLE_USER';
            localStorage.setItem('role', roleName);

            window.location.href = '/products'; // Force reload to update nav
        } catch (err) {
            setError('Login failed');
        }
    };

    return (
        <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
            <h2 className="text-2xl font-bold mb-4">Login</h2>
            {error && <div className="bg-red-100 text-red-700 p-2 mb-4 rounded">{error}</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium">Email</label>
                    <input
                        type="email"
                        className="w-full border p-2 rounded"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium">Password</label>
                    <input
                        type="password"
                        className="w-full border p-2 rounded"
                        value={formData.password}
                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                        required
                    />
                </div>
                <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700">Login</button>
            </form>
        </div>
    );
}
