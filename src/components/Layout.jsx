import { Outlet, Link, useNavigate } from 'react-router-dom';
import StatusPanel from './StatusPanel';

export default function Layout() {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        navigate('/login');
        window.location.reload(); // Quick way to reset state/nav
    };

    return (
        <div className="min-h-screen bg-gray-100 font-sans text-gray-900 pb-20">
            <nav className="bg-blue-600 text-white shadow-md">
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <Link to="/" className="text-xl font-bold">WebWares Tester</Link>
                    <div className="flex gap-4 items-center">
                        {!token && (
                            <>
                                <Link to="/login" className="hover:underline">Login</Link>
                                <Link to="/register" className="hover:underline">Register</Link>
                            </>
                        )}
                        {token && (
                            <>
                                <Link to="/products" className="hover:underline">Products</Link>
                                <Link to="/cart" className="hover:underline">Cart</Link>
                                <Link to="/orders" className="hover:underline">Orders</Link>
                                {role === 'ROLE_ADMIN' && (
                                    <Link to="/analytics" className="hover:underline">Analytics</Link>
                                )}
                                <button onClick={handleLogout} className="bg-blue-700 px-3 py-1 rounded hover:bg-blue-800">Logout</button>
                            </>
                        )}
                    </div>
                </div>
            </nav>
            <main className="container mx-auto px-4 py-6">
                <Outlet />
            </main>
            <StatusPanel />
        </div>
    );
}
