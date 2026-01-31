import { Navigate } from 'react-router-dom';

export default function ProtectedRoute({ children, adminOnly = false }) {
    const token = localStorage.getItem('token');
    const role = localStorage.getItem('role');

    if (!token) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && role !== 'ROLE_ADMIN') {
        return <div className="p-4 bg-red-100 text-red-700 border border-red-200 rounded">Access Denied: Admin only</div>;
    }

    return children;
}
