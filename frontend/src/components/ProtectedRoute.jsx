import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import AuthContext from '../context/AuthContext';

const ProtectedRoute = ({ allowedRoles }) => {
    const { user, loading } = useContext(AuthContext);

    if (loading) return <div>Loading...</div>;

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (allowedRoles && !allowedRoles.includes(user.role)) {
        // Redirect to their respective home if they try to access unauthorized route
        if (user.role === 'Student') return <Navigate to="/student/home" replace />;
        if (user.role === 'Interviewer') return <Navigate to="/interviewer/home" replace />;
        if (user.role === 'Admin') return <Navigate to="/admin/home" replace />;
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;
